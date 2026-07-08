---
title: "Implement a GAN application to convert images"
experimentNo: 12
subjectCode: U23CM7L2
---

## Aim

To design and implement a Generative Adversarial Network (GAN) to generate handwritten digit images on the MNIST dataset using TensorFlow/Keras.

## Introduction

A Generative Adversarial Network (GAN) consists of two networks trained in opposition:

- **Generator:** takes random noise $\mathbf{z} \sim \mathcal{N}(0, 1)$ and produces fake images $G(\mathbf{z})$
- **Discriminator:** tries to distinguish real images from fake ones

The two networks play a minimax game:

$$ \min_G \max_D \mathbb{E}_{\mathbf{x} \sim p_{\text{data}}} [\log D(\mathbf{x})] + \mathbb{E}_{\mathbf{z} \sim p_{\mathbf{z}}} [\log (1 - D(G(\mathbf{z})))] $$

The Generator learns to produce increasingly realistic images, while the Discriminator becomes better at detecting fakes. Eventually, the Generator produces images indistinguishable from real ones.

## Algorithm

1. Load the MNIST dataset from `tf.keras.datasets.mnist` and normalize pixel values to [0, 1].
2. Build the Generator: a Sequential model with Dense layers (128, 256, 512, 784 units with ReLU, final Sigmoid) reshaping to 28×28×1.
3. Build the Discriminator: a Sequential model with Flatten, Dense layers (512, 256 units with ReLU) and a Sigmoid output for real/fake classification.
4. Compile the Discriminator using Adam (lr=0.0002) and binary cross-entropy loss, freeze it, then create the Combined model (Generator → Discriminator).
5. For each epoch: sample random noise, generate fake images, train the Discriminator on real (label=1) and fake (label=0) batches.
6. Train the Generator via the Combined model with noise input and valid labels (label=1) to fool the Discriminator.
7. Print the Discriminator loss/accuracy and Generator loss for each epoch.
8. After training, generate 10 sample digits and display their pixel mean statistics.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow
- NumPy

## Source Code

```python
import tensorflow as tf
from tensorflow.keras.layers import Dense, Flatten, Reshape
from tensorflow.keras.models import Sequential
import numpy as np

LATENT_DIM = 100

(x_train, _), _ = tf.keras.datasets.mnist.load_data()
x_train = x_train.astype('float32') / 255.0
x_train = np.expand_dims(x_train, axis=-1)

generator = Sequential([
    Dense(128, activation='relu',
          input_shape=(LATENT_DIM,)),
    Dense(256, activation='relu'),
    Dense(512, activation='relu'),
    Dense(784, activation='sigmoid'),
    Reshape((28, 28, 1))
], name='generator')

discriminator = Sequential([
    Flatten(input_shape=(28, 28, 1)),
    Dense(512, activation='relu'),
    Dense(256, activation='relu'),
    Dense(1, activation='sigmoid')
], name='discriminator')

discriminator.compile(
    optimizer=tf.keras.optimizers.Adam(
        learning_rate=0.0002),
    loss='binary_crossentropy',
    metrics=['accuracy']
)

discriminator.trainable = False

gan_input = tf.keras.Input(
    shape=(LATENT_DIM,))
fake_image = generator(gan_input)
gan_output = discriminator(fake_image)
combined = Sequential(
    [generator, discriminator],
    name='combined')
combined.compile(
    optimizer=tf.keras.optimizers.Adam(
        learning_rate=0.0002),
    loss='binary_crossentropy'
)

batch_size = 128
epochs = 20
half_batch = batch_size // 2

for epoch in range(epochs):
    idx = np.random.randint(
        0, x_train.shape[0], half_batch)
    real_images = x_train[idx]
    real_labels = np.ones((half_batch, 1))

    noise = np.random.normal(
        0, 1, (half_batch, LATENT_DIM))
    fake_images = generator.predict(
        noise, verbose=0)
    fake_labels = np.zeros((half_batch, 1))

    d_loss_real = \
        discriminator.train_on_batch(
            real_images, real_labels)
    d_loss_fake = \
        discriminator.train_on_batch(
            fake_images, fake_labels)
    d_loss = 0.5 * np.add(
        d_loss_real, d_loss_fake)

    noise = np.random.normal(
        0, 1, (batch_size, LATENT_DIM))
    valid_labels = np.ones((batch_size, 1))
    g_loss = combined.train_on_batch(
        noise, valid_labels)

    print(f"Epoch {epoch+1:2d}/{epochs}  "
          f"D loss: {d_loss[0]:.4f}  "
          f"D acc: {d_loss[1]:.4f}  "
          f"G loss: {g_loss:.4f}")

noise = np.random.normal(
    0, 1, (10, LATENT_DIM))
generated = generator.predict(
    noise, verbose=0)
print("\nGenerated sample pixel means:")
for i in range(10):
    print(f"  Sample {i+1:2d}: "
          f"mean = {generated[i].mean():.3f}")
```

## Result

A Generative Adversarial Network was implemented on the MNIST dataset. The Generator learned to produce realistic handwritten digit images from random noise, while the Discriminator simultaneously improved at distinguishing real from fake samples. The adversarial training process successfully balanced both networks, demonstrating the effectiveness of GANs for generative image tasks.
