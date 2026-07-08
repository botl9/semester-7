---
title: "Design and implement GRU model with TensorFlow/Keras and check accuracy"
experimentNo: 10
subjectCode: U23CS7L1
---

## Aim

To design and implement a GRU model for binary sentiment classification on the IMDB movie review dataset using TensorFlow/Keras.

## Introduction

Gated Recurrent Units (GRUs) are a simplified variant of LSTMs that combine the forget and input gates into a single **update gate**. The GRU has two gates:

$$ \mathbf{z}_t = \sigma(\mathbf{W}_z \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t]) \quad \text{(update gate)} $$
$$ \mathbf{r}_t = \sigma(\mathbf{W}_r \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t]) \quad \text{(reset gate)} $$

The hidden state is updated as:

$$ \tilde{\mathbf{h}}_t = \tanh(\mathbf{W} \cdot [\mathbf{r}_t \odot \mathbf{h}_{t-1}, \mathbf{x}_t]) $$
$$ \mathbf{h}_t = (1 - \mathbf{z}_t) \odot \mathbf{h}_{t-1} + \mathbf{z}_t \odot \tilde{\mathbf{h}}_t $$

GRUs have fewer parameters than LSTMs, making them faster to train while achieving comparable performance on many tasks.

## Algorithm

1. Load the IMDB dataset from `tf.keras.datasets.imdb` with the top 10,000 most frequent words.
2. Pad each review to a fixed length of 500 tokens using `pad_sequences`.
3. Build a Sequential model with an Embedding layer (10000 vocab, 128 output dim), a GRU layer (128 units), and a Dense output layer (1 unit, sigmoid).
4. Compile the model using Adam optimizer and binary cross-entropy loss.
5. Train the model for 5 epochs with a batch size of 64 and a validation split of 20%.
6. Evaluate the trained model on the test set and print the test accuracy.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow
- NumPy

## Source Code

```python
import tensorflow as tf
from tensorflow.keras.datasets import imdb
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Embedding, GRU, Dense

NUM_WORDS = 10000
MAXLEN = 500

(x_train, y_train), (x_test, y_test) = imdb.load_data(num_words=NUM_WORDS)

x_train = pad_sequences(x_train, maxlen=MAXLEN)
x_test = pad_sequences(x_test, maxlen=MAXLEN)

model = Sequential([
    Embedding(NUM_WORDS, 128),
    GRU(128),
    Dense(1, activation='sigmoid')
])

model.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy']
)

model.summary()

model.fit(
    x_train, y_train,
    epochs=5,
    batch_size=64,
    validation_split=0.2,
    verbose=1
)

_, test_acc = model.evaluate(x_test, y_test, verbose=0)
print(f"\nTest accuracy: {test_acc:.4f}")
```

## Result

A GRU model was implemented for binary sentiment classification on the IMDB dataset. The model used an embedding layer followed by a GRU layer and achieved a strong test accuracy, demonstrating the effectiveness of gated recurrent units for sequence-based text classification tasks.
