---
title: "Design single unit perceptron for classification of iris dataset without using predefined models"
experimentNo: 3
subjectCode: U23CS7L1
---

## Aim

To design a single-unit perceptron from scratch and classify the Iris dataset without using predefined models.

## Introduction

The perceptron, introduced by Frank Rosenblatt in 1958, is the simplest
form of a neural network — a single linear unit that makes binary
predictions. It is the building block of all modern deep learning.

For an input vector $\mathbf{x} \in \mathbb{R}^n$, the perceptron computes:

$$ \hat{y} = \text{step}(\mathbf{w} \cdot \mathbf{x} + b) $$

where $\text{step}(z) = 1$ if $z \ge 0$ else $0$, and
$\mathbf{w}$ is the weight vector, $b$ is the bias.

The **perceptron convergence theorem** states that if the training data is
linearly separable, the algorithm will converge to a solution in a finite
number of steps.

## Perceptron Learning Rule

Weights are updated only when the prediction is incorrect:

$$ \mathbf{w} \gets \mathbf{w} + \eta \, (y - \hat{y}) \, \mathbf{x} $$

$$ b \gets b + \eta \, (y - \hat{y}) $$

where $\eta$ is the learning rate, $y$ is the true label, and
$\hat{y}$ is the predicted label.

## Implementation from Scratch

```python
import numpy as np
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

class Perceptron:
    def __init__(self, learning_rate=0.01, n_iters=1000):
        self.lr = learning_rate
        self.n_iters = n_iters
        self.weights = None
        self.bias = None

    def step(self, z):
        return np.where(z >= 0, 1, 0)

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0

        for _ in range(self.n_iters):
            for i in range(n_samples):
                linear = np.dot(X[i], self.weights) + self.bias
                y_pred = self.step(linear)

                update = self.lr * (y[i] - y_pred)
                self.weights += update * X[i]
                self.bias += update

    def predict(self, X):
        linear = np.dot(X, self.weights) + self.bias
        return self.step(linear)
```

> **Note:** The perceptron only converges on linearly separable data.
> If classes overlap, the weights will oscillate.

## Applying to the Iris Dataset

We use only two classes (setosa vs. versicolor) since the perceptron is a
binary classifier. We also select two features (petal length & width) for
visualisation.

```python
iris = load_iris()
X = iris.data[:, [2, 3]]          # petal length, petal width
y = iris.target

# Keep only classes 0 and 1 (setosa vs versicolor)
mask = y < 2
X, y = X[mask], y[mask]

scaler = StandardScaler()
X = scaler.fit_transform(X)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

p = Perceptron(learning_rate=0.01, n_iters=1000)
p.fit(X_train, y_train)

y_pred = p.predict(X_test)
accuracy = np.mean(y_pred == y_test)
print(f"Test accuracy: {accuracy:.2f}")
```

### Decision Boundary

```python
import matplotlib.pyplot as plt

xx, yy = np.meshgrid(
    np.linspace(X[:, 0].min() - 1, X[:, 0].max() + 1, 100),
    np.linspace(X[:, 1].min() - 1, X[:, 1].max() + 1, 100),
)
Z = p.predict(np.c_[xx.ravel(), yy.ravel()])
Z = Z.reshape(xx.shape)

plt.contourf(xx, yy, Z, alpha=0.3)
plt.scatter(X[y == 0][:, 0], X[y == 0][:, 1], label="setosa")
plt.scatter(X[y == 1][:, 0], X[y == 1][:, 1], label="versicolor")
plt.legend()
plt.show()
```

## Comparison: Perceptron vs Logistic Regression

| Property | Perceptron | Logistic Regression |
|---|---|---|
| Activation | Step (0/1) | Sigmoid (probability) |
| Loss | Misclassification count | Binary cross-entropy |
| Output | Hard class label | Probability score |
| Converges? | Only if linearly separable | Always (convex loss) |
| Decision boundary | Linear | Linear |

<details>
<summary>Hint: Why does the step function cause issues?</summary>

The step function has zero gradient almost everywhere, so gradient-based
optimisation cannot be used. The perceptron rule is purely error-driven
and has no notion of confidence. This is why modern networks use smooth
activations like sigmoid or ReLU.
</details>

## Step-by-Step Exercise

1. Modify the perceptron to use a sigmoid activation instead of step
2. Replace the update rule with gradient descent on binary cross-entropy
3. Train on all three Iris classes using one-vs-rest strategy
4. Compare accuracy against sklearn's `Perceptron`

<details>
<summary>Solution (sigmoid perceptron)</summary>

```python
class SigmoidPerceptron:
    def __init__(self, lr=0.01, n_iters=1000):
        self.lr = lr
        self.n_iters = n_iters
        self.weights = None
        self.bias = None

    def sigmoid(self, z):
        return 1 / (1 + np.exp(-z))

    def fit(self, X, y):
        n_samples, n_features = X.shape
        self.weights = np.zeros(n_features)
        self.bias = 0

        for _ in range(self.n_iters):
            linear = np.dot(X, self.weights) + self.bias
            y_pred = self.sigmoid(linear)

            dw = (1 / n_samples) * np.dot(X.T, (y_pred - y))
            db = (1 / n_samples) * np.sum(y_pred - y)

            self.weights -= self.lr * dw
            self.bias -= self.lr * db

    def predict(self, X, threshold=0.5):
        return (self.sigmoid(np.dot(X, self.weights) + self.bias) >= threshold).astype(int)
```
</details>

## Further Reading

- Rosenblatt, F. (1958). *The perceptron: A probabilistic model for information storage and organization in the brain.* Psychological Review.
- [Perceptron — Wikipedia](https://en.wikipedia.org/wiki/Perceptron)
- [Scikit-learn Perceptron](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.Perceptron.html)
