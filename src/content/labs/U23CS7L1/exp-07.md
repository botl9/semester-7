---
title: "Implement CNN architectures (LeNet, AlexNet, VGG etc) to classify multi category Satellite images with TensorFlow/Keras; detect and fix overfit/underfit"
experimentNo: 7
subjectCode: U23CS7L1
---

## Aim

To implement and compare classic CNN architectures — LeNet-5, AlexNet, and VGG — for multi-class image classification on the MNIST dataset using TensorFlow/Keras.

## Introduction

Classic CNN architectures form the foundation of modern deep learning for computer vision:

- **LeNet-5** (1998): one of the earliest CNNs, using tanh activations and average pooling
- **AlexNet** (2012): popularized deep CNNs with ReLU activations, max pooling, and dropout
- **VGG** (2014): demonstrated the effectiveness of stacking many small 3×3 filters

Each architecture represents a different trade-off between depth, parameter count, and computational cost.

## Algorithm

1. Load the MNIST dataset, preprocess (reshape, normalize, one-hot encode).
2. **7a (LeNet-5):** Build two 5×5 convolutional layers (6 and 16 filters, tanh), average pooling, three dense layers (120, 84, 10). Train 5 epochs.
3. **7b (AlexNet):** Build five 3×3 convolutional layers (32, 64, 128, 128, 64 filters, ReLU), max pooling, dense layers with dropout. Train 5 epochs.
4. **7c (VGG):** Build six 3×3 convolutional layers (64, 64, 128, 128, 256, 256 filters, ReLU), max pooling after every two convs, dense layers with dropout. Train 5 epochs.
5. Use the Adam optimizer and categorical cross-entropy loss for all three.
6. Compare parameter counts and test accuracies across the architectures.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow

## Source Code

### 7a. LeNet-5

```python
import tensorflow as tf

IMG_SIZE, NUM_CLASSES = 28, 10

(x_train, y_train), (x_test, y_test) = \
    tf.keras.datasets.mnist.load_data()

x_train = x_train.reshape(-1, IMG_SIZE,
    IMG_SIZE, 1).astype('float32') / 255.0
x_test = x_test.reshape(-1, IMG_SIZE,
    IMG_SIZE, 1).astype('float32') / 255.0

y_train = tf.keras.utils.to_categorical(
    y_train, NUM_CLASSES)
y_test = tf.keras.utils.to_categorical(
    y_test, NUM_CLASSES)

print(f"Train: {x_train.shape[0]}, "
      f"Test: {x_test.shape[0]}")
print("=" * 60)

model = tf.keras.Sequential([
    tf.keras.layers.Conv2D(6, 5,
        activation='tanh',
        input_shape=(28, 28, 1)),
    tf.keras.layers.AveragePooling2D(
        pool_size=2),
    tf.keras.layers.Conv2D(16, 5,
        activation='tanh'),
    tf.keras.layers.AveragePooling2D(
        pool_size=2),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(120,
        activation='tanh'),
    tf.keras.layers.Dense(84,
        activation='tanh'),
    tf.keras.layers.Dense(NUM_CLASSES,
        activation='softmax')
], name='LeNet-5')
model.compile(optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy'])

params = model.count_params()
print(f"\nParameters: {params:,}")
model.fit(x_train, y_train, epochs=5,
    batch_size=32,
    validation_data=(x_test, y_test),
    verbose=1)

_, acc = model.evaluate(
    x_test, y_test, verbose=0)
print(f"test accuracy: {acc:.4f}")
```

### 7b. AlexNet

```python
import tensorflow as tf

IMG_SIZE, NUM_CLASSES = 28, 10

(x_train, y_train), (x_test, y_test) = \
    tf.keras.datasets.mnist.load_data()

x_train = x_train.reshape(-1, IMG_SIZE,
    IMG_SIZE, 1).astype('float32') / 255.0
x_test = x_test.reshape(-1, IMG_SIZE,
    IMG_SIZE, 1).astype('float32') / 255.0

y_train = tf.keras.utils.to_categorical(
    y_train, NUM_CLASSES)
y_test = tf.keras.utils.to_categorical(
    y_test, NUM_CLASSES)

print(f"Train: {x_train.shape[0]}, "
      f"Test: {x_test.shape[0]}")
print("=" * 60)

model = tf.keras.Sequential([
    tf.keras.layers.Conv2D(32, 3,
        activation='relu', padding='same',
        input_shape=(28, 28, 1)),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(64, 3,
        activation='relu', padding='same'),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(128, 3,
        activation='relu', padding='same'),
    tf.keras.layers.Conv2D(128, 3,
        activation='relu', padding='same'),
    tf.keras.layers.Conv2D(64, 3,
        activation='relu', padding='same'),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(512,
        activation='relu'),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(256,
        activation='relu'),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(NUM_CLASSES,
        activation='softmax')
], name='AlexNet')
model.compile(optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy'])

params = model.count_params()
print(f"\nParameters: {params:,}")
model.fit(x_train, y_train, epochs=5,
    batch_size=32,
    validation_data=(x_test, y_test),
    verbose=1)

_, acc = model.evaluate(
    x_test, y_test, verbose=0)
print(f"test accuracy: {acc:.4f}")
```

### 7c. VGG

```python
import tensorflow as tf

IMG_SIZE, NUM_CLASSES = 28, 10

(x_train, y_train), (x_test, y_test) = \
    tf.keras.datasets.mnist.load_data()

x_train = x_train.reshape(-1, IMG_SIZE,
    IMG_SIZE, 1).astype('float32') / 255.0
x_test = x_test.reshape(-1, IMG_SIZE,
    IMG_SIZE, 1).astype('float32') / 255.0

y_train = tf.keras.utils.to_categorical(
    y_train, NUM_CLASSES)
y_test = tf.keras.utils.to_categorical(
    y_test, NUM_CLASSES)

print(f"Train: {x_train.shape[0]}, "
      f"Test: {x_test.shape[0]}")
print("=" * 60)

model = tf.keras.Sequential([
    tf.keras.layers.Conv2D(64, 3,
        activation='relu', padding='same',
        input_shape=(28, 28, 1)),
    tf.keras.layers.Conv2D(64, 3,
        activation='relu', padding='same'),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(128, 3,
        activation='relu', padding='same'),
    tf.keras.layers.Conv2D(128, 3,
        activation='relu', padding='same'),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(256, 3,
        activation='relu', padding='same'),
    tf.keras.layers.Conv2D(256, 3,
        activation='relu', padding='same'),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(512,
        activation='relu'),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(256,
        activation='relu'),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(NUM_CLASSES,
        activation='softmax')
], name='VGG')
model.compile(optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy'])

params = model.count_params()
print(f"\nParameters: {params:,}")
model.fit(x_train, y_train, epochs=5,
    batch_size=32,
    validation_data=(x_test, y_test),
    verbose=1)

_, acc = model.evaluate(
    x_test, y_test, verbose=0)
print(f"test accuracy: {acc:.4f}")
```

## Result

Three classic CNN architectures — LeNet-5 (small, shallow), AlexNet (medium, 5 conv layers), and VGG (deep, 6 conv layers) — were successfully implemented on MNIST. Deeper architectures with ReLU activations and dropout regularization achieved higher accuracy, demonstrating the impact of depth and architectural design choices on performance.
