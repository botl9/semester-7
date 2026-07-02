---
title: "Design and implement LSTM model with TensorFlow/Keras and check accuracy"
experimentNo: 7
subjectCode: U23CS7L1
---

## Aim

To design and implement an LSTM model using TensorFlow/Keras for sequence prediction and evaluate its accuracy.

## Introduction

Long Short-Term Memory (LSTM) networks, introduced by Hochreiter &
Schmidhuber (1997), solve the vanishing gradient problem by introducing a
**cell state** and **gating mechanisms** that control information flow.

Unlike SimpleRNN, LSTM can learn long-range dependencies spanning hundreds
of time steps — making it suitable for tasks like language modelling,
machine translation, and time-series forecasting.

## LSTM Gates — Mathematical Formulation

At each time step $t$, the LSTM maintains a hidden state $\mathbf{h}_t$
and a cell state $\mathbf{c}_t$. Four gates control the update:

### Forget Gate
Decides what to discard from the cell state:

$$ \mathbf{f}_t = \sigma(\mathbf{W}_f \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_f) $$

### Input Gate
Decides what new information to store:

$$ \mathbf{i}_t = \sigma(\mathbf{W}_i \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_i) $$

$$ \tilde{\mathbf{c}}_t = \tanh(\mathbf{W}_c \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_c) $$

### Cell State Update

$$ \mathbf{c}_t = \mathbf{f}_t \odot \mathbf{c}_{t-1} + \mathbf{i}_t \odot \tilde{\mathbf{c}}_t $$

### Output Gate
Decides what to output from the cell state:

$$ \mathbf{o}_t = \sigma(\mathbf{W}_o \cdot [\mathbf{h}_{t-1}, \mathbf{x}_t] + \mathbf{b}_o) $$

$$ \mathbf{h}_t = \mathbf{o}_t \odot \tanh(\mathbf{c}_t) $$

> **Key insight:** The cell state $\mathbf{c}_t$ flows through with only
> element-wise multiplications by the forget gate — this additive
> structure preserves gradients over long sequences.

## LSTM Parameter Count

For an LSTM with input size $d$ and hidden size $h$:

$$ \text{Params} = 4 \times (d \times h + h \times h + h) $$

Each of the four gates has its own weight matrices and bias.

## IMDB Sentiment with LSTM

Same setup as experiment 6 — we replace `SimpleRNN` with `LSTM`:

```python
import tensorflow as tf
from tensorflow.keras.datasets import imdb
from tensorflow.keras.preprocessing.sequence import pad_sequences

vocab_size = 10000
max_length = 200

(X_train, y_train), (X_test, y_test) = imdb.load_data(num_words=vocab_size)
X_train = pad_sequences(X_train, maxlen=max_length)
X_test = pad_sequences(X_test, maxlen=max_length)
```

### Model Definition

```python
model = tf.keras.Sequential([
    tf.keras.layers.Embedding(vocab_size, 128, input_length=max_length),
    tf.keras.layers.LSTM(64, dropout=0.2, recurrent_dropout=0.2),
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
lstm (LSTM)                  (None, 64)                49,408
dense (Dense)                (None, 1)                 65
=================================================================
Total params: 1,329,473
```

### LSTM Parameter Check

For input dim 128, hidden size 64:

$$ 4 \times (128 \times 64 + 64 \times 64 + 64) = 4 \times (8192 + 4096 + 64) = 49{,}408 $$

### Training

```python
history = model.fit(
    X_train, y_train,
    epochs=5,
    batch_size=128,
    validation_split=0.2,
    verbose=1
)

test_loss, test_acc = model.evaluate(X_test, y_test, verbose=0)
print(f"LSTM test accuracy: {test_acc:.4f}")
```

Typical result: **~87–89%** — a few points higher than SimpleRNN.

## Comparison: SimpleRNN vs LSTM

| Property | SimpleRNN | LSTM |
|---|---|---|
| Hidden state | Single $\mathbf{h}_t$ | $\mathbf{h}_t$ + $\mathbf{c}_t$ |
| Gates | None | Forget, input, output (3 sigmoid + 1 tanh) |
| Parameters (64 units, 128 input) | 12,352 | 49,408 |
| Handles long sequences? | Poorly (vanishing gradient) | Well (gated cell state) |
| IMDB test accuracy | ~85% | ~88% |
| Training time | Faster | ~2–3× slower per epoch |

<details>
<summary>Hint: Why is LSTM slower than SimpleRNN?</summary>

Each LSTM cell computes 4 matrix-vector multiplications per time step
(one per gate), plus element-wise operations. SimpleRNN computes only
one. For hidden size $h$, LSTM has 4× the parameters and 4× the FLOPs
of a similarly-sized SimpleRNN.
</details>

## Sine Wave Prediction with LSTM

Compare with the SimpleRNN version from experiment 6:

```python
import numpy as np

t = np.linspace(0, 100, 1000)
data = np.sin(t)

seq_length = 50
X, y = [], []
for i in range(len(data) - seq_length):
    X.append(data[i:i+seq_length])
    y.append(data[i+seq_length])

X = np.array(X).reshape(-1, seq_length, 1)
y = np.array(y)

lstm_model = tf.keras.Sequential([
    tf.keras.layers.LSTM(32, activation='tanh', input_shape=(seq_length, 1)),
    tf.keras.layers.Dense(1)
])
lstm_model.compile(optimizer='adam', loss='mse')
lstm_model.fit(X, y, epochs=20, batch_size=32, verbose=0)

# LSTM should track sine wave phase more accurately over long horizons
```

## Step-by-Step Exercise

1. Increase `max_length` from 200 to 500 — does LSTM maintain accuracy?
   (Try the same with SimpleRNN — what happens?)
2. Add a second LSTM layer with `return_sequences=True`
3. Replace LSTM with GRU (fewer gates) — compare accuracy and parameter count
4. Use a bidirectional LSTM (`tf.keras.layers.Bidirectional`)

<details>
<summary>Solution (Bidirectional LSTM)</summary>

```python
model = tf.keras.Sequential([
    tf.keras.layers.Embedding(vocab_size, 128, input_length=max_length),
    tf.keras.layers.Bidirectional(
        tf.keras.layers.LSTM(64, dropout=0.2, recurrent_dropout=0.2)
    ),
    tf.keras.layers.Dense(1, activation='sigmoid')
])

model.compile(optimizer='adam',
              loss='binary_crossentropy',
              metrics=['accuracy'])
model.summary()

# Bidirectional wraps the LSTM: hidden size effectively doubles
# Params = 2 × LSTM(64) = 98,816 for the recurrent layer
```

GRU comparison:

```python
gru_model = tf.keras.Sequential([
    tf.keras.layers.Embedding(vocab_size, 128, input_length=max_length),
    tf.keras.layers.GRU(64, dropout=0.2, recurrent_dropout=0.2),
    tf.keras.layers.Dense(1, activation='sigmoid')
])
gru_model.compile(optimizer='adam',
                  loss='binary_crossentropy',
                  metrics=['accuracy'])
gru_model.summary()
# GRU(64) with input dim 128: 3 × (128×64 + 64×64 + 64) = 37,056 params
```
</details>

## Further Reading

- Hochreiter & Schmidhuber (1997). *Long Short-Term Memory.* Neural Computation.
- [Understanding LSTM Networks — Colah](https://colah.github.io/posts/2015-08-Understanding-LSTMs/)
- [Keras LSTM Docs](https://www.tensorflow.org/api_docs/python/tf/keras/layers/LSTM)
- [Keras GRU Docs](https://www.tensorflow.org/api_docs/python/tf/keras/layers/GRU)
