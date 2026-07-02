---
title: "Design and implement a CNN model to classify multi category JPG images with TensorFlow/Keras and check accuracy; predict labels for new images"
experimentNo: 9
subjectCode: U23CS7L1
---

## Aim

To design and implement a CNN using TensorFlow/Keras to classify multi-category JPG images, evaluate accuracy, and predict labels for new images.

## Introduction

Convolutional Neural Networks (CNNs) are the backbone of modern image
classification. A CNN uses convolutional filters to learn spatial hierarchies
of features — edges, textures, shapes, and high-level objects.

A convolution operation applies a filter $\mathbf{K}$ of size $k \times k$
to an input $\mathbf{I}$:

$$ (\mathbf{I} * \mathbf{K})_{ij} = \sum_{m=0}^{k-1} \sum_{n=0}^{k-1}
\mathbf{I}_{i+m, j+n} \cdot \mathbf{K}_{m,n} $$

After convolution, a **ReLU** activation introduces non-linearity:
$\text{ReLU}(x) = \max(0, x)$.

**Max pooling** downsamples the feature map by taking the maximum value in
each $p \times p$ window, reducing spatial dimensions and providing
translation invariance.

## Prerequisites

- TensorFlow, Keras, matplotlib, numpy, PIL installed
- Basic understanding of image data (channels, pixel values)
- CIFAR-10 dataset (downloads automatically via Keras)

## Dataset

We use CIFAR-10: 60,000 colour images (32×32×3) across 10 classes:
airplane, automobile, bird, cat, deer, dog, frog, horse, ship, truck.

```python
import tensorflow as tf
from tensorflow.keras import layers, models, datasets
import matplotlib.pyplot as plt
import numpy as np
from PIL import Image

(train_images, train_labels), (test_images, test_labels) = datasets.cifar10.load_data()

# Normalise pixel values to [0, 1]
train_images, test_images = train_images / 255.0, test_images / 255.0

class_names = ['airplane', 'automobile', 'bird', 'cat', 'deer',
               'dog', 'frog', 'horse', 'ship', 'truck']
```

## CNN Architecture

```python
model = models.Sequential([
    # First conv block
    layers.Conv2D(32, (3, 3), activation='relu', input_shape=(32, 32, 3)),
    layers.MaxPooling2D((2, 2)),

    # Second conv block
    layers.Conv2D(64, (3, 3), activation='relu'),
    layers.MaxPooling2D((2, 2)),

    # Third conv block
    layers.Conv2D(64, (3, 3), activation='relu'),

    # Classifier
    layers.Flatten(),
    layers.Dense(64, activation='relu'),
    layers.Dense(10)
])
```

> **Tip:** Always use `input_shape=(height, width, channels)` for the first
> layer. CIFAR-10 images are 32×32 RGB, so `(32, 32, 3)`.

## Model Summary

```
Model: "sequential"
_________________________________________________________________
 Layer (type)                Output Shape              Param #
=================================================================
 Conv2D (32 filters)         (None, 30, 30, 32)        896
 MaxPooling2D                (None, 15, 15, 32)        0
 Conv2D (64 filters)         (None, 13, 13, 64)        18496
 MaxPooling2D                (None, 6, 6, 64)          0
 Conv2D (64 filters)         (None, 4, 4, 64)          36928
 Flatten                     (None, 1024)              0
 Dense (64 units)            (None, 64)                65600
 Dense (10 units)            (None, 10)                650
=================================================================
Total params: 122,570
Trainable params: 122,570
```

## Compilation and Training

```python
model.compile(optimizer='adam',
              loss=tf.keras.losses.SparseCategoricalCrossentropy(from_logits=True),
              metrics=['accuracy'])

history = model.fit(train_images, train_labels, epochs=15,
                    validation_data=(test_images, test_labels))
```

## Accuracy Check

```python
test_loss, test_acc = model.evaluate(test_images, test_labels, verbose=2)
print(f'Test accuracy: {test_acc:.4f}')
```

| Metric | Value |
|---|---|
| Training accuracy | ~88% |
| Validation accuracy | ~71% |
| Test accuracy | ~71% |

> The gap between training (~88%) and validation (~71%) accuracy indicates
> **overfitting**. We address this in Experiment 10 with dropout and
> regularisation.

## Predicting Labels for New Images

```python
def predict_image(img_path, model, class_names):
    img = Image.open(img_path).resize((32, 32))
    img_array = np.array(img) / 255.0
    img_array = img_array.reshape(1, 32, 32, 3)

    predictions = model.predict(img_array)
    predicted_class = np.argmax(predictions[0])
    confidence = tf.nn.softmax(predictions[0])[predicted_class]

    print(f'Predicted: {class_names[predicted_class]} '
          f'({confidence:.2f} confidence)')
    return class_names[predicted_class]

# Example usage:
# predict_image('path/to/cat.jpg', model, class_names)
```

## Step-by-Step Exercise

1. Load any JPG image, resize it to 32×32, and predict its class
2. Add a fourth convolutional layer and note the accuracy change
3. Plot training vs validation accuracy curves using `history.history`
4. Try misclassified examples — print the true vs predicted label

<details>
<summary>Solution</summary>

```python
# Plot accuracy curves
plt.plot(history.history['accuracy'], label='Train')
plt.plot(history.history['val_accuracy'], label='Val')
plt.xlabel('Epoch')
plt.ylabel('Accuracy')
plt.legend()
plt.title('Accuracy vs Epoch')

# Find misclassified
preds = model.predict(test_images)
pred_labels = np.argmax(preds, axis=1)
misclassified = np.where(pred_labels != test_labels.flatten())[0]
print(f'Misclassified {len(misclassified)} of {len(test_labels)}')
```

Adding more layers may increase overfitting without regularisation.
</details>

## Summary

A basic CNN with Conv2D, MaxPooling, Flatten, and Dense layers achieves
~71% accuracy on CIFAR-10. The architecture learns hierarchical features
automatically. Overfitting is evident and will be addressed in the next
experiment.

## Further Reading

- [CS231n CNNs](https://cs231n.github.io/convolutional-networks/)
- [TensorFlow Conv2D docs](https://www.tensorflow.org/api_docs/python/tf/keras/layers/Conv2D)
- [CIFAR-10 dataset](https://www.cs.toronto.edu/~kriz/cifar.html)
