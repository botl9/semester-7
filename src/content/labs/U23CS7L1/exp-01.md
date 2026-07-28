---
title: "Create Tensors and perform basic operations with tensors"
experimentNo: 1
subjectCode: U23CS7L1
---

## Aim

To create tensors of various dimensions (scalar, vector, matrix, and higher-order) and perform basic tensor operations such as addition, subtraction, multiplication, division, matrix multiplication, reshaping, and transposition using TensorFlow.

## Introduction

Tensors are the fundamental data structure in deep learning — they are multi-dimensional arrays that generalize vectors (1D) and matrices (2D) to arbitrary dimensions.

In TensorFlow, a tensor is represented as:

$$ \mathbf{T} \in \mathbb{R}^{d_1 \times d_2 \times \cdots \times d_n} $$

where each $d_i$ is the size of the $i$-th dimension. Tensors can be created using `tf.constant()`, `tf.zeros()`, `tf.ones()`, `tf.random.normal()`, and `tf.range()`.

## Algorithm

1. Import TensorFlow library.
2. Create tensors of different ranks: scalar (0-D), vector (1-D), matrix (2-D), and higher-order (3-D).
3. Perform element-wise arithmetic operations: addition, subtraction, multiplication, division.
4. Perform matrix multiplication using `tf.matmul`.
5. Reshape and transpose tensors using `tf.reshape` and `tf.transpose`.
6. Print the resulting tensors and verify their shapes.

## Software / Tools / Libraries Required

- Python 3.9+
- TensorFlow
- NumPy

## Source Code

### 1a. Creating Tensors

```python
import tensorflow as tf
import numpy as np

scalar   = tf.constant(42)
vector   = tf.constant([1, 2, 3, 4, 5])
matrix   = tf.constant([[1, 2, 3],
                        [4, 5, 6]])
tensor3d = tf.constant(np.arange(24).reshape(2, 3, 4))

print("Tensor Creation")
print("Scalar  (0-D)  :", scalar.numpy())
print("Vector  (1-D)  :", vector.numpy())
print("Matrix  (2-D)  :\n", matrix.numpy())
print("3-D Tensor shape :", tensor3d.shape)
```

### 1b. Element-wise Operations

```python
import tensorflow as tf

a = tf.constant([[1, 2],
                 [3, 4]], dtype=tf.float32)
b = tf.constant([[5, 6],
                 [7, 8]], dtype=tf.float32)

print("Element-wise Operations")
print("a + b :\n", tf.add(a, b).numpy())
print("a - b :\n", tf.subtract(a, b).numpy())
print("a * b :\n", tf.multiply(a, b).numpy())
print("a / b :\n", tf.divide(a, b).numpy())
```

### 1c. Matrix Multiplication

```python
import tensorflow as tf

a = tf.constant([[1, 2],
                 [3, 4]], dtype=tf.float32)
b = tf.constant([[5, 6],
                 [7, 8]], dtype=tf.float32)

print("Matrix Multiplication")
print("a @ b :\n", tf.matmul(a, b).numpy())
```

### 1d. Reshape and Transpose

```python
import tensorflow as tf

vector = tf.constant([1, 2, 3, 4, 5])
matrix = tf.constant([[1, 2, 3],
                      [4, 5, 6]])

print("Reshape and Transpose")
reshaped = tf.reshape(vector, [5, 1])
transposed = tf.transpose(matrix)
print("Reshaped (5,1) :\n", reshaped.numpy())
print("Transposed    :\n", transposed.numpy())
```

## Result

Tensors of ranks 0, 1, 2, and 3 were successfully created and their values along with shapes were verified. Element-wise arithmetic operations were performed on two 2×2 matrices, matrix multiplication produced the correct dot product, and reshape/transpose operations worked as expected.
