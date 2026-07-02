---
title: "Create Tensors and apply split & merge operations and statistics operations"
experimentNo: 2
subjectCode: U23CS7L1
---

## Aim

To create tensors and apply split, merge, and statistical operations using PyTorch.

## Introduction

Tensors are the core data structure in PyTorch. Beyond basic creation and
arithmetic, real-world deep learning workflows require splitting tensors
into chunks, merging multiple tensors, and computing summary statistics.
This experiment covers those essential operations.

## Splitting Operations

PyTorch provides two ways to split a tensor along a dimension:

```python
import torch

x = torch.arange(12).view(3, 4)
print(x)
# tensor([[ 0,  1,  2,  3],
#         [ 4,  5,  6,  7],
#         [ 8,  9, 10, 11]])

# torch.split — split into chunks of specific size
chunks = torch.split(x, 2, dim=1)   # split columns into groups of 2
for c in chunks:
    print(c.shape)   # (3, 2), (3, 2)

# torch.chunk — split into a specific number of chunks
chunks2 = torch.chunk(x, 3, dim=0)  # split rows into 3 chunks
for c in chunks2:
    print(c.shape)   # (1, 4), (1, 4), (1, 4)
```

| Function | Description | Example |
|---|---|---|
| `torch.split(tensor, split_size, dim)` | Split into chunks of size `split_size` | `split(x, 2, dim=1)` |
| `torch.chunk(tensor, chunks, dim)` | Split into `chunks` equal parts | `chunk(x, 3, dim=0)` |

> **Tip:** `split` is useful when you know the desired chunk size;
> `chunk` is useful when you know how many pieces you need.

## Merging Operations

Combine multiple tensors along an existing or new dimension:

```python
a = torch.tensor([[1, 2], [3, 4]])
b = torch.tensor([[5, 6], [7, 8]])

# torch.cat — concatenate along an existing dimension
c = torch.cat([a, b], dim=0)   # vertical stack: (4, 2)
d = torch.cat([a, b], dim=1)   # horizontal stack: (2, 4)

# torch.stack — join along a new dimension
e = torch.stack([a, b], dim=0)  # (2, 2, 2)
```

The difference between `cat` and `stack`:

$$ \text{cat: } \mathbb{R}^{m \times n} + \mathbb{R}^{m \times n} \to \mathbb{R}^{2m \times n} $$

$$ \text{stack: } \mathbb{R}^{m \times n} + \mathbb{R}^{m \times n} \to \mathbb{R}^{2 \times m \times n} $$

<details>
<summary>Hint: When to use stack vs cat</summary>

Use `cat` when merging along a dimension that already exists (e.g., adding
more rows). Use `stack` when you need to create a batch dimension or group
tensors into a new axis.
</details>

## Statistics Operations

Compute aggregate statistics across tensor dimensions:

```python
x = torch.tensor([[1.0, 2.0, 3.0],
                  [4.0, 5.0, 6.0]])

print(x.mean())          # 3.5  (scalar)
print(x.std())           # 1.8708
print(x.sum())           # 21.0
print(x.min())           # 1.0
print(x.max())           # 6.0
print(x.argmin())        # 0  (flattened index)
print(x.argmax())        # 5  (flattened index)

# Along a specific dimension
print(x.mean(dim=0))     # tensor([2.5, 3.5, 4.5]) — column means
print(x.max(dim=1))      # values=tensor([3., 6.]), indices=tensor([2, 2])
```

> **Important:** `argmin` and `argmax` return the index of the first
> occurrence. When using `dim`, they return a named tuple of `(values, indices)`.

| Operation | Description | Default Behaviour |
|---|---|---|
| `mean()` | Arithmetic mean | Over all elements |
| `std()` | Standard deviation | Over all elements (Bessel correction) |
| `sum()` | Sum of elements | Over all elements |
| `min()` / `max()` | Minimum / maximum | Over all elements |
| `argmin()` / `argmax()` | Index of min / max | Flattened index |

## Step-by-Step Exercise

1. Create a tensor `t` of shape `(4, 5)` filled with random uniform values
2. Split it into 2 chunks along dim=0 and assign to `t1`, `t2`
3. Concatenate `t1` and `t2` along dim=1 — what shape do you get?
4. Stack `t1` and `t2` along a new dimension 0 — what shape now?
5. Compute the mean, std, min, and max of `t`
6. Find the index of the maximum value in each row

<details>
<summary>Solution</summary>

```python
t = torch.rand(4, 5)

t1, t2 = torch.chunk(t, 2, dim=0)
print(t1.shape, t2.shape)        # (2, 5), (2, 5)

cat_result = torch.cat([t1, t2], dim=1)
print(cat_result.shape)          # (2, 10)

stack_result = torch.stack([t1, t2], dim=0)
print(stack_result.shape)        # (2, 2, 5)

print(f"Mean: {t.mean():.4f}, Std: {t.std():.4f}")
print(f"Min: {t.min():.4f}, Max: {t.max():.4f}")

row_max_indices = t.argmax(dim=1)
print(row_max_indices)           # indices of max in each row
```
</details>

## Further Reading

- [PyTorch — torch.split](https://pytorch.org/docs/stable/generated/torch.split.html)
- [PyTorch — torch.cat](https://pytorch.org/docs/stable/generated/torch.cat.html)
- [PyTorch — torch.stack](https://pytorch.org/docs/stable/generated/torch.stack.html)
- [PyTorch — Reduction Ops](https://pytorch.org/docs/stable/torch.html#reduction-ops)
