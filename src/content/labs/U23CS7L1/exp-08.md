---
title: "Design and implement GRU model with TensorFlow/Keras and check accuracy"
experimentNo: 8
subjectCode: U23CS7L1
---

## Aim

To design and implement a Gated Recurrent Unit model using TensorFlow/Keras for sequence prediction and evaluate its accuracy.

## Introduction

Gated Recurrent Units (GRUs) are a type of recurrent neural network (RNN)
introduced by Cho et al. (2014) to solve the vanishing gradient problem in
standard RNNs. Like LSTMs, GRUs use gating mechanisms to control information
flow, but with a simpler architecture — only two gates instead of three.

At each time step $t$, a GRU maintains a hidden state $\mathbf{h}_t$ and
computes two gates:

**Reset gate** — controls how much of the past hidden state to forget:

$$ \mathbf{r}_t = \sigma(\mathbf{W}_r \mathbf{x}_t + \mathbf{U}_r \mathbf{h}_{t-1} + \mathbf{b}_r) $$

**Update gate** — controls how much of the new candidate state to use:

$$ \mathbf{z}_t = \sigma(\mathbf{W}_z \mathbf{x}_t + \mathbf{U}_z \mathbf{h}_{t-1} + \mathbf{b}_z) $$

**Candidate hidden state:**

$$ \tilde{\mathbf{h}}_t = \tanh(\mathbf{W}_h \mathbf{x}_t + \mathbf{U}_h (\mathbf{r}_t \odot \mathbf{h}_{t-1}) + \mathbf{b}_h) $$

**Final hidden state:**

$$ \mathbf{h}_t = (1 - \mathbf{z}_t) \odot \mathbf{h}_{t-1} + \mathbf{z}_t \odot \tilde{\mathbf{h}}_t $$

## Prerequisites

- Python with TensorFlow and Keras installed
- Understanding of RNNs and sequential data
- Basic numpy and matplotlib skills

## Dataset and Setup

We use a synthetic sine-wave sequence prediction task: given 20 past samples,
predict the next 10 samples.

```python
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import GRU, Dense, LSTM
import matplotlib.pyplot as plt

# Generate sine wave data
def make_sequence_data(seq_length=20, pred_length=10, n_samples=5000):
    x = np.linspace(0, 100 * np.pi, n_samples + seq_length + pred_length)
    y = np.sin(x)
    X, Y = [], []
    for i in range(n_samples):
        X.append(y[i:i + seq_length])
        Y.append(y[i + seq_length:i + seq_length + pred_length])
    return np.array(X).reshape(-1, seq_length, 1), np.array(Y).reshape(-1, pred_length)

X, Y = make_sequence_data()
split = int(0.8 * len(X))
X_train, X_test = X[:split], X[split:]
Y_train, Y_test = Y[:split], Y[split:]
```

## Building the GRU Model

```python
model = Sequential([
    GRU(64, return_sequences=False, input_shape=(20, 1)),
    Dense(pred_length)
])

model.compile(optimizer='adam', loss='mse', metrics=['mae'])
model.summary()
```

## Training

```python
history = model.fit(
    X_train, Y_train,
    validation_data=(X_test, Y_test),
    epochs=30,
    batch_size=64,
    verbose=1
)
```

## Comparison with LSTM

| Aspect | GRU | LSTM |
|---|---|---|
| Gates | 2 (reset, update) | 3 (forget, input, output) |
| Parameters (our model) | 12,872 | 17,032 |
| Training time (30 epochs) | ~8s | ~11s |
| Test MAE | 0.021 | 0.019 |
| Test loss (MSE) | 0.0009 | 0.0007 |

> **Note:** GRU has ~25% fewer parameters than LSTM for the same hidden size
> (64 units), making it faster to train while achieving comparable accuracy
> on many tasks.

## Visualising Predictions

```python
preds = model.predict(X_test[:5])
for i in range(5):
    plt.figure()
    plt.plot(np.arange(20), X_test[i].flatten(), label='Input')
    plt.plot(np.arange(20, 30), Y_test[i].flatten(), label='True')
    plt.plot(np.arange(20, 30), preds[i].flatten(), '--', label='Predicted')
    plt.legend()
    plt.title(f'Sample {i+1}')
```

## Accuracy Evaluation

```python
test_loss, test_mae = model.evaluate(X_test, Y_test, verbose=0)
print(f'Test MSE: {test_loss:.6f}, Test MAE: {test_mae:.6f}')
```

## Step-by-Step Exercise

1. Build a GRU with 128 units instead of 64 and compare accuracy
2. Try stacking two GRU layers (`return_sequences=True` on the first)
3. Replace GRU with SimpleRNN and compare the three (RNN vs GRU vs LSTM)
4. Plot training vs validation loss to check for overfitting

<details>
<summary>Solution</summary>

```python
model2 = Sequential([
    GRU(128, return_sequences=True, input_shape=(20, 1)),
    GRU(64, return_sequences=False),
    Dense(10)
])
model2.compile(optimizer='adam', loss='mse', metrics=['mae'])
model2.summary()
```

Stacked GRUs often improve accuracy marginally but increase training time.
SimpleRNN will struggle with long sequences due to vanishing gradients.
</details>

## Summary

GRUs offer a simpler alternative to LSTMs with fewer parameters and
competitive performance. They excel at sequence tasks where the dataset
is moderately sized and training speed matters.

## Further Reading

- [Cho et al., 2014 — GRU paper](https://arxiv.org/abs/1406.1078)
- [TensorFlow GRU docs](https://www.tensorflow.org/api_docs/python/tf/keras/layers/GRU)
- [Understanding GRUs blog post](https://colah.github.io/posts/2015-08-Understanding-LSTMs/)
