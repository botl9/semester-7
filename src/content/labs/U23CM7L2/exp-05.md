---
title: "Design and implement a CNN model to classify multi category JPG images with TensorFlow/Keras and check accuracy; predict labels for new images"
experimentNo: 5
subjectCode: U23CM7L2
---

## Aim

To design and implement a CNN model to classify multi-category JPG images using TensorFlow/Keras and evaluate accuracy with prediction on new images.

## Introduction

Convolutional Neural Networks (CNNs) are designed to process grid-like data (images) by learning spatial hierarchies of features. A CNN typically consists of three types of layers:

- **Convolutional layers:** apply filters that detect features like edges, textures, and shapes
- **Pooling layers:** reduce spatial dimensions while preserving important information
- **Dense layers:** perform high-level classification based on the extracted features

The convolution operation for a filter $\mathbf{K}$ applied to an input $\mathbf{I}$ is:

$$ (\mathbf{I} * \mathbf{K})_{i,j} = \sum_m \sum_n \mathbf{I}_{i+m, j+n} \cdot \mathbf{K}_{m,n} $$

## Algorithm

1. Load the TF Flowers dataset using TensorFlow Datasets (5 categories: daisy, dandelion, roses, sunflowers, tulips).
2. Resize images to 128×128, normalize to [0, 1], convert to NumPy arrays, and one-hot encode labels.
3. Split the data into training (80%) and testing (20%) sets using `train_test_split`.
4. Build a CNN with three convolutional layers (32, 64, 128 filters) each followed by max-pooling, then a softmax output with 5 units. Compile using Adam optimizer and categorical cross-entropy loss.
5. Train the model for 10 epochs with a batch size of 32.
6. Evaluate accuracy on the test set.
7. Predict the label for a new image and display the predicted flower category.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow
- TensorFlow Datasets (`tensorflow-datasets`)
- scikit-learn
- NumPy

## Source Code

```python
import tensorflow as tf
import tensorflow_datasets as tfds
import numpy as np
from sklearn.model_selection import train_test_split

# --- step 1: load tf_flowers dataset ---
IMG_SIZE = 128
NUM_CLASSES = 5
CLASS_NAMES = ['daisy', 'dandelion',
               'roses', 'sunflowers',
               'tulips']

dataset = tfds.load(
    'tf_flowers', as_supervised=True)
train_data = dataset['train']

# --- step 2: resize, normalize, convert to numpy ---
X, y = [], []
for image, label in train_data:
    image = tf.image.resize(
        image, (IMG_SIZE, IMG_SIZE))
    image = tf.cast(
        image, tf.float32) / 255.0
    X.append(image.numpy())
    y.append(label.numpy())
X = np.array(X)
y = np.array(y)

# one-hot encode labels (5 classes)
y = tf.keras.utils.to_categorical(
    y, num_classes=NUM_CLASSES)

# --- step 3: train-test split ---
X_train, X_test, y_train, y_test = \
    train_test_split(
        X, y, test_size=0.2, random_state=42
    )

# --- step 4: build cnn ---
model = tf.keras.Sequential([
    tf.keras.layers.Conv2D(
        32, (3,3), activation='relu',
        input_shape=(IMG_SIZE, IMG_SIZE, 3)),
    tf.keras.layers.MaxPooling2D((2,2)),
    tf.keras.layers.Conv2D(
        64, (3,3), activation='relu'),
    tf.keras.layers.MaxPooling2D((2,2)),
    tf.keras.layers.Conv2D(
        128, (3,3), activation='relu'),
    tf.keras.layers.MaxPooling2D((2,2)),
    tf.keras.layers.Flatten(),
    tf.keras.layers.Dense(
        NUM_CLASSES, activation='softmax')
])

model.compile(
    optimizer='adam',
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

# --- step 5: train ---
model.fit(
    X_train, y_train,
    epochs=10,
    batch_size=32,
    validation_data=(X_test, y_test),
    verbose=1
)

# --- step 6: evaluate ---
_, test_acc = model.evaluate(
    X_test, y_test, verbose=0)
print(f"\ntest accuracy: {test_acc:.4f}")

# --- step 7: predict on a new image ---
preds = model.predict(X_test[:1])
pred_class = CLASS_NAMES[
    np.argmax(preds[0])]
actual_class = CLASS_NAMES[
    np.argmax(y_test[0])]
print(f"predicted: {pred_class:12s}")
print(f"actual:    {actual_class:12s}")
```

## Result

A CNN with three convolutional layers was successfully trained on the TF Flowers dataset. The model classified 5 flower categories (daisy, dandelion, roses, sunflowers, tulips) with good accuracy and correctly predicted labels for new images, demonstrating the effectiveness of CNNs for multi-category image classification tasks.
