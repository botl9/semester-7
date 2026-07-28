---
title: "Design, train and test the MLP for tabular data and verify various activation functions and optimizers using TensorFlow"
experimentNo: 3
subjectCode: U23CS7L1
---

## Aim

To design, train and test a Multi-Layer Perceptron (MLP) on tabular data and compare the performance of different activation functions and optimizers using TensorFlow/Keras.

## Introduction

A Multi-Layer Perceptron (MLP) is a feedforward neural network with one or more hidden layers between the input and output layers. Each layer applies a linear transformation followed by a non-linear activation function.

Given an input $\mathbf{x}$, an MLP with $L$ layers computes:

$$ \mathbf{h}^{(1)} = \sigma(\mathbf{W}^{(1)}\mathbf{x} + \mathbf{b}^{(1)}) $$
$$ \mathbf{h}^{(2)} = \sigma(\mathbf{W}^{(2)}\mathbf{h}^{(1)} + \mathbf{b}^{(2)}) $$
$$ \hat{\mathbf{y}} = \text{softmax}(\mathbf{W}^{(3)}\mathbf{h}^{(2)} + \mathbf{b}^{(3)}) $$

The choice of activation function $\sigma$ (ReLU, tanh, sigmoid) and optimizer (Adam, SGD, RMSprop) significantly affects training dynamics and final accuracy.

## Algorithm

1. Load the Breast Cancer Wisconsin dataset from `sklearn.datasets`.
2. One-hot encode the labels (2 classes: malignant / benign).
3. Split data into training and testing sets.
4. Normalize the features using StandardScaler.
5. Build an MLP with two hidden layers (8 neurons each) using TensorFlow/Keras Sequential API.
6. Train the MLP with ReLU, tanh, and sigmoid activation functions using Adam optimizer.
7. Train the MLP with Adam, SGD, and RMSprop optimizers using ReLU activation.
8. Evaluate test accuracy for each configuration and compare results.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow
- scikit-learn

## Source Code

```python
import tensorflow as tf
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# --- step 1: load dataset ---
data = load_breast_cancer()
X = data.data
y = tf.keras.utils.to_categorical(data.target, num_classes=2)

# --- step 2: train-test split ---
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# --- step 3: normalize ---
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# --- step 4: build mlp ---
def build_model(activation='relu', optimizer='adam'):
    model = tf.keras.Sequential([
        tf.keras.layers.Dense(
            8, activation=activation, input_shape=(30,)),
        tf.keras.layers.Dense(8, activation=activation),
        tf.keras.layers.Dense(2, activation='softmax')
    ])
    model.compile(
        optimizer=optimizer,
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    return model

# --- step 5: compare activation functions ---
activations = ['relu', 'tanh', 'sigmoid']
print("comparing activation functions (adam):")
print("-" * 35)
for act in activations:
    model = build_model(activation=act, optimizer='adam')
    model.fit(X_train, y_train, epochs=50, verbose=0,
              validation_split=0.1)
    _, acc = model.evaluate(X_test, y_test, verbose=0)
    print(f"  {act:8s}  test accuracy: {acc:.4f}")

# --- step 6: compare optimizers ---
optimizers = ['adam', 'sgd', 'rmsprop']
print("\ncomparing optimizers (relu activation):")
print("-" * 35)
for opt in optimizers:
    model = build_model(activation='relu', optimizer=opt)
    model.fit(X_train, y_train, epochs=50, verbose=0,
              validation_split=0.1)
    _, acc = model.evaluate(X_test, y_test, verbose=0)
    print(f"  {opt:8s}  test accuracy: {acc:.4f}")
```

## Result

An MLP with two hidden layers was successfully trained on the Breast Cancer Wisconsin dataset. The performance of different activation functions (ReLU, tanh, sigmoid) and optimizers (Adam, SGD, RMSprop) was compared, demonstrating consistent accuracy above 95% for this binary classification task.
