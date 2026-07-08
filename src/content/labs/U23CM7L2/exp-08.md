---
title: "Design and implement a simple RNN model with TensorFlow/Keras and check accuracy"
experimentNo: 8
subjectCode: U23CM7L2
---

## Aim

To design and implement a Simple RNN model for binary sentiment classification on the IMDB movie review dataset using TensorFlow/Keras.

## Introduction

A Recurrent Neural Network (RNN) processes sequential data by maintaining a hidden state that is updated at each time step. For an input sequence $\mathbf{x}_1, \mathbf{x}_2, \ldots, \mathbf{x}_T$, the RNN computes:

$$ \mathbf{h}_t = \tanh(\mathbf{W}_{xh} \mathbf{x}_t + \mathbf{W}_{hh} \mathbf{h}_{t-1} + \mathbf{b}_h) $$

The final hidden state $\mathbf{h}_T$ captures information from the entire sequence and is passed to a dense layer for classification.

RNNs are well-suited for text classification, time series prediction, and other sequential tasks.

## Algorithm

1. Load the IMDB dataset from `tf.keras.datasets.imdb` with the top 10,000 most frequent words.
2. Pad each review to a fixed length of 500 tokens using `pad_sequences`.
3. Build a Sequential model with an Embedding layer (10000 vocab, 128 output dim), a SimpleRNN layer (128 units), and a Dense output layer (1 unit, sigmoid).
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
from tensorflow.keras.layers import Embedding, SimpleRNN, Dense

NUM_WORDS = 10000
MAXLEN = 500

(x_train, y_train), (x_test, y_test) = imdb.load_data(num_words=NUM_WORDS)

x_train = pad_sequences(x_train, maxlen=MAXLEN)
x_test = pad_sequences(x_test, maxlen=MAXLEN)

model = Sequential([
    Embedding(NUM_WORDS, 128),
    SimpleRNN(128),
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

A Simple RNN model was implemented for binary sentiment classification on the IMDB dataset. The model used an embedding layer followed by a SimpleRNN layer and achieved a reasonable test accuracy, demonstrating the effectiveness of recurrent neural networks for sequence-based text classification tasks.
