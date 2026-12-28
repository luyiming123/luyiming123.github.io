---
title: "Advanced Algebra(I) Exercise 4.2"
date: 2026-12-08
draft: false
showOnHomepage: true
summary: "高等代数 习题 4.2"
tags: ["Exercises"]
categories: ["Mathematics", "Algebra"]
ShowToc: true
---

## Problem 1

> 求证：数域 $\mathbb{K}$ 上的 $n$ 阶矩阵全体组成的线性空间在矩阵乘法下是 $\mathbb{K}$ 上的代数。

**证明**：设 $M_n(\mathbb{K})$ 为数域 $\mathbb{K}$ 上全体 $n$ 阶矩阵组成的线性空间。

1. **乘法封闭性**：对任意 $\boldsymbol{A}, \boldsymbol{B} \in M_n(\mathbb{K})$，乘积 $\boldsymbol{A}\boldsymbol{B}$ 仍是 $\mathbb{K}$ 上的 $n$ 阶矩阵，即 $\boldsymbol{A}\boldsymbol{B} \in M_n(\mathbb{K})$，故矩阵乘法是 $M_n(\mathbb{K})$ 上的二元运算。
2. **代数运算律**：由矩阵乘法的基本性质，对任意 $\boldsymbol{A}, \boldsymbol{B}, \boldsymbol{C} \in M_n(\mathbb{K})$ 及任意 $k \in \mathbb{K}$，均满足：
   - **乘法结合律**：$(\boldsymbol{A}\boldsymbol{B})\boldsymbol{C} = \boldsymbol{A}(\boldsymbol{B}\boldsymbol{C})$；
   - **左、右分配律**：$\boldsymbol{A}(\boldsymbol{B} + \boldsymbol{C}) = \boldsymbol{A}\boldsymbol{B} + \boldsymbol{A}\boldsymbol{C}$，$(\boldsymbol{A} + \boldsymbol{B})\boldsymbol{C} = \boldsymbol{A}\boldsymbol{C} + \boldsymbol{B}\boldsymbol{C}$；
   - **数乘相容性**：$k(\boldsymbol{A}\boldsymbol{B}) = (k\boldsymbol{A})\boldsymbol{B} = \boldsymbol{A}(k\boldsymbol{B})$；
   - **乘法单位元**：单位矩阵 $\boldsymbol{I}_n \in M_n(\mathbb{K})$ 满足 $\boldsymbol{I}_n\boldsymbol{A} = \boldsymbol{A}\boldsymbol{I}_n = \boldsymbol{A}$。

综上，$M_n(\mathbb{K})$ 在矩阵乘法下是数域 $\mathbb{K}$ 上的（有单位元的结合）代数。 $\square$

---

## Problem 2

> 求证：对 $\mathcal{L}(V)$ 中的任一元 $\boldsymbol{\varphi}$ 及 $\mathbb{K}$ 中的数 $k$，有 $k\boldsymbol{\varphi} = (k\boldsymbol{I}_V) \circ \boldsymbol{\varphi} = \boldsymbol{\varphi} \circ (k\boldsymbol{I}_V)$。

**证明**：对任意 $\boldsymbol{\alpha} \in V$，按线性映射数乘、复合以及恒等变换的定义分别计算：

1. $(k\boldsymbol{\varphi})(\boldsymbol{\alpha}) = k\boldsymbol{\varphi}(\boldsymbol{\alpha})$；
2. $((k\boldsymbol{I}_V) \circ \boldsymbol{\varphi})(\boldsymbol{\alpha}) = (k\boldsymbol{I}_V)(\boldsymbol{\varphi}(\boldsymbol{\alpha})) = k \cdot \boldsymbol{I}_V(\boldsymbol{\varphi}(\boldsymbol{\alpha})) = k\boldsymbol{\varphi}(\boldsymbol{\alpha})$；
3. 由 $\boldsymbol{\varphi}$ 的线性性，
   $$(\boldsymbol{\varphi} \circ (k\boldsymbol{I}_V))(\boldsymbol{\alpha}) = \boldsymbol{\varphi}((k\boldsymbol{I}_V)(\boldsymbol{\alpha})) = \boldsymbol{\varphi}(k\boldsymbol{\alpha}) = k\boldsymbol{\varphi}(\boldsymbol{\alpha}).$$

因为对一切 $\boldsymbol{\alpha} \in V$ 均有
$$(k\boldsymbol{\varphi})(\boldsymbol{\alpha}) = ((k\boldsymbol{I}_V) \circ \boldsymbol{\varphi})(\boldsymbol{\alpha}) = (\boldsymbol{\varphi} \circ (k\boldsymbol{I}_V))(\boldsymbol{\alpha}),$$
故 $k\boldsymbol{\varphi} = (k\boldsymbol{I}_V) \circ \boldsymbol{\varphi} = \boldsymbol{\varphi} \circ (k\boldsymbol{I}_V)$。 $\square$

---

## Problem 3

> 设 $V$ 是实系数多项式全体构成的实线性空间，$\boldsymbol{D}(f(x)) = \dfrac{\mathrm{d}}{\mathrm{d}x}f(x)$，$\boldsymbol{S}(f(x)) = \displaystyle\int_0^x f(t)\,\mathrm{d}t$。证明：$\boldsymbol{D}, \boldsymbol{S}$ 均为 $V$ 上的线性变换且 $\boldsymbol{D}\boldsymbol{S} = \boldsymbol{I}_V$，但 $\boldsymbol{S}\boldsymbol{D} \neq \boldsymbol{I}_V$。

**证明**：

1. **验证 $\boldsymbol{D}, \boldsymbol{S}$ 是 $V$ 到 $V$ 的变换**：  
   对任意实系数多项式 $f(x) = \sum_{i=0}^n a_i x^i \in V$，有
   $$\boldsymbol{D}(f(x)) = \sum_{i=1}^n i a_i x^{i-1} \in V, \qquad \boldsymbol{S}(f(x)) = \sum_{i=0}^n \frac{a_i}{i+1} x^{i+1} \in V,$$
   故 $\boldsymbol{D}, \boldsymbol{S}$ 均为 $V$ 上的变换。

2. **验证线性性**：  
   对任意 $f(x), g(x) \in V$ 及 $k, l \in \mathbb{R}$，由求导与定积分的线性性质可得：
   $$\boldsymbol{D}(kf(x) + lg(x)) = \frac{\mathrm{d}}{\mathrm{d}x}(kf(x) + lg(x)) = k\frac{\mathrm{d}}{\mathrm{d}x}f(x) + l\frac{\mathrm{d}}{\mathrm{d}x}g(x) = k\boldsymbol{D}(f(x)) + l\boldsymbol{D}(g(x)),$$
   $$\boldsymbol{S}(kf(x) + lg(x)) = \int_0^x (kf(t) + lg(t))\,\mathrm{d}t = k\int_0^x f(t)\,\mathrm{d}t + l\int_0^x g(t)\,\mathrm{d}t = k\boldsymbol{S}(f(x)) + l\boldsymbol{S}(g(x)).$$
   故 $\boldsymbol{D}, \boldsymbol{S}$ 均为 $V$ 上的线性变换。

3. **证明 $\boldsymbol{D}\boldsymbol{S} = \boldsymbol{I}_V$**：  
   对任意 $f(x) \in V$（多项式连续），由微积分基本定理：
   $$(\boldsymbol{D}\boldsymbol{S})(f(x)) = \frac{\mathrm{d}}{\mathrm{d}x}\int_0^x f(t)\,\mathrm{d}t = f(x) = \boldsymbol{I}_V(f(x)),$$
   因此 $\boldsymbol{D}\boldsymbol{S} = \boldsymbol{I}_V$。

4. **证明 $\boldsymbol{S}\boldsymbol{D} \neq \boldsymbol{I}_V$**：  
   取常值多项式 $f(x) = 1 \in V$，则
   $$(\boldsymbol{S}\boldsymbol{D})(1) = \int_0^x \frac{\mathrm{d}}{\mathrm{d}t}(1)\,\mathrm{d}t = \int_0^x 0\,\mathrm{d}t = 0 \neq 1 = \boldsymbol{I}_V(1),$$
   故 $\boldsymbol{S}\boldsymbol{D} \neq \boldsymbol{I}_V$。 $\square$

---

## Problem 4

> 若线性变换 $\boldsymbol{\varphi}$ 适合 $\boldsymbol{\varphi}^2 = \boldsymbol{\varphi}$，则称 $\boldsymbol{\varphi}$ 是幂等变换。求证：若 $\boldsymbol{A}^2 = \boldsymbol{A}$，则在例 4.1.3 中定义的线性变换是幂等变换。

**证明**：设例 4.1.3 中由 $n$ 阶矩阵 $\boldsymbol{A}$ 定义的 $\mathbb{K}^n$ 上的线性变换为 $\boldsymbol{\varphi}(\boldsymbol{x}) = \boldsymbol{A}\boldsymbol{x}$（$\boldsymbol{x} \in \mathbb{K}^n$）。

对任意 $\boldsymbol{x} \in \mathbb{K}^n$，利用矩阵乘法结合律及已知条件 $\boldsymbol{A}^2 = \boldsymbol{A}$，有
$$\boldsymbol{\varphi}^2(\boldsymbol{x}) = \boldsymbol{\varphi}(\boldsymbol{\varphi}(\boldsymbol{x})) = \boldsymbol{\varphi}(\boldsymbol{A}\boldsymbol{x}) = \boldsymbol{A}(\boldsymbol{A}\boldsymbol{x}) = \boldsymbol{A}^2\boldsymbol{x} = \boldsymbol{A}\boldsymbol{x} = \boldsymbol{\varphi}(\boldsymbol{x}).$$
因此 $\boldsymbol{\varphi}^2 = \boldsymbol{\varphi}$，即 $\boldsymbol{\varphi}$ 是幂等变换。 $\square$

> 注：若例 4.1.3 中在行向量空间上定义为右乘 $\boldsymbol{\varphi}(\boldsymbol{x}) = \boldsymbol{x}\boldsymbol{A}$，同理有 $\boldsymbol{\varphi}^2(\boldsymbol{x}) = (\boldsymbol{x}\boldsymbol{A})\boldsymbol{A} = \boldsymbol{x}\boldsymbol{A}^2 = \boldsymbol{x}\boldsymbol{A} = \boldsymbol{\varphi}(\boldsymbol{x})$，结论相同。

---

## Problem 5

> 设 $\boldsymbol{\varphi}$ 是 $n$ 维线性空间 $V$ 上的线性变换，$\boldsymbol{\alpha} \in V$。若 $\boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha}) \neq \boldsymbol{0}$，而 $\boldsymbol{\varphi}^m(\boldsymbol{\alpha}) = \boldsymbol{0}$，求证：$\boldsymbol{\alpha}, \boldsymbol{\varphi}(\boldsymbol{\alpha}), \boldsymbol{\varphi}^2(\boldsymbol{\alpha}), \cdots, \boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha})$ 线性无关。

**证明**：先注意到，由于 $\boldsymbol{\varphi}^m(\boldsymbol{\alpha}) = \boldsymbol{0}$ 且 $\boldsymbol{\varphi}(\boldsymbol{0}) = \boldsymbol{0}$，对一切整数 $k \ge m$ 均有
$$\boldsymbol{\varphi}^k(\boldsymbol{\alpha}) = \boldsymbol{\varphi}^{k-m}(\boldsymbol{\varphi}^m(\boldsymbol{\alpha})) = \boldsymbol{\varphi}^{k-m}(\boldsymbol{0}) = \boldsymbol{0}.$$

设存在数 $c_0, c_1, \dots, c_{m-1} \in \mathbb{K}$，使得
$$c_0 \boldsymbol{\alpha} + c_1 \boldsymbol{\varphi}(\boldsymbol{\alpha}) + c_2 \boldsymbol{\varphi}^2(\boldsymbol{\alpha}) + \cdots + c_{m-1} \boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha}) = \boldsymbol{0}. \tag{1}$$

- 在 $(1)$ 式两边同时作用 $\boldsymbol{\varphi}^{m-1}$，由线性性及 $\boldsymbol{\varphi}^k(\boldsymbol{\alpha}) = \boldsymbol{0}\ (k \ge m)$ 得
  $$c_0 \boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha}) + c_1 \boldsymbol{\varphi}^m(\boldsymbol{\alpha}) + \cdots + c_{m-1} \boldsymbol{\varphi}^{2m-2}(\boldsymbol{\alpha}) = \boldsymbol{0} \implies c_0 \boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha}) = \boldsymbol{0}.$$
  因为 $\boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha}) \neq \boldsymbol{0}$，故 $c_0 = 0$。

- 一般地，假设已证 $c_0 = c_1 = \cdots = c_{i-1} = 0$（$1 \le i \le m - 1$），则 $(1)$ 式简化为
  $$c_i \boldsymbol{\varphi}^i(\boldsymbol{\alpha}) + c_{i+1} \boldsymbol{\varphi}^{i+1}(\boldsymbol{\alpha}) + \cdots + c_{m-1} \boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha}) = \boldsymbol{0}.$$
  两边同时作用 $\boldsymbol{\varphi}^{m-1-i}$，同理可得
  $$c_i \boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha}) = \boldsymbol{0} \implies c_i = 0.$$

由数学归纳法，依次推出 $c_0 = c_1 = c_2 = \cdots = c_{m-1} = 0$。  
因此 $\boldsymbol{\alpha}, \boldsymbol{\varphi}(\boldsymbol{\alpha}), \boldsymbol{\varphi}^2(\boldsymbol{\alpha}), \cdots, \boldsymbol{\varphi}^{m-1}(\boldsymbol{\alpha})$ 线性无关。 $\square$

---

## Problem 6

> 设 $\boldsymbol{\varphi}$ 是数域 $\mathbb{F}$ 上线性空间 $V$ 上的线性变换，若存在正整数 $n$ 及 $a_1, \dots, a_n \in \mathbb{F}$（$a_n \neq 0$），使 $\boldsymbol{\varphi}^n + a_1\boldsymbol{\varphi}^{n-1} + \cdots + a_{n-1}\boldsymbol{\varphi} + a_n\boldsymbol{I}_V = \boldsymbol{0}$，求证：$\boldsymbol{\varphi}$ 是 $V$ 上的自同构。

**证明**：由已知等式移项并除以 $-a_n$（因 $a_n \neq 0$），得
$$-\frac{1}{a_n}\left(\boldsymbol{\varphi}^n + a_1\boldsymbol{\varphi}^{n-1} + \cdots + a_{n-1}\boldsymbol{\varphi}\right) = \boldsymbol{I}_V.$$

定义 $V$ 上的线性变换 $\boldsymbol{\psi} \in \mathcal{L}(V)$ 为
$$\boldsymbol{\psi} = -\frac{1}{a_n}\left(\boldsymbol{\varphi}^{n-1} + a_1\boldsymbol{\varphi}^{n-2} + \cdots + a_{n-1}\boldsymbol{I}_V\right).$$
（当 $n = 1$ 时，$\boldsymbol{\psi} = -\dfrac{1}{a_1}\boldsymbol{I}_V$。）

因为 $\boldsymbol{\varphi}$ 的各次幂彼此可交换，故有
$$\boldsymbol{\varphi} \circ \boldsymbol{\psi} = -\frac{1}{a_n}\left(\boldsymbol{\varphi}^n + a_1\boldsymbol{\varphi}^{n-1} + \cdots + a_{n-1}\boldsymbol{\varphi}\right) = \boldsymbol{I}_V,$$
$$\boldsymbol{\psi} \circ \boldsymbol{\varphi} = -\frac{1}{a_n}\left(\boldsymbol{\varphi}^n + a_1\boldsymbol{\varphi}^{n-1} + \cdots + a_{n-1}\boldsymbol{\varphi}\right) = \boldsymbol{I}_V.$$

由命题 4.1.1 可知 $\boldsymbol{\varphi}$ 是双射（可逆映射），又 $\boldsymbol{\varphi}$ 是 $V$ 上的线性变换，因此 $\boldsymbol{\varphi}$ 是 $V$ 上的自同构。 $\square$

---

## Problem 7

> 设 $\boldsymbol{\varphi}$ 是 $n$ 维线性空间 $V$ 上的线性变换，证明：$\boldsymbol{\varphi}$ 是可逆变换的充分必要条件是 $\boldsymbol{\varphi}$ 将 $V$ 的基变为基。

**证明**：

- **必要性（$\Rightarrow$）**：  
  设 $\boldsymbol{\varphi}$ 是可逆线性变换，$\{\boldsymbol{e}_1, \boldsymbol{e}_2, \dots, \boldsymbol{e}_n\}$ 是 $V$ 的任意一组基。  
  假设存在数 $c_1, c_2, \dots, c_n \in \mathbb{K}$，使得
  $$c_1\boldsymbol{\varphi}(\boldsymbol{e}_1) + c_2\boldsymbol{\varphi}(\boldsymbol{e}_2) + \cdots + c_n\boldsymbol{\varphi}(\boldsymbol{e}_n) = \boldsymbol{0}.$$
  由 $\boldsymbol{\varphi}$ 的线性性，有
  $$\boldsymbol{\varphi}(c_1\boldsymbol{e}_1 + c_2\boldsymbol{e}_2 + \cdots + c_n\boldsymbol{e}_n) = \boldsymbol{0}.$$
  两边同时作用 $\boldsymbol{\varphi}^{-1}$（利用 $\boldsymbol{\varphi}^{-1}(\boldsymbol{0}) = \boldsymbol{0}$），得
  $$c_1\boldsymbol{e}_1 + c_2\boldsymbol{e}_2 + \cdots + c_n\boldsymbol{e}_n = \boldsymbol{0}.$$
  因为 $\{\boldsymbol{e}_1, \dots, \boldsymbol{e}_n\}$ 线性无关，故 $c_1 = c_2 = \cdots = c_n = 0$。  
  由此知 $\{\boldsymbol{\varphi}(\boldsymbol{e}_1), \dots, \boldsymbol{\varphi}(\boldsymbol{e}_n)\}$ 是 $n$ 维空间 $V$ 中的 $n$ 个线性无关向量，从而是 $V$ 的一组基。

- **充分性（$\Leftarrow$）**：  
  设存在 $V$ 的一组基 $\{\boldsymbol{e}_1, \dots, \boldsymbol{e}_n\}$，使其像 $\{\boldsymbol{\varphi}(\boldsymbol{e}_1), \dots, \boldsymbol{\varphi}(\boldsymbol{e}_n)\}$ 仍是 $V$ 的一组基。下证 $\boldsymbol{\varphi}$ 为双射：

  1. **单射**：设 $\boldsymbol{\alpha}_1, \boldsymbol{\alpha}_2 \in V$ 满足 $\boldsymbol{\varphi}(\boldsymbol{\alpha}_1) = \boldsymbol{\varphi}(\boldsymbol{\alpha}_2)$。将它们在基 $\{\boldsymbol{e}_1, \dots, \boldsymbol{e}_n\}$ 下表示为
     $$\boldsymbol{\alpha}_1 = \sum_{i=1}^n x_i \boldsymbol{e}_i, \qquad \boldsymbol{\alpha}_2 = \sum_{i=1}^n y_i \boldsymbol{e}_i.$$
     由 $\boldsymbol{\varphi}(\boldsymbol{\alpha}_1 - \boldsymbol{\alpha}_2) = \boldsymbol{0}$ 及线性性，得
     $$\sum_{i=1}^n (x_i - y_i)\boldsymbol{\varphi}(\boldsymbol{e}_i) = \boldsymbol{0}.$$
     因为 $\{\boldsymbol{\varphi}(\boldsymbol{e}_1), \dots, \boldsymbol{\varphi}(\boldsymbol{e}_n)\}$ 线性无关，故对一切 $i = 1, \dots, n$ 有 $x_i = y_i$，即 $\boldsymbol{\alpha}_1 = \boldsymbol{\alpha}_2$。因此 $\boldsymbol{\varphi}$ 是单射。

  2. **满射**：任取 $\boldsymbol{\beta} \in V$。因为 $\{\boldsymbol{\varphi}(\boldsymbol{e}_1), \dots, \boldsymbol{\varphi}(\boldsymbol{e}_n)\}$ 是 $V$ 的基，存在 $k_1, \dots, k_n \in \mathbb{K}$ 使得
     $$\boldsymbol{\beta} = \sum_{i=1}^n k_i \boldsymbol{\varphi}(\boldsymbol{e}_i) = \boldsymbol{\varphi}\left(\sum_{i=1}^n k_i \boldsymbol{e}_i\right).$$
     令 $\boldsymbol{\alpha} = \sum_{i=1}^n k_i \boldsymbol{e}_i \in V$，则 $\boldsymbol{\varphi}(\boldsymbol{\alpha}) = \boldsymbol{\beta}$。因此 $\boldsymbol{\varphi}$ 是满射。

  综上，$\boldsymbol{\varphi}$ 是双射，故存在逆映射 $\boldsymbol{\varphi}^{-1}$。又对任意 $\boldsymbol{\beta}_1, \boldsymbol{\beta}_2 \in V$ 及 $k, l \in \mathbb{K}$，记 $\boldsymbol{\alpha}_1 = \boldsymbol{\varphi}^{-1}(\boldsymbol{\beta}_1),\ \boldsymbol{\alpha}_2 = \boldsymbol{\varphi}^{-1}(\boldsymbol{\beta}_2)$，则
  $$\boldsymbol{\varphi}(k\boldsymbol{\alpha}_1 + l\boldsymbol{\alpha}_2) = k\boldsymbol{\varphi}(\boldsymbol{\alpha}_1) + l\boldsymbol{\varphi}(\boldsymbol{\alpha}_2) = k\boldsymbol{\beta}_1 + l\boldsymbol{\beta}_2,$$
  两边作用 $\boldsymbol{\varphi}^{-1}$ 得 $\boldsymbol{\varphi}^{-1}(k\boldsymbol{\beta}_1 + l\boldsymbol{\beta}_2) = k\boldsymbol{\varphi}^{-1}(\boldsymbol{\beta}_1) + l\boldsymbol{\varphi}^{-1}(\boldsymbol{\beta}_2)$，故 $\boldsymbol{\varphi}^{-1}$ 也是线性变换。因此 $\boldsymbol{\varphi}$ 是可逆变换。 $\square$
