---
title: "Create Tensors and perform basic operations with tensors"
experimentNo: 1
subjectCode: U23CS7L1
---

## Aim

To create tensors and perform basic operations such as arithmetic, matrix multiplication, and reshaping.

## Introduction

Tensors are the fundamental data structure in deep learning — they are
multi-dimensional arrays that generalize vectors (1D) and matrices (2D) to
arbitrary dimensions.

In PyTorch, a tensor is represented as:

$$ \mathbf{T} \in \mathbb{R}^{d_1 \times d_2 \times \cdots \times d_n} $$

where each $d_i$ is the size of the $i$-th dimension.

## Creating Tensors

PyTorch provides several ways to create tensors:

```python
import torch

# From a Python list
a = torch.tensor([[1, 2], [3, 4]])

# Zeros and ones
zeros = torch.zeros(3, 4)
ones = torch.ones(2, 3)

# Random values
rand = torch.rand(2, 2)

# Range
arange = torch.arange(0, 10, 2)
```

> **Tip:** Use `torch.tensor()` with existing data and `torch.*()` factory
> functions for new tensors. The factory functions are faster for large
> allocations.

## Shape and Data Type

Every tensor has a `.shape` and `.dtype`:

```python
x = torch.tensor([[1, 2, 3], [4, 5, 6]])
print(x.shape)       # torch.Size([2, 3])
print(x.dtype)       # torch.int64 (default for integers)

# Explicit dtype
y = torch.tensor([1.0, 2.0], dtype=torch.float32)
```

| Function | Description | Output Shape |
|---|---|---|
| `torch.zeros(3, 4)` | All zeros | `(3, 4)` |
| `torch.ones(2, 3, 4)` | All ones | `(2, 3, 4)` |
| `torch.rand(3, 3)` | Uniform $[0,1)$ | `(3, 3)` |
| `torch.randn(3, 3)` | Standard normal $\mathcal{N}(0,1)$ | `(3, 3)` |
| `torch.arange(0, 10, 2)` | Range with step 2 | `(5,)` |

## Basic Operations

### Arithmetic

Tensors support element-wise arithmetic:

```python
a = torch.tensor([1, 2, 3])
b = torch.tensor([4, 5, 6])

print(a + b)   # tensor([5, 7, 9])
print(a * b)   # tensor([4, 10, 18])
print(a ** 2)  # tensor([1, 4, 9])
```

### Matrix Multiplication

Use `@` or `torch.mm()` for matrix multiplication:

$$ (A \cdot B)_{ij} = \sum_k A_{ik} B_{kj} $$

<details>
<summary>Hint: Matrix multiplication shapes</summary>

For $A \in \mathbb{R}^{m \times n}$ and $B \in \mathbb{R}^{n \times p}$,
the result is $\mathbb{R}^{m \times p}$.
</details>

```python
A = torch.tensor([[1, 2], [3, 4]])
B = torch.tensor([[5, 6], [7, 8]])

C = A @ B
print(C)  # tensor([[19, 22], [43, 50]])
```

### Reshaping

Change shape without changing data:

```python
x = torch.arange(6)       # tensor([0, 1, 2, 3, 4, 5])
y = x.view(2, 3)           # tensor([[0, 1, 2], [3, 4, 5]])
z = x.reshape(3, 2)        # tensor([[0, 1], [2, 3], [4, 5]])
```

> **Important:** `view()` requires contiguous memory. `reshape()` works
> in all cases but may copy data. Prefer `view()` when you know the
> tensor is contiguous.

## Step-by-Step Exercise

1. Create a 1D tensor with values 1 to 9
2. Reshape it to a 3×3 matrix
3. Compute its transpose
4. Multiply the original matrix by its transpose
5. Compute the mean of all elements

<details>
<summary>Solution</summary>

```python
x = torch.arange(1, 10)         # tensor([1, 2, ..., 9])
M = x.view(3, 3)                # 3x3 matrix
print(M.T)                       # transpose
result = M @ M.T
print(result)
print(result.mean())
```
</details>

## Further Reading

- [PyTorch Tensor Docs](https://pytorch.org/docs/stable/tensors.html)
- [Deep Learning with PyTorch](https://pytorch.org/tutorials/)
