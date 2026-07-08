---
title: "Design and implement to classify 32×32 images using MLP with TensorFlow/Keras and check the accuracy"
experimentNo: 4
subjectCode: U23CS7L1
---

## Aim

To design and implement an MLP to classify 32×32 CIFAR images using TensorFlow/Keras and evaluate classification accuracy.

## Introduction

Image classification using MLPs treats each pixel as an independent feature. For an image of size $32 \times 32 \times 3$, the input vector has 3072 dimensions.

An MLP with two hidden layers learns hierarchical feature combinations:

$$ \mathbf{h}^{(1)} = \text{ReLU}(\mathbf{W}^{(1)}\mathbf{x} + \mathbf{b}^{(1)}) $$
$$ \mathbf{h}^{(2)} = \text{ReLU}(\mathbf{W}^{(2)}\mathbf{h}^{(1)} + \mathbf{b}^{(2)}) $$
$$ \hat{\mathbf{y}} = \text{softmax}(\mathbf{W}^{(3)}\mathbf{h}^{(2)} + \mathbf{b}^{(3)}) $$

Despite the simplicity of MLPs, they serve as an important baseline for image classification tasks.

## Algorithm

1. Load the CIFAR dataset (60,000 training and 10,000 test 32×32 colour images, 10 classes).
2. Combine the training and test sets into a single dataset.
3. Split the data into training (80%) and testing (20%) sets using `train_test_split`.
4. Normalize pixel values to the [0, 1] range and flatten each image into a 3072-dimensional vector.
5. One-hot encode the labels (10 classes).
6. Build an MLP with two hidden layers (512 and 256 neurons, ReLU activation) and a softmax output layer with 10 units.
7. Train the model using Adam optimizer and categorical cross-entropy loss for 20 epochs.
8. Evaluate the model on the test set and report accuracy.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow
- scikit-learn
- NumPy

## Source Code

```python
import tensorflow as tf
import numpy as np
from sklearn.model_selection import train_test_split

# --- step 1: load dataset ---
cifar = tf.keras.datasets.cifar10
(x_train_full, y_train_full), \
    (x_test_full, y_test_full) = \
    cifar.load_data()

# --- step 2: combine into single dataset ---
X = np.concatenate(
    [x_train_full, x_test_full], axis=0)
y = np.concatenate(
    [y_train_full, y_test_full], axis=0)

# --- step 3: train-test split ---
X_train, X_test, y_train, y_test = \
    train_test_split(
        X, y, test_size=0.2, random_state=42
    )

# --- step 4: normalize and flatten ---
X_train = X_train.astype('float32') / 255.0
X_test = X_test.astype('float32') / 255.0
X_train = X_train.reshape(-1, 32 * 32 * 3)
X_test = X_test.reshape(-1, 32 * 32 * 3)

# --- step 5: one-hot encode (10 classes) ---
y_train = tf.keras.utils.to_categorical(
    y_train, 10)
y_test = tf.keras.utils.to_categorical(
    y_test, 10)

# --- step 6: build mlp ---
model = tf.keras.Sequential([
    tf.keras.layers.Dense(
        512, activation='relu',
        input_shape=(3072,)),
    tf.keras.layers.Dense(
        256, activation='relu'),
    tf.keras.layers.Dense(
        10, activation='softmax')
])

model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

# --- step 7: train ---
history = model.fit(
    X_train, y_train,
    epochs=20,
    batch_size=64,
    validation_data=(X_test, y_test),
    verbose=1
)

# --- step 8: evaluate ---
_, test_acc = model.evaluate(
    X_test, y_test, verbose=0)
print(f"\ntest accuracy: {test_acc:.4f}")
```

## Result

An MLP with two hidden layers was trained on the CIFAR-10 dataset. The model achieved classification accuracy on 32×32 colour images across 10 categories, demonstrating that MLPs can effectively learn image patterns from flattened pixel inputs.
