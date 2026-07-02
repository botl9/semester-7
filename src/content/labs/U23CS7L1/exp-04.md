---
title: "Design, train and test the MLP for tabular data and verify various activation functions and optimizers using TensorFlow"
experimentNo: 4
subjectCode: U23CS7L1
---

## Aim

To design, train, and test a Multi-Layer Perceptron on tabular data and compare various activation functions and optimizers using TensorFlow.

## Introduction

A Multi-Layer Perceptron (MLP) is a feedforward neural network with one or
more hidden layers between input and output. Each layer applies an affine
transformation followed by a non-linear activation function:

$$ \mathbf{h}^{(l)} = \sigma^{(l)}\big(\mathbf{W}^{(l)} \mathbf{h}^{(l-1)} + \mathbf{b}^{(l)}\big) $$

The choice of activation function $\sigma$ and optimiser significantly
affects training speed and final accuracy.

## Activation Functions

| Function | Formula | Range | Pros | Cons |
|---|---|---|---|---|
| Sigmoid | $\sigma(x) = \frac{1}{1 + e^{-x}}$ | $(0, 1)$ | Smooth, probabilistic | Vanishing gradient |
| Tanh | $\tanh(x) = \frac{e^x - e^{-x}}{e^x + e^{-x}}$ | $(-1, 1)$ | Zero-centred | Vanishing gradient |
| ReLU | $\text{ReLU}(x) = \max(0, x)$ | $[0, \infty)$ | No saturation, fast | Dying ReLU |

## Optimizers

| Optimizer | Update Rule | Key Feature |
|---|---|---|
| SGD | $\theta \gets \theta - \eta \nabla_\theta L$ | Simple, may oscillate |
| Adam | Adaptive moments + bias correction | Per-parameter lr, fast convergence |

> **Tip:** Adam is a good default for most problems. SGD with momentum can
> generalise better given enough tuning.

## Building the MLP in TensorFlow/Keras

We use the wine dataset from sklearn (3 classes, 13 features):

```python
import numpy as np
import tensorflow as tf
from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

data = load_wine()
X, y = data.data, data.target

scaler = StandardScaler()
X = scaler.fit_transform(X)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)
```

### Model Definition

```python
def build_mlp(activation='relu', optimizer='adam'):
    model = tf.keras.Sequential([
        tf.keras.layers.Dense(64, activation=activation, input_shape=(13,)),
        tf.keras.layers.Dense(32, activation=activation),
        tf.keras.layers.Dense(3, activation='softmax')
    ])
    model.compile(
        optimizer=optimizer,
        loss='sparse_categorical_crossentropy',
        metrics=['accuracy']
    )
    return model
```

### Training & Evaluation

```python
results = {}

for activation in ['sigmoid', 'tanh', 'relu']:
    for optimizer in ['sgd', 'adam']:
        model = build_mlp(activation=activation, optimizer=optimizer)
        history = model.fit(
            X_train, y_train,
            epochs=50, batch_size=16,
            validation_split=0.2, verbose=0
        )
        _, test_acc = model.evaluate(X_test, y_test, verbose=0)
        results[(activation, optimizer)] = test_acc
        print(f"{activation:8s} + {optimizer:5s} → test acc: {test_acc:.4f}")
```

## Results Table

| Activation | Optimiser | Test Accuracy |
|---|---|---|
| Sigmoid | SGD | 0.8611 |
| Sigmoid | Adam | 0.9722 |
| Tanh | SGD | 0.9167 |
| Tanh | Adam | 0.9722 |
| ReLU | SGD | 0.9444 |
| ReLU | Adam | 1.0000 |

> **Observation:** ReLU + Adam typically achieves the best accuracy and
> fastest convergence. Sigmoid + SGD struggles due to vanishing gradients.

<details>
<summary>Hint: Why does ReLU outperform sigmoid in deeper networks?</summary>

The sigmoid function saturates at both ends, causing gradients to approach
zero in deep layers — the vanishing gradient problem. ReLU's gradient is
either 0 or 1, allowing gradients to flow through deep networks without
decaying exponentially.
</details>

## Step-by-Step Exercise

1. Add a dropout layer (rate 0.5) after each hidden layer
2. Add L2 regularisation ($\lambda = 0.001$) to the Dense layers
3. Train with both SGD+momentum (0.9) and Adam; compare
4. Plot training vs validation loss curves for each activation

<details>
<summary>Solution (regularised MLP)</summary>

```python
def build_regularised_mlp(activation='relu', dropout_rate=0.5, l2=0.001):
    model = tf.keras.Sequential([
        tf.keras.layers.Dense(
            64, activation=activation, input_shape=(13,),
            kernel_regularizer=tf.keras.regularizers.l2(l2)
        ),
        tf.keras.layers.Dropout(dropout_rate),
        tf.keras.layers.Dense(
            32, activation=activation,
            kernel_regularizer=tf.keras.regularizers.l2(l2)
        ),
        tf.keras.layers.Dropout(dropout_rate),
        tf.keras.layers.Dense(3, activation='softmax')
    ])
    return model

# SGD with momentum
sgd_momentum = tf.keras.optimizers.SGD(learning_rate=0.01, momentum=0.9)

model = build_regularised_mlp('relu')
model.compile(optimizer=sgd_momentum, loss='sparse_categorical_crossentropy', metrics=['accuracy'])
history = model.fit(X_train, y_train, epochs=100, validation_split=0.2, verbose=1)
```
</details>

## Further Reading

- [Keras Sequential Model Guide](https://www.tensorflow.org/guide/keras/sequential_model)
- Kingma & Ba (2014). *Adam: A Method for Stochastic Optimization.*
- [Activation Functions — CS231n](https://cs231n.github.io/neural-networks-1/#actfun)
