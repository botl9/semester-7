---
title: "Implement a GAN application to convert images"
experimentNo: 13
subjectCode: U23CS7L1
---

## Aim

To implement a Generative Adversarial Network using TensorFlow/Keras to generate or transform images.

## Introduction

Generative Adversarial Networks (GANs), introduced by Ian Goodfellow in 2014,
pit two neural networks against each other:

- **Generator** $G$: takes random noise $\mathbf{z} \sim p_z$ and produces
  fake images $G(\mathbf{z})$
- ** discriminator** $D$: tries to distinguish real images $\mathbf{x}$ from
  fake images $G(\mathbf{z})$

The two networks play a minimax game:

$$ \min_G \max_D V(D, G) = \mathbb{E}_{\mathbf{x} \sim p_{\text{data}}}
[\log D(\mathbf{x})] + \mathbb{E}_{\mathbf{z} \sim p_z}
[\log (1 - D(G(\mathbf{z})))] $$

$D$ maximises this objective (correctly classify real vs fake), while $G$
minimises it (fool $D$ into classifying fakes as real). At equilibrium,
$G$ generates images indistinguishable from the real data distribution.

## Prerequisites

- TensorFlow, Keras, matplotlib, numpy
- Understanding of CNNs (Experiments 9–11)
- Basic probability and gradient descent concepts

## Dataset

We use MNIST (28×28 grayscale handwritten digits, 60,000 images) to train a
DCGAN (Deep Convolutional GAN).

```python
import tensorflow as tf
from tensorflow.keras import layers
import numpy as np
import matplotlib.pyplot as plt

(train_images, _), (_, _) = tf.keras.datasets.mnist.load_data()
train_images = train_images.astype('float32') / 127.5 - 1.0  # scale to [-1, 1]
train_images = train_images.reshape(-1, 28, 28, 1)
BUFFER_SIZE = 60000
BATCH_SIZE = 256
train_dataset = tf.data.Dataset.from_tensor_slices(train_images) \
    .shuffle(BUFFER_SIZE).batch(BATCH_SIZE)
```

> **Important:** GANs typically use $\tanh$ in the generator output, so
> pixel values are scaled to $[-1, 1]$ instead of $[0, 1]$.

## Discriminator

The discriminator is a binary classifier CNN. It takes a 28×28 image and
outputs a single scalar (real = close to 1, fake = close to 0).

```python
def make_discriminator():
    model = tf.keras.Sequential([
        layers.Input(shape=(28, 28, 1)),
        layers.Conv2D(64, (5, 5), strides=(2, 2), padding='same'),
        layers.LeakyReLU(alpha=0.2),
        layers.Dropout(0.3),
        layers.Conv2D(128, (5, 5), strides=(2, 2), padding='same'),
        layers.LeakyReLU(alpha=0.2),
        layers.Dropout(0.3),
        layers.Flatten(),
        layers.Dense(1),
    ], name='discriminator')
    return model

discriminator = make_discriminator()
```

## Generator

The generator takes random noise (100-dim vector) and upsamples it to a
28×28 image using transposed convolutions.

```python
def make_generator():
    model = tf.keras.Sequential([
        layers.Input(shape=(100,)),
        layers.Dense(7 * 7 * 256),
        layers.Reshape((7, 7, 256)),

        layers.Conv2DTranspose(128, (5, 5), strides=(1, 1),
                               padding='same'),
        layers.BatchNormalization(),
        layers.LeakyReLU(alpha=0.2),

        layers.Conv2DTranspose(64, (5, 5), strides=(2, 2),
                               padding='same'),
        layers.BatchNormalization(),
        layers.LeakyReLU(alpha=0.2),

        layers.Conv2DTranspose(1, (5, 5), strides=(2, 2),
                               padding='same', activation='tanh'),
    ], name='generator')

    return model

generator = make_generator()
```

## Loss Function and Optimisers

```python
cross_entropy = tf.keras.losses.BinaryCrossentropy(from_logits=True)

def discriminator_loss(real_output, fake_output):
    real_loss = cross_entropy(tf.ones_like(real_output), real_output)
    fake_loss = cross_entropy(tf.zeros_like(fake_output), fake_output)
    return real_loss + fake_loss

def generator_loss(fake_output):
    return cross_entropy(tf.ones_like(fake_output), fake_output)

generator_optimizer = tf.keras.optimizers.Adam(learning_rate=0.0002, beta_1=0.5)
discriminator_optimizer = tf.keras.optimizers.Adam(learning_rate=0.0002, beta_1=0.5)
```

> **Tip:** GAN training is famously unstable. Use Adam with $\beta_1 = 0.5$
> (lower momentum) instead of the default 0.9. LeakyReLU ($\alpha = 0.2$)
> in both networks also helps.

## Training Loop

```python
EPOCHS = 50
noise_dim = 100
num_examples_to_generate = 16
seed = tf.random.normal([num_examples_to_generate, noise_dim])

@tf.function
def train_step(images):
    noise = tf.random.normal([BATCH_SIZE, noise_dim])

    with tf.GradientTape() as gen_tape, tf.GradientTape() as disc_tape:
        generated_images = generator(noise, training=True)

        real_output = discriminator(images, training=True)
        fake_output = discriminator(generated_images, training=True)

        gen_loss = generator_loss(fake_output)
        disc_loss = discriminator_loss(real_output, fake_output)

    gradients_of_generator = gen_tape.gradient(
        gen_loss, generator.trainable_variables)
    gradients_of_discriminator = disc_tape.gradient(
        disc_loss, discriminator.trainable_variables)

    generator_optimizer.apply_gradients(
        zip(gradients_of_generator, generator.trainable_variables))
    discriminator_optimizer.apply_gradients(
        zip(gradients_of_discriminator, discriminator.trainable_variables))

def train(dataset, epochs):
    for epoch in range(epochs):
        for image_batch in dataset:
            train_step(image_batch)
        if (epoch + 1) % 5 == 0:
            generate_and_save_images(generator, epoch + 1, seed)
            print(f'Epoch {epoch + 1} completed')

train(train_dataset, EPOCHS)
```

## Visualising Generated Images

```python
def generate_and_save_images(model, epoch, test_input):
    predictions = model(test_input, training=False)
    plt.figure(figsize=(6, 6))
    for i in range(predictions.shape[0]):
        plt.subplot(4, 4, i + 1)
        plt.imshow(predictions[i, :, :, 0] * 0.5 + 0.5, cmap='gray')
        plt.axis('off')
    plt.savefig(f'gan_epoch_{epoch:03d}.png')
    plt.show()
```

| Epoch | Sample Quality | Discriminator Loss | Generator Loss |
|---|---|---|---|
| 1 | Random noise | ~1.4 | ~0.7 |
| 5 | Blob shapes | ~1.1 | ~1.2 |
| 10 | Rough digit outlines | ~1.0 | ~1.5 |
| 25 | Recognisable digits | ~0.9 | ~1.8 |
| 50 | Sharp digit images | ~0.8 | ~2.1 |

> As the generator improves, the discriminator loss stays moderate and the
> generator loss increases — this is normal. The key is that generated
> images become visually realistic even as losses may not converge to zero.

## Step-by-Step Exercise

1. Train the DCGAN for 100 epochs and save images every 10 epochs
2. Modify the generator to produce 64×64 colour images (use CelebA dataset)
3. Implement a conditional GAN (cGAN) that takes digit label as input
4. Experiment with different latent dimensions (50, 100, 200) and compare
   sample diversity
5. Implement **Wasserstein GAN (WGAN)** with gradient penalty

<details>
<summary>Solution (cGAN — conditional GAN)</summary>

```python
def make_cgan_generator():
    noise_input = layers.Input(shape=(100,))
    label_input = layers.Input(shape=(1,))

    label_embedding = layers.Embedding(10, 50)(label_input)
    label_embedding = layers.Flatten()(label_embedding)

    combined = layers.Concatenate()([noise_input, label_embedding])
    x = layers.Dense(7*7*256)(combined)
    x = layers.Reshape((7, 7, 256))(x)
    # ... same transposed conv layers as DCGAN
    return tf.keras.Model([noise_input, label_input], x)

# For cGAN, the discriminator also takes the label as input.
# This allows generating a specific digit on demand.
```

WGAN replaces the binary cross-entropy loss with the Wasserstein distance
and clips weights (or uses gradient penalty). Training is more stable and
mode collapse is reduced.
</details>

## Summary

GANs learn to generate realistic data through adversarial training. The
generator and discriminator improve each other in a competitive game. While
training can be unstable, DCGAN provides a solid foundation for understanding
more advanced GAN variants like cGAN, WGAN, and StyleGAN.

## Further Reading

- [GAN paper (Goodfellow et al.)](https://arxiv.org/abs/1406.2661)
- [DCGAN paper (Radford et al.)](https://arxiv.org/abs/1511.06434)
- [WGAN-GP paper (Gulrajani et al.)](https://arxiv.org/abs/1704.00028)
- [TensorFlow GAN tutorial](https://www.tensorflow.org/tutorials/generative/dcgan)
