---
title: "Design and implement a CNN model to classify multi category TIFF images with TensorFlow/Keras and check the accuracy; detect overfit/underfit and apply regularization, dropout etc"
experimentNo: 6
subjectCode: U23CS7L1
---

## Aim

To design and implement CNN models on the MNIST dataset to demonstrate overfitting, underfitting, and how regularization techniques (BatchNormalization, Dropout, data augmentation) fix overfitting.

## Introduction

**Overfitting** occurs when a model learns the training data too well, including noise, resulting in poor generalization. **Underfitting** occurs when a model is too simple to capture the underlying patterns in the data.

Regularization techniques help prevent overfitting:
- **Dropout:** randomly drops a fraction of neurons during training
- **BatchNormalization:** normalizes layer outputs to stabilize training
- **Data augmentation:** creates varied training examples through random transformations

## Algorithm

1. Load the MNIST dataset using `tf.keras.datasets.mnist.load_data()` (10 digit classes, 28×28 grayscale images).
2. Reshape images to 28×28×1, normalize pixel values to [0, 1], and one-hot encode labels.
3. **6a (Overfit):** Build a deep CNN with 3 convolutional layers (128, 256, 512 filters) and a dense layer with no regularization. Train for 5 epochs.
4. **6b (Underfit):** Build a shallow CNN with a single 8-filter convolutional layer and global average pooling. Train for 5 epochs.
5. **6c (Fixed):** Build the same deep CNN as 6a but add BatchNormalization, Dropout, and data augmentation. Train for 5 epochs.
6. Compare the three approaches to understand overfitting, underfitting, and regularization.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow

## Source Code

### 6a. CNN Overfitting Demonstration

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
    tf.keras.layers.Conv2D(128, 3,
        activation='relu',
        input_shape=(28, 28, 1)),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(256, 3,
        activation='relu'),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Conv2D(512, 3,
        activation='relu'),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(256,
        activation='relu'),
    tf.keras.layers.Dense(NUM_CLASSES,
        activation='softmax')
], name='Overfit')
model.compile(optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy'])

model.fit(x_train, y_train, epochs=5,
    batch_size=32,
    validation_data=(x_test, y_test),
    verbose=1)

_, acc = model.evaluate(
    x_test, y_test, verbose=0)
print(f"test accuracy: {acc:.4f}")
```

### 6b. CNN Underfitting Demonstration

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
    tf.keras.layers.Conv2D(8, 3,
        activation='relu',
        input_shape=(28, 28, 1)),
    tf.keras.layers.GlobalAveragePooling2D(),
    tf.keras.layers.Dense(NUM_CLASSES,
        activation='softmax')
], name='Underfit')
model.compile(optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy'])

model.fit(x_train, y_train, epochs=5,
    batch_size=32,
    validation_data=(x_test, y_test),
    verbose=1)

_, acc = model.evaluate(
    x_test, y_test, verbose=0)
print(f"test accuracy: {acc:.4f}")
```

### 6c. Regularization to Fix Overfitting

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

data_aug = tf.keras.Sequential([
    tf.keras.layers.RandomRotation(0.1),
    tf.keras.layers.RandomZoom(0.1),
])

model = tf.keras.Sequential([
    data_aug,
    tf.keras.layers.Conv2D(128, 3,
        activation='relu',
        input_shape=(28, 28, 1)),
    tf.keras.layers.BatchNormalization(),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Dropout(0.25),
    tf.keras.layers.Conv2D(256, 3,
        activation='relu'),
    tf.keras.layers.BatchNormalization(),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Dropout(0.25),
    tf.keras.layers.Conv2D(512, 3,
        activation='relu'),
    tf.keras.layers.BatchNormalization(),
    tf.keras.layers.MaxPooling2D(),
    tf.keras.layers.Dropout(0.25),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(256,
        activation='relu'),
    tf.keras.layers.Dropout(0.5),
    tf.keras.layers.Dense(NUM_CLASSES,
        activation='softmax')
], name='Fixed')
model.compile(optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy'])

model.fit(x_train, y_train, epochs=5,
    batch_size=32,
    validation_data=(x_test, y_test),
    verbose=1)

_, acc = model.evaluate(
    x_test, y_test, verbose=0)
print(f"test accuracy: {acc:.4f}")
```

## Result

The deep CNN without any regularization achieved high training accuracy but significantly lower validation accuracy, confirming overfitting. The shallow CNN with only 8 filters performed poorly on both sets, confirming underfitting. The fixed CNN with BatchNormalization, Dropout, and data augmentation achieved balanced training and validation performance, resulting in a well-generalized model.
