---
title: "Geometric Couplings for Positive Random Features Across All Input Scales"
date: 2026-12-28T00:23:00+08:00
draft: false
author: [""]
summary: "When can a single arrangement of Gaussian projection vectors reduce softmax kernel estimation error at every input scale? We give a test based on ordered sums and characterize exact optimality for four features."
tags: ["Random Features", "Softmax Kernel", "Variance Reduction"]
categories: ["Preprints"]
ShowToc: true
hideMeta: true
texFacsimile: true
paper:
  title: "Geometric Couplings for Positive Random Features Across All Input Scales"
  venue: "Preprint v1.1"
  year: 2026
  pdf: "/papers/geometric-couplings.pdf"
---

[Download the full paper (PDF, 18 pages)](/papers/geometric-couplings.pdf)

**AI disclosure.** AI generated most of this paper. My contribution was limited to providing a few suggestions for the proofs of Theorem 1 and Theorem 2.\
**Just for fun.** I will not submit this paper to any academic conference or journal.

## Abstract

Positive random features estimate the softmax kernel using Gaussian projection vectors. Their directions can depend on the sampled lengths. We study which choices reduce mean squared error simultaneously at every nonzero input scale. For $4\le m\le d+1$, we give a rule that retains independent Gaussian radii and strictly improves on cyclic SimRFs+ in expectation at every such scale. The rule checks finitely many lower moments of the squared pairwise sums and uses one weak majorization test to control all remaining orders. Increasing the test order expands the acceptance set monotonically without requiring kernel inputs. For fixed $m$ and fixed scale, the improvement in normalized mean squared error has order $d^{-1}$. With four features we characterize exactly when the Jensen lower bound is attainable and prove that the probability of failure is asymptotic to $3\sqrt{15}(5/9)^d/(2\sqrt{\pi d})$. We also characterize simultaneous optimality for all positive quadruples and for almost every length vector with $m\ge3$, under the dimension assumptions stated below. Outside the four-feature case, almost every length vector satisfying the strict polygon inequality admits no simultaneous optimum. Finally, if dependence among radii is permitted, a local rearrangement strictly improves every independent-radius rule in the stated geometric class for $4\le m\le d+1$.

**Keywords** — positive random features, softmax kernel, geometric coupling, weak majorization, variance reduction

## 1. Introduction

A randomized feature map is typically sampled once and reused on many inputs. For the softmax kernel, the geometry that minimizes the error at one pair of inputs can depend on the scalar $v=\|x+y\|$. This raises two questions. Can one improve an existing algorithm for every $v>0$ using a single input-independent rule? When can one rule attain the pointwise optimum at every scale?

Reid et al. [1, Theorem 3.4] prove optimality of a regular simplex within the class where directions are independent of the sampled norms. Their Section 3.2 allows length-dependent directions. Equation (12) gives the full conditional objective, and equations (15)–(17) motivate a cyclic update by keeping the first nonconstant term of its small-scale expansion. Their released implementation initializes a regular simplex and uses five sweeps by default [2]. We analyze the single-block exact-rotation version of that update, including any fixed positive number of sweeps. The original block has $m=d$. We explicitly extend the same initialization and update to $m$ vertices in dimension $d\ge m-1$.

Reid et al. [3, Section 3] also study dependence between lengths. They solve the two-frequency coupling problem for orthogonal random Laplace features, derive a pairwise construction, and identify the unrestricted antithetic optimum for two frequencies. We first keep the independent length law fixed. Section 8 then allows the length law to change while preserving every marginal.

The main distinction is between **uniform improvement** and **simultaneous optimality**. The former compares two algorithms at every input scale. The latter compares one geometry with every admissible geometry at every scale. Our results separate the two.

| Result | Assumptions | Conclusion |
|---|---|---|
| Lemma 3.1 | Feasible candidate, positive integer order | Nested acceptance sets and a guarantee for the full series |
| Theorem 1 | $4\le m\le d+1$, independent radii | Strict improvement over cyclic SimRFs+ for every $v>0$ |
| Theorem 2 | Fixed $m\ge4$ and $v>0$, growing $d$ | Normalized improvement of order $1/d$ |
| Proposition 3 and Theorem 4 | $m=4$, $d\ge3$ | Exact feasibility test and sharp failure asymptotics |
| Theorems 5 and 6 | Positive radii, with genericity specified below | Classification of geometries optimal at every scale |
| Theorem 7 | $4\le m\le d+1$, joint radii may change | A simultaneous improvement over any independent-radius rule |

## 2. Conditional geometry and mean squared error

### 2.1. Sampling model

Let $m\ge2$ be the number of features, $d\ge1$ the dimension, $x,y\in\mathbb R^d$, $B=\|x\|^2+\|y\|^2$, and $v=\|x+y\|$. Sample positive lengths $r_1,\ldots,r_m$ with $r_i^2\sim\chi_d^2$. Unless stated otherwise, the lengths are independent. Conditional on them, choose vectors $w_i\in\mathbb R^d$ with $\|w_i\|=r_i$. The geometry may use auxiliary randomness independent of the inputs. Apply one independent Haar-distributed orthogonal matrix $Q$ to the entire configuration. Each $Qw_i$ is marginally standard Gaussian. Thus

$$
\widehat K(x,y)=\frac1m\sum_{i=1}^m
\exp\left((Qw_i)^\top(x+y)-\frac B2\right),
\qquad
\mathbb E\widehat K(x,y)=\exp(x^\top y).
$$

Use the notation

$$
a_i=r_i^2,\quad S=\sum_i a_i,\quad N=\binom m2,\quad
G_{ij}=w_i^\top w_j,\quad t_{ij}=\|w_i+w_j\|^2=a_i+a_j+2G_{ij}.
$$

An edge is an unordered pair $i<j$. For a fixed $d$, define

$$
f_v(t)=\sum_{k=0}^\infty
\frac{(v^2t/4)^k}{k!(d/2)_k},
\qquad
F_v(G)=\sum_{i<j}f_v(t_{ij}),
\tag{1}
$$

where $(b)_k=b(b+1)\cdots(b+k-1)$ and $(b)_0=1$. For $v>0$, $f_v$ is strictly increasing and strictly convex on $[0,\infty)$.

For a uniform unit vector $U$, the even moments of $U_1$ are $(1/2)_k/(d/2)_k$ and its odd moments vanish. Expanding the exponential gives $\mathbb E\exp(v\sqrt t\,U_1)=f_v(t)$. Consequently each cross term of the conditional second moment contributes $e^{-B}f_v(t_{ij})$ before the factor $m^{-2}$. The diagonal terms have identical expectations under every rule with the same radial marginals. Two such rules $A$ and $C$ therefore satisfy

$$
\operatorname{MSE}_A-\operatorname{MSE}_C
=\frac{2e^{-B}}{m^2}
\left(\mathbb E_A F_v(G_A)-\mathbb E_C F_v(G_C)\right).
\tag{2}
$$

The expectation in (2) includes the lengths. All geometric comparisons use the common independent rotation above. Gaussian marginals alone do not imply the conditional cross-term identity used in (2). Conditional on fixed lengths, the first moment is independent of the chosen directions, although it need not equal the kernel. At $v=0$ the estimator is deterministic, so every strict comparison below assumes $v>0$.

### 2.2. A convex formulation at a prescribed scale

**Lemma 1.** For $m\ge2$, positive $a_i$, $v>0$, and $d\ge m-1$, the problem of minimizing (1) over realizable geometries has the same value as

$$
\min_{G\succeq0,\ \operatorname{diag}(G)=a} F_v(G).
\tag{3}
$$

The minimizing Gram matrix is unique and has rank at most $m-1$.

**Proof.** The feasible set is compact since $|G_{ij}|\le\sqrt{a_i a_j}$. It is convex, and the objective is strictly convex in the free off-diagonal entries. A positive definite matrix cannot minimize the objective since one can decrease a single symmetric pair of off-diagonal entries by a sufficiently small amount while retaining positive definiteness. Thus the minimizer is singular, and a Gram factorization realizes it in dimension at most $m-1$. $\square$

This observation gives an exact optimization problem at any chosen scale. An optimizer that depends on $v$ would require knowledge of the input pair. We next construct a rule that uses only the sampled geometry.

## 3. An input-independent improvement rule

### 3.1. A centered candidate

Write $s=\sum_i w_i$. Direct summation gives

$$
\sum_{i<j}t_{ij}=(m-2)S+\|s\|^2,\qquad
\sum_{j\ne i}t_{ij}=(m-4)a_i+S+2w_i^\top s.
\tag{4}
$$

We call a configuration centered when $s=0$. Let $\mathbf 1$ denote the all-ones vector and put

$$
P=I-\frac{\mathbf1\mathbf1^\top}{m},\qquad
\beta_i=\frac{m}{m-2}\left(a_i-\frac{S}{m(m-1)}\right),
\qquad
G^{\mathrm c}=P\operatorname{diag}(\beta)P.
\tag{5}
$$

Here $m\ge3$. Expanding shows that $G^{\mathrm c}_{ii}=a_i$, $G^{\mathrm c}\mathbf1=0$, and its edge values are

$$
t^{\mathrm c}_{ij}
=\frac{m-4}{m-2}(a_i+a_j)+\frac{2S}{(m-1)(m-2)}.
\tag{6}
$$

If $G^{\mathrm c}\succeq0$, its rank is at most $m-1$. The inequalities $\beta_i\ge0$ give a convenient sufficient test. With $d\ge m$ and nonnegative $\beta_i$, one can take the rows of $P\operatorname{diag}(\sqrt{\beta})$ and append zero coordinates when necessary.

**Lemma 2.** Whenever (5) is realizable, it uniquely minimizes $\sum_{i<j}t_{ij}^2$ in Gram space among centered configurations with the specified lengths.

**Proof.** For a centered configuration let $h_{ij}=t_{ij}-t^{\mathrm c}_{ij}$ for $i\ne j$. Each row of $h$ sums to zero by (4). Since (6) is a constant plus two vertex terms, $\sum_{i<j}t^{\mathrm c}_{ij}h_{ij}=0$. It follows that

$$
\sum_{i<j}t_{ij}^2
=\sum_{i<j}(t^{\mathrm c}_{ij})^2+\sum_{i<j}h_{ij}^2.
\tag{7}
$$

Equality determines every off-diagonal entry of $G$. $\square$

The candidate therefore minimizes the coefficient of $v^4$ after the coefficient of $v^2$ has been minimized by centering. A separate test controls all higher powers.

### 3.2. A certificate for every scale

Weak majorization has been used to compare entire families of geometric energies [5]. Here the quantities to be ordered are squared pairwise sums at prescribed, possibly unequal radii.

For a vector $t$ of $N$ edge values, write $t^\downarrow$ for its entries sorted in nonincreasing order and $L_k(t)=\sum_{\ell=1}^k t^\downarrow_\ell$, with $L_0=0$. For a baseline configuration $G_+$, write $t^+$ for its edge values.

**Algorithm 1. Selection by weak majorization**

1. Generate the baseline vectors at the sampled lengths and compute $t^+$.
2. Construct (5) and (6). If $G^{\mathrm c}$ fails the positive semidefiniteness test, retain the baseline.
3. Otherwise select $G^{\mathrm c}$ exactly when $L_k(t^{\mathrm c})\le L_k(t^+)$ for every $1\le k\le N$. Retain the baseline in all other cases.
4. Realize the selected Gram matrix in $\mathbb R^d$ and apply a common independent Haar rotation.

The total-sum test follows from (4) and can be omitted. The two sorts cost $O(m^2\log m)$ operations. A general spectral factorization costs $O(m^3)$, in addition to the baseline and rotation. The guarantee is in exact arithmetic. In a numerical implementation one can retain the baseline whenever feasibility or an inequality cannot be certified.

For any two edge lists in the comparison, define $D_q=\sum_e[(t^+_e)^q-(t^{\mathrm c}_e)^q]$, where $e$ ranges over unordered edges.

**Lemma 3.** On every replacement accepted by Algorithm 1, $D_q\ge0$ for every integer $q\ge1$ and

$$
F_v(G_+)-F_v(G^{\mathrm c})
\ge \frac{v^2}{2d}D_1+\frac{v^4}{8d(d+2)}D_2.
\tag{8}
$$

If the sorted edge lists differ, $D_2>0$.

**Proof.** With $(z)_+=\max(z,0)$, one has

$$
\sum_e(t_e-u)_+=\max_{0\le k\le N}\{L_k(t)-ku\},\qquad u\ge0.
$$

The test orders these functions pointwise. For $q\ge2$ integrate the inequality using

$$
t^q=q(q-1)\int_0^\infty (t-u)_+u^{q-2}\,du.
$$

The right derivatives of the piecewise linear functions recover the counts of values above each threshold. Different sorted lists of the same size thus give a strict inequality on an interval, proving strictness for $q=2$. The case $q=1$ follows from (4). Keeping the first two nonconstant terms in a series of nonnegative differences proves (8). $\square$

The same test compares sums of any increasing convex function on the two lists. To see this, linearly interpolate the function on the union of the two finite sets of edge values. The interpolant is a constant plus a nonnegative multiple of $t$ and a nonnegative linear combination of $(t-u)_+$ terms. The proof above compares each of these terms.

### 3.3. A higher-order moment test

Algorithm 1 compares every increasing convex function of the edge values. For (1), comparing the positive integer moments suffices. We can check finitely many low moments directly and certify the entire remaining series with one partial-sum test. This argument uses the distinction between majorization and comparisons of power sums [5, 6].

**Algorithm 1 with order $p$.** Fix a positive integer $p$ before sampling. Keep the feasibility test and the common rotation of Algorithm 1. Replace Step 3 by the following test, writing $t^p$ for entrywise powers and $D_q$ for the baseline power sum minus the candidate power sum as in Lemma 3. Accept the candidate if and only if

$$
\begin{aligned}
D_q &\ge 0 && (1\le q<p),\\
L_k\big((t^{\mathrm c})^p\big)&\le L_k\big((t^+)^p\big)
&& (1\le k\le N).
\end{aligned}
\tag{8a}
$$

Otherwise retain the baseline. The choice $p=1$ recovers Algorithm 1. By (4), $D_1=\|\sum_i w_i^+\|^2\ge0$ for the baseline vectors $w_i^+$. Only the first-moment total can be skipped on this basis. For $p>1$ the last powered partial sum must still be checked.

**Lemma 3.1.** Every accepted replacement satisfies (8) and decreases $F_v$ strictly for every $v>0$ if the sorted edge lists differ. For the same baseline and candidate, the acceptance sets are nested as the integer order $p$ increases. Thus raising the order never increases the selected objective $F_v$ in exact arithmetic.

**Proof.** For every integer $q\ge p$, the function $z\mapsto z^{q/p}$ is increasing and convex on $[0,\infty)$. Applying the comparison from Section 3.2 to the powered lists gives $D_q\ge0$. The first line of (8a) covers the remaining positive integers. Equation (8) follows term by term. If the sorted lists differ, so do their $p$th powers. Applying the strict quadratic comparison in Lemma 3 to those powered lists gives $D_{2p}>0$, and its coefficient in (1) is positive.

Now let $r>p$ be an integer. The preceding argument gives every moment inequality required below order $r$. For each $k$, truncate both descending lists of $p$th powers to their first $k$ entries. All partial-sum inequalities still hold on these truncated lists. Applying $z\mapsto z^{r/p}$ to them gives the $k$th inequality at order $r$. This proves nesting. $\square$

**Implementation.** Sort each list once. Divide both by their common largest entry, which is positive for the feasible centered candidate by (4). This positive rescaling preserves every comparison. Compute successive powers by multiplication, recording each lower-order total. The extra work after sorting is $O(pN)$ with $O(N)$ working storage. Appendix A.4 reports the effect of the order on independently sampled lengths.

## 4. Strict improvement over cyclic SimRFs+

### 4.1. The comparison algorithm

Let $u_1,\ldots,u_m$ be unit vectors with $u_i^\top u_j=-1/(m-1)$ for $i\ne j$. Initialize $w_i=r_i u_i$. A sweep updates indices in order, using the latest vectors in each step,

$$
w_i\ \longleftarrow\
-r_i\,\frac{\sum_{j\ne i}w_j}{\left\|\sum_{j\ne i}w_j\right\|}.
\tag{9}
$$

For definiteness, leave the vector unchanged when the denominator vanishes. A fixed permutation of the order is equivalent to relabeling. We write $G_+$ for the output after $T\ge1$ complete sweeps. Equation (9) is the cyclic version of equation (17) in [1] used in the public implementation [2].

**Theorem 1.** Suppose $4\le m\le d+1$ and $r_i$ are independent $\chi_d$ variables. For every positive integer $T$, Algorithm 1 applied to (9) satisfies

$$
\operatorname{MSE}_{\mathrm{new}}(x,y)
<\operatorname{MSE}_{+}(x,y)
\qquad\text{for every }x,y\text{ with }\|x+y\|>0.
\tag{10}
$$

This comparison holds for every integer order $p\ge1$ in (8a), with a single selection rule for all scales. Strictness in (10) concerns the expectation over sampling, with weak improvement in the conditional objective for every length vector.

**Proof.** By Lemma 3.1, it suffices to prove (10) for $p=1$. Lemma 3 gives the weak comparison. We exhibit an open set of lengths on which all proper partial-sum inequalities are strict. For small $\varepsilon>0$, set

$$
r_1=\sqrt{1+\frac{2m}{m-1}\varepsilon^2},\quad
r_2=1+\varepsilon,\quad r_3=1-\varepsilon,\quad
r_i=1\quad (i\ge4).
\tag{11}
$$

The first update gives $w_1=u_1-\varepsilon(u_2-u_3)$. Its norm is exactly $r_1$ since $u_1$ is orthogonal to $u_2-u_3$. The vectors now sum to zero, so every subsequent update is stationary.

At $\varepsilon=0$ every edge has value $b=2(m-2)/(m-1)$. Define

$$
A=\frac{2(m-2)}{m-1},\qquad H=\frac4{m-1},\qquad
C=\frac{2(m-4)}{m-2}.
$$

The first-order coefficients of the two edge lists about $b$ are given below. Each column indexed by $j\ge4$ has multiplicity $m-3$.

$$
\begin{array}{c|ccccc}
 & (2,j),\ j\ge4 &(1,3)&(3,j),\ j\ge4&(1,2)&\text{other edges}\\
\hline
t^+ & A & H &-A&-H&0\\
t^{\mathrm c} & C &-C &-C& C&0
\end{array}
\tag{12}
$$

For instance, the coefficient on edge $(1,2)$ in the first row is $2(1-1/(m-1))-2m/(m-1)=-H$. The second row follows from (6).

Each coefficient list is symmetric about zero. The largest $m-2$ entries of the first list are $m-3$ copies of $A$ and one of $H$. Those of the second list are $m-2$ copies of $C$, including the case $C=0$. We have

$$
A\ge H,\qquad A>C,\qquad
(m-3)A+H-(m-2)C=\frac8{m-1}>0.
$$

Thus the first list has strictly larger partial sums through $k=m-2$. Between $m-2$ and $N-(m-2)$ the additional coefficients are zero. Symmetry gives the remaining proper partial sums. Since each $L_k$ is the maximum of finitely many linear functions, the $O(\varepsilon^2)$ remainders cannot change the strict comparisons for sufficiently small positive $\varepsilon$.

All $\beta_i$ are strictly positive near equal lengths. The finite sequence of updates is continuous at (11) since its denominators are positive there. The strict inequalities persist on an open neighborhood. The total-sum inequality always holds by (4). The joint length density is positive on this neighborhood, and (8) is strict there for every $v>0$. Equation (2) completes the proof. $\square$

### 4.2. Two examples in exact arithmetic

**A centered baseline at four features.** For $m=4$ take $\varepsilon=1/4$ in (11). The lengths are $(\sqrt{7/6},5/4,3/4,1)$ and $S=103/24$. In both centered configurations, complementary pairs have equal edge values.

| Configuration | $t_{12}=t_{34}$ | $t_{13}=t_{24}$ | $t_{14}=t_{23}$ |
|---|---:|---:|---:|
| Cyclic update after any positive number of sweeps | $17/16$ | $83/48$ | $3/2$ |
| Centered candidate | $103/72$ | $103/72$ | $103/72$ |

The candidate is feasible since $\min_i a_i>S/12$. Here $D_1=0$ and $D_2=793/1728$. Both configurations minimize the leading term, yet (8) gives a strictly positive gap at every nonzero scale. The example also explains why taking more sweeps cannot remove the discrepancy.

**An exact separation at seven features.** Take $m=7$, $d\ge6$, and

$$
(r_1,\ldots,r_7)=(\sqrt{68/3},2,3,4,4,5,5).
$$

The sum and sum of squares of the last six radii are 23 and 95. Their initial resultant has squared norm $(7\cdot95-23^2)/6=68/3$. The first update therefore centers the configuration and all later updates leave it unchanged. For $j\ge2$ we have $G^+_{1j}=r_j(23-7r_j)/6$, while $G^+_{ij}=-r_i r_j/6$ for $2\le i<j$. All $\beta_i$ are positive. Substitution into (6) and sorting the 21 edges give

$$
L_3(t^+)-L_3(t^{\mathrm c})=-\frac25,\qquad
\min_{1\le k\le21}
\left[L_k\big((t^+)^2\big)-L_k\big((t^{\mathrm c})^2\big)\right]
=\frac{3422}{675}>0 .
$$

The minimum in the second comparison occurs at $k=3$. The first-order test rejects, while the second-order test accepts. Both decisions persist on an open neighborhood for each fixed positive number of sweeps by continuity of the updates, strict positivity of the $\beta_i$, and the identity $D_1=\|\sum_i w_i^+\|^2$. By Lemma 3.1 and the positive density of independent $\chi_d$ radii, the order-two rule has strictly smaller expected MSE than the order-one rule for $m=7$, $d\ge6$, and every $v>0$.

### 4.3. Size of the improvement

**Theorem 2.** Fix $m\ge4$ and $v>0$. Under the assumptions of Theorem 1, as $d\to\infty$,

$$
e^B\left(\operatorname{MSE}_+-\operatorname{MSE}_{\mathrm{new}}\right)
=\Theta_{m,v}(d^{-1}).
\tag{13}
$$

The bounds hold uniformly over the number of complete sweeps $T\ge1$ and the test order $p\ge1$ in exact arithmetic. The lower bound uses a neighborhood accepted at $p=1$ and hence at all higher orders by Lemma 3.1. The upper bound below applies to any accepted replacement by (5). The statement keeps $m$ fixed. It gives no rate in the regime $m=d\to\infty$.

**Proof.** We first establish a local stability estimate for (9). After updating one vector the residual sum $s$ is parallel to that vector, unless $s=0$, in which case the remaining updates are stationary. For the next index $j$,

$$
\|s_{\mathrm{new}}\|=\left|\|w_j\|-\|w_j-s\|\right|,
\qquad
\|w_j^{\mathrm{new}}-w_j\|\le 2\|s\|.
$$

Choose $1/(m-1)<\rho<1$. In a sufficiently small neighborhood of the unit regular simplex the first expression is at most $\rho\|s\|$. Indeed, along the segment $w_j-ts$ with $0\le t\le1$, the absolute inner product between the unit segment vector $(w_j-ts)/\|w_j-ts\|$ and the direction updated in the preceding step is at most $\rho$ by continuity. Integrating the derivative of the norm gives the bound. Consecutive indices are distinct, including across sweeps.

For clarity, choose a ball of radius $\delta_0$ around the simplex in the maximum row norm on which this estimate holds. If the state after the first update is within $\delta_0/2$ and $2\|s\|/(1-\rho)<\delta_0/2$, the geometric series of subsequent changes keeps all iterates inside the ball. Both conditions hold for lengths sufficiently close to one. The argument proves convergence there as well as bounds independent of the number of sweeps.

**Lower bound.** At (11) both lists have the same sum. Squaring the deviations from $b$ in (12) gives

$$
\begin{aligned}
D_2
&=\left[2(m-3)A^2+2H^2-2(m-2)C^2\right]\varepsilon^2
+O_m(\varepsilon^3)\\
&=\frac{8m^2(m-3)}{(m-1)^2(m-2)}\varepsilon^2+O_m(\varepsilon^3).
\end{aligned}
\tag{14}
$$

Perturb every length in (11) by at most $\eta\varepsilon$. The first update is smooth near equal lengths, so the state differs from the unperturbed one by $O_m(\eta\varepsilon)$ and its residual has the same order. The preceding contraction bounds all further changes by $O_m(\eta\varepsilon)$. The candidate edge values are smooth as well. For a fixed sufficiently small $\eta>0$, the order-$\varepsilon$ slack in each proper partial sum persists. The difference between the two sums of squared deviations from $b$ changes by at most $O_m(\eta\varepsilon^2)$. Passing from squared deviations to raw squares adds $2bD_1\ge0$. Hence $D_2\ge c_m\varepsilon^2$ throughout this neighborhood for some $c_m>0$.

Take $\varepsilon=d^{-1/2}$ and multiply all lengths by $\sqrt d$. The update and the candidate are homogeneous in the lengths, so the new $D_2$ is at least $c_m d$. The rescaled neighborhood has fixed positive width, and its center minus $\sqrt d\,\mathbf1$ converges to $(0,1,-1,0,\ldots,0)$. The central limit theorem applied to the squared lengths gives $\chi_d-\sqrt d\Rightarrow N(0,1/2)$. Independence implies a probability bounded below by a positive constant. Equations (2) and (8) give the claimed lower bound.

**Upper bound.** Put $M=\max_i|r_i-\sqrt d|$. On $M\le\delta\sqrt d$, for fixed sufficiently small $\delta$, the local estimate applied after division by $\sqrt d$ gives

$$
|t_e^+-bd|+|t_e^{\mathrm c}-bd|=O_m(\sqrt d\,M).
$$

Each update minimizes the residual norm in the updated coordinate, so

$$
D_1=\left\|\sum_i w_i^+\right\|^2
\le \left\|\sum_i(r_i-\sqrt d)u_i\right\|^2
\le m^2 M^2.
$$

Termwise differentiation of (1) gives, for $k=0,1,2$,

$$
0\le f_v^{(k)}(t)\le
\left(\frac{v^2}{2d}\right)^k\exp\left(\frac{v^2t}{2d}\right).
$$

Taylor expansion about $bd$ with a bounded second-order remainder now bounds the accepted improvement by $O_{m,v}(M^2/d)$. A rejected replacement gives zero improvement. Moreover $\mathbb E M^2\le\sum_i\mathbb E(a_i-d)^2/d=2m$.

The complement has exponentially small probability by the chi-square Chernoff bound. Since $t_e^+\le2S$, $F_v(G_+)\le N\exp(v^2S/d)$, whose second moment is bounded for sufficiently large $d$ at fixed $m,v$ since $\mathbb E e^{2v^2S/d}=(1-4v^2/d)^{-md/2}$ for $d>4v^2$. Cauchy–Schwarz makes the tail contribution exponentially small. This proves (13). $\square$

**Consequence for convergence.** Theorem 1 also holds for a baseline that takes the limit of (9) wherever it exists and specifies any measurable valid output elsewhere. The lower-bound neighborhood lies inside the convergence region. No global convergence assertion is needed.

## 5. Exact optimality for four features

### 5.1. Attainment of the Jensen bound

At $m=4$, (4) and Jensen's inequality give

$$
F_v(G)\ge6 f_v\left(\frac S3+\frac{\|s\|^2}{6}\right)
\ge6 f_v(S/3).
\tag{15}
$$

For $v>0$, equality requires centering and equal edge values. Equation (6) gives precisely $t_{ij}^{\mathrm c}=S/3$. The only possible equality matrix has diagonal $a_i$ and off-diagonal entries $S/6-(a_i+a_j)/2$. The same argument works for every strictly increasing, strictly convex function of the edge values.

Let $p_i=a_i/S$, $y_i=12p_i-1$, and let $e_j(y)$ denote the elementary symmetric polynomial of degree $j$ in the four $y_i$.

**Proposition 3.** Let $m=4$ and $d\ge3$. The bound in (15) is attained if and only if

$$
e_2(y)=\sum_{i<j}y_i y_j\ge0,\qquad
e_3(y)=\sum_{i<j<k}y_i y_j y_k\ge0.
\tag{16}
$$

**Proof.** Equation (5) becomes $G^{\mathrm c}=(S/6)P\operatorname{diag}(y)P$. On $\mathbf1^\perp$, the characteristic polynomial of the compression of $\operatorname{diag}(y)$ is

$$
\frac14\frac{d}{dz}\prod_{i=1}^4(z-y_i)
=z^3-6z^2+\frac12e_2(y)z-\frac14e_3(y).
\tag{17}
$$

Indeed, in an orthonormal basis with last vector $\mathbf1/2$, the determinant of the upper three-dimensional block of $zI-\operatorname{diag}(y)$ in that basis is the corresponding cofactor. This compression identity is a special case of [7, Lemma 1, equation (15)] with $n=4$, $x=-y$, and $t=z$. The cofactor equals $\tfrac14\sum_i\prod_{j\ne i}(z-y_j)$. All three roots are real by symmetry. Conditions (16) exclude a negative root by the signs in (17). Conversely, three nonnegative roots imply (16) by the elementary coefficient identities. The rank is at most three. $\square$

The simpler condition $\min_i a_i\ge S/12$ implies (16). It is stronger than necessary. For instance, $p=(1,5,5,5)/16$ violates the simpler condition and satisfies (16) strictly.

**Four-feature implementation.** Whenever (16) holds, the constant candidate list passes every partial-sum test against every baseline. Indeed, the average of the $k$ largest baseline entries is at least the baseline average, which by (4) is at least $S/3$. Thus one can check (16) before generating the baseline and skip all cyclic updates on success.

### 5.2. Sharp probability of failure

**Theorem 4.** Let $a_1,\ldots,a_4$ be independent $\chi_d^2$ variables, $d\ge3$, and let $p_d=\Pr(G^{\mathrm c}\not\succeq0)$. With $\alpha=d/2$ and $U_0=25/12^4$,

$$
p_d\le\min\left\{1,\frac{\Gamma(4\alpha)}{6\Gamma(\alpha)^4}U_0^{\alpha-1}\right\},
\qquad
p_d\sim\frac{3\sqrt{15}}{2\sqrt{\pi d}}\left(\frac59\right)^d .
\tag{18}
$$

This is the failure probability for the equality construction in (15). Other simultaneously optimal geometries are considered in Section 6.

**Proof.** The change of variables $a_i=Sp_i$ gives the Dirichlet density $\Gamma(4\alpha)U^{\alpha-1}/\Gamma(\alpha)^4$ in the first three simplex coordinates, where $U=\prod_i p_i$ and $p_4=1-\sum_{i=1}^3p_i$.

**Step 1. Maximize the product on the closure of the failure region.** The maximum is positive. It lies on the boundary of positive semidefiniteness because moving toward the uniform vector strictly increases $\log U$ away from the uniform point. At this boundary $e_3(y)=0$. Every singular positive semidefinite compression at an interior simplex point belongs to the failure closure. Along the ray from the uniform point through it, the compressed matrix is affine and a zero quadratic form becomes negative on extending the ray.

At a maximum at least two $y_i$ coincide. Otherwise the monic polynomial $\prod_i(z-y_i)$ has four simple real roots. Increase its constant term slightly while keeping the other coefficients fixed. The four roots remain real and greater than $-1$, their sum remains $8$, and the derivative polynomial (17) is unchanged. The new point still lies on the singular boundary, but evaluating the polynomial at $-1$ shows that $\prod_i(1+y_i)$ has increased. This contradicts maximality.

Relabel so that $y_1=y_2=u$. Testing on $(1,-1,0,0)$ gives $u\ge0$. If $u=0$, the remaining entries sum to $8$ and $(1+y_3)(1+y_4)\le25$. If $u>0$, the conditions on the sum and $e_3$ yield

$$
y_3+y_4=8-2u,\qquad y_3y_4=u(u-4).
$$

Their quadratic discriminant is $64-16u$, so $0<u\le4$. Consequently

$$
\prod_i(1+y_i)=(1+u)^2(3-u)^2\le25.
$$

Equality occurs only at permutations of $y=(0,0,4,4)$. These points have a singular positive semidefinite compression. Thus the only maximizers are the six permutations of $p=(1,1,5,5)/12$, and the maximum is $U_0$. The simplex volume in the chosen coordinates is $1/6$, which proves the finite-dimensional bound.

**Step 2. Compute the local form of the boundary.** Near the displayed maximizer, write

$$
p=\left(\frac s2+x,\frac s2-x,\frac{1-s}{2}+z,\frac{1-s}{2}-z\right),
\qquad h=s-\frac16.
$$

Here $s$ is a scalar local coordinate. The absolute Jacobian in the first three simplex coordinates is one. The equation $e_3(y)=0$ reduces to

$$
(h^2/4-x^2)(2/3-h)+h\left((1/3-h/2)^2-z^2\right)=0.
$$

The derivative in $h$ at the origin is $1/9$ and $e_2(y)>0$ there. Hence the failure side is locally $h<g(x,z)$, where $g=6x^2+O((x^2+z^2)^2)$. With $q=g(x,z)-h\ge0$, the product formula $U=(s^2/4-x^2)((1-s)^2/4-z^2)$ yields

$$
\log(U/U_0)=-\gamma q-\lambda x^2-\mu z^2+o(q+x^2+z^2),
\qquad
(\gamma,\lambda,\mu)=\left(\frac{48}{5},\frac{432}{5},\frac{144}{25}\right).
\tag{19}
$$

**Step 3. Evaluate the integral.** Put $n=\alpha-1$. Away from fixed, disjoint neighborhoods of the six maximizers, compactness bounds $U$ on the failure closure by a constant strictly smaller than $U_0$. In each neighborhood scale $q$ by $1/n$ and $x,z$ by $1/\sqrt n$. The remainder in (19) is bounded in absolute value by half the leading positive form on a sufficiently small neighborhood. Thus dominated convergence applies with an integrable exponential bound. The six neighborhoods contribute

$$
\int_{\mathrm{failure}}U^{\alpha-1}\,dp_1\,dp_2\,dp_3
\sim 6U_0^{\alpha-1}\frac{\pi}{\gamma\sqrt{\lambda\mu}}\,\alpha^{-2}.
$$

By Stirling's formula,

$$
\frac{\Gamma(4\alpha)}{\Gamma(\alpha)^4}
\sim \frac{4^{4\alpha}}{2(2\pi)^{3/2}}\alpha^{3/2}.
$$

Using $256U_0=25/81$, $\gamma\sqrt{\lambda\mu}\,U_0=1/\sqrt{15}$, and $\alpha=d/2$ gives (18). $\square$

The six maximizers identify the leading failure mechanism. Two squared lengths each account for about $1/12$ of the total, while the other two each account for about $5/12$. A bound based only on one small coordinate does not capture this geometry.

## 6. Simultaneous optimality for four lengths

Universal optimality on a sphere and the associated balance conditions are studied in [8, 9]. More general energies on concentric spheres can depend on both radii and the directional inner product [10, Definition 1.2]. In our setting the relevant grouping in (20) is by equal values of $a_i+a_j+2G_{ij}$. For unequal lengths this can differ from grouping by inner product.

A geometry is **simultaneously optimal** at fixed lengths if it minimizes $F_v$ over all configurations with those lengths for every $v>0$. In this section and the next, order the radii as $r_1\ge r_2\ge\cdots\ge r_m>0$, and write $R=\sum_{i=2}^m r_i$.

### 6.1. Two necessary conditions and a collinear case

**Lemma 4.** Suppose $m\ge3$ and $d\ge2$. A simultaneously optimal geometry minimizes $\|\sum_i w_i\|$. Moreover, for every value $\tau$ attained by an edge and every vertex $i$,

$$
\sum_{\substack{j\ne i\\t_{ij}=\tau}}w_j\ \in\ \operatorname{span}(w_i).
\tag{20}
$$

**Proof.** Divide $F_v-N$ by $v^2$ and let $v$ decrease to zero. Equation (4) gives the first assertion by comparison with every fixed competitor.

For the second assertion let $\Pi_i$ be the orthogonal projection onto $w_i^\perp$. Vary $w_i$ tangentially on its sphere. Stationarity for every $v>0$ implies

$$
\sum_{j\ne i} f_v'(t_{ij})\Pi_i w_j=0.
$$

The derivative of (1) is a convergent power series in $v^2$ whose coefficient of $v^{2(k+1)}$ is a strictly positive constant times $t^k$. Thus $\sum_{j\ne i}t_{ij}^k\Pi_i w_j=0$ for all integers $k\ge0$. Grouping equal values and inverting the Vandermonde matrix on the distinct values proves (20). $\square$

The minimum attainable residual norm is $(r_1-R)_+$. One elementary proof adds the vectors in a plane. If the current attainable resultant lengths form $[\ell,u]$, adjoining a vector of length $r$ gives $[\max(0,\ell-r,r-u),u+r]$ by continuous variation of the angle. Induction gives the stated formula. If $r_1\ge R$, equality in the triangle inequality forces every other vector to point opposite to $w_1$.

**Lemma 5.** For $m\ge3$ and $d\ge2$, a simultaneously optimal collinear configuration exists exactly when

$$
r_1\ge R\qquad\text{and}\qquad r_1\ge2r_2+r_3.
\tag{21}
$$

It places $w_1$ opposite to all the other vectors.

**Proof.** First suppose a collinear optimum has another vector on the same side as $w_1$. Rotating $w_1$ slightly decreases at least one same-side edge value $(r_1+r_j)^2>r_1^2$ while increasing only opposite-side edge values $(r_1-r_k)^2<r_1^2$. The right derivative of the objective with respect to $1-\cos\theta$ at zero is therefore negative for large enough $v$. Here we use that for $t>u\ge0$,

$$
\frac{f_v'(t)}{f_v'(u)}\longrightarrow\infty
\qquad (v\to\infty).
\tag{22}
$$

For $u>0$, normalize the positive series for $f_v'(u)$ to a probability distribution on the exponent $k$ of $u^k$. The mass on each fixed finite set tends to zero, as one higher power of $v^2$ eventually dominates it. The ratio is the expectation of $(t/u)^k$. For $u=0$ the denominator has only its leading term. This proves (22).

Consequently $w_1$ must stand alone on its side. Lemma 4 then requires $r_1\ge R$. If $r_1<2r_2+r_3$, we have $(r_2+r_3)^2>(r_1-r_2)^2$. Rotate $w_2$ alone. The edge to $w_1$ increases at rate $2r_1r_2$ with respect to $1-\cos\theta$, while every edge to $j\ge3$ decreases at rate $2r_2r_j$. Equation (22) again contradicts optimality.

Conversely, under (21), the smallest edge incident to vertex 1 in this collinear configuration is at least as large as the largest edge among the other vertices. In every competitor the first group of edges can only increase and the second group can only decrease. The sum of the changes is nonnegative by residual minimality and (4). Applying the tangent inequality for $f_v$ at each original edge, the increasing edges receive slopes at least as large as the slopes of the decreasing edges. The total change in $F_v$ is therefore nonnegative. $\square$

### 6.2. A complete classification for $m=4$

**Theorem 5.** Let $m=4$ and $d\ge3$, with arbitrary positive radii. A simultaneously optimal geometry exists if and only if at least one of the following holds.

1. The two inequalities in (16) hold. The equality matrix (5) is simultaneously optimal.
2. The two inequalities in (21) hold. The collinear geometry of Lemma 5 is simultaneously optimal.

**Proof.** Sufficiency follows from (15) and Lemma 5. For necessity it remains to consider a noncollinear simultaneous optimum. By Lemma 4 and the residual formula it is centered. Its edge values occur in three complementary pairs,

$$
t_{12}=t_{34},\qquad t_{13}=t_{24},\qquad t_{14}=t_{23}.
$$

If all three values coincide, (15) is an equality. Otherwise one of the three matchings has a value distinct from both other matchings. Relabel it as $(1,2),(3,4)$. By (20), $w_1,w_2$ are parallel to the same line, as are $w_3,w_4$. Since the configuration is noncollinear and centered, each pair must cancel. Write it as $u,-u,z,-z$. If $u^\top z\ne0$, the two cross matchings have different positive values, and (20) forces $u,z$ to be collinear. Thus $u^\top z=0$.

Take a unit vector $n$ orthogonal to $u,z$ and $0<h<\min(\|u\|,\|z\|)$. Replace the first pair by

$$
\pm\sqrt{1-h^2/\|u\|^2}\,u+hn
$$

and the second by $\pm\sqrt{1-h^2/\|z\|^2}\,z-hn$. The lengths are unchanged. Two zero edges increase to $4h^2$ and the four cross edges decrease from $L=\|u\|^2+\|z\|^2$ to $L-2h^2$. The derivative of the energy with respect to $h^2$ at zero is $8(f_v'(0)-f_v'(L))<0$. This rules out the remaining case. $\square$

Theorem 5 distinguishes failure of the Jensen equality test from absence of every simultaneous optimum. In particular, the collinear case can remain optimal for very uneven lengths.

## 7. A generic obstruction for other feature counts

The row identity (4) already shows that a centered configuration with constant edge values must satisfy $(m-4)(a_i-a_j)=0$ for all $i,j$. To exclude other configurations one must also rule out simultaneous optima with several distinct edge values. The next argument uses (20) and algebraic independence.

**Theorem 6.** Suppose $m\ge3$, $d\ge2$, and $a_1,\ldots,a_m$ are algebraically independent over $\mathbb Q$. If a simultaneously optimal geometry is noncollinear, then $m=4$, all six edge values coincide, and (5) is realizable in the given dimension. Consequently, for $m\ne4$ a simultaneous optimum exists exactly in case (21). These conclusions hold almost surely under any absolutely continuous joint distribution of the squared lengths.

**Proof.** Algebraic independence fails only on a countable union of zero sets of nonzero rational polynomials, a Lebesgue-null set. We prove the deterministic assertion under independence.

**Step 1. Each edge value forms a complete graph on its incident vertices.** Fix an attained value $\tau$. Let $A$ be the adjacency matrix of the simple graph of all edges with that value, $k_i$ its degrees, and $q$ its number of edges. By (20),

$$
\sum_j A_{ij}w_j=\xi_i w_i,\qquad
2a_i\xi_i=k_i(\tau-a_i)-(Aa)_i.
\tag{23}
$$

For an isolated vertex take $\xi_i=0$. We use commuting derivations $D_i$ with $D_i a_j=\delta_{ij}$ on the field generated over $\mathbb Q$ by the squared lengths and all vector coordinates. To construct them, extend the algebraically independent $a_i$ to a transcendence basis of this finitely generated field. On the rational function field take ordinary formal partial derivatives, fixing the extra basis elements. The remaining extension is finite and separable in characteristic zero, so each derivation extends uniquely [4, Theorem 1.5]. Explicitly, if $p(\theta)=0$ is a minimal polynomial, then $D_i\theta=-(D_i p)(\theta)/p'(\theta)$, where $D_i p$ acts on the coefficients. The commutator is a derivation extending zero and therefore vanishes. This procedure differentiates field identities without assuming a smooth choice of optimizers.

Apply $D_i$ to $q\tau=\sum_{\{j,\ell\}\in E(A)}\|w_j+w_\ell\|^2$. By (23) the contributions involving $D_iw_j$ combine to $2(k_j+\xi_j)w_j^\top D_iw_j=(k_j+\xi_j)D_i a_j$. Thus

$$
qD_i\tau=k_i+\xi_i,\qquad
2q a_iD_i\tau=k_i a_i+k_i\tau-(Aa)_i.
\tag{24}
$$

For distinct $i,j$, applying $D_j$ to the second identity gives $2qa_iD_jD_i\tau=k_iD_j\tau-A_{ij}$. Multiply by $a_j$ and subtract the equation with $i,j$ exchanged. Commutativity gives $k_i a_j D_j\tau-k_j a_i D_i\tau=(a_j-a_i)A_{ij}$. Substituting (24) yields

$$
k_i k_j(a_j-a_i)-k_i(Aa)_j+k_j(Aa)_i
=2q A_{ij}(a_j-a_i).
\tag{25}
$$

On every edge $ij$, comparison of the coefficients of $a_j$ and $a_i$ is valid by algebraic independence. It gives

$$
k_j(k_i+1)=2q=k_i(k_j+1).
$$

All nonisolated vertices therefore have the same degree $k$, with $k(k+1)=2q$. The number of nonisolated vertices is $2q/k=k+1$. They form a single complete graph.

**Step 2. Its size is two or four.** A two-vertex graph forces collinearity of its endpoints by (20). For a clique on a set $J$ of at least three vertices, (20) makes $\sum_{i\in J}w_i$ parallel to every vector in the clique. The clique cannot be collinear. Indeed, among three signed scalars on a line whose pair sums have equal absolute value, two pair sums must agree, forcing two of the scalars to be equal. This contradicts distinct radial lengths. Hence the clique is centered. Apply the row identity (4) within $J$. Its constant edge values imply $(|J|-4)(a_i-a_j)=0$, so $|J|=4$.

**Step 3. The cliques cannot assemble a larger noncollinear optimum.** By Lemma 4 a noncollinear optimum is centered. Partition the vertices into classes according to their unoriented lines. An edge within one class must be a two-vertex clique, because a centered four-clique containing collinear vectors $w_i,w_j$ would have the following property. For any third vertex $k$ in it, equality of $t_{ik}$ and $t_{jk}$ forces the projection of $w_k$ on their common line to equal $-(b_i+b_j)/2$, where $b_i,b_j$ are the signed coordinates of $w_i,w_j$ on that line. The fourth vertex has the same projection. Equal edge values from $i$ to these two vertices then force their lengths to coincide, a contradiction.

Every edge between different classes must therefore belong to a centered four-clique. Fix a vertex $i$ in a class $C$. The four-cliques through $i$ partition its outside neighbors into triples, each summing to $-w_i$. Their number is $h_C=(m-|C|)/3>0$. Centering of the whole configuration gives

$$
\sum_{j\in C}w_j=h_C w_i\qquad(i\in C).
$$

The left side is constant over $i\in C$, so distinct lengths force every class to be a singleton. The identity now gives $h_C=1$, whence $m=4$. All edges lie in the same four-clique. Lemma 5 handles the collinear alternative. $\square$

**Corollary 6.1.** For independent $\chi_d$ radii, $m\ge3$, and $d\ge\max(2,m-1)$, no single input-independent rule attains the minimum expected MSE among all admissible independent-radius rules at every $v>0$.

**Proof.** When $m\ne4$, the open strict polygon region $r_1<R$ has positive probability and almost surely has no simultaneous optimum by Theorem 6. For $m=4$, consider radii near $(1,1,1/3,1/3)$. The polygon inequality is strict and the quadratic form in (5) is negative on $(0,0,1,-1)$. These properties persist on an open set. Apply Theorem 5.

For a fixed scale the unique optimal Gram matrix from Lemma 1 depends continuously on positive lengths. Indeed, minimize over a fixed compact set of unit direction tuples. Every subsequential limit of optimal tuples along converging lengths is optimal at the limit, and all such tuples have the same limiting Gram matrix. A measurable factor can be obtained by pivoted Cholesky with a fixed tie-breaking rule.

An expected optimum must minimize the conditional objective almost surely. Otherwise, some configuration from a countable dense set of unit direction tuples, scaled by the sampled lengths, improves on a set of positive probability by continuity. Switching on that set strictly improves the expectation. This argument also works in the presence of auxiliary randomness. Intersect the full-measure conditions over positive rational scales and use continuity in $v$ to obtain a simultaneous conditional optimum almost surely, a contradiction. $\square$

## 8. A strict improvement when radial dependence is allowed

We now relax independence while keeping every $r_i^2\sim\chi_d^2$. This changes the comparison class. The next construction preserves the marginal Gaussian law of each projection and changes the joint law of the squared lengths on a selected event.

**Theorem 7.** Let $4\le m\le d+1$. Given any rule in the common-rotation model with independent $\chi_d$ radii, there is a rule with the same radial marginals and strictly smaller MSE at every $v>0$. The transformation is independent of $x,y$. More generally, the conclusion holds for any baseline joint law with these marginals that gives positive mass to every open box in $(0,\infty)^m$.

**Proof.** In (6) put

$$
c=\frac{m-4}{m-2}\ge0,\qquad
h=\frac{2}{(m-1)(m-2)}>0,\qquad
b=2c+mh=\frac{2(m-2)}{m-1}.
$$

Thus each candidate edge is a positive linear combination of all squared lengths with coefficient sum $b$. Choose $0<L<H$ sufficiently close together that $H<(m-1)L$. For every vector in $[L,H]^m$ all $\beta_i$ in (5) are strictly positive. In particular, for a mixed vector with entries in $\{L,H\}$ containing both values, every edge in (6) is strictly between $bL$ and $bH$.

Take disjoint small intervals $I$ and $J$ around $L$ and $H$. Given $a^-\in I^m$ and $a^+\in J^m$, exchange the first coordinate between the two vectors to form $a'$ and $a''$. Let $\ell=b\overline{a^-}$ and $u=b\overline{a^+}$, where the bars denote arithmetic means. By continuity and the strict inequalities just proved, choose the intervals so that both mixed candidates are feasible and every mixed edge satisfies

$$
\ell+\Delta\le t_e^{\mathrm c}\le u-\Delta
\tag{26}
$$

for some fixed $\Delta>0$ and every pair of draws. By (4) the sum of the $2N$ mixed edges is $N(\ell+u)$. On the two original draws Jensen's inequality and (4) bound the combined energy below by $N[f_v(\ell)+f_v(u)]$, regardless of the original directions.

Let $l_v$ be the affine interpolant through $(\ell,f_v(\ell))$ and $(u,f_v(u))$. The sum of $l_v$ over the mixed edges equals that same lower bound. Strict convexity and (26) give a strict improvement. In fact $f_v''(t)\ge v^4/[4d(d+2)]$ by (1), so

$$
l_v(t)-f_v(t)\ge\frac{v^4}{8d(d+2)}(t-\ell)(u-t)
\ge\frac{v^4\Delta^2}{8d(d+2)}.
\tag{27}
$$

To implement the rearrangement, remove equal probability masses $p>0$ from the restrictions of the baseline law to $I^m$ and $J^m$. This can be done by thinning each restriction by a constant factor. On the replacement event of probability $2p$, draw independently from the two normalized restrictions, perform the exchange, and choose one of the two mixed vectors with equal probability. Use (5) for its directions. Leave the remaining law unchanged. For each coordinate its two values are merely exchanged or kept, so every one-dimensional marginal is preserved. Equation (27) bounds the improvement in expected $F_v$ below by $2pN v^4\Delta^2/[8d(d+2)]$. Equation (2) finishes the proof. $\square$

**Implication.** Within this model an optimal joint law of the radii at any fixed $v>0$, if attained, cannot have full support on the positive orthant. The proof compares the mixed configurations with a lower bound on the original energy, so it applies even if the original directions were optimized separately at that scale. The selected event can have very small probability. The result gives a strict comparison without a claim of a large practical gain.

## 9. Discussion

The conditional problem has a unique Gram minimizer at every fixed nonzero scale when $d\ge m-1$. Simultaneous optimality is much more restrictive. Four features allow unequal lengths to satisfy both centering and equal values of $\|w_i+w_j\|^2$ for every pair. Theorem 6 rules out a noncollinear simultaneous optimizer for almost every length vector at every other feature count $m\ge3$.

The higher-order test uses a finite set of moments and one comparison of powered partial sums to control all scales at once. In Appendix A.4, at $m=d=64$, the first-order test accepted none of 4,000 blocks. The eighth-order test accepted 2,826 of the same blocks and reduced estimated MSE by about 1.50% at $v=1$. The strict comparison with SimRFs+ assumes cyclic updates, simplex initialization, and exact common rotation. Alternative update schedules, approximate rotations, and comparisons with a globally optimized radial coupling require separate analysis. Theorem 2 quantifies the benefit for fixed block size. Establishing a comparable rate when the block size grows with dimension, especially at $m=d$, remains open here. The results concern pointwise kernel mean squared error. They imply no direct ordering of normalized attention errors or downstream prediction performance.

## Appendix A. Numerical checks

These checks examine algebraic coefficients, the large-deviation prefactor, and acceptance rates under independent sampling. All proofs above are independent of the numerical results.

### A.1. Partial sums and the quadratic gap

We evaluated (11) with $\varepsilon=10^{-4}$ for $m\in\{4,5,6,9,17,64,150\}$. We used the rows of $\sqrt{m/(m-1)}P$ as the unit simplex and set the first updated vector to the negative sum of the others. For every listed $m$, the smallest proper partial-sum difference $L_k(t^+)-L_k(t^{\mathrm c})$ was positive, and the absolute total-sum discrepancy was below $10^{-8}$. To reduce cancellation we computed the difference of the sums of squares after subtracting each list's mean.

| $m$ | Observed $D_2/\varepsilon^2$ | Coefficient in (14) |
|---:|---:|---:|
| 4 | 7.11111115 | 7.11111111 |
| 5 | 8.33333338 | 8.33333333 |
| 6 | 8.64000006 | 8.64000000 |
| 9 | 8.67857150 | 8.67857143 |
| 17 | 8.42916674 | 8.42916667 |
| 64 | 8.12282292 | 8.12282284 |
| 150 | 8.05296093 | 8.05296085 |

### A.2. Failure probability by importance sampling

Theorem 4 predicts $\sqrt d(9/5)^d p_d\to3\sqrt{15}/(2\sqrt\pi)\approx3.27765$. Direct sampling becomes inefficient because failures are exponentially rare. We used a proposal density $g$ that equally mixes the six Dirichlet laws with parameter vectors given by permutations of $4\alpha(1,1,5,5)/12$. Let $f$ be the symmetric Dirichlet density with parameter $\alpha=d/2$. For a proposal draw $p$, define the scaled contribution

$$
Z(p)=\sqrt d(9/5)^d\,\mathbf1_{\{e_2(y)<0\ \mathrm{or}\ e_3(y)<0\}}
\frac{f(p)}{g(p)}.
$$

Both the failure event and the density ratio are permutation invariant. The law of $Z$ is therefore identical under each proposal component and under the mixture. We sampled only the displayed component, evaluated the full mixture denominator in logarithmic arithmetic, and used $n=400{,}000$ independent draws per dimension. A NumPy default random generator initialized with seed 587 was used sequentially in the order shown. The last column reports $\sqrt{\sum_{i=1}^n Z_i^2}/n$, an empirical second-moment scale for Monte Carlo error. This quantity describes sampling variability.

| $d$ | Estimated scaled probability | Empirical error scale |
|---:|---:|---:|
| 4 | 2.8009 | 0.0092 |
| 8 | 3.2847 | 0.0137 |
| 16 | 3.3365 | 0.0178 |
| 40 | 3.2781 | 0.0203 |
| 128 | 3.2316 | 0.0262 |
| 512 | 3.3414 | 0.0372 |
| 2048 | 3.2895 | 0.0683 |

The estimates at large dimensions are consistent with the predicted constant at the resolution of this check. They do not establish a finite-dimensional error bound for the asymptotic approximation.

### A.3. Direct checks of the update and feasibility test

We evaluated five complete sweeps of (9) with $m=d$ in $\{4,5,7,12,25,50\}$. For each size and each $\varepsilon\in\{10^{-2},10^{-3}\}$ we drew 12 perturbations of (11), adding independent uniform noise in $[-0.02\varepsilon/m^2,0.02\varepsilon/m^2]$ to each radius. We used a NumPy default random generator seeded with 440, traversing sizes and perturbation levels in the order listed. All 144 configurations passed the proper partial-sum tests strictly. Direct evaluation of (1) using SciPy's hypergeometric function hyp0f1 with arguments $d/2$ and $v^2t/4$ at $v\in\{0.5,1,3,6\}$ gave a positive energy decrease in all 576 comparisons. This targeted check samples a neighborhood of the proof construction. It gives no estimate of the acceptance frequency for unconditioned radii.

Continuing with the same generator, we sampled 20,000 independent quadruples of $\chi_4^2$ variables. In all cases (16) agreed with an eigenvalue check on $P\operatorname{diag}(y)P$ using a numerical lower tolerance of $-10^{-10}$.

### A.4. Higher-order tests on independent radii

We sampled 17,000 independent blocks with $m=d$ and $a_i$ independent $\chi_d^2$ variables. Within each block all orders used the same lengths, five cyclic sweeps, and the same candidate. We evaluated $p\in\{1,2,4,8,16,32,64\}$ and report three orders below. The acceptance counts are independent of the input scale. The last two columns give the relative reduction in expected MSE at $v=1$ against cyclic SimRFs+, in percent, with one paired standard error in percentage points.

| $m=d$ | Blocks | $p=1$ | $p=8$ | $p=64$ | Gain, $p=8$ | Gain, $p=64$ |
|-----:|-----:|-----:|-----:|-----:|---------:|---------:|
| 8 | 4,000 | 2,157 | 3,249 | 3,328 | $3.646\pm0.057$ | $3.717\pm0.056$ |
| 16 | 4,000 | 238 | 2,966 | 3,256 | $3.184\pm0.036$ | $3.447\pm0.034$ |
| 32 | 4,000 | 3 | 2,888 | 3,329 | $2.387\pm0.025$ | $2.689\pm0.021$ |
| 64 | 4,000 | 0 | 2,826 | 3,478 | $1.498\pm0.016$ | $1.804\pm0.012$ |
| 128 | 1,000 | 0 | 659 | 878 | $0.809\pm0.019$ | $1.059\pm0.014$ |

For reproducibility, let $G_p$ denote the selected Gram matrix and put $b=2(m-2)/(m-1)$. We integrated out the common rotation. For each block we computed

$$
\begin{aligned}
X_p &= \frac{2}{m^2}\left[F_v(G_+)-F_v(G_p)\right],\\
Y &= \frac{e^{2v^2}}{m}-e^{v^2}
+\frac{2}{m^2}\left[F_v(G_+)-(m-2)f_v'(bd)(S-md)\right].
\end{aligned}
$$

The control variate has mean zero because $\mathbb E S=md$, so $\mathbb E Y=e^B\operatorname{MSE}_+$. With $n$ blocks we report $100\widehat g_p$ for $\widehat g_p=\overline X_p/\overline Y$. The estimated standard error is $100\,\operatorname{sd}(X_p-\widehat g_pY)/(\sqrt n\,\overline Y)$, using the sample standard deviation.

We initialized NumPy's default generator separately at seed $81553+m$ for each size. After common rescaling, each required numerical difference had to exceed $10^{-10}$, except for the automatic total at order one. The tolerance guards against near-ties and provides no rigorous rounding guarantee. We evaluated (1) through degree 52 at $v=1$ and checked a subset of entries against SciPy's hyp0f1. Zero observed acceptances at $p=1$ are compatible with Theorem 1. The comparison is exploratory and gives no asymptotic rate for $m=d$.

## References

[1] Isaac Reid, Krzysztof Choromanski, Valerii Likhosherstov, and Adrian Weller. [Simplex Random Features](https://proceedings.mlr.press/v202/reid23a.html). *Proceedings of the 40th International Conference on Machine Learning*, PMLR 202, 28864–28888, 2023. [Full text, Section 3.2](https://proceedings.mlr.press/v202/reid23a/reid23a.pdf#page=4).

[2] Isaac Reid. [Simplex Random Features, reference implementation](https://github.com/isaac-reid/simplex_random_features/blob/main/utils.py#L141-L196). Function `get_simp_plus_features`, lines 141–196 of the version consulted.

[3] Isaac Reid, Stratis Markou, Krzysztof Choromanski, Richard E. Turner, and Adrian Weller. [Variance-Reducing Couplings for Random Features](https://proceedings.iclr.cc/paper_files/paper/2025/hash/3764a9c8abc84c7482f778fefc24f10b-Abstract-Conference.html). *International Conference on Learning Representations*, 2025. [Full text, Section 3](https://proceedings.iclr.cc/paper_files/paper/2025/file/3764a9c8abc84c7482f778fefc24f10b-Paper-Conference.pdf#page=4).

[4] Keith Conrad. [Separability II](https://kconrad.math.uconn.edu/blurbs/galoistheory/separable2.pdf). Expository notes, Theorem 1.5 and Appendix B.

[5] Oleg R. Musin. [Majorization and minimal energy on spheres](https://arxiv.org/abs/2001.04067). arXiv:2001.04067, 2020.

[6] David W. Kribs, Rajesh Pereira, and Sarah Plosker. [Trumping and Power Majorization](https://arxiv.org/abs/1210.6630). arXiv:1210.6630, 2012.

[7] James Saunderson and Pablo A. Parrilo. [Polynomial-sized Semidefinite Representations of Derivative Relaxations of Spectrahedral Cones](https://arxiv.org/pdf/1208.1443#page=11). arXiv:1208.1443, 2012, Section 3.1.

[8] Henry Cohn and Abhinav Kumar. [Universally optimal distribution of points on spheres](https://arxiv.org/abs/math/0607446). Preprint, 2006.

[9] Henry Cohn, Noam D. Elkies, Abhinav Kumar, and Achill Schürmann. [Point configurations that are asymmetric yet balanced](https://arxiv.org/pdf/0812.2579#page=3). arXiv:0812.2579, 2008.

[10] Tsuyoshi Miezaki and Makoto Tagami. [On Euclidean designs and potential energy](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v19i1p2). *The Electronic Journal of Combinatorics*, 19(1), P2, 2012.

