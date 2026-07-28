---
title: "Implement an Autoencoder to denoise images"
experimentNo: 11
subjectCode: U23CS7L1
---

## Aim

To design and implement a denoising autoencoder using convolutional layers on the MNIST dataset to remove Gaussian noise from handwritten digit images.

## Introduction

An **autoencoder** is a neural network trained to reconstruct its input. It consists of two parts:

- **Encoder:** compresses the input into a low-dimensional latent representation $\mathbf{z} = f_\phi(\mathbf{x})$
- **Decoder:** reconstructs the output from the latent code $\hat{\mathbf{x}} = g_\theta(\mathbf{z})$

The network is trained to minimise the reconstruction loss:

$$ \mathcal{L}(\mathbf{x}, \hat{\mathbf{x}}) = \|\mathbf{x} - \hat{\mathbf{x}}\|^2_2 $$

For **denoising autoencoders**, we corrupt the input with noise and train the model to recover the original clean image. The model learns to ignore noise and preserve the underlying structure.

## Algorithm

1. Load the MNIST dataset from `tf.keras.datasets.mnist` and normalize pixel values to [0, 1].
2. Expand dimensions to add a channel axis (28×28×1).
3. Add Gaussian noise (factor 0.5) to the training and test images, then clip values to [0, 1].
4. Build an encoder with two Conv2D layers (32 and 64 filters) each followed by max-pooling, plus a third Conv2D (64) bottleneck.
5. Build a decoder with two UpSampling layers interleaved with Conv2D layers (64 and 32 filters), ending with a Conv2D (1 filter, sigmoid).
6. Compile the autoencoder using Adam optimizer and binary cross-entropy loss.
7. Train the model for 10 epochs with a batch size of 128, using noisy inputs and clean targets.
8. Evaluate the reconstruction loss on the noisy test set and display sample statistics.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow
- NumPy

## Source Code

```python
import tensorflow as tf
from tensorflow.keras.layers import Conv2D, MaxPooling2D, UpSampling2D
from tensorflow.keras.models import Sequential
import numpy as np

(x_train, _), (x_test, _) = tf.keras.datasets.mnist.load_data()

x_train = x_train.astype('float32') / 255.0
x_test = x_test.astype('float32') / 255.0
x_train = np.expand_dims(x_train, axis=-1)
x_test = np.expand_dims(x_test, axis=-1)

noise_factor = 0.5
x_train_noisy = x_train + noise_factor * np.random.normal(size=x_train.shape)
x_test_noisy = x_test + noise_factor * np.random.normal(size=x_test.shape)
x_train_noisy = np.clip(x_train_noisy, 0., 1.)
x_test_noisy = np.clip(x_test_noisy, 0., 1.)

autoencoder = Sequential([
    Conv2D(32, (3,3), activation='relu', padding='same', input_shape=(28,28,1)),
    MaxPooling2D((2,2), padding='same'),
    Conv2D(64, (3,3), activation='relu', padding='same'),
    MaxPooling2D((2,2), padding='same'),
    Conv2D(64, (3,3), activation='relu', padding='same'),
    UpSampling2D((2,2)),
    Conv2D(32, (3,3), activation='relu', padding='same'),
    UpSampling2D((2,2)),
    Conv2D(1, (3,3), activation='sigmoid', padding='same')
])

autoencoder.compile(optimizer='adam', loss='binary_crossentropy')

autoencoder.summary()

autoencoder.fit(x_train_noisy, x_train, epochs=10, batch_size=128,
                validation_data=(x_test_noisy, x_test), verbose=1)

test_loss = autoencoder.evaluate(x_test_noisy, x_test, verbose=0)
print(f"\nTest loss: {test_loss:.4f}")

decoded = autoencoder.predict(x_test_noisy[:10], verbose=0)
print("\nSample reconstruction (noisy -> denoised):")
for i in range(3):
    print(f"  Sample {i+1}: noisy mean={x_test_noisy[i].mean():.3f}, "
          f"denoised mean={decoded[i].mean():.3f}")
```

## Result

A convolutional denoising autoencoder was successfully implemented on the MNIST dataset. The model learned to remove Gaussian noise from handwritten digit images by compressing the input through a bottleneck and reconstructing a clean output, demonstrating the effectiveness of autoencoders for image denoising tasks.
