---
title: "Design and implement to classify 32×32 images using MLP with TensorFlow/Keras and check the accuracy"
experimentNo: 5
subjectCode: U23CS7L1
---

## Aim

To design and implement an MLP using TensorFlow/Keras to classify 32×32 images and evaluate its accuracy.

## Introduction

Image classification is a canonical deep learning task. In this experiment
we treat 32×32 colour images as flat vectors of length 3072
($32 \times 32 \times 3$) and feed them into an MLP. This approach
illustrates why fully-connected networks are poorly suited for images:
they ignore spatial structure and suffer from parameter explosion.

## The CIFAR-10 Dataset

CIFAR-10 consists of 60,000 32×32 colour images across 10 classes:

| Class | Label |
|---|---|
| 0 | airplane |
| 1 | automobile |
| 2 | bird |
| 3 | cat |
| 4 | deer |
| 5 | dog |
| 6 | frog |
| 7 | horse |
| 8 | ship |
| 9 | truck |

Each image has shape `(32, 32, 3)` — height, width, RGB channels.

## Loading and Preprocessing

```python
import tensorflow as tf
from tensorflow.keras.datasets import cifar10

(X_train, y_train), (X_test, y_test) = cifar10.load_data()

# Normalise pixel values to [0, 1]
X_train = X_train.astype('float32') / 255.0
X_test = X_test.astype('float32') / 255.0

# Flatten 32×32×3 → 3072
X_train_flat = X_train.reshape(X_train.shape[0], -1)
X_test_flat = X_test.reshape(X_test.shape[0], -1)

print(X_train_flat.shape)   # (50000, 3072)
print(X_test_flat.shape)    # (10000, 3072)
```

> **Note:** Normalisation is critical — pixel values in [0, 255] cause
> large gradients and unstable training.

## Building the MLP

```python
model = tf.keras.Sequential([
    tf.keras.layers.Dense(512, activation='relu', input_shape=(3072,)),
    tf.keras.layers.Dense(256, activation='relu'),
    tf.keras.layers.Dense(128, activation='relu'),
    tf.keras.layers.Dense(10, activation='softmax')
])

model.compile(
    optimizer='adam',
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

model.summary()
```

### Parameter Count

```
Total params: 1,865,866
```

> The first layer alone contains $3072 \times 512 + 512 \approx 1.57M$
> parameters — over 80% of the total. For a 224×224 image this would be
> over 100M parameters in the first layer alone.

## Training

```python
history = model.fit(
    X_train_flat, y_train,
    epochs=20,
    batch_size=64,
    validation_split=0.2,
    verbose=1
)
```

## Evaluation

```python
test_loss, test_acc = model.evaluate(X_test_flat, y_test, verbose=0)
print(f"Test accuracy: {test_acc:.4f}")
```

Typical result: **~47–50%** test accuracy (compared to ~90%+ with a CNN).

### Per-class Accuracy

```python
from sklearn.metrics import classification_report

y_pred = model.predict(X_test_flat).argmax(axis=1)
print(classification_report(y_test, y_pred,
      target_names=['airplane','auto','bird','cat','deer','dog','frog','horse','ship','truck']))
```

## Why MLPs Struggle with Images

| Problem | Explanation |
|---|---|
| **Parameter explosion** | A 224×224 RGB image → 150,528 features. A single 512-unit hidden layer adds ~77M parameters. |
| **No spatial invariance** | MLPs learn separate weights for each pixel position; a cat in the top-left is a different pattern from a cat in the bottom-right. |
| **No locality** | Every pixel connects to every hidden unit, ignoring the fact that nearby pixels are strongly correlated. |
| **Overfitting** | The enormous parameter count leads to memorisation rather than generalisation. |

These limitations motivate Convolutional Neural Networks (CNNs), which
use shared local receptive fields and weight sharing.

<details>
<summary>Hint: What would improve accuracy without switching to CNN?</summary>

- Data augmentation (random flips, crops, brightness shifts)
- Stronger regularisation (dropout 0.5, L2 penalty)
- Batch normalisation
- Deeper architecture with wider layers
- Ensemble of multiple MLPs

Even with all these tricks, MLPs on raw pixels rarely exceed 55% on CIFAR-10.
</details>

## Step-by-Step Exercise

1. Reduce the MLP to a single hidden layer of 256 units — what accuracy?
2. Add dropout (0.5) after each hidden layer — does it help?
3. Replace ReLU with tanh — does accuracy change?
4. Normalise each image to zero mean and unit std per channel — compare

<details>
<summary>Solution (dropout + batch norm MLP)</summary>

```python
model = tf.keras.Sequential([
    tf.keras.layers.Dense(512, input_shape=(3072,)),
    tf.keras.layers.BatchNormalization(),
    tf.keras.layers.ReLU(),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(256),
    tf.keras.layers.BatchNormalization(),
    tf.keras.layers.ReLU(),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])

history = model.fit(X_train_flat, y_train,
                    epochs=30, batch_size=64,
                    validation_split=0.2, verbose=1)
```
</details>

## Further Reading

- [CIFAR-10 Dataset](https://www.cs.toronto.edu/~kriz/cifar.html)
- [CS231n: Image Classification](https://cs231n.github.io/classification/)
- [CS231n: Neural Networks](https://cs231n.github.io/neural-networks-1/)
