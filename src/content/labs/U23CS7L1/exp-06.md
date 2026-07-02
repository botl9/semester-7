---
title: "Design and implement a simple RNN model with TensorFlow/Keras and check accuracy"
experimentNo: 6
subjectCode: U23CS7L1
---

## Aim

To design and implement a simple Recurrent Neural Network using TensorFlow/Keras for sequence prediction and evaluate its accuracy.

## Introduction

A Recurrent Neural Network (RNN) processes sequential data by maintaining a
hidden state that is updated at each time step:

$$ \mathbf{h}_t = \tanh(\mathbf{W}_{xh} \mathbf{x}_t + \mathbf{W}_{hh} \mathbf{h}_{t-1} + \mathbf{b}_h) $$

$$ \mathbf{y}_t = \mathbf{W}_{hy} \mathbf{h}_t + \mathbf{b}_y $$

The same weight matrices $\mathbf{W}_{xh}$ and $\mathbf{W}_{hh}$ are
reused at every time step — this is **parameter sharing** across time.

## The Vanishing Gradient Problem

When backpropagating through time (BPTT), gradients are multiplied by the
same weight matrix at each step:

$$ \frac{\partial L}{\partial \mathbf{W}} \propto \prod_{k=1}^{T} \frac{\partial \mathbf{h}_k}{\partial \mathbf{h}_{k-1}} $$

If the eigenvalues of $\mathbf{W}_{hh}$ are less than 1, gradients shrink
exponentially — the network cannot learn long-range dependencies.

> **Note:** This is why SimpleRNN is rarely used for sequences longer than
> 20–30 steps. LSTM and GRU were designed to solve this.

## IMDB Sentiment Analysis

We use the IMDB review dataset: 50,000 movie reviews labelled positive or
negative. Each review is encoded as a sequence of word indices.

```python
import tensorflow as tf
from tensorflow.keras.datasets import imdb

vocab_size = 10000
max_length = 200

(X_train, y_train), (X_test, y_test) = imdb.load_data(num_words=vocab_size)

# Pad sequences to uniform length
X_train = tf.keras.preprocessing.sequence.pad_sequences(
    X_train, maxlen=max_length
)
X_test = tf.keras.preprocessing.sequence.pad_sequences(
    X_test, maxlen=max_length
)

print(X_train.shape)   # (25000, 200)
print(X_test.shape)    # (25000, 200)
```

> **Tip:** `num_words=10000` keeps only the 10,000 most frequent words,
> reducing vocabulary size and memory usage.

## Building the SimpleRNN

```python
model = tf.keras.Sequential([
    tf.keras.layers.Embedding(vocab_size, 128, input_length=max_length),
    tf.keras.layers.SimpleRNN(64, activation='tanh'),
    tf.keras.layers.Dense(1, activation='sigmoid')
])

model.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy']
)

model.summary()
```

```
Model: "sequential"
_________________________________________________________________
Layer (type)                 Output Shape              Param #
=================================================================
embedding (Embedding)        (None, 200, 128)          1,280,000
simple_rnn (SimpleRNN)       (None, 64)                12,352
dense (Dense)                (None, 1)                 65
=================================================================
Total params: 1,292,417
```

### RNN Parameter Breakdown

For `SimpleRNN(64)` with input dim 128:

$$ \text{Params} = 64 \times 128 + 64 \times 64 + 64 = 12{,}352 $$

| Component | Shape | Count |
|---|---|---|
| Input weights $\mathbf{W}_{xh}$ | $(128, 64)$ | 8,192 |
| Recurrent weights $\mathbf{W}_{hh}$ | $(64, 64)$ | 4,096 |
| Bias $\mathbf{b}_h$ | $(64,)$ | 64 |
| **Total** | | **12,352** |

## Training

```python
history = model.fit(
    X_train, y_train,
    epochs=5,
    batch_size=128,
    validation_split=0.2,
    verbose=1
)
```

## Evaluation

```python
test_loss, test_acc = model.evaluate(X_test, y_test, verbose=0)
print(f"Test accuracy: {test_acc:.4f}")
```

Typical result: **~83–87%** test accuracy with SimpleRNN.

<details>
<summary>Hint: Would more RNN units help?</summary>

Increasing `SimpleRNN(128)` adds ~33K parameters but may not improve
accuracy significantly because the vanishing gradient problem prevents
the model from using long-range context. A bidirectional RNN or LSTM
would be more effective.
</details>

## Sine Wave Prediction Example

For a regression task, we can predict the next value in a sine wave:

```python
import numpy as np

# Generate sine wave
t = np.linspace(0, 100, 1000)
data = np.sin(t)

# Create sequences of 50 time steps → predict next step
seq_length = 50
X, y = [], []
for i in range(len(data) - seq_length):
    X.append(data[i:i+seq_length])
    y.append(data[i+seq_length])

X = np.array(X).reshape(-1, seq_length, 1)
y = np.array(y)

model = tf.keras.Sequential([
    tf.keras.layers.SimpleRNN(32, activation='tanh', input_shape=(seq_length, 1)),
    tf.keras.layers.Dense(1)
])
model.compile(optimizer='adam', loss='mse')
model.fit(X, y, epochs=20, batch_size=32, verbose=0)

# Predict next 100 steps
preds = []
input_seq = X[0:1]  # shape (1, seq_length, 1)
for _ in range(100):
    next_val = model.predict(input_seq, verbose=0)[0, 0]
    preds.append(next_val)
    input_seq = np.roll(input_seq, -1, axis=1)
    input_seq[0, -1, 0] = next_val
```

## Step-by-Step Exercise

1. Change the embedding dimension from 128 to 64 — does accuracy drop?
2. Add a second `SimpleRNN` layer with `return_sequences=True`
3. Replace tanh with ReLU in the RNN — what happens and why?
4. Train on only the first 50 words of each review — compare accuracy

<details>
<summary>Solution (stacked RNN)</summary>

```python
model = tf.keras.Sequential([
    tf.keras.layers.Embedding(vocab_size, 64, input_length=max_length),
    tf.keras.layers.SimpleRNN(64, activation='tanh', return_sequences=True),
    tf.keras.layers.SimpleRNN(32, activation='tanh'),
    tf.keras.layers.Dense(1, activation='sigmoid')
])

model.compile(optimizer='adam',
              loss='binary_crossentropy',
              metrics=['accuracy'])
model.summary()

# Note: ReLU in RNN often causes exploding gradients.
# Gradient clipping is recommended:
optimizer = tf.keras.optimizers.Adam(clipnorm=1.0)
```
</details>

## Further Reading

- [Keras RNN Guide](https://www.tensorflow.org/guide/keras/rnn)
- [Understanding LSTM Networks — Colah](https://colah.github.io/posts/2015-08-Understanding-LSTMs/)
- [The Unreasonable Effectiveness of RNNs](https://karpathy.github.io/2015/05/21/rnn-effectiveness/)
