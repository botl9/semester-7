---
title: "Design and implement LSTM model with TensorFlow/Keras and check accuracy"
experimentNo: 9
subjectCode: U23CM7L2
---

## Aim

To design and implement an LSTM model for binary sentiment classification on the IMDB movie review dataset using TensorFlow/Keras.

## Introduction

Long Short-Term Memory (LSTM) networks are a type of RNN designed to capture long-range dependencies in sequential data. They address the vanishing gradient problem through a gating mechanism:

$$ \mathbf{f}_t = \sigma(\mathbf{W}_f \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_f) \quad \text{(forget gate)} $$
$$ \mathbf{i}_t = \sigma(\mathbf{W}_i \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_i) \quad \text{(input gate)} $$
$$ \mathbf{o}_t = \sigma(\mathbf{W}_o \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_o) \quad \text{(output gate)} $$

The cell state $\mathbf{c}_t$ is updated as:

$$ \mathbf{c}_t = \mathbf{f}_t \odot \mathbf{c}_{t-1} + \mathbf{i}_t \odot \tanh(\mathbf{W}_c \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_c) $$

## Algorithm

1. Load the IMDB dataset from `tf.keras.datasets.imdb` with the top 10,000 most frequent words.
2. Pad each review to a fixed length of 500 tokens using `pad_sequences`.
3. Build a Sequential model with an Embedding layer (10000 vocab, 128 output dim), an LSTM layer (128 units), and a Dense output layer (1 unit, sigmoid).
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
from tensorflow.keras.layers import Embedding, LSTM, Dense

NUM_WORDS = 10000
MAXLEN = 500

(x_train, y_train), (x_test, y_test) = imdb.load_data(num_words=NUM_WORDS)

x_train = pad_sequences(x_train, maxlen=MAXLEN)
x_test = pad_sequences(x_test, maxlen=MAXLEN)

model = Sequential([
    Embedding(NUM_WORDS, 128),
    LSTM(128),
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

An LSTM model was implemented for binary sentiment classification on the IMDB dataset. The model used an embedding layer followed by an LSTM layer and achieved a strong test accuracy, demonstrating the effectiveness of LSTM networks for capturing sequential dependencies in text classification tasks.
