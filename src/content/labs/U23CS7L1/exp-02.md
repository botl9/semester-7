---
title: "Design single unit perceptron for classification of iris dataset without using predefined models"
experimentNo: 2
subjectCode: U23CS7L1
---

## Aim

To design and implement a single unit perceptron from scratch using TensorFlow for binary classification of the Iris dataset without using predefined models.

## Introduction

A perceptron is the simplest type of artificial neural network — it computes a weighted sum of its inputs, adds a bias, and passes the result through an activation function.

$$ z = x_1 w_1 + x_2 w_2 + \cdots + x_n w_n + b $$
$$ y = \sigma(z) = \frac{1}{1 + e^{-z}} $$

The perceptron is trained using gradient descent to minimise the binary cross-entropy loss:

$$ \mathcal{L} = -\frac{1}{N} \sum_{i=1}^{N} \big[ y_i \log(\hat{y}_i) + (1 - y_i) \log(1 - \hat{y}_i) \big] $$

## Algorithm

1. Load the Iris dataset and extract features and labels.
2. Convert the multi-class labels to binary (Setosa vs non-Setosa).
3. Split the dataset into training and testing sets.
4. Standardize the features using StandardScaler.
5. Initialize weight vector and bias as TensorFlow Variables.
6. Define the perceptron forward pass: weighted sum followed by sigmoid activation.
7. Train using binary cross-entropy loss and gradient descent for 50 epochs.
8. Compute accuracy on training and testing sets.
9. Make predictions on test samples and display results.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow
- NumPy
- scikit-learn

## Source Code

```python
import tensorflow as tf
import numpy as np
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

# --- step 1: load the iris dataset ---
data = load_iris()
X = data.data       # 150 samples, 4 features each
y = data.target     # 0 = setosa, 1 = versicolor, 2 = virginica

# make it binary: 1 if setosa, 0 otherwise
y = (y == 0).astype(int)

# --- step 2: split into train and test ---
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# --- step 3: normalize features ---
scaler = StandardScaler()
X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# --- step 4: convert to tensorflow tensors ---
X_train = tf.constant(X_train, dtype=tf.float32)
y_train = tf.constant(y_train, dtype=tf.float32)
y_train = tf.reshape(y_train, [-1, 1])
X_test = tf.constant(X_test, dtype=tf.float32)
y_test = tf.constant(y_test, dtype=tf.float32)
y_test = tf.reshape(y_test, [-1, 1])

# --- step 5: initialize one weight per feature + one bias ---
w = tf.Variable(tf.random.normal([4, 1], stddev=0.1))
b = tf.Variable(tf.zeros([1]))

# --- step 6: define the perceptron model ---
def perceptron(x):
    z = tf.matmul(x, w) + b
    return tf.sigmoid(z)

# --- step 7: training loop ---
optimizer = tf.optimizers.SGD(learning_rate=0.1)

for epoch in range(50):
    with tf.GradientTape() as tape:
        y_pred = perceptron(X_train)
        loss = -tf.reduce_mean(
            y_train * tf.math.log(y_pred + 1e-7) +
            (1 - y_train) * tf.math.log(1 - y_pred + 1e-7)
        )
    grads = tape.gradient(loss, [w, b])
    optimizer.apply_gradients(zip(grads, [w, b]))

    if epoch % 10 == 0:
        predicted = tf.cast(y_pred > 0.5, tf.float32)
        acc = tf.reduce_mean(
            tf.cast(predicted == y_train, tf.float32)
        )
        print(f"epoch {epoch:3d}  loss {loss.numpy():.4f}  "
              f"acc {acc.numpy():.4f}")

# --- step 8: evaluate on test data ---
y_test_pred = tf.cast(perceptron(X_test) > 0.5, tf.float32)
test_acc = tf.reduce_mean(
    tf.cast(y_test_pred == y_test, tf.float32)
)
print(f"\ntest accuracy: {test_acc.numpy():.4f}")

# --- step 9: show sample predictions ---
print("\nsample predictions (first 5 test samples):")
for i in range(5):
    pred = int(y_test_pred[i].numpy())
    actual = int(y_test[i].numpy())
    mark = 'Y' if pred == actual else 'N'
    print(f"  sample {i+1}: predicted {pred}, "
          f"actual {actual}  {mark}")
```

## Result

A single unit perceptron was successfully implemented from scratch using TensorFlow. The model classified Iris Setosa vs non-Setosa with high accuracy after 50 epochs of training using binary cross-entropy loss and SGD optimizer.
