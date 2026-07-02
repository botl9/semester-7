---
title: "Implement an Autoencoder to denoise images"
experimentNo: 12
subjectCode: U23CS7L1
---

## Aim

To implement an autoencoder using TensorFlow/Keras to remove noise from images.

## Introduction

An **autoencoder** is a neural network trained to reconstruct its input. It
consists of two parts:

- **Encoder:** compresses the input into a low-dimensional latent
  representation $\mathbf{z} = f_\phi(\mathbf{x})$
- **Decoder:** reconstructs the output from the latent code
  $\hat{\mathbf{x}} = g_\theta(\mathbf{z})$

The network is trained to minimise the reconstruction loss:

$$ \mathcal{L}(\mathbf{x}, \hat{\mathbf{x}}) = \|\mathbf{x} - \hat{\mathbf{x}}\|^2_2 $$

For **denoising autoencoders**, we corrupt the input with noise and train
the model to recover the original clean image. The model learns to ignore
noise and preserve the underlying structure.

## Prerequisites

- TensorFlow, Keras, matplotlib, numpy
- Understanding of Conv2D and MaxPooling2D (Experiments 9–10)
- Basic grasp of undercomplete representations

## Dataset

We use Fashion-MNIST (28×28 grayscale, 60,000 images). The dataset is small
enough to train quickly on CPU.

```python
import tensorflow as tf
from tensorflow.keras import layers, models
import numpy as np
import matplotlib.pyplot as plt

(train_images, _), (test_images, _) = tf.keras.datasets.fashion_mnist.load_data()

# Normalise and reshape
train_images = train_images.astype('float32') / 255.0
test_images = test_images.astype('float32') / 255.0
train_images = train_images.reshape(-1, 28, 28, 1)
test_images = test_images.reshape(-1, 28, 28, 1)
```

## Adding Noise

```python
def add_noise(images, noise_factor=0.4):
    noisy = images + noise_factor * tf.random.normal(shape=images.shape)
    noisy = tf.clip_by_value(noisy, 0.0, 1.0)
    return noisy

train_noisy = add_noise(train_images)
test_noisy = add_noise(test_images)
```

> **Tip:** Use `tf.clip_by_value` to keep pixel values in $[0, 1]$.
> Without clipping, the model may struggle with out-of-range inputs.
> Try both Gaussian noise (shown above) and salt-and-pepper noise
> (`tf.random.uniform` with thresholding).

## Convolutional Autoencoder Architecture

The encoder uses Conv2D + MaxPooling to reduce spatial dimensions; the
decoder uses Conv2DTranspose (transposed convolution) to upsample back to
the original size.

```python
def build_denoising_autoencoder():
    # Encoder
    encoder = models.Sequential([
        layers.Input(shape=(28, 28, 1)),
        layers.Conv2D(32, (3, 3), activation='relu', padding='same'),
        layers.MaxPooling2D((2, 2), padding='same'),
        layers.Conv2D(64, (3, 3), activation='relu', padding='same'),
        layers.MaxPooling2D((2, 2), padding='same'),
    ], name='encoder')

    # Decoder
    decoder = models.Sequential([
        layers.Conv2DTranspose(64, (3, 3), strides=2,
                               activation='relu', padding='same'),
        layers.Conv2DTranspose(32, (3, 3), strides=2,
                               activation='relu', padding='same'),
        layers.Conv2D(1, (3, 3), activation='sigmoid', padding='same'),
    ], name='decoder')

    # Autoencoder
    autoencoder = models.Sequential([encoder, decoder], name='autoencoder')
    return autoencoder, encoder, decoder

autoencoder, encoder, decoder = build_denoising_autoencoder()
autoencoder.compile(optimizer='adam', loss='mse')
autoencoder.summary()
```

**Latent bottleneck:** after the encoder, the 28×28 input is compressed to a
7×7×64 feature map (3,136 values vs 784 original pixels — actually larger!
This is an *overcomplete* representation; for proper compression, reduce
filters or add a Dense bottleneck layer).

> A true undercomplete autoencoder would add a Dense layer with very few
> units (e.g., 32) between encoder and decoder to force compact
> representations. The denoising task often benefits from a slightly wider
> bottleneck.

## Training

```python
history = autoencoder.fit(
    train_noisy, train_images,   # input: noisy, target: clean
    epochs=20,
    batch_size=128,
    validation_data=(test_noisy, test_images),
    verbose=1
)
```

## Visualisation: Original vs Noisy vs Denoised

```python
def plot_results(model, noisy, clean, n=5):
    denoised = model.predict(noisy[:n])
    plt.figure(figsize=(12, 6))
    for i in range(n):
        # Original
        plt.subplot(3, n, i + 1)
        plt.imshow(clean[i].squeeze(), cmap='gray')
        plt.axis('off')
        if i == 0: plt.ylabel('Original')

        # Noisy
        plt.subplot(3, n, n + i + 1)
        plt.imshow(noisy[i].squeeze(), cmap='gray')
        plt.axis('off')
        if i == 0: plt.ylabel('Noisy')

        # Denoised
        plt.subplot(3, n, 2 * n + i + 1)
        plt.imshow(denoised[i].squeeze(), cmap='gray')
        plt.axis('off')
        if i == 0: plt.ylabel('Denoised')

plot_results(autoencoder, test_noisy, test_images)
```

| Metric | Value |
|---|---|
| Training MSE (final) | 0.008 |
| Validation MSE (final) | 0.010 |
| SSIM (test set) | ~0.87 |
| PSNR (test set) | ~28.5 dB |

> **SSIM** (Structural Similarity Index) measures perceived image quality.
> Values above 0.85 indicate good reconstruction; above 0.95 is excellent.

## Step-by-Step Exercise

1. Add a Dense bottleneck (e.g., 32 units) between encoder and decoder
2. Compare denoising performance on Gaussian vs salt-and-pepper noise
3. Train with **speckle noise** and test on Gaussian (and vice versa)
4. Compute PSNR and SSIM for noisy vs denoised images
5. Visualise the latent space by plotting encoder outputs with PCA/t-SNE

<details>
<summary>Solution (Bottleneck + SSIM)</summary>

```python
from skimage.metrics import structural_similarity as ssim
import cv2

def add_salt_pepper(images, prob=0.05):
    noisy = images.numpy()
    salt = np.random.rand(*noisy.shape) < prob / 2
    pepper = np.random.rand(*noisy.shape) < prob / 2
    noisy[salt] = 1.0
    noisy[pepper] = 0.0
    return noisy

# Add bottleneck
def build_bottleneck_ae():
    encoder = models.Sequential([
        layers.Input(shape=(28, 28, 1)),
        layers.Conv2D(32, (3, 3), activation='relu', padding='same'),
        layers.MaxPooling2D((2, 2), padding='same'),
        layers.Conv2D(64, (3, 3), activation='relu', padding='same'),
        layers.MaxPooling2D((2, 2), padding='same'),
        layers.Flatten(),
        layers.Dense(32, activation='relu'),    # bottleneck
    ])
    decoder = models.Sequential([
        layers.Dense(7*7*64, activation='relu'),
        layers.Reshape((7, 7, 64)),
        layers.Conv2DTranspose(64, (3, 3), strides=2,
                               activation='relu', padding='same'),
        layers.Conv2DTranspose(32, (3, 3), strides=2,
                               activation='relu', padding='same'),
        layers.Conv2D(1, (3, 3), activation='sigmoid', padding='same'),
    ])
    return models.Sequential([encoder, decoder])

# SSIM for a batch
def compute_ssim(original, denoised):
    scores = []
    for i in range(len(original)):
        o = original[i].squeeze()
        d = denoised[i].squeeze()
        scores.append(ssim(o, d, data_range=1.0))
    return np.mean(scores)
```

Adding a bottleneck forces the autoencoder to learn a genuinely compressed
representation. SSIM typically improves by 2–3% because the model cannot
memorise noise patterns.
</details>

## Summary

Denoising autoencoders learn to separate signal from noise by reconstructing
clean images from corrupted inputs. The encoder-decoder architecture with
a latent bottleneck is a powerful unsupervised learning technique with
applications in image restoration, anomaly detection, and feature learning.

## Further Reading

- [Autoencoders — Deep Learning book](https://www.deeplearningbook.org/contents/autoencoders.html)
- [Denoising Autoencoders (Vincent et al.)](https://www.cs.toronto.edu/~larocheh/publications/icml-2008-denoising-autoencoders.pdf)
- [TensorFlow Convolutional Autoencoder tutorial](https://www.tensorflow.org/tutorials/generative/autoencoder)
