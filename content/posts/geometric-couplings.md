---
title: "Optimal Couplings for Positive Random Features"
date: 2026-12-28T00:23:00+08:00
lastmod: 2026-12-28T23:49:11+08:00
draft: false
showOnHomepage: true
author: [""]
summary: "How should Gaussian random features depend on each other? We derive sharp error bounds for softmax kernels and show how row normalization can reverse the effect of a shared radius."
tags: ["Random Features", "Softmax Kernel", "Variance Reduction", "Attention"]
categories: ["Preprints"]
ShowToc: true
TocOpen: false
hideMeta: true
texFacsimile: true
ShowReadingTime: false
ShowWordCount: false
---

<div class="paper-notes" lang="en">
<p><strong>AI disclosure.</strong> AI generated most of this paper. My contribution was limited to a few suggestions for the proofs of Theorems 1 and 2 in the original version. The numbering has since changed.</p>
<p><strong>Just for fun.</strong> I will not submit this paper to any academic conference or journal.</p>
</div>

## Abstract {#abstract}

We study positive random features with Gaussian row marginals and arbitrary dependence. For fixed squared input scale $t$ and $m\le d+1$ proportional to dimension $d$, the simplex attains the optimal leading relative kernel MSE. Its remaining gap is $(t+3t^2+t^3)/(2md)+o(d^{-2})$. At $m=2d$, orthogonal antipodal pairs attain the optimal leading constant, saving $60.53\%$ at $t=1$ over independent simplex blocks. We characterize the cost of reusing one map across scales. For normalized attention, two inputs with identical attention weights can favor opposite radial couplings. A uniform expansion separates the benefit of sharing a radius from the penalty for variation in $\|q+k_j\|^2$ across keys. For a growing sequence with one key of fixed positive mass, we derive a switching threshold in a family with bounded query-key sums.

## 1. Introduction {#sec-intro}

Dependence among random features can reduce the number needed for a given accuracy. For the softmax kernel $K(x,y)=e^{x^\top y}$, consider the positive estimator

$$
\widehat K(x,y)=\frac1m\sum_{i=1}^m e^{w_i^\top(x+y)-(\|x\|^2+\|y\|^2)/2}.
$$

Each row satisfies $w_i\sim N(0,I_d)$. The joint distribution is free. Can coupling all $m$ rows reduce the leading error beyond the best available geometric designs? If one map must work on many inputs, how much does a sampler lose by not knowing $t=\|x+y\|^2$ in advance?

<strong>A change at the block boundary.</strong> At $t=1$, averaging two independent, individually optimal $d$-row blocks gives asymptotic relative mean squared error $0.21828/(2d)$. An orthogonal frame scaled by independent $\chi_d$ lengths and augmented with its negatives achieves $0.08616/(2d)$ at the same budget. We prove this leading constant is optimal among all couplings with Gaussian row marginals and show that near equality forces nearly antipodal pairs on average.

<strong>What changes within one block.</strong> For $m\le d+1$ proportional to $d$ and fixed $t>0$, the independent-radius simplex of <a href="#bib-simrf" class="cite">Reid et al. (2023)</a> attains the optimal leading error. We separate the second-order gains from coupling lengths and adapting directions. At $m=d$ and $t=1/\sqrt d$, centering removes asymptotically three quarters of the simplex risk. Along every sequence $t\to\infty$, even the optimal relative gain vanishes.

<strong>Why reuse matters.</strong> A kernel matrix uses one map for many entries. We determine the minimum worst-case excess over samplers that know each scale. Attaining it requires a rank-one contraction. No radial law suffices if the directional Gram matrix approaches the simplex in Frobenius norm. For an average over scales, optimality can require random total radial fluctuation.

<strong>Which error should we optimize?.</strong> <a href="#bib-pnc" class="cite">Reid et al. (2025, Sec. 3.3 and App. B.3)</a> observed that sharing lengths on orthogonal directions can increase kernel variance while reducing attention error. We show when this benefit disappears. On a simplex, the same attention weights can favor sharing or independence depending on how $\|q+k_j\|^2$ varies across the row.

<strong>Prior work and scope.</strong> Orthogonal features (<a href="#bib-orf" class="cite">Yu et al., 2016</a>; <a href="#bib-performer" class="cite">Choromanski et al., 2021</a>) and the hyperbolic features of <a href="#bib-performer" class="cite">Choromanski et al. (2021, Lemmas 1–2)</a> motivate the signed design. <a href="#bib-simrf" class="cite">Reid et al. (2023, Theorem 3.4 and Sec. 3.2)</a> optimize directions independent of lengths and use a small-scale expansion to adapt angles. <a href="#bib-pnc" class="cite">Reid et al. (2025, Sec. 3.1)</a> solve two-frequency transport problems, propose pairwise norm coupling (PNC) and augment ensembles with their negatives. We bound the gains achievable by arbitrary couplings in proportional dimension. Corollary <a class="xref" href="#cor-pnc">11</a> shows when PNC exhausts the second-order gain. The unrestricted finite-dimensional problem remains open. Broader families such as FAVOR# (<a href="#bib-favor" class="cite">Likhosherstov et al., 2023</a>) change the estimator itself.

## 2. Risk and feasible couplings {#sec-model}

<strong>Risk and decision class.</strong> Each estimate is unbiased. Write $x+y=\sqrt t\,U$. Dividing $\widehat K$ by $K$ gives an average of $e^{\sqrt t\,w_i^\top U-t/2}$. Thus the following risk is the mean squared error divided by $K^2$, averaged over directions. For a law $\pi$ with the prescribed Gaussian marginals set

<span class="eq-target" id="eq-risk"></span>

$$
{\mathcal R}_\pi(t)={\mathbb E}_{\pi,U}\Big[\Big(\frac1m\sum_i e^{\sqrt t\, w_i^\top U-t/2}-1\Big)^2\Big],\tag{2.1}
$$

where $U$ is independent and uniform on the unit sphere. Define the pointwise oracle $R_*(t)=\inf_\pi{\mathcal R}_\pi(t)$. Independently rotating all rows together preserves every marginal and makes risk at every fixed direction equal to the original direction average, simultaneously for every $t$. As a maximum dominates an average, all our optimal values are unchanged with worst-direction risk. A lower bound for this problem need not hold for an anisotropic law evaluated only in a specially chosen direction.

The law may use a prescribed scale, a fixed interval or a scale distribution as specified in each problem. It has no access to the evaluated direction. No joint Gaussian assumption is made. Tightness of couplings with fixed marginals and lower semicontinuity of the nonnegative loss give existence of a minimizer at fixed scale.

### 2.1. Spherical reduction {#2-1-spherical-reduction}

For a fixed block write $w_i=\sqrt d\,z_i u_i$, with unit $u_i$ and $R_{ij}=u_i^\top u_j$. The direction average in <a class="xref" href="#eq-risk">(2.1)</a> leaves a function of the lengths and $R$ alone. Conversely a random feasible Gram matrix conditional on any joint law of the radii can be factored measurably, embedded in ${\mathbb R}^d$ and rotated by a common independent Haar matrix. Each Gaussian marginal is preserved because its length has the correct law and its conditional direction is uniform. This also proves that we may retain all radial dependence when deriving a lower bound. Relaxing the rank restriction for lower bounds can only weaken them.
Let $r_i=\|w_i\|$, $a_i=r_i^2$, ${A_0}=\sum_i a_i$, $G_{ij}=w_i^\top w_j$. For $z_i=r_i/\sqrt d$, $D_i=(z_i^2-1)/2$ and $\ell_{ij}=\|w_i+w_j\|^2$, set

<span class="eq-target" id="eq-edge"></span>

$$
x_{ij}=\frac{\ell_{ij}}{2d}=1+D_i+D_j+z_i z_j R_{ij}.\tag{2.2}
$$

The raw squared lengths $\ell_{ij}$ are convenient for finite geometry. Normalized edges $x_{ij}$ are convenient for limits. Define

<span class="eq-target" id="eq-f"></span>

$$
f_{d,t}(x)=e^{-t}\sum_{k=0}^{\infty}\frac{(tx)^k}{k!}\prod_{j=0}^{k-1}(1+2j/d)^{-1}.\tag{2.3}
$$

Write $\varphi_t(\ell)=f_{d,t}(\ell/(2d))$. For $t>0$ both functions are strictly increasing and strictly convex on the nonnegative half-line. Set $P=I-{\mathbf1}{\mathbf1}^\top/m$. Let $S$ denote the simplex correlation matrix, with off-diagonal $r_0=-1/(m-1)$ and $S=mP/(m-1)$. Write

$$
J_t(R)=\sum_{i\ne j}f_{d,t}(x_{ij}(R)),\qquad J(R)=\int J_t(R)\,{\mathrm d}\nu(t).
$$

Here $\nu$ denotes a probability law on the scale interval. The sum $J_t$ counts ordered pairs. Edge lists always contain the $N=\binom m2$ unordered pairs once each. Since ${\mathbb E} U_1^{2k}=(1/2)_k/(d/2)_k$ and odd moments vanish, the conditional mean of the product of two relative features is exactly $f_{d,t}(x_{ij}(R))$. Averaging the diagonal gives $e^t$ by the Gaussian law. Thus

<span class="eq-target" id="eq-exact"></span>

$$
m^2{\mathcal R}_\pi(t)=me^t+{\mathbb E} J_t(R)-m^2.\tag{2.4}
$$

In particular we may compare different radial laws without changing the diagonal. Conditional on the lengths, the first moment of the estimator is independent of the directions after rotation, although it need not be the exact kernel. For two angular designs on the same lengths, the conditional difference in squared relative error is therefore the difference in $J_t$ divided by $m^2$. At $t=0$ every rule has zero risk.

### 2.2. Two benchmarks {#2-2-two-benchmarks}

We write ${\mathcal R}_{\mathsf S}$ for the independent-radius simplex baseline with directional Gram matrix $S$. When the rows must be jointly Gaussian there is a different exact benchmark.

<section id="prop-joint" class="paper-result">

<strong>Proposition 1</strong> (Jointly Gaussian rows). For $m\ge2$, the minimum risk among jointly Gaussian laws is

$$
R_{\mathrm{joint}}(t)=\frac{e^t-1}{m} +\frac{m-1}{m}\big(\exp(-t/(m-1))-1\big).
$$

It is attained by the block covariance $S\otimes I_d$ for every direction and every scale.

</section>

<div class="paper-proof">

<em>Proof.</em> In a jointly Gaussian law, fix a direction $u$ and let $c_{ij}$ denote the covariance of the unit-variance projections $w_i^\top u$ and $w_j^\top u$. Their average off-diagonal covariance is at least $-1/(m-1)$ by nonnegativity of the variance of their sum. Since the relative feature product has mean $\exp(tc_{ij})$, Jensen's inequality gives the displayed lower bound. The stated covariance makes every off-diagonal projection covariance equal to the lower bound on their average.

</div>

This is a Gaussian zero-sum construction related to joint mixability (<a href="#bib-mix" class="cite">Koike et al., 2024</a>). For $m\le d+1$ and $m/d\to\gamma>0$, Theorem <a class="xref" href="#th-oracle">4</a> gives $m(R_{\rm joint}(t)-R_*(t))\to\gamma t^2/2$ at fixed $t>0$. Thus restricting the optimization to Gaussian covariance matrices changes even the leading risk.

## 3. When the feature budget exceeds the dimension {#sec-budget}

The rank restriction on the directional Gram matrix is active when $m>d+1$. We first give a bound that retains it. Let $(x)_+=\max(x,0)$ and $C_\gamma(t)=e^t-1-t-\gamma t^2/2$.

<section id="th-budget" class="paper-result">

<strong>Theorem 2</strong> (Leading risk and the geometry at twice the dimension). If $m/d\to\gamma\in(0,\infty)$, then for every fixed $t>0$,

<span class="eq-target" id="eq-frame"></span>

$$
\liminf_{d\to\infty} m R_*(t) \ \ge\ C_\gamma(t)+(\gamma-1)_+(e^{-t}-1+t).\tag{3.1}
$$

Equality holds for $m\le d+1$ and for $m/d\to2$. In the latter case the limit is

$$
e^t+e^{-t}-2-t^2.
$$

At $m=2d$ it is attained asymptotically by $w_i=r_i u_i,\ w_{i+d}=-w_i$ for $1\le i\le d$, where $(u_i)$ is a Haar orthonormal basis and the $r_i$ are i.i.d. $\chi_d$ lengths drawn independently of the basis. Moreover, for $m=2d$, any law attaining this limiting risk satisfies

$$
\begin{gathered} \frac{1}{m}{\mathbb E}\min_{\Pi}\|R-\Pi C_\pm\Pi^\top\|_F^2\to0,\\ C_\pm=\begin{pmatrix} I_d&-I_d\\-I_d&I_d\end{pmatrix}, \end{gathered}
$$

where $\Pi$ ranges over permutation matrices.

</section>

<figure id="fig-budget" class="paper-figure-float">

<a class="chart-link" href="/images/posts/geometric-couplings/budgets.svg"><img loading="lazy" decoding="async" width="4673" height="1778" src="/images/posts/geometric-couplings/budgets.svg" alt="Kernel error versus dimension for paired features and for shrinking scales."></a>

<figcaption>

<em>Figure 1.</em> Two ways to change the leading comparison. (a) Equal budgets of $2d$ exponential features at $t=1$. Markers use quadrature. Dotted lines are the two limits. (b) At $m=d$, the fraction of simplex risk removed by centering at independent lengths. Bars show two Monte Carlo standard errors, often smaller than the symbols. The curve is $3/(3+c^2)$ for $c=t\sqrt d$.

</figcaption>

</figure>

### 3.1. Proof strategy for Theorem 2 {#3-1-proof-strategy-for-theorem-2}

Write $A_{ij}=1+D_i+D_j$. Expanding $f_{d,t}$ at $A_{ij}$ separates the radial cost, the linear angular term, and the convex remainder. For each term we compare with a pair of independent Gaussian rows. The radial contribution is at least $-\gamma t^2/2+o(1)$ in $m{\mathcal R}$ units relative to independent Gaussian rows. The angular derivative is approximately a positive rank-one matrix, so positive semidefiniteness limits the linear saving to $t+o(1)$. Here are the estimates that make this argument uniform over competitors.

<strong>Controlling arbitrary dependence.</strong> Let $\langle\cdot\rangle$ denote expectation over the block and a uniform ordered pair $i\ne j$. Set $f=f_{d,t}$. The nonnegative variance of $\sum_iD_i$ implies

$$
\langle(A_{ij}-1)^2\rangle \ge \frac1d-\frac1{d(m-1)} .
$$

Using $f(1)=1-t^2/d+O_t(d^{-2})$, $f''(1)\to t^2$ and the marginal third absolute moments gives

$$
\langle f(A_{ij})\rangle\ge1-t^2/(2d)-o(d^{-1}).
$$

The linear coefficient of $R_{ij}$ is $f'(A_{ij})z_i z_j$. With $\kappa=f'(1)$ and $q_i=z_i(1+f''(1)D_i/\kappa)$, write

$$
f'(A_{ij})z_i z_j=\kappa q_iq_j+e_{ij}.
$$

The residual begins at second order in $D_i,D_j$, so $\langle e_{ij}^2\rangle=O_t(d^{-2})$. If $Q=(m-1)\langle R_{ij}^2\rangle$, Cauchy–Schwarz bounds its total cost in $m{\mathcal R}$ by $O_t(\sqrt{Q/d})$. This is $o(1)(1+Q)$ even for competitors far from a simplex. The main linear cost is bounded below by

$$
\frac{\kappa}{m}{\mathbb E}\big(q^\top Rq-\|q\|^2\big)\ge-t-o(1).
$$

The inequality uses positive semidefiniteness and the one-row law, with no joint normality required.

<strong>Why the largest negative correlation matters.</strong> The crucial step for $m>d+1$ is to retain the full remainder for correlations of order one. At correlation $r$ its limiting coefficient after division by $r^2$ is

$$
\Phi_t(r)=t^2\int_0^1(1-v)e^{tvr}\,{\mathrm d} v .
$$

This is strictly increasing on $[-1,1]$ and is smallest at $-1$. Meanwhile the trace bound ${\operatorname{tr}}(R^2)\ge m^2/d$ (<a href="#bib-welch" class="cite">Welch, 1974</a>) forces an off-diagonal squared mass of at least $m(m/d-1)$. At $m=2d$ a cross polytope places exactly that much mass at $-1$. To see why antipodal pairs are necessary, note that $\Phi_t'(r)\ge t^3 e^{-t}/6$. Equality in the limiting bound at $m=2d$ thus forces $Q\to1$ and

$$
(m-1)\langle R_{ij}^2(1+R_{ij})\rangle\to0.
$$

Near equality in the trace bound makes the off-diagonal squared mass of almost every row close to one. The last display forces that mass onto a single nearly opposite neighbor. Symmetry turns those neighbors into a matching, up to a vanishing fraction of the rows. Appendix <a class="xref" href="#app-budget">A</a> proves the estimates uniformly over all competitors, including those with strongly dependent lengths.

This argument is related to the universal optimality of the cross polytope on a single sphere (<a href="#bib-cohn" class="cite">Cohn &amp; Kumar, 2007</a>). Here different rows can have different, dependent lengths. The proof requires bounds on the radial and linear terms before the spherical argument applies. The conclusion is about the Gram matrix up to relabeling and allows many ways of choosing the lengths.

### 3.2. Why stacking leaves a leading gap {#3-2-why-stacking-leaves-a-leading-gap}

For two independent unbiased $d$-row estimates averaged with equal weights, the variances add with factor $1/4$. Even if each block is optimized for $t$, the limiting value of $m{\mathcal R}$ is $C_1(t)$. Its excess above the $2d$-row optimum is

<span class="eq-target" id="eq-stack"></span>

$$
1-t+t^2/2-e^{-t}>0\qquad(t>0).\tag{3.2}
$$

The inequality follows by integrating $1-e^{-t}>0$ twice from zero. Antithetic augmentation is well established (<a href="#bib-performer" class="cite">Choromanski et al., 2021</a>; <a href="#bib-pnc" class="cite">Reid et al., 2025</a>). Pairing a simplex with its own negatives gives correlations $\pm1/(d-1)$ across axes. The linear terms cancel, so its excess in $m{\mathcal R}$ over paired orthogonal axes with the same independent radii is $O_t(d^{-1})$. In fact, for fixed lengths the two arguments $A_{ij}\pm z_i z_j R_{ij}$ are symmetric about $A_{ij}$. Strict convexity favors orthogonal axes. Equation <a class="xref" href="#eq-stack">(3.2)</a> measures the cost of block independence.

### 3.3. Changing the input scale {#3-3-changing-the-input-scale}

A different route to a leading gain is to decrease $t$ as $d$ increases. The usual fixed-scale limit alone cannot predict the relative effect in this regime.

<section id="th-small" class="paper-result">

<strong>Theorem 3</strong> (Large and small input scales). For $2\le m\le d+1$ and every $t\ge0$,

<span class="eq-target" id="eq-large"></span>

$$
e^t-1-t-(m-1)t^2/d\ \le\ mR_*(t)\ \le\ m{\mathcal R}_{{\mathsf S}}(t)\ \le\ e^t-1.\tag{3.3}
$$

Consequently $R_*/{\mathcal R}_{{\mathsf S}}\to1$ whenever $t\to\infty$. If $m/d\to\gamma\in(0,1]$, $m\le d+1$ and $t=t_d>0$ tends to zero, then

<span class="eq-target" id="eq-small"></span>

$$
\frac{{\mathcal R}_{{\mathsf S}}(t)-R_*(t)}{{\mathcal R}_{{\mathsf S}}(t)} =\frac{1}{1+(d+1-m)t+dt^2/3}+o(1).\tag{3.4}
$$

The same fraction is attained up to $o(1)$ by centering at the original independent radii using Section <a class="xref" href="#sec-sample">4.1</a> with $s=\lambda=0$.

</section>

For $m=d$ and $t=c/\sqrt d$, $c>0$, the fraction tends to $3/(3+c^2)$. Both risks are small here. The simplex pays an extra $t/(2d)$ in $m{\mathcal R}$ because its random radii spoil exact centering. It competes with an intrinsic $t^3/6$ term. The expansions in Appendix <a class="xref" href="#app-smallproof">A.3</a> retain both terms. The large-scale bound instead uses a single Jensen inequality and the exact spherical series (Appendix <a class="xref" href="#app-largeproof">A.4</a>).

## 4. How much can one simplex block gain? {#sec-oracle}

For the rest of the main text, except for explicitly stated budgets, we assume

<span class="eq-target" id="eq-regime"></span>

$$
3\le m\le d+1,\qquad m/d\to\gamma\in(0,1].\tag{4.1}
$$

We write $g_d=m/(2d)$ and $g=\gamma/2$. The scale interval $[0,T]$ is fixed. Recall that ${\mathcal R}_{\mathsf S}$ uses independent radii. The infimum $R_*$ in <a class="xref" href="#eq-risk">(2.1)</a> permits arbitrary dependence among all rows.

<section id="th-oracle" class="paper-result">

<strong>Theorem 4</strong> (Oracle at a known scale). Uniformly for $0\le t\le T<\infty$,

<span class="eq-target" id="eq-first"></span><span class="eq-target" id="eq-oracle"></span>

$$
\begin{aligned} m R_*(t)&=e^t-1-t-\gamma t^2/2+o(1),&\qquad\text{(4.2)}\\ m^2\big({\mathcal R}_{{\mathsf S}}(t)-R_*(t)\big) &=g(t+3t^2+t^3)+o(1).&\qquad\text{(4.3)} \end{aligned}
$$

Stratifying the squared radii and balancing the directions against the weights
$q_i=(\|w_i\|/\sqrt d)\exp[t(\|w_i\|^2/d-1)/2]$ attains <a class="xref" href="#eq-oracle">(4.3)</a>.
With independent radii imposed, the sharp improvement in <a class="xref" href="#eq-oracle">(4.3)</a> falls to $g t(1+t)^2+o(1)$.

</section>

For $m=d$ and $t=1$ the maximum improvement over the baseline is asymptotically $2.5/d^2$. Of this amount $2/d^2$ is available from the directions alone. The remaining $0.5/d^2$ requires coupling the radii. The leading risk is about $0.21828/d$, so the fraction saved tends to zero at fixed positive scale. Table <a class="xref" href="#tab-main">1</a> compares finite-dimensional designs.

<strong>How to read the correction.</strong> The radial gain is $gt^2$ in $m^2$ units. It is the variance removed by stratifying a sum of small fluctuations of the squared radii. The angular gain is $gt(1+t)^2$. The gradient of the pair energy near simplex directions is approximately a rank-one matrix with generating vector $q_t=(z_i e^{tD_i})_i$. Choosing a direction matrix whose transpose annihilates $q_t$ removes this leading angular cost. Appendix <a class="xref" href="#app-radial">C</a> quantifies the radial statement. The supporting plane in Appendix <a class="xref" href="#app-angle">D</a> proves an angular lower bound even for competitors far from the simplex. Appendix <a class="xref" href="#app-attain">E</a> proves attainment.

<strong>What the minimax problem measures.</strong> Define the excess over a scale-aware oracle by

$$
\begin{aligned} \mathcal E_{\pi,d}(t)&=m^2\big({\mathcal R}_\pi(t)-R_*(t)\big),\\ M_d(T)&=\inf_\pi\sup_{0\le t\le T}\mathcal E_{\pi,d}(t). \end{aligned}
$$

Minimizing the raw worst risk would put the common leading term back into the objective. Excess risk isolates the price of reusing the same sampler. All admissible laws may depend on $d,m,T$.

### 4.1. A sampler for known and unknown scales {#sec-sample}

Let $z_i=\|w_i\|/\sqrt d$, $D_i=(z_i^2-1)/2$, $D=(D_i)$, and let $P=I-{\mathbf1}{\mathbf1}^\top/m$. The centered matrix in Appendix <a class="xref" href="#sec-geometry">K</a> motivates this algorithm. It takes a tilt $s$ and a coefficient $\lambda\ge0$. Denote its law by $\pi_{s,\lambda}$. For comparison we use $\pi^0_{s,\lambda}$ when step 1 is replaced by independent draws.

<ol>

<li>

Draw one uniform point independently in each of the $m$ equal subintervals of $(0,1)$, then randomly permute. Apply the $\chi_d^2$ quantile and divide by $d$ to obtain the $z_i^2$.

</li>

<li>

Set $q_i=z_i e^{sD_i}$ and

$$
\beta_i=\frac{m q_i^2-\sum_j q_j^2/(m-1)}{m-2}.
$$

If any $\beta_i\le0$, use regular simplex directions and skip step 3. Otherwise form

$$
Y={\operatorname{diag}}(q)^{-1}P{\operatorname{diag}}(\sqrt{\beta}),\quad H=YY^\top .
$$

We have $Hq=0$ and ${\operatorname{diag}}(H)={\mathbf1}$ by expanding the diagonal of $P{\operatorname{diag}}(\beta)P$.

</li>

<li>

With $v=Y^\top D$, take $\ell=\min(\lambda,1/\|v\|^2)$, using $\ell=\lambda$ if $v=0$. Replace $Y$ by

$$
Y'=Y-\frac{\ell}{1+\sqrt{1-\ell\|v\|^2}}\,(Yv)v^\top.
$$

Normalize rows of $Y'$ to unit length. If a row vanishes, fall back to the simplex. Before normalization the Gram matrix is $H-\ell(HD)(HD)^\top$.

</li>

<li>

Embed the rows isometrically in ${\mathbb R}^d$, rotate together by an independent Haar matrix, and multiply row $i$ by $\sqrt d\,z_i$.

</li>

</ol>

The rank is at most $m-1$, also after contraction. For $m=d+1$ the columns can be compressed to $d$ before rotation. Each row has exactly the desired Gaussian marginal even when a fallback occurs. The random permutation makes each row equally likely to occupy each stratum.

<strong>Parameter choices.</strong> For a known scale use $(s,\lambda)=(t,0)$ or the finite-dimensional correction in Appendix <a class="xref" href="#sec-cert">J</a>. For minimax regret use Theorem <a class="xref" href="#th-minimax">5</a> with $g_d$ in place of $g$. For many mixtures the two parameters depend on just three moments of the scale law. Some mixtures also require a different radial sampler (Section <a class="xref" href="#sec-bayes">6</a>).

<strong>Cost.</strong> Beyond the quantile calls and a random orthonormal frame, the geometry uses diagonal matrices and a constant number of rank-one operations. Materializing $m$ projections costs $O(md)$ extra arithmetic by applying these factors directly to the frame. For $m=d+1$ a Householder transformation can eliminate the null column. A standard thin QR to generate the frame costs $O(dm^2)$ for $m\le d$. This cost is shared with exact orthogonal features. The cost of applying the feature map is separate.

## 5. The cost of reusing one map {#sec-minimax}

For fixed $s,\lambda$ with stratified radii, Appendix <a class="xref" href="#app-attain">E</a> gives the limiting regret curve $g(1-u)t(t-s)^2+t^2 u^2/2$, where $u=\min(\lambda g,1)$. Contraction reduces sensitivity to a poorly chosen tilt while incurring a curvature cost. We balance the two largest losses, then use a prior on their locations to prove optimality against arbitrary laws.

<section id="th-minimax" class="paper-result">

<strong>Theorem 5</strong> (Minimax regret). Fix $T>0$. For $1/4<a<\sqrt2-1$ define

$$
b=\sqrt{a^2+2a},\quad h=2b-1-2a,\quad w=\frac{(b-a)(1-b)}{b}.
$$

Choose the unique $a$ solving $gT w(w+2h)=2h$ and put $\tau=gT w$. Then

<span class="eq-target" id="eq-value"></span>

$$
\lim_{d\to\infty}M_d(T)=gT^3(1-\tau)a^2>0.\tag{5.1}
$$

The sampler of Section <a class="xref" href="#sec-sample">4.1</a> with tilt $bT$ and contraction coefficient $Tw$ has limiting regret, uniformly on $[0,T]$,

<span class="eq-target" id="eq-regret"></span>

$$
r(t)=g(1-\tau)t(t-bT)^2+\tau^2t^2/2.\tag{5.2}
$$

Its only worst scales in the limit are $aT$ and $T$. The prior placing mass $p=(1-b)/(1-b+a(b-a))$ at $aT$ and the remainder at $T$ gives a matching asymptotic lower bound against <em>all</em> couplings.

</section>

<figure id="fig-regret" class="paper-figure-float">

<a class="chart-link" href="/images/posts/geometric-couplings/minimax.svg"><img loading="lazy" decoding="async" width="4673" height="1778" src="/images/posts/geometric-couplings/minimax.svg" alt="The worst input scales for a shared map and empirical differences from the tuned rule."></a>

<figcaption>

<em>Figure 2.</em> At $m=d$ and $T=2$, the worst squared scales are $0.52127$ and $2$. (a) Limiting regret with and without contraction. (b) Measured $m^2$-scaled risk difference from the explicit tuned sampler minus $r(t)$. Bars give two Monte Carlo standard errors and can be smaller than the symbols. The finite-dimensional comparator is not the exact oracle.

</figcaption>

</figure>

For example, at $m=d$ and $T=2$ the optimal tilt is $1.53518$, $\tau=0.15349$, and the limiting minimax value is $0.23001$. Restricting the sampler to a constant tilt and no contraction gives $gT^3/16=0.25$ at its optimum $3T/4$. Indeed the two losses at $T/4$ and $T$ balance there, and moving the tilt either way increases one of them. The contraction reduces worst-scale <em>regret</em> by about 8%. It does not imply an 8% reduction in kernel MSE.

The contraction is necessary in a precise sense. Corollary <a class="xref" href="#cor-rigid">9</a> shows that any asymptotically minimax law must match this perturbation in mean squared Frobenius norm. The sampler itself need not be unique.

<section id="prop-near" class="paper-result">

<strong>Proposition 6</strong> (Sharp price of vanishing Gram perturbations). Let $\mathcal C$ consist of sampler sequences with $\|R-S\|_F\to0$ in probability. Even allowing arbitrary dependence of the radii,

$$
\inf_{(\pi_d)\in\mathcal C}\liminf_{d\to\infty}\sup_{0\le t\le T} {\mathcal E}_{\pi_d,d}(t)=gT^3/16.
$$

</section>

Thus the uncontracted rule with tilt $3T/4$ is optimal throughout this class. The advantage of contraction cannot be reproduced by a random tilt with a vanishing Gram perturbation. Appendix <a class="xref" href="#app-reuseproof">I</a> gives the proof.

<strong>Why two scales suffice.</strong> The upper bound can be read off a polynomial. Put $x=t/T$. The chosen parameters give

$$
\frac{r(t)}{gT^3(1-\tau)} =a^2-(1-x)(x-a)^2.
$$

The curve touches its maximum at exactly $aT$ and $T$. Conversely, the maximum of any competing rule is at least its average under the two-point prior of Theorem <a class="xref" href="#th-minimax">5</a>. Under this prior the next theorem yields the very same tilt and contraction as the upper bound, with constant radial fluctuation. This establishes optimality over all couplings without interchanging a limit and an infimum. The same argument with masses $2/3,1/3$ at $T/4,T$ gives the lower bound for Proposition <a class="xref" href="#prop-near">6</a> once the Gram perturbation vanishes.

<figure id="tab-main" class="paper-table-float">

<figcaption>

<em>Table 1.</em> Relative kernel MSE times $10^3$ for one block, $m=d$, evaluated at $t=1$. Both reductions use cyclic SimRFs+ as denominator. The first three designs use no scale information. The interval rule knows $T=2$, and the corrected rule knows $t=1$.

</figcaption>

<table>
<thead>
<tr><th scope="col"></th><th colspan="3" class="cell-c" scope="colgroup">No scale input</th><th colspan="2" class="cell-c" scope="colgroup">Interval</th><th colspan="2" class="cell-c" scope="colgroup">Known scale</th></tr>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">SimRF</th><th scope="col">Stratified SimRF</th><th scope="col">Cyclic {{< tex-cell `+` >}}</th><th scope="col">Minimax</th><th scope="col">Reduction</th><th scope="col">Corrected</th><th scope="col">Reduction</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>11.206</td><td>10.834</td><td>10.298</td><td>9.549</td><td>7.27%</td><td>9.170</td><td>10.95%</td></tr>
<tr><td>64</td><td>4.578</td><td>4.470</td><td>4.334</td><td>4.078</td><td>5.91%</td><td>4.021</td><td>7.22%</td></tr>
<tr><td>128</td><td>2.007</td><td>1.978</td><td>1.943</td><td>1.872</td><td>3.65%</td><td>1.862</td><td>4.21%</td></tr>
<tr><td>256</td><td>0.929</td><td>0.922</td><td>0.913</td><td>0.895</td><td>2.00%</td><td>0.892</td><td>2.25%</td></tr>
</tbody>
</table>

</figure>

## 6. A distribution of scales {#sec-bayes}

For any fixed collection of query and key vectors and a jointly rotation-invariant sampler, linearity gives

$$
\begin{aligned} \frac{{\mathbb E}\|\widehat K-K\|_F^2}{\|K\|_F^2} &=\int{\mathcal R}_\pi(t)\,{\mathrm d}\nu_K(t),\\ \nu_K&=\frac{\sum_{ij}K_{ij}^2\delta_{\|x_i+y_j\|^2}}{\sum_{ij}K_{ij}^2}. \end{aligned}
$$

The same map may be used for every entry. Subtracting the oracle integral leaves the minimizing sampler unchanged. This identity explains the scale weights for an unnormalized kernel matrix. The limit below assumes a fixed prior. A varying empirical distribution requires separate justification.

Let $\nu$ be a fixed probability measure on $[0,T]$ assigning positive mass to positive scales. Write

$$
(A,B,C,E_4)=\int(t,t^2,t^3,t^4)\,{\mathrm d}\nu(t)
$$

and put $V=C-B^2/A$, $K_4=E_4-C^2/B$. Both residual moments are nonnegative. For $x\ge0$ set

<span class="eq-target" id="eq-psi"></span><span class="eq-target" id="eq-scalar"></span>

$$
\begin{aligned} \Psi(x)&=\min_{0\le u\le1}\{Vx(1-u)+Bu^2/2\},&\qquad\text{(6.1)}\\ F(x)&=K_4(x-g)^2/4+\Psi(x).&\qquad\text{(6.2)} \end{aligned}
$$

The minimizing argument is $u(x)=\min(Vx/B,1)$. Write $G\preceq_{\rm cx} X$ for convex order, meaning ${\mathbb E} f(G)\le{\mathbb E} f(X)$ for every convex function with finite expectations, including both signs of affine functions.

<section id="th-bayes" class="paper-result">

<strong>Theorem 7</strong> (A scalar optimization for every prior). For $X\sim g\chi_1^2$,

<span class="eq-target" id="eq-bayes"></span>

$$
\lim_{d\to\infty}\inf_{\pi}\int\mathcal E_{\pi,d}(t)\,{\mathrm d}\nu(t) =\min_{G\preceq_{\rm cx}X}{\mathbb E} F(G).\tag{6.3}
$$

When $V>0$, the optimal angular parameters are $s=B/A$, $\lambda=V/B$. If $V=0$, use the prescribed positive scale with $\lambda=0$ and the value is zero. Otherwise let $h_0=B/V$ and $\rho=\sqrt{2V^2/(BK_4)}$.

<ol type="i">

<li>

If $\rho\le1$ or $g\ge\rho h_0$, take $G=g$. Ordinary stratification suffices.

</li>

<li>

Otherwise there is a unique $c\in(0,h_0)$ satisfying

$$
{\mathbb E}[X\mid X>c]=c+\rho(h_0-c).
$$

Keep $G=X$ for $X\le c$ and replace the upper tail by its conditional mean. This law is asymptotically attainable with exact Gaussian marginals.

</li>

</ol>

</section>

The variable $G$ describes the limiting total squared fluctuation $\sum_i D_i^2$ within a sample. Even though each $D_i$ is small, their total squared fluctuation can remain random. Balancing it is optimal for mild scale heterogeneity. For example, $\mathrm{CV}(t)\le1/\sqrt2$ suffices. The random variables $t^2-(C/B)t$ and $t-B/A$ have inner product $V$ and squared norms $K_4$ and $B\,\mathrm{CV}(t)^2$, respectively. When the entire support consists of two positive points equality holds in Cauchy–Schwarz as both are orthogonal to $t$.

For a more heterogeneous example, put probabilities $0.95$ and $0.05$ at $0.4$ and $4$, respectively, and take $g=1/2$. The optimum keeps values below $0.19909$ and pools the rest at $0.89068$. The optimal scaled Bayes regret is $0.36785$, compared with $0.47044$ if $G$ is constrained to be constant. Thus stratifying away all radial diversity can be suboptimal.

<figure id="tab-row" class="paper-table-float">

<figcaption>

<em>Table 2.</em> Row-normalized error at $m=d$ on independent unit spheres, times $10^3$. The last two columns compare a shared radius with independent radii on the same simplex. Intervals are pointwise paired 95% confidence intervals for the difference.

</figcaption>

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">SimRF</th><th scope="col">Cyclic {{< tex-cell `+` >}}</th><th scope="col">Matched</th><th scope="col">Shared</th><th scope="col">Shared {{< tex-cell `-` >}} SimRF</th><th scope="col">Reduction</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>75.856</td><td>76.007</td><td>78.393</td><td>51.004</td><td>{{< tex-cell `-24.852\ [-26.405,-23.298]` >}}</td><td>32.76%</td></tr>
<tr><td>64</td><td>37.004</td><td>36.919</td><td>36.616</td><td>28.617</td><td>{{< tex-cell `-8.387\ [-8.993,-7.781]` >}}</td><td>22.67%</td></tr>
<tr><td>128</td><td>17.879</td><td>17.831</td><td>17.740</td><td>15.607</td><td>{{< tex-cell `-2.272\ [-2.508,-2.036]` >}}</td><td>12.71%</td></tr>
<tr><td>256</td><td>8.672</td><td>8.656</td><td>8.608</td><td>7.922</td><td>{{< tex-cell `-0.750\ [-0.834,-0.667]` >}}</td><td>8.65%</td></tr>
</tbody>
</table>

</figure>

<strong>Key step in the reduction.</strong> Write $L=\sum_i D_i$ and $G_d=\sum_iD_i^2$. The radial penalty, after subtracting the oracle, includes the square of $tL+t^2(G_d-g_d)/2$. Integrating and completing the square leaves $K_4{\operatorname{Var}}(G_d)/4$ and prescribes the optimal conditional value of $L$. The angular gradient at the simplex is approximately a positive mixture of rank-one matrices. Removing their mean direction leaves $VDD^\top$. Suppressing a fraction $u$ of this direction saves $VG_du$ at cost $Bu^2/2$, yielding $\Psi(G_d)$. The important feasibility issue is to realize a target fluctuation $G$ and the compensating value of $L$ simultaneously. Appendix <a class="xref" href="#app-pool">F</a> perturbs the sign probabilities within each cell of a radial partition while maintaining the exact Gaussian marginal of every row. The final scalar problem uses an upper-tail pooling argument related to optimal persuasion (<a href="#bib-censor" class="cite">Kolotilin et al., 2022</a>).

## 7. What row normalization changes {#sec-results}

Let $A,\widehat A$ be the exact and approximate kernels normalized to unit row sums. Set $\mathcal A={\mathbb E}[\|\widehat A-A\|_F^2/\|A\|_F^2]$ and let $\mathcal K$ be the mean expected squared relative error per kernel entry. <a href="#bib-pnc" class="cite">Reid et al. (2025, Eq. (8) and App. B.3)</a> observed that positive monotone (PM) coupling, which shares one length per block, can raise kernel variance yet reduce attention error through covariance across scores.

<strong>An exact diagnostic.</strong> Put $\epsilon_{lj}=\widehat K_{lj}/K_{lj}-1$ and $\bar\epsilon_l=\sum_j A_{lj}\epsilon_{lj}$. Then

<span class="eq-target" id="eq-rowexact"></span>

$$
\widehat A_{lj}-A_{lj}=A_{lj} \frac{\epsilon_{lj}-\bar\epsilon_l}{1+\bar\epsilon_l}.\tag{7.1}
$$

The numerator removes common multiplicative error. The random denominator reweights the residuals, as in self-normalized importance sampling (<a href="#bib-lara" class="cite">Zheng et al., 2022</a>).

<section id="th-row" class="paper-result">

<strong>Theorem 8</strong> (Radial dependence on a simplex). Let $m=d$. Draw $p\ge1$ queries and $n\ge2$ keys independently and uniformly on the unit sphere, independently of the map. Both counts may grow with $d$. Use a Haar simplex independent of the $\chi_d$ lengths. Let $\rho_d$ be their mean pairwise correlation. Uniformly over their couplings,

<span class="eq-target" id="eq-rowmainraw"></span><span class="eq-target" id="eq-rowmain"></span>

$$
\begin{aligned} d(\mathcal K-\mathcal K_{\mathsf S})&=2\rho_d+o(1),&\qquad\text{(7.2)}\\ \frac{d^2(\mathcal A_{\mathsf S}-\mathcal A)}{1-1/n} &= C\rho_d+o(1),&\qquad\text{(7.3)}\\ C&=10e^2-6e-13/2>0. \end{aligned}
$$

</section>

<strong>Why sharing helps.</strong> Draw $R_0\sim\chi_d$ independently of a Haar simplex $(u_i)$ and set $w_i=R_0u_i$. This maximizes $\rho_d$ at one. Equation <a class="xref" href="#eq-rowexact">(7.1)</a> removes a common radial fluctuation. The marginal laws fix the expected linear terms and the mixed derivatives sum to a negative number. Theorem <a class="xref" href="#th-rowgeneral">27</a> also treats small angular adjustments for fixed input counts. By Corollary <a class="xref" href="#cor-long">31</a>, the relative saving on the simplex is $C/[(e^2-e-5/2)d]+o(d^{-1})$, with coefficient $23.53$ to two decimals. Convergence is slow at practical dimensions.

<strong>When sharing hurts.</strong> Fix one query and $n$ keys with bounded individual norms. Let $\alpha_j$ be the exact attention weights, $t_j=\|q+k_j\|^2$, $\bar t=\sum_j\alpha_jt_j$, and

$$
V_\alpha=\frac{\sum_j\alpha_j^2(t_j-\bar t)^2}{\sum_j\alpha_j^2}.
$$

For simplex directions at $m=d$, Theorem <a class="xref" href="#th-boundary">29</a> gives the saving over independent lengths uniformly in $n$,

<span class="eq-target" id="eq-decision"></span>

$$
d^2(\mathcal A_{\mathsf S}-\mathcal A_{\rm PM}) =B_d-\tfrac d2 V_\alpha+O((1+dV_\alpha)/\sqrt d).\tag{7.4}
$$

Here $B_d\ge0$ is a bounded function of the weights and the Gram matrix of the sums. Centering the radial fluctuation across keys leaves a residual proportional to $t_j-\bar t$. When $dV_\alpha\to\infty$, sharing hurts.

For $q=k_1=e_1$, changing $k_2=e_2$ to $\sqrt3 e_2$ preserves the logits $(1,0)$ but changes the scales from $(4,2)$ to $(4,4)$. Sharing hurts in the first case and helps in the second for large $d$. With one logit $c/\sqrt d$ in Corollary <a class="xref" href="#cor-switch">30</a>, the limiting sign switches at $c_*=\sqrt{n(C+2)/2}$ for fixed $n$. Corollary <a class="xref" href="#cor-mass">32</a> keeps one key at fixed mass as $n$ grows. For the same scale gap $2c/\sqrt d$ its threshold is $\sqrt{(C+2)/2}$. Equality leaves the sign open.

<strong>Direction and budget effects.</strong> On the unit spheres of Theorem <a class="xref" href="#th-row">8</a>, Corollaries <a class="xref" href="#cor-pmgeometry">28</a> and <a class="xref" href="#cor-long">31</a> give

<span class="eq-target" id="eq-pmmain"></span>

$$
1-\frac{\mathcal A_{\rm S,PM}}{\mathcal A_{\rm O,PM}} \longrightarrow \frac{1}{e^2-e-3/2}\approx31.54\%.\tag{7.5}
$$

This compares simplex with orthogonal directions at the same shared radius. At $m=2d$, sharing across orthogonal antipodal pairs also helps on independent unit spheres, but raises the leading $2d{\mathcal R}$ by $t^2$ at fixed scale (Corollary <a class="xref" href="#cor-long">31</a>).

## 8. Numerical comparisons and limits {#8-numerical-comparisons-and-limits}

<strong>Identical attention, opposite effects.</strong> For the two fixed inputs above at $d=128$, sharing raised normalized error by $3.87\%$ and lowered it by $11.04\%$, respectively, over $32{,}768$ paired maps. At $d=1024$, one of 32 keys received $95\%$ of the mass. With a control variate, we estimate a $2.08\%$ reduction at equal scales and a $6.74\%$ increase at a scale gap of $1.6$ (Table <a class="xref" href="#tab-mass">9</a>).

<strong>Independent unit spheres.</strong> At $m=d$, replacing orthogonal PM by simplex PM reduced normalized error by $32.80\%$, $32.69\%$, $31.90\%$ and $31.77\%$ for $d=32,64,128,256$ (Table <a class="xref" href="#tab-pmcontrol">6</a>). At $d=256$ the difference was $-0.003739$ with pointwise 95% interval $[-0.003763,-0.003714]$. On a fixed simplex in a separate sample (Table <a class="xref" href="#tab-row">2</a>), sharing lowered normalized error by $8.65$–$32.76\%$ and raised kernel error by $38.42$–$74.71\%$. Each study used $4{,}096$ trials per dimension with 48 queries and 96 keys. Matching three scale moments still hurt at $d=32$ after division by the row sum (Appendix <a class="xref" href="#app-rowdata">Z</a>). At $m=2d$, sharing across orthogonal axes reduced normalized error by $12.11$–$45.92\%$ (Table <a class="xref" href="#tab-axpm">8</a>).

<strong>Before normalization.</strong> Table <a class="xref" href="#tab-main">1</a> includes the correction of Proposition <a class="xref" href="#prop-cert">12</a>. At $m=d$, $t=1/\sqrt d$, centering removes $53.5\%$, $62.0\%$ and $67.6\%$ of simplex risk at $d=32,128,512$. At $m=2d$, $d=64$, $t=1$, orthogonal antipodal pairs save $44.69\%$ against independent blocks but only $8.40\%$ against a paired simplex. The latter saving tends to zero. Equal feature counts can entail different projection costs.

<strong>Scope.</strong> The kernel bounds concern equal-weight exponential features. Sharpness at general aspect ratios above one remains open. The reuse results assume bounded scales and $m\le d+1$. The fixed-mass example uses growing input norms with bounded sums. The normalized results compare specific geometries.

## Impact Statement {#impact-statement}

These bounds concern sampling accuracy. Evaluating attention mechanisms by kernel error alone may favor less accurate attention matrices. Our synthetic results do not establish downstream accuracy or deployment safety.

## References {#references}

<div class="paper-references">

<span class="ref-marker" id="bib-note"></span>Anonymous. Geometric couplings for positive random features across all input scales, 2026. Exploratory note, version 1.1. The relevant arguments are included in the appendices.

<span class="ref-marker" id="bib-major"></span>Bashkar, E., Torabi, H., Dolati, A., and Belzunce, F. $f$-majorization with applications to stochastic comparison of extreme order statistics. <em>Journal of Statistical Theory and Applications</em>, 17: 520–536, 2018.

<span class="ref-marker" id="bib-performer"></span>Choromanski, K., Likhosherstov, V., Dohan, D., Song, X., Gane, A., Sarlos, T., Hawkins, P., Davis, J., Mohiuddin, A., Kaiser, L., Belanger, D., Colwell, L., and Weller, A. Rethinking attention with Performers. In <em>International Conference on Learning Representations</em>, 2021.

<span class="ref-marker" id="bib-cohn"></span>Cohn, H. and Kumar, A. Universally optimal distribution of points on spheres. <em>Journal of the American Mathematical Society</em>, 20: 99–148, 2007.

<span class="ref-marker" id="bib-balance"></span>Cohn, H., Elkies, N. D., Kumar, A., and Schürmann, A. Point configurations that are asymmetric yet balanced. <em>arXiv preprint arXiv:0812.2579</em>, 2008.

<span class="ref-marker" id="bib-field"></span>Conrad, K. Separability II, n.d. URL <a href="https://kconrad.math.uconn.edu/blurbs/galoistheory/separable2.pdf">https://kconrad.math.uconn.edu/blurbs/galoistheory/separable2.pdf</a>. Expository notes, Theorem 1.5 and Appendix B.

<span class="ref-marker" id="bib-convex"></span>Denuit, M., Liu, L., and Meyer, J. A separation theorem for the weak $s$-convex orders. <em>Insurance: Mathematics and Economics</em>, 59: 279–284, 2014.

<span class="ref-marker" id="bib-darkformer"></span>Farzam, A., Mobahi, H., Miller, N. A., and Sernau, L. Data-aware random feature kernel for transformers. <em>arXiv preprint arXiv:2603.04127</em>, 2026. URL <a href="https://arxiv.org/abs/2603.04127">https://arxiv.org/abs/2603.04127</a>.

<span class="ref-marker" id="bib-mix"></span>Koike, T., Lin, L., and Wang, R. Joint mixability and notions of negative dependence. <em>Mathematics of Operations Research</em>, 2024. URL <a href="https://arxiv.org/abs/2204.11438">https://arxiv.org/abs/2204.11438</a>.

<span class="ref-marker" id="bib-censor"></span>Kolotilin, A., Mylovanov, T., and Zapechelnyuk, A. Censorship as optimal persuasion. <em>Theoretical Economics</em>, 17, 2022. <a href="https://doi.org/10.3982/TE4071">doi:10.3982/TE4071</a>.

<span class="ref-marker" id="bib-power"></span>Kribs, D. W., Pereira, R., and Plosker, S. Trumping and power majorization. <em>arXiv preprint arXiv:1210.6630</em>, 2012.

<span class="ref-marker" id="bib-favor"></span>Likhosherstov, V., Choromanski, K., Dubey, A., Liu, F., Sarlos, T., and Weller, A. FAVOR#: Sharp attention kernel approximations via new classes of positive random features. <em>arXiv preprint arXiv:2302.00787</em>, 2023.

<span class="ref-marker" id="bib-euclid"></span>Miezaki, T. and Tagami, M. On Euclidean designs and potential energy. <em>Electronic Journal of Combinatorics</em>, 19 (1): P2, 2012.

<span class="ref-marker" id="bib-musin"></span>Musin, O. R. Majorization and minimal energy on spheres. <em>arXiv preprint arXiv:2001.04067</em>, 2020.

<span class="ref-marker" id="bib-otsuka"></span>Otsuka, H., Chijiwa, D., Fujiki, D., Takeuchi, S., and Motomura, M. Can we linearize transformers without training? An analysis of random feature approximation for attention maps. <em>arXiv preprint arXiv:2612.18631</em>, 2026. URL <a href="https://arxiv.org/abs/2612.18631">https://arxiv.org/abs/2612.18631</a>.

<span class="ref-marker" id="bib-implementation"></span>Reid, I. Simplex random features, 2023. URL <a href="https://github.com/isaac-reid/simplex_random_features">https://github.com/isaac-reid/simplex_random_features</a>. Reference implementation, function <code>get_simp_plus_features</code> in <code>utils.py</code>.

<span class="ref-marker" id="bib-simrf"></span>Reid, I., Choromanski, K., Likhosherstov, V., and Weller, A. Simplex random features. In <em>Proceedings of the 40th International Conference on Machine Learning</em>, volume 202 of <em>Proceedings of Machine Learning Research</em>, 2023. URL <a href="https://proceedings.mlr.press/v202/reid23a.html">https://proceedings.mlr.press/v202/reid23a.html</a>.

<span class="ref-marker" id="bib-pnc"></span>Reid, I., Markou, S., Choromanski, K., Turner, R. E., and Weller, A. Variance-reducing couplings for random features. In <em>International Conference on Learning Representations</em>, 2025. URL <a href="https://proceedings.iclr.cc/paper_files/paper/2025/file/3764a9c8abc84c7482f778fefc24f10b-Paper-Conference.pdf">https://proceedings.iclr.cc/paper_files/paper/2025/file/3764a9c8abc84c7482f778fefc24f10b-Paper-Conference.pdf</a>.

<span class="ref-marker" id="bib-compression"></span>Saunderson, J. and Parrilo, P. A. Polynomial-sized semidefinite representations of derivative relaxations of spectrahedral cones. <em>arXiv preprint arXiv:1208.1443</em>, 2012.

<span class="ref-marker" id="bib-welch"></span>Welch, L. R. Lower bounds on the maximum cross correlation of signals. <em>IEEE Transactions on Information Theory</em>, 20 (3): 397–399, 1974.

<span class="ref-marker" id="bib-orf"></span>Yu, F. X., Suresh, A. T., Choromanski, K., Holtmann-Rice, D., and Kumar, S. Orthogonal random features. In <em>Advances in Neural Information Processing Systems</em>, volume 29, 2016.

<span class="ref-marker" id="bib-lara"></span>Zheng, L., Wang, C., and Kong, L. Linear complexity randomized self-attention mechanism. In <em>Proceedings of the 39th International Conference on Machine Learning</em>, volume 162 of <em>Proceedings of Machine Learning Research</em>, pp. 27011–27041, 2022.

</div>

## Guide to the appendices {#guide-to-the-appendices}

Appendix <a class="xref" href="#app-budget">A</a> proves the results on the number of features and changing input scales. Appendices <a class="xref" href="#app-setup">B</a>–<a class="xref" href="#sec-cert">J</a> derive the sharp second-order bounds, the cost of reuse, and the angular certificate. Appendices <a class="xref" href="#sec-geometry">K</a>–<a class="xref" href="#app-exchange">N</a> study exact finite geometry. Appendices <a class="xref" href="#sec-tests">O</a>–<a class="xref" href="#app-rare">T.4</a> give all-scale tests for replacing the cyclic implementation of SimRFs+ and analyze their limiting acceptance. Appendices <a class="xref" href="#sec-experiments">U</a>–<a class="xref" href="#app-newdata">X</a> document the numerical comparisons and their protocols. Appendix <a class="xref" href="#app-rowproof">Y</a> analyzes normalized loss. Sections <a class="xref" href="#app-boundary">Y.7</a>–<a class="xref" href="#app-mass">Y.10</a> give the scale criterion, local alternatives, growing sequence lengths and a key of fixed mass. Appendix <a class="xref" href="#app-rowdata">Z</a> reports the corresponding experiments.

## A. Bounds at arbitrary feature budgets and scales {#app-budget}

We give details for Theorems <a class="xref" href="#th-budget">2</a> and <a class="xref" href="#th-small">3</a>. In this appendix $m/d$ stays in a compact subinterval of $(0,\infty)$, except in the proof of <a class="xref" href="#eq-large">(3.3)</a>, which does not need a lower bound on $m/d$. Rows have the prescribed Gaussian marginals. Throughout, $\langle h_{ij}\rangle$ denotes expectation over the block and an independent uniform ordered pair of distinct indices. Thus $\langle h_{ij}\rangle={\mathbb E}\sum_{i\ne j}h_{ij}/[m(m-1)]$. No exchangeability assumption is required.

### A.1. A lower bound that retains the rank constraint {#app-rankproof}

Set $A_{ij}=1+D_i+D_j$, $p_{ij}=z_i z_j R_{ij}$ and write $f=f_{d,t}$. All constants in the next estimates may depend on a fixed $T$. For $0<t\le T$ put

$$
\kappa=f'(1),\qquad \xi=f''(1)/\kappa,\qquad q_i=z_i(1+\xi D_i).
$$

These linearized weights are used only in the proof. They differ from the exponential weights used by the sampler. The series in <a class="xref" href="#eq-f">(2.3)</a> gives

<span class="eq-target" id="eq-rankderiv"></span>

$$
\begin{aligned} f(1)&=1-t^2/d+O_T(t^2/d^2),& \kappa&=t+O_T(t^2/d),& f''(1)&=t^2+O_T(t^2/d). \end{aligned}\tag{A.1}
$$

Indeed the coefficient product has expansion $1-k(k-1)/d+O(k^4/d^2)$, with no error for $k=0,1$. Differentiation is justified by the factorial denominators. Also $\kappa\ge e^{-T}t$ and $\xi=O_T(t)$. The marginal moment and tail estimates of Appendix <a class="xref" href="#app-setup">B</a> use only $m=O(d)$ and remain valid here.

<strong>Radial term.</strong> The marginal identities ${\mathbb E} D_i=0$, ${\mathbb E} D_i^2=1/(2d)$ and ${\mathbb E}(\sum D_i)^2\ge0$ imply

$$
\langle(D_i+D_j)^2\rangle=\frac1d+2\langle D_iD_j\rangle \ \ge\ \frac1d-\frac1{d(m-1)} .
$$

Taylor expansion at 1 now gives

<span class="eq-target" id="eq-radfirst"></span>

$$
\langle f(A_{ij})\rangle\ \ge\ 1-\frac{t^2}{2d}-O_T(t^2/d^2+t^3/d^{3/2}).\tag{A.2}
$$

For independent radii equality holds up to the stated error. In fact $f^{(j)}(x)\le t^j e^{t(x-1)}$ for $x\ge0$. Hölder's inequality, the chi-square moment generating function and the sixth centered moment bound the integrated third-order remainder by $O_T(t^3/d^{3/2})$, including outside the concentration event.

<strong>Angular derivative.</strong> Write $f'(A_{ij})z_i z_j=\kappa q_iq_j+e_{ij}$. Expanding the derivative through its linear term gives

$$
|e_{ij}|\le C_Tt^3z_i z_j( D_i^2+D_j^2)e^{T(|D_i|+|D_j|)}, \qquad \langle e_{ij}^2\rangle=O_T(t^6/d^2).
$$

Here the quadratic term in $q_iq_j$ has coefficient $\kappa\xi^2=O_T(t^3)$. All mixed moments in the bound follow by Hölder from one-row moments. Positive semidefiniteness gives

<span class="eq-target" id="eq-linbudget"></span>

$$
(m-1)\langle\kappa q_iq_j R_{ij}\rangle =\frac{\kappa}{m}{\mathbb E} q^\top Rq-\frac{\kappa}{m}\sum_i{\mathbb E} q_i^2 \ \ge\ -t-O_T(t^2/d),\tag{A.3}
$$

since ${\mathbb E} z_i^2D_i=1/d$ and ${\mathbb E} z_i^2D_i^2=O(d^{-1})$.

<strong>Curvature for fixed positive $t$.</strong> Let $B_d$ be the event $\max_i|D_i|\le d^{-1/4}$. Its complement has probability at most $C d\exp(-c\sqrt d)$ by a chi-square Chernoff bound. The integral remainder in $f(A_{ij}+p_{ij})$ is exactly $R_{ij}^2$ times

$$
z_i^2z_j^2\int_0^1(1-v)f''(A_{ij}+vp_{ij})\,{\mathrm d} v .
$$

It is nonnegative everywhere. On $B_d$ it equals, after removing the factor $R_{ij}^2$,

$$
\Phi_t(R_{ij})+O_t(d^{-1/4}),\qquad \Phi_t(r)=t^2\int_0^1(1-v)e^{tvr}\,{\mathrm d} v.
$$

This follows by uniform convergence of the differentiated series with error $O_t(d^{-1})$ on compact intervals. For $-1\le r\le1$,

$$
\Phi_t(r)\ge\underbrace{e^{-t}-1+t}_{c_t} +\underbrace{t^3 e^{-t}/6}_{b_t}(1+r).
$$

Indeed $\Phi_t(-1)=c_t$ and the derivative is bounded below by $b_t$. This inequality retains the cost of a large negative inner product. A quadratic approximation at $r=0$ alone would give an incorrect coefficient.

Let $Q=m^{-1}{\mathbb E}\sum_{i\ne j}R_{ij}^2$ and $P_+=m^{-1}{\mathbb E}\sum_{i\ne j}R_{ij}^2(1+R_{ij})$. The error $(m-1)\langle e_{ij}R_{ij}\rangle$ is bounded in absolute value by $d^{-1/4}Q+O_t(d^{-3/4})$ by Young's inequality. Replacing the restricted sums on $B_d$ by the full sums costs $o(1)$ because $|R_{ij}|\le1$. From <a class="xref" href="#eq-exact">(2.4)</a> and <a class="xref" href="#eq-radfirst">(A.2)</a>–<a class="xref" href="#eq-linbudget">(A.3)</a> we obtain

<span class="eq-target" id="eq-ranksharp"></span>

$$
m{\mathcal R}_\pi(t)\ \ge\ e^t-1-t-\frac{m-1}{2d}t^2+ (c_t-O_t(d^{-1/4}))Q+b_t P_+-o(1).\tag{A.4}
$$

All errors are independent of the coupling. The nonzero eigenvalues of $R$ have sum $m$ and number at most $d$. Hence $Q\ge(m/d-1)_+$. This proves the lower bound in Theorem <a class="xref" href="#th-budget">2</a>, even along sequences for which $Q$ diverges.

<strong>Equality at twice the dimension.</strong> In the construction of Theorem <a class="xref" href="#th-budget">2</a>, each row has one antipodal partner with $x_{ij}=0$. Its remaining $2d-2$ neighbors are orthogonal with independent radii. For these edges $A_{ij}\sim\chi^2_{2d}/(2d)$ and

<span class="eq-target" id="eq-crossmoment"></span>

$$
m{\mathcal R}_{\pm}(t)=e^t-1+e^{-t}-1+(2d-2)(u_d(t)-1),\quad u_d(t)=e^{-t}\,{}_1F_1(d;d/2;t/2).\tag{A.5}
$$

The expression for $u_d$ follows from <a class="xref" href="#eq-f">(2.3)</a> and ${\mathbb E} A_{ij}^k=(d)_k/d^k$. Equation <a class="xref" href="#eq-radfirst">(A.2)</a> for independent radii yields the claimed limit. For any sequence $m/d\to2$, use $k=\min(d,\lfloor m/2\rfloor)$ orthogonal pairs, and fill the remaining $m-2k=o(d)$ rows with independent Gaussian draws independent of those pairs. In <a class="xref" href="#eq-crossmoment">(A.5)</a> replace $2d-2$ by $2k-2$ for the paired subblock, then multiply its scaled risk by $2k/m$ and add $(m-2k)(e^t-1)/m$. The limit is unchanged. Equality for $m\le d+1$ follows from the independent-radius simplex calculation in Appendix <a class="xref" href="#app-setup">B</a>. No single-scale knowledge is needed by either construction.

### A.2. Necessary geometry at twice the dimension {#app-matching}

Suppose $m{\mathcal R}_{\pi_d}(t)$ converges to the lower bound at a fixed $t>0$. By <a class="xref" href="#eq-ranksharp">(A.4)</a>, $Q\to1$ and $P_+\to0$. Let $s_i=\sum_{j\ne i}R_{ij}^2$ and $p_i=\sum_{j\ne i}R_{ij}^2(1+R_{ij})$. Pad the nonzero eigenvalues with zeros to obtain $d$ numbers $\lambda_j$. Since $m=2d$,

$$
{\mathbb E}\sum_{j=1}^d(\lambda_j-2)^2={\mathbb E}{\operatorname{tr}} R^2-2m=o(m).
$$

The sum of the absolute diagonal entries of a symmetric matrix is at most the sum of the absolute eigenvalues, by its spectral decomposition. Applied to $R^2-2R$ this gives

$$
{\mathbb E}\sum_i |s_i-1|\le{\mathbb E}\sum_j\lambda_j|\lambda_j-2| \le({\mathbb E}{\operatorname{tr}} R^2)^{1/2}\big({\mathbb E}\sum_j(\lambda_j-2)^2\big)^{1/2}=o(m).
$$

Call a row good if $|s_i-1|\le1/10$ and $p_i\le1/10$. The expected number of other rows and the expected sum of their $s_i$ are both $o(m)$. Each good row has exactly one entry below $-4/5$. Without one, $p_i\ge s_i/5>1/10$, and two would give $s_i>1.28$. At most $(25/16)\sum_{i\ {\rm bad}}s_i$ good rows can point to bad rows. The remaining good rows form disjoint mutual pairs. Complete these to a perfect matching arbitrarily. On mutual pairs, $1+R_{ij}\le(25/16)p_i$ in row $i$. On all other matched rows this quantity is at most 2. If $j(i)$ is the partner of $i$ and $C$ is the corresponding cross-polytope Gram matrix, then

$$
{\mathbb E}\|R-C\|_F^2 ={\mathbb E}\sum_i\big[s_i-1+2(1+R_{i,j(i)})\big]=o(m).
$$

This proves the minimum-over-permutations assertion. It does not force the paired lengths to agree or prescribe a unique coupling.

### A.3. Shrinking scales {#app-smallproof}

For $0<t\le1$, on $\max|D_i|\le1/4$ the curvature remainder above is at least $c t^2R_{ij}^2$ for an absolute $c>0$. Absorb $e_{ij}R_{ij}$ with this remainder at a cost $O(t^4/d^2)$ per edge. On the complement its expected absolute value is $O(t^3 e^{-c'd})$ by Cauchy–Schwarz. Therefore <a class="xref" href="#eq-radfirst">(A.2)</a> and <a class="xref" href="#eq-linbudget">(A.3)</a> give a lower bound

$$
mR_*(t)\ge B_{m,d}(t)-O(t^2/d+t^3/\sqrt d),\qquad B_{m,d}(t)=e^t-1-t-\frac{m-1}{2d}t^2 .
$$

For the two upper bounds use independent radii. Take either simplex directions or the centered design of Section <a class="xref" href="#sec-sample">4.1</a> at $s=\lambda=0$. In both cases $|R_{ij}|=O(1/m)$ for $i\ne j$ on $\max|D_i|\le1/4$ for large $m$, by the explicit projection formula. Thus the curvature remainder in $m{\mathcal R}$ is $O(t^2/d)$ by the exponential moment bound, and the derivative error contributes $O(t^3/d)$. The only term still to evaluate is $\kappa{\mathbb E} q^\top Rq/m$ in <a class="xref" href="#eq-linbudget">(A.3)</a>.
For the centered design $Rz=0$ on this event and $\|R\|_{{\mathrm{op}}}=O(1)$. Hence ${\mathbb E}[q^\top Rq\,\mathbf1_{\rm good}]=O(t^2){\mathbb E}\sum_i z_i^2D_i^2=O(t^2)$. On the complement the contribution after scaling is $O(t e^{-c'd})$. For the simplex, independence gives ${\mathbb E} q^\top S q/m={\operatorname{Var}}(q_1)$. Expanding $z_1=\sqrt{1+2D_1}$ about zero and using the bounded marginal moments yields

$$
{\operatorname{Var}}(q_1)=\frac{1}{2d}+O(t/d+d^{-3/2}).
$$

Consequently, writing ${\mathcal R}_{\rm c}$ for the centered rule with simplex fallback and $E_{m,d}=t^2/d+t^3/\sqrt d+t/d^{3/2}$,

$$
\begin{aligned} mR_*(t)&=B_{m,d}(t)+O(E_{m,d}),& m{\mathcal R}_{\rm c}(t)&=B_{m,d}(t)+O(E_{m,d}),\\ m{\mathcal R}_{{\mathsf S}}(t)&=B_{m,d}(t)+t/(2d)+O(E_{m,d}). \end{aligned}
$$

As $t\downarrow0$, $E_{m,d}=o(t/d+t^3)$ and $B_{m,d}=(d+1-m)t^2/(2d)+t^3/6+O(t^4)$. The denominator in the risk ratio is bounded below by a positive constant times $t/d+t^3$ for large $d$. This proves <a class="xref" href="#eq-small">(3.4)</a> even for arbitrarily fast decay of $t$.

### A.4. Growing scales {#app-largeproof}

For arbitrary $m\ge2$, $\langle x_{ij}\rangle\ge1-1/(m-1)$ follows by expanding ${\mathbb E}\|\sum_iw_i\|^2\ge0$. Convexity and monotonicity give $\langle f(x_{ij})\rangle\ge f(1-1/(m-1))$. For $u\in[0,1]$,

$$
f(u)\ge e^{t(u-1)}(1-t^2u^2/d)\ge1-t(1-u)-t^2/d .
$$

For the first inequality bound the coefficient product below by $1-k(k-1)/d$ using the product of factors in $[0,1]$. For the second, split the two terms before applying $e^{-v}\ge1-v$. For independent lengths, orthogonal pairs have no greater expected edge cost than independent Gaussian pairs by conditional Jensen over independent uniform directions. Simplex pairs decrease the cost further. This proves <a class="xref" href="#eq-large">(3.3)</a> and its consequence for every diverging sequence $t_d$.

## B. Exact reduction and uniform estimates {#app-setup}

Use the notation of Section <a class="xref" href="#sec-model">2</a>, with $D=(D_i)$, $L=\sum_iD_i$, $G_d=\sum_iD_i^2$ and $r_0=-1/(m-1)$. Throughout the proportional proofs a fixed bound $T$ on the scales is understood.

<strong>Moment and tail bounds.</strong> The one-dimensional marginals imply ${\mathbb E} D_i=0$, ${\mathbb E} D_i^2=1/(2d)$ and $\|D_i\|_{L^p}=O_p(d^{-1/2})$ for every fixed finite $p\ge1$, by the centered chi-square moments. Here $O_p$ in moment estimates denotes a constant depending on $p$. In particular $\|G_d\|_{L^p}=O_p(1)$ and $\|\sum_i|D_i|^3\|_{L^p}=O_p(d^{-1/2})$ by Minkowski, irrespective of the dependence. Write $\eta=\max_i |D_i|$. The moment generating function
${\mathbb E} e^{r D_i}=e^{-r/2}(1-r/d)^{-d/2}$ and a union bound give $\|\eta\|_{L^p}=O_p(\sqrt{\log d/d})$ and

$$
\Pr(\eta>\epsilon)\le C_\epsilon e^{-c_\epsilon d}
$$

for each fixed $\epsilon>0$. On this exceptional event, sums of polynomially many terms bounded by a fixed polynomial in $d$ times $\exp(C\max_i z_i^2)$ have negligible expectation by Cauchy–Schwarz and the same generating function. This applies to all feasible objective values since $0\le x_{ij}(R)\le 2\max z_i^2$ and $f_{d,t}(x)\le e^{t(x-1)}$. Whenever inverse lengths appear below we work on $\eta\le\epsilon$ with $\epsilon$ sufficiently small, bounding objectives directly outside it.

<strong>Uniform analytic estimates.</strong> For bounded $x$ and $0\le t\le T$ the series gives

<span class="eq-target" id="eq-series"></span>

$$
f_{d,t}(x)=e^{t(x-1)}(1-t^2 x^2/d)+O_T(d^{-2}).\tag{B.1}
$$

The error holds with any fixed number of $x$-derivatives. Indeed the product in the coefficient has derivative $-k(k-1)$ at $1/d=0$ and second derivative bounded by $2k^2(k-1)^2$ for nonnegative arguments. The factorial dominates every resulting polynomial. Termwise differentiation also yields $f^{(j)}=O_T(t^j)$ and $f'_{d,t}(x)-t e^{t(x-1)}=O_T(t/d)$ with the same bound for its first two derivatives. On every nonnegative interval $f''_{d,t}\ge e^{-T}t^2/(1+2/d)$.

For independent radii, let $x=x_{12}(S)$. Then ${\mathbb E}(x-1)=r_0+O(d^{-2})$, ${\mathbb E}(x-1)^2=1/d+O(d^{-3/2})$, and ${\mathbb E}|x-1|^3=O(d^{-3/2})$. Here ${\mathbb E} z_i=1+O(d^{-1})$ by expansion around 1. Equation <a class="xref" href="#eq-series">(B.1)</a> gives ${\mathbb E} f_{d,t}(x)=1+t r_0-t^2/(2d)+o(d^{-1})$, uniformly on the interval. Substitution into <a class="xref" href="#eq-exact">(2.4)</a> proves <a class="xref" href="#eq-first">(4.2)</a> for ${\mathcal R}_{\mathsf S}$. The oracle statement then follows from the second-order comparison below.

## C. The radial part of the lower bound {#app-radial}

Use ${\mathbb E}_0$ for independent radii and put $M={\mathbb E} L^2$. For every sequence of joint laws,

<span class="eq-target" id="eq-rad"></span>

$$
\begin{aligned} {\mathbb E} J_t(S)-{\mathbb E}_0 J_t(S) &= -g_d t^2+{\mathbb E}\Big[\big(tL+\tfrac12t^2(G_d-g_d)\big)^2\Big] +o(1+t^2M). \end{aligned}\tag{C.1}
$$

We detail the dependence on $t$ because a sequence of scales may approach zero.

On a fixed small box in $(a,b)$ define

$$
U_t(a,b)=f_{d,t}(1+a+b+r_0\sqrt{1+2a}\sqrt{1+2b})-e^{t(a+b)}.
$$

Its mixed derivative is $O_T(t/d)$, as are the two third derivatives involving both variables, by <a class="xref" href="#eq-series">(B.1)</a>, $r_0=O(d^{-1})$ and the series at $t=0$. Subtract the terms $U_t(a,0)+U_t(0,b)-U_t(0,0)$, which have the same total expectation under either law. The remainder is $\partial_{12}U_t(0,0)ab+O_T(t|ab|(|a|+|b|)/d)$. The linear-in-$ab$ contribution to the difference is $O_T(t(M+1)/d)$ by $\sum_{i\ne j}D_iD_j=L^2-G_d$, and the higher error is $O_T(t/\sqrt d)$. Since $M\le m{\mathbb E} G_d=O(d)$, $t M/d\le O(d^{-1/2})(1+t^2M)$, including when $t$ is small.

For the exponential part the ordered-pair difference is exactly

$$
{\operatorname{Var}}\Big(\sum_i e^{tD_i}\Big)-m{\operatorname{Var}}(e^{tD_1}).
$$

The second term equals $g_d t^2+O_T(d^{-1/2})$. Taylor expansion of the centered sum gives $tL+t^2(G_d-g_d)/2$ with error in $L^2$ norm $O_T(d^{-1/2})$ by the bounds in Appendix <a class="xref" href="#app-setup">B</a>. Squaring proves <a class="xref" href="#eq-rad">(C.1)</a>, with absolute error at most $O_T((1+t^2 M)/\sqrt d)$. In particular the expression in <a class="xref" href="#eq-rad">(C.1)</a> is at least $-g_d t^2-o(1)$ uniformly over laws and scales. The square is at least $t^2M/2-O_T(1)$ in expectation, so the error can be absorbed with a vanishing fraction of the square. For a fixed prior of second moment $B>0$, unbounded $M$ incurs a diverging cost along any subsequence where $M\to\infty$.

## D. Uniform angular lower bound {#app-angle}

We use $\langle\cdot,\cdot\rangle$ for the full Frobenius inner product. Matrices used as off-diagonal differences have zero diagonal. For every radial law we have

<span class="eq-target" id="eq-angular"></span>

$$
{\mathbb E}[J(R)-J(S)]\ \ge\ -g_d(A+2B+C)+{\mathbb E}\Psi(G_d)-o(1).\tag{D.1}
$$

The remainder can be chosen uniformly for point masses $\nu=\delta_t$, $0\le t\le T$.

<strong>Gradient at the simplex.</strong> Let $\kappa_t=f'_{d,t}(1+r_0)$, $q_{t,i}=z_i e^{tD_i}$, $A_d=\int\kappa_t\,{\mathrm d}\nu(t)$ and $\bar q=\int\kappa_t q_t\,{\mathrm d}\nu(t)/A_d$. At $t=0$ alone the objective is constant and no division is needed. On $\eta\le\epsilon$ the gradient of $J_t$ on the off-diagonal at $S$ differs from $\kappa_t q_t q_t^\top$ entrywise by at most

$$
C_T(t/d)(|D_i|+|D_j|).
$$

Indeed the two expressions coincide at $D_i=D_j=0$, and their first derivatives differ by $O_T(t/d)$ by <a class="xref" href="#eq-series">(B.1)</a> and the factor $r_0$. The Frobenius norm of the error is $O_{L^2}(t/\sqrt d)$, where the $L^2$ refers to expectation on the good event. Now $q_t={\mathbf1}+(1+t)D+e_t$ with $\|\sup_{t\le T}\|e_t\|_2\|_{L^p}=O_{p,T}(d^{-1/2})$. Taking the weighted covariance after removing $\bar q$ gives

<span class="eq-target" id="eq-rank"></span>

$$
\nabla_{{\mathrm{off}}}J(S)=\big[A_d\bar q\bar q^\top+V DD^\top\big]_{{\mathrm{off}}}+E_1,\qquad \big\|\|E_1\|_F\big\|_{L^2}=o(1).\tag{D.2}
$$

Indeed $\kappa_t=t+O_T(t/d)$, so the weighted variance coefficient tends to $C-B^2/A$. For a single scale the covariance is exactly zero, and the error norm is $O_{L^2}(t/\sqrt d)$. Keeping $\kappa_t$ in the mean term avoids multiplying a scalar error by $m$.

<strong>A supporting plane.</strong> Let $\ell=\min(V/B,1/G_d)$ with the zero-denominator convention of Section <a class="xref" href="#sec-sample">4.1</a>. Put $U^0=-\ell[DD^\top]_{{\mathrm{off}}}$. The point $S+U^0$ need not be feasible, but every pair argument there is positive on the good event. Its perturbation has bounded Frobenius norm and entrywise size at most $T\eta^2$, since $V/B\le T$. Along the segment from $S$, the diagonal Hessian in these entries is $B+O_T(\eta+1/d)$ uniformly, by the factor $z_i^2z_j^2$ and <a class="xref" href="#eq-series">(B.1)</a>. Consequently

$$
\begin{aligned} \nabla_{{\mathrm{off}}}J(S+U^0)&=[A_d\bar q\bar q^\top+(V-B\ell)DD^\top]_{{\mathrm{off}}}+E_2,&\qquad\text{(D.3)}\\J(S+U^0)-J(S)-\langle\nabla_{{\mathrm{off}}}J(S+U^0),U^0\rangle &=-\tfrac12 B\ell^2 G_d^2+o_{L^1}(1).&\qquad\text{(D.4)} \end{aligned}
$$

Here ${\mathbb E}\|E_2\|_F^2=o(1)$ and ${\mathbb E}\sum D_i^4=O(d^{-1})$. For a point mass $U^0=0$, $E_2=E_1$.

For $U=R-S$ use strong convexity from $S+U^0$ to $R$. Its positive remainder is at least $c_T B\|U-U^0\|_F^2$ for small enough fixed $\epsilon$. It absorbs $\langle E_2,U-U^0\rangle$ at cost $O_T(\|E_2\|_F^2/B)$, vanishing in expectation, uniformly even for point masses approaching zero. The remaining $\langle E_2,U^0\rangle$ is negligible by Cauchy–Schwarz. Positive semidefiniteness of $R$ and $V-B\ell\ge0$ now imply

$$
J(R)-J(S)\ge -A_d\bar q^\top S\bar q-(V-B\ell)D^\top SD -B\ell^2G_d^2/2-\epsilon_d ,
$$

with a nonnegative error of vanishing expectation on the good event. Since $S{\mathbf1}=0$,

$$
\begin{aligned} D^\top SD&=\frac{m}{m-1}(G_d-L^2/m),\\ A_d\bar q^\top S\bar q&=A(1+B/A)^2 D^\top SD+o_{L^1}(1). \end{aligned}
$$

Dropping the favorable $L^2/m$ terms, using ${\mathbb E} G_d=g_d$ and
the identity $B\ell G_d-B\ell^2G_d^2/2=\Psi(G_d)$ (check $\ell G_d<1$ and $\ell G_d=1$ separately) proves <a class="xref" href="#eq-angular">(D.1)</a>. Exceptional events cost $o(1)$ by Appendix <a class="xref" href="#app-setup">B</a>. This argument does not require a fourth-moment bound on the spectrum of a competing Gram matrix.

## E. Attaining the bounds {#app-attain}

Consider laws with ${\mathbb E} L^2=O(1)$. On the good event, the matrix in Section <a class="xref" href="#sec-sample">4.1</a> satisfies

$$
H_{ij}=-\frac{q_i/q_j+q_j/q_i-\sum_k q_k^2/((m-1)q_i q_j)}{m-2} \quad(i\ne j), \qquad \|H-S\|_F=O_T(\eta).
$$

Indeed $q_i=1+O_T(\eta)$ uniformly, and the displayed entries differ from $r_0$ by $O_T(\eta/m)$. In particular $\|H\|_{{\mathrm{op}}}$ stays bounded. Also

$$
\|HD-D\|_2\le O_T(\eta+1/m)\|D\|_2+O(|L|/\sqrt m)=o_{\mathbb P}(1), \qquad \|HD\|_\infty\le C_T\eta.
$$

Here the second estimate uses the entrywise bound on $H$ directly. All fixed moments of $\|D\|_2$ are bounded. Hence $D^\top HD=G_d+o_{L^p}(1)$ for every fixed finite $p$ by uniform integrability. Write $u_d=\min(\lambda G_d,1)$. The pre-normalization matrix $H'=H-\ell(HD)(HD)^\top$ satisfies $H'q_s=0$, and the vector of diagonal deficits has Euclidean norm at most $\lambda\|HD\|_\infty\|HD\|_2=o_{L^p}(1)$. Thus the diagonal rescaling changes $H'$ by $o_{L^p}(1)$ in Frobenius norm. For the resulting correlation matrix $R$,

<span class="eq-target" id="eq-shrink"></span><span class="eq-target" id="eq-tilt"></span>

$$
\begin{aligned} \|R-S\|_F^2&=u_d^2+o_{L^1}(1),& D^\top RD&=(1-u_d)G_d+o_{L^1}(1), &\qquad\text{(E.1)}\\ q_t^\top R q_t&=(t-s)^2(1-u_d)G_d+o_{L^1}(1). &&&\qquad\text{(E.2)} \end{aligned}
$$

For the last line, if $N$ is the diagonal rescaling, then $N q_t=q_s+(t-s)D+o_{L^p}(1)$ in vector norm. Apply $H'$ to this expression, using its bounded operator norm. This avoids a loss of $\sqrt m$ from the mean vector. All estimates are uniform in bounded nonnegative $s,\lambda,t$ with $\epsilon$ chosen accordingly. In these formulas exponential tails permit extending bounded-moment conclusions through the fallback.

Each entry of $R-S$ tends uniformly to zero in probability. Taylor expansion at $S$ with <a class="xref" href="#eq-rank">(D.2)</a> for a single scale and <a class="xref" href="#eq-shrink">(E.1)</a>–<a class="xref" href="#eq-tilt">(E.2)</a> therefore gives

<span class="eq-target" id="eq-equal"></span>

$$
\begin{aligned} {\mathbb E}[J_t(R)-J_t(S)] =-g_d t(1+t)^2+ {\mathbb E}\left[t(t-s)^2(1-u_d)G_d+\frac{t^2}{2}u_d^2\right]+o(1). \end{aligned}\tag{E.3}
$$

The remainder is uniform since the Hessian differs from $t^2$ by $O_T(\eta+\max|R_{ij}-S_{ij}|+d^{-1})$ on each segment and the squared Frobenius norm is uniformly integrable. In particular $s=B/A$, $\lambda=V/B$ saturate <a class="xref" href="#eq-angular">(D.1)</a> after integration.

<strong>Ordinary stratification.</strong> Let $Z_d=(\chi_d^2-d)/\sqrt{2d}$ with quantile $Q_d$. The central limit theorem and convergence of second moments imply $Q_d\to\Phi^{-1}$ in $L^2(0,1)$. Equivalently, pointwise convergence holds almost everywhere and bounded fourth moments give uniform integrability. Write $\Pi_m$ for averaging on equal probability bins. The stratified law has

$$
{\mathbb E} L=0,\qquad {\operatorname{Var}} L=g_d\|Q_d-\Pi_m Q_d\|_2^2=o(1), \qquad {\operatorname{Var}} G_d\le m{\mathbb E} Z_d^4/(4d^2)=o(1).
$$

The first limit follows by contraction of $\Pi_m$ and approximation of a fixed square-integrable function by bin averages. The variance calculations are for independent draws in different bins before permutation. Thus $G_d\to g$ in $L^2$. Paired opposite quantiles in independent pairs, as in the radial part of PNC (<a href="#bib-pnc" class="cite">Reid et al., 2025</a>), also suffice here. Indeed $\|Q_d(u)+Q_d(1-u)\|_{L^2}\to0$ by normal symmetry, and the variance of $G_d$ is $O(m/d^2)$ by independence across pairs. One leftover independent radius for odd $m$ has negligible effect.

<div class="paper-proof">

<em>Proof of Theorem <a class="xref" href="#th-oracle">4</a> and <a class="xref" href="#eq-curve">(I.1)</a>.</em> For a single positive scale $V=0$. The lower bounds <a class="xref" href="#eq-rad">(C.1)</a> and <a class="xref" href="#eq-angular">(D.1)</a> give the maximal possible gain $g_d(t^2+t(1+t)^2)+o(1)$ in $m^2$ units. Equations <a class="xref" href="#eq-rad">(C.1)</a> and <a class="xref" href="#eq-equal">(E.3)</a> attain it for stratified radii, $s=t$ and $\lambda=0$. For independent radii the radial difference is identically zero, ${\mathbb E} L^2=g_d$, and the same angular construction attains the angular bound. All estimates hold uniformly down to zero as discussed above. Keeping $s,\lambda$ fixed with ordinary stratification instead gives <a class="xref" href="#eq-curve">(I.1)</a>. The leading risk follows from Appendix <a class="xref" href="#app-setup">B</a>.

</div>

## F. Convex order and the construction of dependent lengths {#app-pool}

<div class="paper-proof">

<em>Proof of Theorem <a class="xref" href="#th-bayes">7</a>.</em> Combine <a class="xref" href="#eq-rad">(C.1)</a>, <a class="xref" href="#eq-angular">(D.1)</a> and Theorem <a class="xref" href="#th-oracle">4</a>. We need only consider sequences with bounded ${\mathbb E} L^2$ because the radial penalty diverges otherwise along a subsequence, whereas the angular saving stays bounded. Passing to a subsequence attaining the lower limit, the Bayes regret is bounded below by

<span class="eq-target" id="eq-radtrade"></span>

$$
{\mathbb E}\left[B\left(L+\frac{C}{2B}(G_d-g_d)\right)^2 +\frac{K_4}4(G_d-g_d)^2+\Psi(G_d)\right]+o(1).\tag{F.1}
$$

The square completion is exact. With $Z_{d,i}=\sqrt{2d}\,D_i$ we have $G_d=g_d m^{-1}\sum_i Z_{d,i}^2$. Thus $G_d\preceq_{\rm cx} g_d Z_d^2$ by Jensen for every coupling. The bounded moments imply tightness and uniform integrability of all fixed powers. Any weak limit $G$ therefore has mean $g$ and satisfies $G\preceq_{\rm cx}g\chi_1^2$ by passage to the limit in the positive-part tests ${\mathbb E}(G_d-c)_+$, which characterize convex order at equal means by piecewise linear interpolation. Dropping the first square gives the lower bound.

<strong>Solving the scalar problem.</strong> If $V=0$ the scale is constant on its positive support and $K_4=0$. Otherwise $K_4>0$, and

$$
F(z)=\frac{K_4}{4}(z-g)^2+\frac B2-\frac{V^2}{2B}(h_0-z)_+^2 .
$$

For $\rho\le1$ convexity suffices. If $\rho>1$ and $g\ge\rho h_0$, the tangent at $g$ supports $F$ globally since $(g-z)^2\ge\rho^2(h_0-z)_+^2$ for $z\ge0$. In the remaining case the tail conditional mean of $X$ increases continuously from $g$, while $c+\rho(h_0-c)$ decreases from $\rho h_0$ to $h_0$. They cross exactly once before $h_0$. Put $y={\mathbb E}[X\mid X>c]>h_0$. For $L_y$ the tangent at $y$,

$$
F(z)-L_y(z)=\frac{K_4}{4}\big[(z-y)^2-\rho^2(h_0-z)_+^2\big].
$$

This is nonnegative for $z\ge c$, with equality at $c,y$. Moreover $F'(c)>L_y'(c)$. Hence $f=F$ below $c$ and $f=L_y$ above $c$ define a concave minorant. For any admissible $G$, ${\mathbb E} F(G)\ge{\mathbb E} f(G)\ge{\mathbb E} f(X)$. Pooling the tail at $y$ attains equality by linearity on that tail and is feasible by conditional Jensen. This is the upper-tail pooling argument related to (<a href="#bib-censor" class="cite">Kolotilin et al., 2022</a>).

<strong>Realization with exact radial marginals.</strong> To attain the lower bound, both the optimal $G$ and the compensating value of $L$ in <a class="xref" href="#eq-radtrade">(F.1)</a> can be achieved. A one-dimensional construction does this. Write $X=gZ^2$ for $Z$ standard normal with density $\phi$ and distribution function $\Phi$. Approximate the optimal $G$ in $L^2$ by conditional means of $X$ on finite partitions of $Z^2$. For the nonconstant case refine intervals below the cutoff and keep the upper tail as one cell. Write $\pi_j$ for cell masses and let $r_j$ be the normalized indicators relative to $\phi$. First replace each by $(1-\epsilon)r_j+\epsilon$ with fixed $\epsilon>0$. Continue to denote these functions by $r_j$. They are bounded, even, bounded below by $\epsilon$, and satisfy $\sum_j\pi_j r_j=1$. Set

$$
G_j=g\int z^2r_j(z)\phi(z)\,{\mathrm d} z,\qquad L_j=-C(G_j-g)/(2B).
$$

Let $Y_d(z)=Q_d(\Phi(z))$, $\psi(z)=\operatorname{sign}(z)$. Use conditional densities relative to $\phi$

<span class="eq-target" id="eq-perturb"></span>

$$
r_{j,d}=r_j+\eta_{j,d}\psi,\qquad \eta_{j,d}= \frac{\sqrt{2d}\,L_j/m-\int Y_d r_j\phi} {\int Y_d\psi\phi}.\tag{F.2}
$$

Since $Y_d\to z$ in $L^2(\phi)$, the denominator tends to ${\mathbb E}|Z|>0$ and all numerators tend to zero. For a fixed partition the densities are eventually nonnegative and each integrates to one. Also $\sum_j\pi_j\eta_{j,d}=0$ exactly. For smaller dimensions one may use ordinary stratification.

Draw one common label $j$ with probabilities $\pi_j$. Stratify the conditional distribution of $Y_d$ under $r_{j,d}\phi$ into $m$ equal bins, draw independently across bins, permute, and set $D_i$ equal to the resulting values divided by $\sqrt{2d}$. Mixing over labels restores each original chi-square marginal exactly. Given $j$, the sum has mean $L_j$ by <a class="xref" href="#eq-perturb">(F.2)</a>. Conditional quantiles converge in $L^2$ to those of the density $r_j\phi$ by convergence in law and uniform fourth-moment bounds. The bin-variance argument from Appendix <a class="xref" href="#app-attain">E</a> now gives ${\operatorname{Var}}(L\mid j)\to0$ and $G_d\to G_j$ in conditional $L^2$. Thus the first square vanishes, and the angular rule achieves the other terms by <a class="xref" href="#eq-equal">(E.3)</a>. Finally take $\epsilon\downarrow0$ and refine the partition, using continuity and quadratic growth of $F$. A diagonal sequence yields the desired asymptotic value with exact marginal constraints at every dimension.

</div>

## G. Necessary structure for any minimax sequence {#g-necessary-structure-for-any-minimax-sequence}

The explicit construction is one optimizer. There is also a constraint on all nearly optimal laws.

<section id="cor-rigid" class="paper-result">

<strong>Corollary 9</strong> (Rigidity at the minimax value). Fix $T>0$. If $\sup_{0\le t\le T}\mathcal E_{\pi_d,d}(t)=gT^3(1-\tau)a^2+o(1)$, then

$$
{\mathbb E} L^2+{\mathbb E}(G_d-g)^2\to0,\qquad {\mathbb E}\left\|R-S+Tw[DD^\top]_{{\mathrm{off}}}\right\|_F^2\to0,\qquad {\mathbb E}\big[q_{bT}^\top R q_{bT}\big]\to0.
$$

Here $R$ is the sampled directional Gram matrix. These conditions specify observable properties of the sampled block.

</section>

<div class="paper-proof">

<em>Proof.</em> Under the least favorable binary prior, the sequence also achieves the optimal Bayes risk up to $o(1)$ in the scaled regret. On this prior $\rho<1$ by the strict coefficient-of-variation inequality in the proof of Theorem <a class="xref" href="#th-minimax">5</a>. Thus $F$ is strongly convex, with curvature at least $K_4/2-V^2/B>0$. Jensen with this quadratic remainder, ${\mathbb E} G_d=g_d\to g$, and <a class="xref" href="#eq-radtrade">(F.1)</a> force both ${\mathbb E}(G_d-g)^2\to0$ and ${\mathbb E} L^2\to0$.

In the supporting-plane argument of Appendix <a class="xref" href="#app-angle">D</a>, reserve half the strong convexity remainder and use the other half to absorb the gradient error. The discarded nonnegative terms then include a fixed positive multiple of $\|R-S-U^0\|_F^2$ and $A_d\bar q^\top R\bar q$. Their expectations must vanish. The bad event is negligible by the marginal tails, since $\|R\|_{{\mathrm{op}}}\le m$ and the weights have bounded fixed moments. As $\ell=\min(Tw,1/G_d)$ converges in probability to $Tw$ and $G_d$ has bounded higher moments, substituting $Tw$ for $\ell$ gives the second conclusion. Finally $\bar q-q_{bT}$ tends to zero in fourth mean in vector norm by the expansion after <a class="xref" href="#eq-rank">(D.2)</a>. The preceding Frobenius bound gives ${\mathbb E}\|R\|_{{\mathrm{op}}}^2=O(1)$. Cauchy–Schwarz now gives the last conclusion.

</div>

In particular the rank-one contraction has limiting Frobenius size $\tau>0$. A sampler with ordinary stratification and directions that differ from the simplex by $o_{\mathbb P}(1)$ in Frobenius norm cannot attain the optimal interval value, even though a tilt of that size suffices at any single prescribed scale.

## H. Derivation of the correction {#app-cert}

For fixed $t>0$ abbreviate $f=f_{d,t}$, $x_0=1+r_0$ and $\bar D=L/m$. The formula for $H$ in Appendix <a class="xref" href="#app-attain">E</a>, expanded in the two weights and their mean square, gives for $i\ne j$

$$
H_{ij}=r_0-l_m(1+s)(D_i+D_j-2\bar D) +O_t\big((D_i^2+D_j^2+G_d/m)/m\big).
$$

For example $q_i/q_j+q_j/q_i=2+O_t(D_i^2+D_j^2)$ and
$\sum_k q_k^2=m+2(1+s)L+O_t(G_d)$, which also fixes the sign of the common shift. Multiplying by $z_i z_j$ gives

$$
x_{ij}(H)-x_0= (1+r_0-l_m(1+s))(D_i+D_j)+2l_m(1+s)\bar D +O_t\big((D_i^2+D_j^2+G_d/m)/m\big).
$$

By <a class="xref" href="#eq-series">(B.1)</a>, $(\log f')''=O_t(d^{-1})$ near 1 and $\xi=t+O_t(d^{-1})$. The tilt in <a class="xref" href="#eq-correction">(J.2)</a> solves $s=\xi(1+r_0-l_m(1+s))$. Thus with $k=f'(x_0)\exp(2\xi l_m(1+s)\bar D)$,

$$
\left|f'(x_{ij}(H))-k\exp(s(D_i+D_j))\right| \le C_t (D_i^2+D_j^2+G_d/m)/d .
$$

The expected sum of squared right sides is $O_t(d^{-2})$ by the marginal fourth moments. Since $Hq=0$ and $u_{ij}=\exp(s(D_i+D_j))$, this proves the claim on the good event. On its complement use $k=0$ and the exponential tail bound. For a fixed feasible $H$ annihilating $q$, the best scalar in <a class="xref" href="#eq-certificate">(J.1)</a> is the nonnegative least-squares coefficient of $f'$ on $u$. The corrected tilt differs from $t$ by $O_t(1/d)$, so it preserves the limiting oracle result.

## I. Proofs and benchmarks for reuse {#app-reuseproof}

<div class="paper-proof">

<em>Proof of Proposition <a class="xref" href="#prop-near">6</a>.</em> Use the prior with masses $2/3,1/3$ at $T/4,T$. It has $B/A=3T/4$ and $V=T^3/16$. Pass to a subsequence with bounded worst regret if one exists. The radial cost above the oracle's radial term is bounded below by $-o(1)$ by <a class="xref" href="#eq-rad">(C.1)</a>. In Appendix <a class="xref" href="#app-angle">D</a> take the supporting plane at $S$, i.e., set $U^0=0$. Strong convexity absorbs the gradient error in <a class="xref" href="#eq-rank">(D.2)</a> at cost $o(1)$. Retain the term $V D^\top(R-S)D$. Its negative part is bounded by

$$
V\min\{\|R-S\|_F G_d,\ D^\top SD\}.
$$

The first argument tends to zero in probability. The second is bounded by $mG_d/(m-1)$ and is uniformly integrable. Thus that negative part has vanishing expectation. The mean direction can save at most $gA(1+B/A)^2+o(1)$ by positive semidefiniteness, exactly as in Appendix <a class="xref" href="#app-angle">D</a>. The gap from the integrated oracle angular saving is at least $g(A+2B+C)-gA(1+B/A)^2=gV$, up to $o(1)$. The supremum dominates this prior average. Conversely, ordinary stratification with $s=3T/4$ and $\lambda=0$ belongs to $\mathcal C$ by Appendix <a class="xref" href="#app-attain">E</a>. Its curve <a class="xref" href="#eq-curve">(I.1)</a> attains the stated maximum.

</div>

### I.1. Why two scales suffice {#i-1-why-two-scales-suffice}

We outline the reduction and prove the minimax formula. Appendices <a class="xref" href="#app-setup">B</a>–<a class="xref" href="#app-pool">F</a> establish the uniform bounds used here. Let $L=\sum_iD_i$ and $G_d=\sum_iD_i^2$. For a fixed prior with $B>0$ and any sequence with bounded scaled Bayes regret, ${\mathbb E} L^2$ stays bounded. Relative to simplex sampling with independent radii, the second-order cost of changing the radii alone is

$$
-gB+{\mathbb E}\int\Big(tL+\frac{t^2}2(G_d-g_d)\Big)^2\,{\mathrm d}\nu(t)+o(1).
$$

The negative term comes from removing the variance of a sum. The square is the cost of residual radial imbalance. Completing the square leaves $K_4{\operatorname{Var}}(G_d)/4$ and specifies the desired conditional sum $L$.

The angular problem uses the correlation matrix $R$ of directions. At simplex angles the gradient is close to a positive sum of rank-one matrices generated by $q_t=(z_i e^{tD_i})_i$. For a mixture, its leading mean direction can be annihilated by choosing $Hq_{B/A}=0$. A second direction proportional to $D$ remains, with weight $V$. Suppressing a fraction $u$ of it saves $V G_d u$ at curvature cost $Bu^2/2$, giving <a class="xref" href="#eq-psi">(6.1)</a>. A supporting plane at the contracted matrix bounds even competitors far from the simplex. In particular the lower bound does not presuppose that an optimal angular law is close to our construction.

For stratified radii and fixed $s,\lambda$, the expansion proved in Appendix <a class="xref" href="#app-attain">E</a> gives the uniform curve

<span class="eq-target" id="eq-curve"></span>

$$
\mathcal E_{\pi,d}(t)=g(1-\tau)t(t-s)^2+t^2\tau^2/2+o(1), \qquad \tau=\min(\lambda g,1).\tag{I.1}
$$

<div class="paper-proof">

<em>Proof of Theorem <a class="xref" href="#th-minimax">5</a> given Theorems <a class="xref" href="#th-oracle">4</a> and <a class="xref" href="#th-bayes">7</a> and <a class="xref" href="#eq-curve">(I.1)</a>.</em> On the specified interval $h$ increases from zero and $w=(1-a/b)(1-b)$ decreases to zero. Thus $w+w^2/(2h)$ decreases continuously from infinity to zero. This proves existence and uniqueness and gives $\tau=2h/(w+2h)\in(0,1)$. With $x=t/T$,

$$
\frac{r(t)}{gT^3(1-\tau)} =x(x-b)^2+hx^2 =a^2-(1-x)(x-a)^2.
$$

This proves the upper bound. For the two-point prior in the theorem,

$$
{\mathbb E} x=\frac{a}{1+a-b},\qquad B/A=bT,\qquad V/B=Tw,\qquad \mathrm{CV}^2(t)=\frac{(b-a)(1-b)}{a}<\tfrac12 .
$$

The last product decreases from $1/2$ since $b/a$ and $1-b$ both decrease. Theorem <a class="xref" href="#th-bayes">7</a> therefore gives $G=g$ and precisely the same sampler as the upper bound. The average of $r$ under this prior equals its maximum. The maximum risk of any rule is at least its prior average, so the bounds meet without exchanging a limit and a minimax operation.

</div>

### I.2. The price of reuse with independent lengths {#i-2-the-price-of-reuse-with-independent-lengths}

There is a second comparison of interest when only the directions can be changed. Let $\Pi^0$ be the class with independent $\chi_d$ lengths, let $R_*^0(t)$ denote its oracle, and put ${\mathcal E}^0_{\pi,d}=m^2({\mathcal R}_\pi-R_*^0)$.

<section id="cor-independent" class="paper-result">

<strong>Corollary 10</strong> (Independent-length benchmark). If both the oracle and the reusable law are restricted to $\Pi^0$, the minimax limit on $[0,T]$ is still <a class="xref" href="#eq-value">(5.1)</a>. The same angular parameters attain it. For the prior in Theorem <a class="xref" href="#th-bayes">7</a>,

$$
\lim_{d\to\infty}\inf_{\pi\in\Pi^0}\int{\mathcal E}^0_{\pi,d}(t)\,{\mathrm d}\nu(t) =\Psi(g).
$$

If the comparator instead uses unrestricted lengths, the prior-averaged value for a reusable law in $\Pi^0$ increases by $gB$.

</section>

<div class="paper-proof">

<em>Proof.</em> Under independent sampling ${\mathbb E} L^2=g_d$ and $G_d\to g$ in $L^2$ by independence and the fourth moments. There is no radial difference from ${\mathcal R}_{\mathsf S}$. Subtracting the independent-length part of Theorem <a class="xref" href="#th-oracle">4</a> from the angular bound <a class="xref" href="#eq-angular">(D.1)</a> gives the lower bound $\Psi(g)$. Equation <a class="xref" href="#eq-equal">(E.3)</a> attains it for $s=B/A,\lambda=V/B$ and gives <a class="xref" href="#eq-curve">(I.1)</a> relative to $R_*^0$ for any fixed nonnegative $s,\lambda$. The same two-point prior and upper curve therefore prove the minimax assertion. Finally $m^2(R_*^0(t)-R_*(t))=gt^2+o(1)$ uniformly by Theorem <a class="xref" href="#th-oracle">4</a>. Integrating gives $gB$.

</div>

For the heterogeneous example above $\Psi(g)=0.47044$ exceeds the unrestricted price of reuse $0.36785$, even after each sampler is compared to its own oracle. The distinction disappears for the least favorable prior on the full interval.

### I.3. What more can be gained from coupling lengths? {#i-3-what-more-can-be-gained-from-coupling-lengths}

For the orthogonal random Laplace feature problem discussed by <a href="#bib-pnc" class="cite">Reid et al. (2025, Sec. 3.1, Theorem 3.2 and Corollary 3.4)</a>, their two-row optimum suggests using independent pairs of opposite quantiles. Here the relative loss is unchanged by deterministic kernel prefactors. We can compare this construction with arbitrary joint length distributions as the number of rows grows.

<section id="cor-pnc" class="paper-result">

<strong>Corollary 11</strong> (Pairing under orthogonality). Take $n\le d$ orthogonal directions with $n/d\to\alpha>0$. Write $R_{\rm iid}^{\perp}$ for independent $\chi_d$ radii and $R_{\rm opt}^{\perp}$ for the infimum with arbitrary dependence of these radii. At fixed $t>0$,

$$
n^2(R_{\rm iid}^{\perp}-R_{\rm opt}^{\perp})\to\alpha t^2/2 .
$$

Independent pairs of complementary quantiles (PNC), with one independent leftover when necessary, attain this limit. For $m=2d$ rows constrained to occur in antipodal pairs, the maximum improvement over the independent-radius cross polytope in $m^2$ units tends to $2t^2$, attained by the same method on the $d$ underlying radii.

</section>

<div class="paper-proof">

<em>Proof.</em> Use Appendix <a class="xref" href="#app-radial">C</a> with $m=n$ and $r_0=0$. The mixed derivative estimate continues to hold since the perturbation involving $r_0$ disappears. Thus the improvement in $n^2$ units is at most $\alpha t^2/2+o(1)$. The paired quantile argument in Appendix <a class="xref" href="#app-attain">E</a> makes the radial square in <a class="xref" href="#eq-rad">(C.1)</a> vanish. For antipodal pairs at $m=2d$, the conditional angular optimum is orthogonal by the convexity argument following <a class="xref" href="#eq-stack">(3.2)</a>. Each ordered pair of distinct axes produces four ordered edges of the same cost. Within-axis edges have fixed cost $e^{-t}$. Hence the improvements in ordered energy are multiplied by four, giving the last assertion.

</div>

The second-order assertion here is restricted to antipodal couplings. The global comparison in Theorem <a class="xref" href="#th-budget">2</a> is at first order.

## J. A finite-dimensional bound for the angles {#sec-cert}

At fixed lengths and a proposed correlation matrix $H$, evaluate $x_{ij}$ from <a class="xref" href="#eq-edge">(2.2)</a> at $R=H$. For any vector $q$ set $u_{ij}=q_i q_j/(z_i z_j)$.

<section id="prop-cert" class="paper-result">

<strong>Proposition 12</strong> (Conditional angular regret). For $t>0$ the conditional objective $J_t(H)$ minus its minimum over feasible directions is at most

<span class="eq-target" id="eq-certificate"></span>

$$
kq^\top Hq+\frac{(1+2/d)e^t}{2t^2}\sum_{i\ne j} \big(f'_{d,t}(x_{ij})-k u_{ij}\big)^2,\qquad k\ge0 .\tag{J.1}
$$

In the regime <a class="xref" href="#eq-regime">(4.1)</a>, for the uncontracted construction, $q_i=z_i e^{sD_i}$, the choice

<span class="eq-target" id="eq-correction"></span>

$$
r_0=-1/(m-1),\quad l_m=\frac{m}{(m-1)(m-2)},\quad \xi=\frac{f''_{d,t}(1+r_0)}{f'_{d,t}(1+r_0)},\qquad s=\frac{\xi(1+r_0-l_m)}{1+\xi l_m}\tag{J.2}
$$

makes the expected bound $O(d^{-2})$ for fixed $t>0$ with the best $k$, using $k=0$ on fallback. This gives $O(d^{-4})$ expected conditional angular regret in relative MSE units for any radial joint law. The statement leaves the cost of the radial law itself unrestricted.

</section>

<div class="paper-proof">

<em>Proof.</em> The second derivative is at least $e^{-t}t^2/(1+2/d)$ on $[0,\infty)$ by the series. Subtract the gradient component $kqq^\top$ in the correlation variables. Its linear contribution in moving from $H$ to $R$ is at least $-kq^\top Hq$ by positive semidefiniteness. Minimize the remaining quadratic lower bound entrywise to obtain <a class="xref" href="#eq-certificate">(J.1)</a>. The rate is derived in Appendix <a class="xref" href="#app-cert">H</a>.

</div>

## K. Exact geometry at prescribed lengths {#sec-geometry}

These results develop the earlier exploratory note (<a href="#bib-note" class="cite">Anonymous, 2026</a>). The arguments use finite geometry independently of the proportional limit. Fix positive lengths and use the unordered energy $\mathcal J_t(G)=\sum_{i<j}\varphi_t(\ell_{ij})=J_t(R)/2$. The distinction between $G$ and $R$ is the diagonal scaling by $r_i$.

<section id="lem-unique" class="paper-result">

<strong>Lemma 13</strong> (Unique conditional optimum). For $m\ge2$, $t>0$ and $d\ge m-1$, the minimum of $\mathcal J_t$ is the minimum over $G\succeq0$ with ${\operatorname{diag}} G=a$. The minimizing Gram matrix is unique and singular.

</section>

<div class="paper-proof">

<em>Proof.</em> The feasible set is compact since $|G_{ij}|\le\sqrt{a_i a_j}$. It is convex, and the objective is strictly convex in the free off-diagonal entries. A positive definite matrix cannot minimize the objective since one can decrease a single symmetric pair of off-diagonal entries by a sufficiently small amount while retaining positive definiteness. Thus the minimizer is singular, and a Gram factorization realizes it in dimension at most $m-1$.

</div>

### K.1. Centering and the next coefficient {#k-1-centering-and-the-next-coefficient}

Write $s=\sum_i w_i$. Direct summation gives

<span class="eq-target" id="eq-sum"></span>

$$
\sum_{i<j}\ell_{ij}=(m-2){A_0}+\|s\|^2,\qquad \sum_{j\ne i}\ell_{ij}=(m-4)a_i+{A_0}+2w_i^\top s.\tag{K.1}
$$

We call a configuration centered when $s=0$. Let $\mathbf 1$ denote the all-ones vector and put

<span class="eq-target" id="eq-center"></span>

$$
P=I-\frac{\mathbf1\mathbf1^\top}{m},\qquad \beta_i=\frac{m}{m-2}\left(a_i-\frac{{A_0}}{m(m-1)}\right), \qquad G^{\mathrm c}=P\operatorname{diag}(\beta)P.\tag{K.2}
$$

Here $m\ge3$. Expanding shows that $G^{\mathrm c}_{ii}=a_i$, $G^{\mathrm c}\mathbf1=0$, and its edge values are

<span class="eq-target" id="eq-clist"></span>

$$
\ell^{\mathrm c}_{ij} =\frac{m-4}{m-2}(a_i+a_j)+\frac{2{A_0}}{(m-1)(m-2)}.\tag{K.3}
$$

If $G^{\mathrm c}\succeq0$, its rank is at most $m-1$. The inequalities $\beta_i\ge0$ give a convenient sufficient test. With $d\ge m$ and nonnegative $\beta_i$, one can take the rows of $P\operatorname{diag}(\sqrt{\beta})$ and append zero coordinates when necessary.

<section id="lem-center" class="paper-result">

<strong>Lemma 14</strong> (Quadratic dispersion). Whenever <a class="xref" href="#eq-center">(K.2)</a> is realizable, it uniquely minimizes $\sum_{i<j}\ell_{ij}^2$ in Gram space among centered configurations with the specified lengths.

</section>

<div class="paper-proof">

<em>Proof.</em> For a centered configuration let $h_{ij}=\ell_{ij}-\ell^{\mathrm c}_{ij}$ for $i\ne j$. Each row of $h$ sums to zero by <a class="xref" href="#eq-sum">(K.1)</a>. Since <a class="xref" href="#eq-clist">(K.3)</a> is a constant plus two vertex terms, $\sum_{i<j}\ell^{\mathrm c}_{ij}h_{ij}=0$. It follows that

<span class="eq-target" id="eq-pyth"></span>

$$
\sum_{i<j}\ell_{ij}^2 =\sum_{i<j}(\ell^{\mathrm c}_{ij})^2+\sum_{i<j}h_{ij}^2.\tag{K.4}
$$

Equality determines every off-diagonal entry of $G$.

</div>

Thus centering minimizes the coefficient of $t$ in $e^t\mathcal J_t$, when centering is feasible. Among centered geometries <a class="xref" href="#eq-center">(K.2)</a> then minimizes the coefficient of $t^2$, provided the matrix is positive semidefinite. This argument alone says nothing about all subsequent coefficients.

### K.2. Four features {#k-2-four-features}

At $m=4$, <a class="xref" href="#eq-sum">(K.1)</a> and Jensen's inequality give

<span class="eq-target" id="eq-jensen"></span>

$$
\mathcal J_t(G)\ge6 \varphi_t\left(\frac{{A_0}}3+\frac{\|s\|^2}{6}\right) \ge6 \varphi_t({A_0}/3).\tag{K.5}
$$

For $t>0$, equality requires centering and equal edge values. Equation <a class="xref" href="#eq-clist">(K.3)</a> gives precisely $\ell_{ij}^{\mathrm c}={A_0}/3$. The only possible equality matrix has diagonal $a_i$ and off-diagonal entries ${A_0}/6-(a_i+a_j)/2$. The same argument works for every strictly increasing, strictly convex function of the edge values.

Let $p_i=a_i/{A_0}$, $y_i=12p_i-1$, and let $e_j(y)$ denote the elementary symmetric polynomial of degree $j$ in the four $y_i$.

<section id="prop-four" class="paper-result">

<strong>Proposition 15</strong> (Exact feasibility and its probability). For $m=4$, $d\ge3$, the lower bound in <a class="xref" href="#eq-jensen">(K.5)</a> is attained precisely when

<span class="eq-target" id="eq-psd"></span>

$$
e_2(y)=\sum_{i<j}y_i y_j\ge0,\qquad e_3(y)=\sum_{i<j<k}y_i y_j y_k\ge0.\tag{K.6}
$$

For independent $\chi_d$ lengths put $p_d=\Pr(G^{\rm c}\not\succeq0)$, $\alpha=d/2$ and $U_0=25/12^4$. Then

<span class="eq-target" id="eq-failure"></span>

$$
p_d\le\min\left\{1,\frac{\Gamma(4\alpha)}{6\Gamma(\alpha)^4}U_0^{\alpha-1}\right\}, \qquad p_d\sim\frac{3\sqrt{15}}{2\sqrt{\pi d}}\left(\frac59\right)^d .\tag{K.7}
$$

</section>

<div class="paper-proof">

<em>Proof.</em> Equation <a class="xref" href="#eq-center">(K.2)</a> becomes $G^{\mathrm c}=({A_0}/6)P\operatorname{diag}(y)P$. On $\mathbf1^\perp$, the characteristic polynomial of the compression of $\operatorname{diag}(y)$ is

<span class="eq-target" id="eq-char"></span>

$$
\frac14\frac{d}{dz}\prod_{i=1}^4(z-y_i) =z^3-6z^2+\frac12e_2(y)z-\frac14e_3(y).\tag{K.8}
$$

Indeed, in an orthonormal basis with last vector $\mathbf1/2$, the determinant of the upper three-dimensional block of $zI-\operatorname{diag}(y)$ in that basis is the corresponding cofactor. This compression identity is a special case of <a href="#bib-compression" class="cite">Saunderson &amp; Parrilo (2012, Lemma 1, Eq. (15))</a> with $n=4$, $x=-y$, and $t=z$. The cofactor equals $\tfrac14\sum_i\prod_{j\ne i}(z-y_j)$. All three roots are real by symmetry. Conditions <a class="xref" href="#eq-psd">(K.6)</a> exclude a negative root by the signs in <a class="xref" href="#eq-char">(K.8)</a>. Conversely, three nonnegative roots imply <a class="xref" href="#eq-psd">(K.6)</a> by the elementary coefficient identities. The rank is at most three. The probability calculation appears in Appendix <a class="xref" href="#app-failure">M</a>.

</div>

The simpler condition $\min_i a_i\ge {A_0}/12$ implies <a class="xref" href="#eq-psd">(K.6)</a>. It is stronger than necessary. For instance, $p=(1,5,5,5)/16$ violates the simpler condition and satisfies <a class="xref" href="#eq-psd">(K.6)</a> strictly. The dominant failure configurations have proportions close to permutations of $(1,1,5,5)/12$. The probability concerns attainment of the Jensen bound. There is also a collinear case.

### K.3. When does a single geometry suffice? {#k-3-when-does-a-single-geometry-suffice}

Call a geometry simultaneous if it minimizes $\mathcal J_t$ for every $t>0$. Order the lengths $r_1\ge\cdots\ge r_m>0$ and set $r_{\rm rest}=\sum_{i=2}^m r_i$. The collinear optimality condition is

<span class="eq-target" id="eq-col"></span>

$$
r_1\ge r_{\rm rest},\qquad r_1\ge 2r_2+r_3 .\tag{K.9}
$$

<section id="th-universal" class="paper-result">

<strong>Theorem 16</strong> (Simultaneous optima).

<ol type="i">

<li>

For $m=4$, $d\ge3$ and arbitrary positive lengths, a simultaneous geometry exists exactly when <a class="xref" href="#eq-psd">(K.6)</a> or <a class="xref" href="#eq-col">(K.9)</a> holds. The respective constructions are <a class="xref" href="#eq-center">(K.2)</a> and the collinear configuration with $w_1$ opposite all other rows.

</li>

<li>

For $m\ge3$, $d\ge2$ and $a_1,\ldots,a_m$ algebraically independent over $\mathbb Q$, a noncollinear simultaneous geometry requires $m=4$, equality of all six edges and realizability of <a class="xref" href="#eq-center">(K.2)</a>. When $m\ne4$ the sole possibility is <a class="xref" href="#eq-col">(K.9)</a>. These assertions hold almost surely for any absolutely continuous joint law of the squared lengths.

</li>

<li>

For independent $\chi_d$ lengths, $m\ge3$, $d\ge m-1$, no fixed law minimizes expected risk among all independent-length couplings simultaneously at every $t>0$.

</li>

</ol>

</section>

The row identity <a class="xref" href="#eq-sum">(K.1)</a> gives $(m-4)(a_i-a_j)=0$ when all edges are equal and the rows sum to zero. The harder step is to exclude generic optima with several edge values. Appendix <a class="xref" href="#app-classification">L</a> proves this using stationarity and formal differentiation of the equal-edge constraints. The argument is related to balance in spherical energy problems (<a href="#bib-cohn" class="cite">Cohn &amp; Kumar, 2007</a>; <a href="#bib-balance" class="cite">Cohn et al., 2008</a>; <a href="#bib-euclid" class="cite">Miezaki &amp; Tagami, 2012</a>). Here the groups are defined by equal squared norms of pair sums, which may mix different angles.

<section id="th-radial" class="paper-result">

<strong>Theorem 17</strong> (Changing the joint law of the radii). For $4\le m\le d+1$, any coupling whose vector of radii has full support on the open positive orthant admits a single replacement with the same one-row marginals and strictly smaller ${\mathcal R}_\pi(t)$ for every $t>0$. In particular this applies to independent lengths even if the conditional directions were optimized at a prescribed scale.

</section>

Appendix <a class="xref" href="#app-exchange">N</a> exchanges one coordinate between two small boxes and uses strict convexity. The gain can be very small. Since the oracle is attained, no optimizing radial law has full support in this range.

## L. Proofs for simultaneous optimality {#app-classification}

### L.1. Balance and the collinear case {#l-1-balance-and-the-collinear-case}

Use the ordering in Section <a class="xref" href="#sec-geometry">K</a>. In this subsection write $R_0=r_{\rm rest}$.

<section id="lem-balance" class="paper-result">

<strong>Lemma 18</strong>. Suppose $m\ge3$ and $d\ge2$. A simultaneously optimal geometry minimizes $\|\sum_i w_i\|$. Moreover, for every value $\tau$ attained by an edge and every vertex $i$,

<span class="eq-target" id="eq-balance"></span>

$$
\sum_{\substack{j\ne i\\\ell_{ij}=\tau}}w_j\ \in\ \operatorname{span}(w_i).\tag{L.1}
$$

</section>

<div class="paper-proof">

<em>Proof.</em> Compare with each competitor, subtract $N$ from $e^t\mathcal J_t$, divide by $t$ and let $t\downarrow0$. The first assertion follows from <a class="xref" href="#eq-sum">(K.1)</a>.

For the second assertion let $\Pi_i$ be the orthogonal projection onto $w_i^\perp$. Vary $w_i$ tangentially on its sphere. Stationarity for every $t>0$ implies

$$
\sum_{j\ne i} \varphi_t'(\ell_{ij})\Pi_i w_j=0.
$$

After multiplying by $e^t$, the coefficient of $t^{k+1}$ in $\varphi_t'(\ell)$ is a positive constant times $\ell^k$ by <a class="xref" href="#eq-f">(2.3)</a>. Thus $\sum_{j\ne i}\ell_{ij}^k\Pi_i w_j=0$ for all integers $k\ge0$. Grouping equal values and inverting the Vandermonde matrix on the distinct values proves <a class="xref" href="#eq-balance">(L.1)</a>.

</div>

The minimum attainable residual norm is $(r_1-R_0)_+$. One elementary proof adds the vectors in a plane. If the current attainable resultant lengths form $[\ell,u]$, adjoining a vector of length $r$ gives $[\max(0,\ell-r,r-u),u+r]$ by continuous variation of the angle. Induction gives the stated formula. If $r_1\ge R_0$, equality in the triangle inequality forces every other vector to point opposite to $w_1$.

<section id="lem-col" class="paper-result">

<strong>Lemma 19</strong>. For $m\ge3$ and $d\ge2$, a simultaneous collinear optimum exists precisely under <a class="xref" href="#eq-col">(K.9)</a>, with $w_1$ opposite all the other rows.

</section>

<div class="paper-proof">

<em>Proof.</em> First suppose a collinear optimum has another vector on the same side as $w_1$. Rotating $w_1$ slightly decreases at least one same-side edge value $(r_1+r_j)^2>r_1^2$ while increasing only opposite-side edge values $(r_1-r_k)^2<r_1^2$. The right derivative of the objective with respect to $1-\cos\theta$ at zero is therefore negative for large enough $t$. Here we use that for $\ell>u\ge0$,

<span class="eq-target" id="eq-ratio"></span>

$$
\frac{\varphi_t'(\ell)}{\varphi_t'(u)}\longrightarrow\infty \qquad (t\to\infty).\tag{L.2}
$$

For $u>0$, normalize the positive series for $e^t\varphi_t'(u)$ to a probability distribution on the exponent $k$ of $u^k$. The mass on each fixed finite set tends to zero, as one higher power of $t$ eventually dominates it. The ratio is the expectation of $(\ell/u)^k$. For $u=0$ the denominator has only its leading term. This proves <a class="xref" href="#eq-ratio">(L.2)</a>.

Consequently $w_1$ must stand alone on its side. Lemma <a class="xref" href="#lem-balance">18</a> then requires $r_1\ge R_0$. If $r_1<2r_2+r_3$, we have $(r_2+r_3)^2>(r_1-r_2)^2$. Rotate $w_2$ alone. The edge to $w_1$ increases at rate $2r_1r_2$ with respect to $1-\cos\theta$, while every edge to $j\ge3$ decreases at rate $2r_2r_j$. Equation <a class="xref" href="#eq-ratio">(L.2)</a> again contradicts optimality.

Conversely, under <a class="xref" href="#eq-col">(K.9)</a>, the smallest edge incident to vertex 1 in this collinear configuration is at least as large as the largest edge among the other vertices. In every competitor the first group of edges can only increase and the second group can only decrease. The sum of the changes is nonnegative by residual minimality and <a class="xref" href="#eq-sum">(K.1)</a>. Applying the tangent inequality for $\varphi_t$ at each original edge, the increasing edges receive slopes at least as large as the slopes of the decreasing edges. The total change in $\mathcal J_t$ is therefore nonnegative.

</div>

### L.2. Four arbitrary lengths {#l-2-four-arbitrary-lengths}

<div class="paper-proof">

<em>Proof of Theorem <a class="xref" href="#th-universal">16</a>(i).</em> Sufficiency follows from <a class="xref" href="#eq-jensen">(K.5)</a> and Lemma <a class="xref" href="#lem-col">19</a>. For necessity it remains to consider a noncollinear simultaneous optimum. By Lemma <a class="xref" href="#lem-balance">18</a> and the residual formula it is centered. Its edge values occur in three complementary pairs,

$$
\ell_{12}=\ell_{34},\qquad \ell_{13}=\ell_{24},\qquad \ell_{14}=\ell_{23}.
$$

If all three values coincide, <a class="xref" href="#eq-jensen">(K.5)</a> is an equality. Otherwise one of the three matchings has a value distinct from both other matchings. Relabel it as $(1,2),(3,4)$. By <a class="xref" href="#eq-balance">(L.1)</a>, $w_1,w_2$ are parallel to the same line, as are $w_3,w_4$. Since the configuration is noncollinear and centered, each pair must cancel. Write it as $u,-u,z,-z$. If $u^\top z\ne0$, the two cross matchings have different positive values, and <a class="xref" href="#eq-balance">(L.1)</a> forces $u,z$ to be collinear. Thus $u^\top z=0$.

Take a unit vector $n$ orthogonal to $u,z$ and $0<h<\min(\|u\|,\|z\|)$. Replace the first pair by

$$
\pm\sqrt{1-h^2/\|u\|^2}\,u+hn
$$

and the second by $\pm\sqrt{1-h^2/\|z\|^2}\,z-hn$. The lengths are unchanged. Two zero edges increase to $4h^2$ and the four cross edges decrease from $L=\|u\|^2+\|z\|^2$ to $L-2h^2$. The derivative of the energy with respect to $h^2$ at zero is $8(\varphi_t'(0)-\varphi_t'(L))<0$. This rules out the remaining case.

</div>

### L.3. Generic lengths {#l-3-generic-lengths}

<div class="paper-proof">

<em>Proof of Theorem <a class="xref" href="#th-universal">16</a>(ii).</em> Algebraic independence fails only on a countable union of zero sets of nonzero rational polynomials, a Lebesgue-null set. We prove the deterministic assertion under algebraic independence.

<strong>Step 1. Each edge value forms a complete graph on its incident vertices.</strong> Fix an attained value $\tau$. Let $A$ be the adjacency matrix of the simple graph of all edges with that value, $k_i$ its degrees, and $q$ its number of edges. By <a class="xref" href="#eq-balance">(L.1)</a>,

<span class="eq-target" id="eq-graph"></span>

$$
\sum_j A_{ij}w_j=\xi_i w_i,\qquad 2a_i\xi_i=k_i(\tau-a_i)-(Aa)_i.\tag{L.3}
$$

For an isolated vertex take $\xi_i=0$. We use commuting derivations $\partial_i$ with $\partial_i a_j=\delta_{ij}$ on the field generated over $\mathbb Q$ by the squared lengths and all vector coordinates. To construct them, extend the algebraically independent $a_i$ to a transcendence basis of this finitely generated field. On the rational function field take ordinary formal partial derivatives, fixing the extra basis elements. The remaining extension is finite and separable in characteristic zero, so each derivation extends uniquely (<a href="#bib-field" class="cite">Conrad, n.d., Theorem 1.5</a>). Explicitly, if $p(\theta)=0$ is a minimal polynomial, then $\partial_i\theta=-(\partial_i p)(\theta)/p'(\theta)$, where $\partial_i p$ acts on the coefficients. The commutator is a derivation extending zero and therefore vanishes. This procedure differentiates field identities without assuming a smooth choice of optimizers.

Apply $\partial_i$ to $q\tau=\sum_{\{j,\ell\}\in E(A)}\|w_j+w_\ell\|^2$. By <a class="xref" href="#eq-graph">(L.3)</a> the contributions involving $\partial_iw_j$ combine to $2(k_j+\xi_j)w_j^\top \partial_iw_j=(k_j+\xi_j)\partial_i a_j$. Thus

<span class="eq-target" id="eq-diff"></span>

$$
q\partial_i\tau=k_i+\xi_i,\qquad 2q a_i\partial_i\tau=k_i a_i+k_i\tau-(Aa)_i.\tag{L.4}
$$

For distinct $i,j$, applying $\partial_j$ to the second identity gives $2qa_i\partial_j\partial_i\tau=k_i\partial_j\tau-A_{ij}$. Multiply by $a_j$ and subtract the equation with $i,j$ exchanged. Commutativity gives $k_i a_j \partial_j\tau-k_j a_i \partial_i\tau=(a_j-a_i)A_{ij}$. Substituting <a class="xref" href="#eq-diff">(L.4)</a> yields

<span class="eq-target" id="eq-clique"></span>

$$
k_i k_j(a_j-a_i)-k_i(Aa)_j+k_j(Aa)_i =2q A_{ij}(a_j-a_i).\tag{L.5}
$$

On every edge $ij$, comparison of the coefficients of $a_j$ and $a_i$ is valid by algebraic independence. It gives

$$
k_j(k_i+1)=2q=k_i(k_j+1).
$$

All nonisolated vertices therefore have the same degree $k$, with $k(k+1)=2q$. The number of nonisolated vertices is $2q/k=k+1$. They form a single complete graph.

<strong>Step 2. Its size is two or four.</strong> A two-vertex graph forces collinearity of its endpoints by <a class="xref" href="#eq-balance">(L.1)</a>. For a clique on a set $J$ of at least three vertices, <a class="xref" href="#eq-balance">(L.1)</a> makes $\sum_{i\in J}w_i$ parallel to every vector in the clique. The clique cannot be collinear. Indeed, among three signed scalars on a line whose pair sums have equal absolute value, two pair sums must agree, forcing two of the scalars to be equal. This contradicts distinct radial lengths. Hence the clique is centered. Apply the row identity <a class="xref" href="#eq-sum">(K.1)</a> within $J$. Its constant edge values imply $(|J|-4)(a_i-a_j)=0$, so $|J|=4$.

<strong>Step 3. The cliques cannot assemble a larger noncollinear optimum.</strong> By Lemma <a class="xref" href="#lem-balance">18</a> a noncollinear optimum is centered. Partition the vertices into classes according to their unoriented lines. An edge within one class must be a two-vertex clique, because a centered four-clique containing collinear vectors $w_i,w_j$ would have the following property. For any third vertex $k$ in it, equality of $\ell_{ik}$ and $\ell_{jk}$ forces the projection of $w_k$ on their common line to equal $-(b_i+b_j)/2$, where $b_i,b_j$ are the signed coordinates of $w_i,w_j$ on that line. The fourth vertex has the same projection. Equal edge values from $i$ to these two vertices then force their lengths to coincide, a contradiction.

Every edge between different classes must therefore belong to a centered four-clique. Fix a vertex $i$ in a class $C$. The four-cliques through $i$ partition its outside neighbors into triples, each summing to $-w_i$. Their number is $h_C=(m-|C|)/3>0$. Centering of the whole configuration gives

$$
\sum_{j\in C}w_j=h_C w_i\qquad(i\in C).
$$

The left side is constant over $i\in C$, so distinct lengths force every class to be a singleton. The identity now gives $h_C=1$, whence $m=4$. All edges lie in the same four-clique. Lemma <a class="xref" href="#lem-col">19</a> handles the collinear alternative.

</div>

### L.4. Passing to expectation {#l-4-passing-to-expectation}

<div class="paper-proof">

<em>Proof of Theorem <a class="xref" href="#th-universal">16</a>(iii).</em> When $m\ne4$, the open strict polygon region $r_1<r_{\rm rest}$ has positive probability and almost surely has no simultaneous optimum by part (ii). For $m=4$, consider radii near $(1,1,1/3,1/3)$. The polygon inequality is strict and the quadratic form in <a class="xref" href="#eq-center">(K.2)</a> is negative on $(0,0,1,-1)$. These properties persist on an open set. Apply part (i).

For a fixed scale the unique optimal Gram matrix from Lemma <a class="xref" href="#lem-unique">13</a> depends continuously on positive lengths. Indeed, minimize over a fixed compact set of unit direction tuples. Every subsequential limit of optimal tuples along converging lengths is optimal at the limit, and all such tuples have the same limiting Gram matrix. A measurable factor can be obtained by pivoted Cholesky with a fixed tie-breaking rule.

An expected optimum must minimize the conditional objective almost surely. Otherwise, some configuration from a countable dense set of unit direction tuples, scaled by the sampled lengths, improves on a set of positive probability by continuity. Switching on that set strictly improves the expectation. This argument also works in the presence of auxiliary randomness. Intersect the full-measure conditions over positive rational scales and use continuity in $t$ to obtain a simultaneous conditional optimum almost surely, a contradiction.

</div>

## M. Failure probability for the four-row construction {#app-failure}

<div class="paper-proof">

<em>Proof of <a class="xref" href="#eq-failure">(K.7)</a>.</em> The change of variables $a_i={A_0} p_i$ gives the Dirichlet density $\Gamma(4\alpha)U^{\alpha-1}/\Gamma(\alpha)^4$ in the first three simplex coordinates, where $U=\prod_i p_i$ and $p_4=1-\sum_{i=1}^3p_i$.

<strong>Step 1. Maximize the product on the closure of the failure region.</strong> The maximum is positive since the compression fails, for instance, at the proportions of $(1,1,1/3,1/3)$ in radii. It lies on the boundary of positive semidefiniteness because moving toward the uniform vector strictly increases $\log U$ away from the uniform point. At this boundary $e_3(y)=0$. Every singular positive semidefinite compression at an interior simplex point belongs to the failure closure. Along the ray from the uniform point through it, the compressed matrix is affine and a zero quadratic form becomes negative on extending the ray.

At a maximum at least two $y_i$ coincide. Otherwise the monic polynomial $\prod_i(z-y_i)$ has four simple real roots. Increase its constant term slightly while keeping the other coefficients fixed. The four roots remain real and greater than $-1$, their sum remains $8$, and the derivative polynomial <a class="xref" href="#eq-char">(K.8)</a> is unchanged. The new point still lies on the singular boundary, but evaluating the polynomial at $-1$ shows that $\prod_i(1+y_i)$ has increased. This contradicts maximality.

Relabel so that $y_1=y_2=u$. Testing on $(1,-1,0,0)$ gives $u\ge0$. If $u=0$, the remaining entries sum to $8$ and $(1+y_3)(1+y_4)\le25$. If $u>0$, the conditions on the sum and $e_3$ yield

$$
y_3+y_4=8-2u,\qquad y_3y_4=u(u-4).
$$

Their quadratic discriminant is $64-16u$, so $0<u\le4$. Consequently

$$
\prod_i(1+y_i)=(1+u)^2(3-u)^2\le25.
$$

Equality occurs only at permutations of $y=(0,0,4,4)$. These points have a singular positive semidefinite compression. Thus the only maximizers are the six permutations of $p=(1,1,5,5)/12$, and the maximum is $U_0$. The simplex volume in the chosen coordinates is $1/6$, which proves the finite-dimensional bound.

<strong>Step 2. Compute the local form of the boundary.</strong> Near the displayed maximizer, write

$$
p=\left(\frac s2+x,\frac s2-x,\frac{1-s}{2}+z,\frac{1-s}{2}-z\right), \qquad h=s-\frac16.
$$

Here $s$ is a scalar local coordinate. The absolute Jacobian in the first three simplex coordinates is one. The equation $e_3(y)=0$ reduces to

$$
(h^2/4-x^2)(2/3-h)+h\left((1/3-h/2)^2-z^2\right)=0.
$$

The derivative in $h$ at the origin is $1/9$ and $e_2(y)>0$ there. Hence the failure side is locally $h<g(x,z)$, where $g=6x^2+O((x^2+z^2)^2)$. With $q=g(x,z)-h\ge0$, the product formula $U=(s^2/4-x^2)((1-s)^2/4-z^2)$ yields

<span class="eq-target" id="eq-laplace"></span>

$$
\log(U/U_0)=-\gamma q-\lambda x^2-\mu z^2+o(q+x^2+z^2), \qquad (\gamma,\lambda,\mu)=\left(\frac{48}{5},\frac{432}{5},\frac{144}{25}\right).\tag{M.1}
$$

<strong>Step 3. Evaluate the integral.</strong> Put $n=\alpha-1$. Away from fixed, disjoint neighborhoods of the six maximizers, compactness bounds $U$ on the failure closure by a constant strictly smaller than $U_0$. In each neighborhood scale $q$ by $1/n$ and $x,z$ by $1/\sqrt n$. The remainder in <a class="xref" href="#eq-laplace">(M.1)</a> is bounded in absolute value by half the leading positive form on a sufficiently small neighborhood. Thus dominated convergence applies with an integrable exponential bound. The six neighborhoods contribute

$$
\int_{\mathrm{failure}}U^{\alpha-1}\,dp_1\,dp_2\,dp_3 \sim 6U_0^{\alpha-1}\frac{\pi}{\gamma\sqrt{\lambda\mu}}\,\alpha^{-2}.
$$

By Stirling's formula,

$$
\frac{\Gamma(4\alpha)}{\Gamma(\alpha)^4} \sim \frac{4^{4\alpha}}{2(2\pi)^{3/2}}\alpha^{3/2}.
$$

Using $256U_0=25/81$, $\gamma\sqrt{\lambda\mu}\,U_0=1/\sqrt{15}$, and $\alpha=d/2$ gives <a class="xref" href="#eq-failure">(K.7)</a>.

</div>

The six maximizers identify the leading failure mechanism. Two squared lengths each account for about $1/12$ of the total, while the other two each account for about $5/12$. A bound based only on one small coordinate does not capture this geometry.

## N. A radial exchange {#app-exchange}

<div class="paper-proof">

<em>Proof of Theorem <a class="xref" href="#th-radial">17</a>.</em> In <a class="xref" href="#eq-clist">(K.3)</a> put

$$
c=\frac{m-4}{m-2}\ge0,\qquad h=\frac{2}{(m-1)(m-2)}>0,\qquad b=2c+mh=\frac{2(m-2)}{m-1}.
$$

Thus each candidate edge is a positive linear combination of all squared lengths with coefficient sum $b$. Choose $0<L<H$ sufficiently close together that $H<(m-1)L$. For every vector in $[L,H]^m$ all $\beta_i$ in <a class="xref" href="#eq-center">(K.2)</a> are strictly positive. In particular, for a mixed vector with entries in $\{L,H\}$ containing both values, every edge in <a class="xref" href="#eq-clist">(K.3)</a> is strictly between $bL$ and $bH$.

Take disjoint small intervals $I$ and $J$ around $L$ and $H$. Given $a^-\in I^m$ and $a^+\in J^m$, exchange the first coordinate between the two vectors to form $a'$ and $a''$. Let $\ell_0=b\overline{a^-}$ and $u=b\overline{a^+}$, where the bars denote arithmetic means. By continuity and the strict inequalities just proved, choose the intervals so that both mixed candidates are feasible and every mixed edge satisfies

<span class="eq-target" id="eq-swap"></span>

$$
\ell_0+\Delta\le \ell_e^{\mathrm c}\le u-\Delta\tag{N.1}
$$

for some fixed $\Delta>0$ and every pair of draws. By <a class="xref" href="#eq-sum">(K.1)</a> the sum of the $2N$ mixed edges is $N(\ell_0+u)$. On the two original draws Jensen's inequality and <a class="xref" href="#eq-sum">(K.1)</a> bound the combined energy below by $N[\varphi_t(\ell_0)+\varphi_t(u)]$, regardless of the original directions.

Let $l_t$ interpolate $\varphi_t$ affinely at $\ell_0$ and $u$. Summing $l_t$ over the mixed edges gives the same lower bound. By <a class="xref" href="#eq-f">(2.3)</a>, $\varphi_t''\ge e^{-t}t^2/[4d(d+2)]$ on $[0,\infty)$. Thus on every mixed edge $x$,

<span class="eq-target" id="eq-secant"></span>

$$
l_t(x)-\varphi_t(x)\ge\frac{e^{-t}t^2}{8d(d+2)}(x-\ell_0)(u-x)\ge\frac{e^{-t}t^2\Delta^2}{8d(d+2)} .\tag{N.2}
$$

To implement the rearrangement, remove equal probability masses $p>0$ from the restrictions of the baseline law to $I^m$ and $J^m$. This can be done by thinning each restriction by a constant factor. On the replacement event of probability $2p$, draw independently from the two normalized restrictions, perform the exchange, and choose one of the two mixed vectors with equal probability. Use <a class="xref" href="#eq-center">(K.2)</a> for its directions. Retain the remaining law at the level of radii and Gram matrices. Apply an independent common Haar rotation on both the retained and the replacement branches as in Section <a class="xref" href="#sec-model">2</a>. This preserves the direction-averaged cost and restores a uniform direction conditional on every radius. For each coordinate its two values are merely exchanged or kept, so every one-dimensional marginal is preserved. Equation <a class="xref" href="#eq-secant">(N.2)</a> bounds the improvement in expected $\mathcal J_t$ below by $2pN e^{-t}t^2\Delta^2/[8d(d+2)]$. Equation <a class="xref" href="#eq-exact">(2.4)</a> finishes the proof.

</div>

## O. Improving a cyclic update at every scale {#sec-tests}

### O.1. The comparison algorithm {#o-1-the-comparison-algorithm}

Let $u_1,\ldots,u_m$ be unit vectors with $u_i^\top u_j=-1/(m-1)$ for $i\ne j$. Initialize $w_i=r_i u_i$. A sweep updates indices in order, using the latest vectors in each step,

<span class="eq-target" id="eq-sweep"></span>

$$
w_i\ \longleftarrow\ -r_i\,\frac{\sum_{j\ne i}w_j}{\left\|\sum_{j\ne i}w_j\right\|}.\tag{O.1}
$$

If the denominator vanishes, leave that row unchanged. We write $+$ for the output after $L_{\rm sw}\ge1$ complete sweeps. A sweep visits each index once, in order, as in the cyclic implementation (<a href="#bib-implementation" class="cite">Reid, 2023</a>) of SimRFs+ (<a href="#bib-simrf" class="cite">Reid et al., 2023, Eq. (17)</a>). This part of the analysis uses independent $\chi_d$ radii. It does not assume convergence of the iteration.

<strong>Selection rule.</strong> Use the centered candidate <a class="xref" href="#eq-center">(K.2)</a> at the same lengths whenever feasible and certified by one of the tests below. Otherwise retain the cyclic baseline. Apply one independent Haar rotation to the selected configuration. Put

$$
y_e=\ell_e^+/(2d),\qquad c_e=\ell^{\rm c}_e/(2d),\qquad M_q=\sum_e(y_e^q-c_e^q),\qquad e=\{i,j\},\quad i<j .
$$

Here $M_1=\|\sum_i w_i^+\|^2/(2d)\ge0$ by <a class="xref" href="#eq-sum">(K.1)</a>. Let $L_k$ be the sum of the $k$ largest entries of a list, with $L_0=0$. Powers of lists are entrywise.

<ol>

<li>

The <em>powered partial-sum test</em> ${\mathsf{P}}_p$, for an integer $p\ge1$, requires

<span class="eq-target" id="eq-power"></span>

$$
M_q\ge0\quad (1\le q<p),\qquad L_k(c^p)\le L_k(y^p)\quad(1\le k\le N).\tag{O.2}
$$

</li>

<li>

The <em>truncated-power test</em> ${\mathsf{H}}_j$, for an integer $j\ge1$, requires

<span class="eq-target" id="eq-hinges"></span>

$$
M_q\ge0\quad (1\le q<j),\qquad B_j(u):=\sum_e[(y_e-u)_+^j-(c_e-u)_+^j]\ge0\quad (u\ge0).\tag{O.3}
$$

We use $j=1,2,3$. We call $(x-u)_+$ a hinge.

</li>

</ol>

These tests use ideas from majorization (<a href="#bib-musin" class="cite">Musin, 2020</a>; <a href="#bib-power" class="cite">Kribs et al., 2012</a>; <a href="#bib-major" class="cite">Bashkar et al., 2018</a>) and higher convex orders (<a href="#bib-convex" class="cite">Denuit et al., 2014</a>). They differ in the order of two operations. In ${\mathsf{P}}_p$ the power precedes thresholding. In ${\mathsf{H}}_j$ the threshold is subtracted first. They agree at degree one. The difference at higher degrees is substantial when $m$ grows with $d$.

<section id="lem-tests" class="paper-result">

<strong>Lemma 20</strong> (Validity and nesting). Either test implies $M_q\ge0$ for every integer $q\ge1$. In particular

<span class="eq-target" id="eq-gap"></span>

$$
\mathcal J_t(G_+)-\mathcal J_t(G^{\rm c}) \ge e^{-t}\left(t M_1+\frac{t^2 M_2}{2(1+2/d)}\right).\tag{O.4}
$$

The left side is strictly positive for $t>0$ when the sorted lists differ. Each family has nested acceptance sets as its own order increases.

</section>

<div class="paper-proof">

<em>Proof.</em> For nonnegative $a$, let $H(a,u)=\sum_e(a_e-u)_+$. Then

$$
H(a,u)=\max_{0\le k\le N}(L_k(a)-ku),\qquad L_k(a)=\min_{u\ge0}(H(a,u)+ku).
$$

These follow by sorting and taking a threshold between consecutive entries. A hinge comparison therefore orders sums of every increasing convex function, by piecewise linear interpolation on the combined finite support. For ${\mathsf{P}}_p$ apply this to $x^{q/p}$ when $q\ge p$. Applying the same argument to each prefix of the sorted lists gives nesting. For ${\mathsf{H}}_j$ use $M_j=B_j(0)$ and $B_{j+1}(u)=(j+1)\int_u^\infty B_j(v)\,{\mathrm d} v$ repeatedly. This also proves nesting. The energy bound follows from <a class="xref" href="#eq-f">(2.3)</a>. If every power sum agrees, polynomial interpolation of the indicator of each distinct edge value on the combined support gives identical multiplicities. Thus for different lists at least one term is strictly positive.

</div>

<strong>Finite computation.</strong> Two sorts cost $O(N\log N)$, followed by $O(pN)$ for ${\mathsf{P}}_p$. For $j\le3$, sweep down the sorted union of knots, maintaining the signed sums of powers $0,\ldots,j$ above the current threshold. Between successive knots $B_j$ is a polynomial of degree at most $j$. Check its endpoints, including zero, and all interior zeros of its derivative unless the polynomial is constant. Above the largest candidate edge the inequality is automatic. This costs $O(N)$ after sorting, including for the cubic test. Positive common rescaling is harmless. The guarantees assume exact arithmetic. Retaining the baseline on uncertain comparisons is conservative.

At $m=4$ the constant feasible candidate passes ${\mathsf{P}}_1$ against any baseline because each upper-prefix average dominates the overall average. Thus one can check <a class="xref" href="#eq-psd">(K.6)</a> before doing the sweeps.

<section id="th-strict" class="paper-result">

<strong>Theorem 21</strong> (Finite strict gain and fixed block size). Suppose $4\le m\le d+1$ and the radii are independent $\chi_d$. With any positive finite number of complete sweeps and any test above,

$$
{\mathcal R}_+(t)-{\mathcal R}_{\rm selected}(t)>0\qquad(t>0).
$$

For fixed $m\ge4$ and fixed $t>0$, the difference is $\Theta_{m,t}(d^{-1})$ as $d\to\infty$, uniformly in the number of sweeps and the order. The same conclusions hold if any one of several tests suffices for acceptance.

</section>

Appendix <a class="xref" href="#app-finite">P</a> exhibits a positive-probability set where the first update centers the rows up to a small perturbation and every proper prefix comparison holds strictly. Subsequent sweeps contract the residual locally. This controls the gain uniformly even if the number of sweeps grows. Proportional block sizes give a different answer.

## P. Strict improvement and the fixed-block rate {#app-finite}

Use raw squared edges in this appendix. Write $\Delta_q=(2d)^q M_q$.

<div class="paper-proof">

<em>Proof of the strict comparison in Theorem <a class="xref" href="#th-strict">21</a>.</em> By Lemma <a class="xref" href="#lem-tests">20</a>, it suffices to show strict gain on an open set for ${\mathsf{P}}_1$. For small $\varepsilon>0$, set

<span class="eq-target" id="eq-pert"></span>

$$
r_1=\sqrt{1+\frac{2m}{m-1}\varepsilon^2},\quad r_2=1+\varepsilon,\quad r_3=1-\varepsilon,\quad r_i=1\quad (i\ge4).\tag{P.1}
$$

The first update gives $w_1=u_1-\varepsilon(u_2-u_3)$. Its norm is exactly $r_1$ since $u_1$ is orthogonal to $u_2-u_3$. The vectors now sum to zero, so every subsequent update is stationary.

At $\varepsilon=0$ every edge has value $b=2(m-2)/(m-1)$. Define

$$
A=\frac{2(m-2)}{m-1},\qquad H=\frac4{m-1},\qquad C=\frac{2(m-4)}{m-2}.
$$

The first-order coefficients of the two edge lists about $b$ are given below. Each column indexed by $j\ge4$ has multiplicity $m-3$.

<span class="eq-target" id="eq-coeff"></span>

$$
\begin{array}{c|ccccc} & (2,j),\ j\ge4 &(1,3)&(3,j),\ j\ge4&(1,2)&\text{other edges}\\ \hline \ell^+ & A & H &-A&-H&0\\ \ell^{\mathrm c} & C &-C &-C& C&0 \end{array}\tag{P.2}
$$

For instance, the coefficient on edge $(1,2)$ in the first row is $2(1-1/(m-1))-2m/(m-1)=-H$. The second row follows from <a class="xref" href="#eq-clist">(K.3)</a>.

Each coefficient list is symmetric about zero. The largest $m-2$ entries of the first list are $m-3$ copies of $A$ and one of $H$. Those of the second list are $m-2$ copies of $C$, including the case $C=0$. We have

$$
A\ge H,\qquad A>C,\qquad (m-3)A+H-(m-2)C=\frac8{m-1}>0.
$$

Thus the first list has strictly larger partial sums through $k=m-2$. Between $m-2$ and $N-(m-2)$ the additional coefficients are zero. Symmetry gives the remaining proper partial sums. Since each $L_k$ is the maximum of finitely many linear functions, the $O(\varepsilon^2)$ remainders cannot change the strict comparisons for sufficiently small positive $\varepsilon$.

All $\beta_i$ are strictly positive near equal lengths. The finite sequence of updates is continuous at <a class="xref" href="#eq-pert">(P.1)</a> since its denominators are positive there. The strict inequalities persist on an open neighborhood. The total-sum inequality always holds by <a class="xref" href="#eq-sum">(K.1)</a>. The joint length density is positive on this neighborhood, and the two sorted lists differ there. Equation <a class="xref" href="#eq-exact">(2.4)</a> completes the proof.

</div>

### P.1. Two exact examples {#p-1-two-exact-examples}

<strong>A centered baseline at four features.</strong> For $m=4$ take $\varepsilon=1/4$ in <a class="xref" href="#eq-pert">(P.1)</a>. The lengths are $(\sqrt{7/6},5/4,3/4,1)$ and ${A_0}=103/24$. In both centered configurations, complementary pairs have equal edge values.

<table>
<thead>
<tr><th class="cell-l" scope="col">Configuration</th><th class="cell-c" scope="col">{{< tex-cell `\ell_{12}=\ell_{34}` >}}</th><th class="cell-c" scope="col">{{< tex-cell `\ell_{13}=\ell_{24}` >}}</th><th class="cell-c" scope="col">{{< tex-cell `\ell_{14}=\ell_{23}` >}}</th></tr>
</thead>
<tbody>
<tr><td class="cell-l">Cyclic update ({{< tex-cell `L_{\rm sw}\ge1` >}})</td><td class="cell-c">{{< tex-cell `17/16` >}}</td><td class="cell-c">{{< tex-cell `83/48` >}}</td><td class="cell-c">{{< tex-cell `3/2` >}}</td></tr>
<tr><td class="cell-l">Centered candidate</td><td class="cell-c">{{< tex-cell `103/72` >}}</td><td class="cell-c">{{< tex-cell `103/72` >}}</td><td class="cell-c">{{< tex-cell `103/72` >}}</td></tr>
</tbody>
</table>

The candidate is feasible since $\min_i a_i>{A_0}/12$. Here $\Delta_1=0$ and $\Delta_2=793/1728$. Both configurations minimize the leading term, yet <a class="xref" href="#eq-gap">(O.4)</a> gives a strictly positive gap at every nonzero scale. The example also explains why taking more sweeps cannot remove the discrepancy.

<strong>An exact separation at seven features.</strong> Take $m=7$, $d\ge6$, and

$$
(r_1,\ldots,r_7)=(\sqrt{68/3},2,3,4,4,5,5).
$$

The sum and sum of squares of the last six radii are 23 and 95. Their initial resultant has squared norm $(7\cdot95-23^2)/6=68/3$. The first update therefore centers the configuration and all later updates leave it unchanged. For $j\ge2$ we have $G^+_{1j}=r_j(23-7r_j)/6$, while $G^+_{ij}=-r_i r_j/6$ for $2\le i<j$. All $\beta_i$ are positive. Substitution into <a class="xref" href="#eq-clist">(K.3)</a> and sorting the 21 edges give

$$
L_3(\ell^+)-L_3(\ell^{\mathrm c})=-\frac25,\qquad \min_{1\le k\le21} \left[L_k\big((\ell^+)^2\big)-L_k\big((\ell^{\mathrm c})^2\big)\right] =\frac{3422}{675}>0 .
$$

The minimum in the second comparison occurs at $k=3$. The first-order test rejects, while the second-order test accepts. Both decisions persist on an open neighborhood for each fixed positive number of sweeps by continuity of the updates, strict positivity of the $\beta_i$, and the identity $\Delta_1=\|\sum_i w_i^+\|^2$. By Lemma <a class="xref" href="#lem-tests">20</a> and the positive density of independent $\chi_d$ radii, the ${\mathsf{P}}_2$ rule has strictly smaller expected MSE than the order-one rule for $m=7$, $d\ge6$, and every $t>0$.

### P.2. Uniformity for fixed block size {#p-2-uniformity-for-fixed-block-size}

<div class="paper-proof">

<em>Proof of the rate in Theorem <a class="xref" href="#th-strict">21</a>.</em> We first establish a local stability estimate for <a class="xref" href="#eq-sweep">(O.1)</a>. After updating one vector the residual sum $s$ is parallel to that vector, unless $s=0$, in which case the remaining updates are stationary. For the next index $j$,

$$
\|s_{\mathrm{new}}\|=\left|\|w_j\|-\|w_j-s\|\right|, \qquad \|w_j^{\mathrm{new}}-w_j\|\le 2\|s\|.
$$

Choose $1/(m-1)<\rho<1$. In a sufficiently small neighborhood of the unit regular simplex the first expression is at most $\rho\|s\|$. Indeed, along the segment $w_j-ts$ with $0\le t\le1$, the absolute inner product between the unit segment vector $(w_j-ts)/\|w_j-ts\|$ and the direction updated in the preceding step is at most $\rho$ by continuity. Integrating the derivative of the norm gives the bound. Consecutive indices are distinct, including across sweeps.

For clarity, choose a ball of radius $\delta_0$ around the simplex in the maximum row norm on which this estimate holds. If the state after the first update is within $\delta_0/2$ and $2\|s\|/(1-\rho)<\delta_0/2$, the geometric series of subsequent changes keeps all iterates inside the ball. Both conditions hold for lengths sufficiently close to one. The argument proves convergence there as well as bounds independent of the number of sweeps.

<strong>Lower bound.</strong> At <a class="xref" href="#eq-pert">(P.1)</a> both lists have the same sum. Squaring the deviations from $b$ in <a class="xref" href="#eq-coeff">(P.2)</a> gives

<span class="eq-target" id="eq-gapcoef"></span>

$$
\begin{aligned} \Delta_2 &=\left[2(m-3)A^2+2H^2-2(m-2)C^2\right]\varepsilon^2 +O_m(\varepsilon^3)\\ &=\frac{8m^2(m-3)}{(m-1)^2(m-2)}\varepsilon^2+O_m(\varepsilon^3). \end{aligned}\tag{P.3}
$$

Perturb every length in <a class="xref" href="#eq-pert">(P.1)</a> by at most $\eta\varepsilon$. The first update is smooth near equal lengths, so the state differs from the unperturbed one by $O_m(\eta\varepsilon)$ and its residual has the same order. The preceding contraction bounds all further changes by $O_m(\eta\varepsilon)$. The candidate edge values are smooth as well. For a fixed sufficiently small $\eta>0$, the order-$\varepsilon$ slack in each proper partial sum persists. The difference between the two sums of squared deviations from $b$ changes by at most $O_m(\eta\varepsilon^2)$. Passing from squared deviations to raw squares adds $2b\Delta_1\ge0$. Hence $\Delta_2\ge c_m\varepsilon^2$ throughout this neighborhood for some $c_m>0$.

Take $\varepsilon=d^{-1/2}$ and multiply all lengths by $\sqrt d$. The update and the candidate are homogeneous in the lengths, so the new $\Delta_2$ is at least $c_m d$. The rescaled neighborhood has fixed positive width, and its center minus $\sqrt d\,\mathbf1$ converges to $(0,1,-1,0,\ldots,0)$. The central limit theorem applied to the squared lengths gives $\chi_d-\sqrt d\Rightarrow N(0,1/2)$. Independence implies a probability bounded below by a positive constant. Equations <a class="xref" href="#eq-exact">(2.4)</a> and <a class="xref" href="#eq-gap">(O.4)</a> give the claimed lower bound.

<strong>Upper bound.</strong> Put $M=\max_i|r_i-\sqrt d|$. On $M\le\delta\sqrt d$, for fixed sufficiently small $\delta$, the local estimate applied after division by $\sqrt d$ gives

$$
|\ell_e^+-bd|+|\ell_e^{\mathrm c}-bd|=O_m(\sqrt d\,M).
$$

Each update minimizes the residual norm in the updated coordinate, so

$$
\Delta_1=\left\|\sum_i w_i^+\right\|^2 \le \left\|\sum_i(r_i-\sqrt d)u_i\right\|^2 \le m^2 M^2.
$$

By <a class="xref" href="#eq-f">(2.3)</a>, for $k=0,1,2$,

$$
0\le \varphi_t^{(k)}(\ell)\le e^{-t}(t/(2d))^k\exp(t\ell/(2d)).
$$

Taylor expansion around $bd$ bounds the accepted gain by $O_{m,t}(M^2/d)$. A rejection gives zero. Moreover ${\mathbb E} M^2\le\sum_i{\mathbb E}(a_i-d)^2/d=2m$. The complement has exponentially small probability by the chi-square Chernoff bound. Since $\ell_e^+\le2{A_0}$, $\mathcal J_t(G_+)\le N\exp(t{A_0}/d)$ and ${\mathbb E} e^{2t{A_0}/d}=(1-4t/d)^{-md/2}$ is bounded for $d$ sufficiently large. Cauchy–Schwarz completes the proof.

</div>

The strict improvement also holds if one uses the limit of the iteration wherever it exists and any measurable feasible output elsewhere. The strict neighborhood can be chosen inside the local convergence region.

## Q. Cyclic updates in proportional dimension {#sec-cyclic}

Set $n=m$, keeping $d$ as the ambient dimension. Take independent $\chi_d$ radii and a fixed positive number of complete cyclic sweeps. Let $\mathcal A$ be the event that a feasible centered candidate replaces the baseline. Write $P_n=\Pr(\mathcal A)$. A replacement rule in this section may use any scale-independent event on the block and auxiliary randomness. We require $\mathcal A$ to imply feasibility.

### Q.1. The cost of the cyclic geometry {#q-1-the-cost-of-the-cyclic-geometry}

For a positive parameter $g$ define

<span class="eq-target" id="eq-rec"></span>

$$
Q_0=\sqrt g,\quad Q_i=\sqrt{1+Q_{i-1}^2}-1,\quad \alpha_i=\frac{Q_{i-1}}{1+Q_i},\quad b_i=\frac1{Q_0}\prod_{k=1}^i\alpha_k,\quad g_{ij}=\prod_{k=i+1}^j\alpha_k\quad(i<j).\tag{Q.1}
$$

The numbers $Q_i$ describe the residual norms after the first few updates, measured in units of $\sqrt d$. For fixed $i<j$ the directions after the sweep have limiting inner product $g_{ij}$. Define

<span class="eq-target" id="eq-cost"></span>

$$
{\mathcal D}_g(t)=g t^2\sum_{i\ge1} b_i^2+ 2\sum_{i<j}\big(e^{t g_{ij}}-1-t g_{ij}\big).\tag{Q.2}
$$

The first term is the cumulative cost on edges from the early updated rows to the other rows. The series in the second term accounts for pairs of early rows. Both converge rapidly since $Q_i\le Q_{i-1}^2/2$.

<section id="th-bridge" class="paper-result">

<strong>Theorem 22</strong> (Cyclic and selected risks). For fixed $t>0$ under <a class="xref" href="#eq-regime">(4.1)</a>,

<span class="eq-target" id="eq-selected"></span><span class="eq-target" id="eq-bridge"></span>

$$
\begin{aligned} n^2({\mathcal R}_+(t)-{\mathcal R}_{\rm selected}(t))&=P_n{\mathcal D}_g(t)+o(1),&\qquad\text{(Q.3)}\\ n^2({\mathcal R}_{\rm selected}(t)-R_*(t))&=g(t^2+t^3)+(1-P_n){\mathcal D}_g(t)+o(1). &\qquad\text{(Q.4)} \end{aligned}
$$

The errors are uniform over the selection event. In particular $n{\mathcal R}_+(t)\to e^t-1-t-gt^2>0$.

</section>

<div class="paper-proof">

<em>Proof.</em> Appendix <a class="xref" href="#app-sweeps">R</a> proves convergence in $L^1$ of the conditional difference of ordered energies to ${\mathcal D}_g(t)$. Multiplying by any indicator preserves the absolute error bound and proves <a class="xref" href="#eq-selected">(Q.3)</a> without an independence assumption.

For the uncontracted rule of Section <a class="xref" href="#sec-sample">4.1</a>, equations <a class="xref" href="#eq-rad">(C.1)</a>, <a class="xref" href="#eq-equal">(E.3)</a> and <a class="xref" href="#eq-oracle">(4.3)</a> give

<span class="eq-target" id="eq-uncontract"></span>

$$
{\mathcal E}_{\pi^0_{s,0},d}(t)=g[t^2+t(t-s)^2]+o(1),\qquad {\mathcal E}_{\pi_{s,0},d}(t)=gt(t-s)^2+o(1).\tag{Q.5}
$$

Indeed the radial contribution relative to the simplex is zero for independent lengths and $-gt^2+o(1)$ for stratification. At $s=0$ the independent-length rule realizes <a class="xref" href="#eq-center">(K.2)</a> whenever all $\beta_i>0$. The fallback makes an $o(1)$ difference in expected ordered energy by the tail bound in Appendix <a class="xref" href="#app-setup">B</a>. Subtracting this rule from the cyclic baseline gives <a class="xref" href="#eq-bridge">(Q.4)</a> by <a class="xref" href="#eq-selected">(Q.3)</a>. The common leading term follows from <a class="xref" href="#eq-first">(4.2)</a>.

</div>

<figure id="tab-bridge" class="paper-table-float">

<figcaption>

<em>Table 3.</em> Limiting scaled excess $m^2({\mathcal R}-R_*)$. Here $\lambda=0$ and $s$ denotes the tilt. The last column uses $m=d$ and $t=1$. All entries are analytic limits.

</figcaption>

<table>
<thead>
<tr><th class="cell-l" scope="col">Radii</th><th class="cell-l" scope="col">Directions</th><th class="cell-l" scope="col">Limiting excess</th><th scope="col">Example</th></tr>
</thead>
<tbody>
<tr><td class="cell-l">Independent</td><td class="cell-l">Simplex</td><td class="cell-l">{{< tex-cell `g(t+3t^2+t^3)` >}}</td><td>2.500000</td></tr>
<tr><td class="cell-l">Independent</td><td class="cell-l">Cyclic {{< tex-cell `+` >}}</td><td class="cell-l">{{< tex-cell `g(t^2+t^3)+{\mathcal D}_g(t)` >}}</td><td>1.401825</td></tr>
<tr><td class="cell-l">Independent</td><td class="cell-l">Centered, {{< tex-cell `s=0` >}}</td><td class="cell-l">{{< tex-cell `g(t^2+t^3)` >}}</td><td>1.000000</td></tr>
<tr><td class="cell-l">Independent</td><td class="cell-l">Tilted, {{< tex-cell `s=t` >}}</td><td class="cell-l">{{< tex-cell `gt^2` >}}</td><td>0.500000</td></tr>
<tr><td class="cell-l">Stratified</td><td class="cell-l">Centered, {{< tex-cell `s=0` >}}</td><td class="cell-l">{{< tex-cell `gt^3` >}}</td><td>0.500000</td></tr>
<tr><td class="cell-l">Stratified</td><td class="cell-l">Tilted, {{< tex-cell `s=t` >}}</td><td class="cell-l">{{< tex-cell `0` >}}</td><td>0.000000</td></tr>
</tbody>
</table>

</figure>

<section id="cor-cross" class="paper-result">

<strong>Corollary 23</strong> (One reversal of the limiting ranking). There is a unique ${t_{\rm cross}}(g)>0$ at which the second-order costs of simplex and cyclic sampling agree. For fixed $0<t<{t_{\rm cross}}(g)$ the cyclic rule eventually has smaller risk. For fixed $t>{t_{\rm cross}}(g)$ the simplex eventually has smaller risk.

</section>

<div class="paper-proof">

<em>Proof.</em> The limiting scaled gain of the cyclic update is $gt(1+2t)-{\mathcal D}_g(t)$. After division by $t^2$, $g(2+1/t)$ decreases from infinity to $2g$, while ${\mathcal D}_g(t)/t^2$ increases strictly from a finite value to infinity by its positive series and $g_{12}>0$.

</div>

At $m=d$ the numerical root is $t\simeq24.23563$, or $\|x+y\|\simeq4.92297$. At this scale $e^t$ is enormous, so the reversal concerns a small correction to a large leading risk. No finite-dimensional sign at the root follows from this expansion.

### Q.2. Two ways of certifying a replacement {#q-2-two-ways-of-certifying-a-replacement}

The first two rows have the largest limiting overlap. Write

$$
{\mathfrak r}(g)=1+\alpha_2,\qquad c_*(g)=1/(2\log{\mathfrak r}(g)).
$$

The following statements concern the exact tests in Section <a class="xref" href="#sec-tests">O</a>. The order may depend on dimension and is fixed before sampling.

<section id="th-threshold" class="paper-result">

<strong>Theorem 24</strong> (Powered partial sums). Let $P_n$ be the acceptance probability for ${\mathsf{P}}_p$. For each fixed $t>0$,

<ol type="i">

<li>

If $\limsup p/\log n<c_*(g)$, both $P_n$ and ${\mathcal R}_+(t)-{\mathcal R}_{\rm selected}(t)$ equal $\exp[-\Theta(n)]$, in the sense of two exponential bounds.

</li>

<li>

If $\liminf p/\log n>c_*(g)$ then $1-P_n\le e^{-cn}$ for some $c>0$ and all sufficiently large $n$.

</li>

<li>

There is a continuous distribution function ${\mathcal F_g}$ given in Appendix <a class="xref" href="#app-window">T.3</a> such that for every order sequence

<span class="eq-target" id="eq-transition"></span>

$$
P_n={\mathcal F_g}\!\left(\frac{{\mathfrak r}(g_d)^p}{p\sqrt n}\right)+o(1).\tag{Q.6}
$$

Its support is bounded away from zero and infinity. The transition therefore occurs at
$p=c_*(g_d)(\log n+2\log\log n)+O(1)$.

</li>

</ol>

</section>

For $m=d$, ${\mathfrak r}=1.219275\ldots$ and $c_*=2.521984\ldots$. Choosing $p=\lceil c_*\log n\rceil$ still leads to rejection with probability tending to one. The use of $g_d$ in <a class="xref" href="#eq-transition">(Q.6)</a> matters for slowly converging aspect ratios. The additive $o(1)$ in <a class="xref" href="#eq-selected">(Q.3)</a> alone does not establish the exponential bounds in part (i).

<section id="th-cubic" class="paper-result">

<strong>Theorem 25</strong> (The smallest reliable integer hinge degree). For ${\mathsf{H}}_3$ the probability of rejection is at most $e^{-cn}$ for some $c>0$ and all sufficiently large $n$. For ${\mathsf{H}}_2$ the probability of rejection has strictly positive lower limit. Thus three is the smallest fixed integer degree in <a class="xref" href="#eq-hinges">(O.3)</a> whose acceptance tends to one. The cubic rule has

$$
n^2({\mathcal R}_+-{\mathcal R}_{\rm selected})\to{\mathcal D}_g(t),\qquad n^2({\mathcal R}_{\rm selected}-R_*)\to g(t^2+t^3)
$$

at every fixed $t>0$.

</section>

Appendix <a class="xref" href="#app-cubic">S</a> uses cancellation of the first variation for functions with Lipschitz second derivative. Proposition <a class="xref" href="#prop-shortcut">26</a> also gives a sufficient test without sorting. For powered partial sums, the exceptional edge must instead compensate for a deficit of order $\sqrt n$ (Appendix <a class="xref" href="#app-threshold">T</a>).

At $m=d$, $t=1$, the cubic rule removes a fraction asymptotic to $1.84085/n$ of cyclic risk. Table <a class="xref" href="#tab-bridge">3</a> identifies the remaining gap. Sections <a class="xref" href="#sec-minimax">5</a> and <a class="xref" href="#sec-bayes">6</a> analyze the remaining cost of an unknown scale.

## R. Anatomy of the first sweep {#app-sweeps}

The arguments through Appendix <a class="xref" href="#app-rare">T.4</a> establish Theorems <a class="xref" href="#th-bridge">22</a>–<a class="xref" href="#th-cubic">25</a>. Use $n=m$ and normalize rows by $\sqrt d$. The dimension enters only through the radii and the spherical energy.
Let $u_i$ be unit regular simplex directions, $u_i^\top u_j=-1/(n-1)$ off the diagonal. Write

$$
X_i=\sqrt{n/d}(r_i-\sqrt d),\quad \delta_i=X_i/\sqrt n,\quad z_i=1+\delta_i,\quad V_i=z_i u_i .
$$

Starting from $V$, replace each row in order by the negative sum of all other current rows, rescaled to length $z_i$. Leave it unchanged if the sum vanishes. Write $W$ for the final rows. Normalize both edge lists by $2d$ and set

$$
\begin{aligned} y_{ij}&=(z_i^2+z_j^2)/2+W_i^\top W_j,\\ c_{ij}&=\frac{n-4}{2(n-2)}(z_i^2+z_j^2)+\frac{\sum_k z_k^2}{(n-1)(n-2)},\qquad h_{ij}=y_{ij}-c_{ij}. \end{aligned}
$$

<strong>Regular sequences.</strong> We first give deterministic estimates. Suppose the empirical distribution of $X_i$ converges in quadratic Wasserstein distance to a centered, atomless law $\mu$ of positive variance $Q_0^2$. Use the recursion <a class="xref" href="#eq-rec">(Q.1)</a> with this $Q_0$ throughout each such argument. In deterministic arguments we use $g=Q_0^2$ for the variance of the given limit, including the uniform law in Appendix <a class="xref" href="#app-rare">T.4</a>. Quadratic Wasserstein convergence means weak convergence with convergence of second moments. Uniform integrability of empirical squares implies

$$
\eta=\max_i|\delta_i|=o(1),\quad \sum_i\delta_i^2\to Q_0^2,\quad \overline X\to0.
$$

Indeed the largest $X_i^2/n$ is bounded by $K^2/n$ plus the empirical second moment beyond $K$. Thus the candidate is feasible eventually. We have $\sum b_i=1$ because, starting at $s_0=1$, one has $b_i=s_{i-1}/(1+Q_i)$ and $s_i=s_{i-1}-b_i=s_{i-1}Q_i/(1+Q_i)\to0$.

<strong>Residual recursion.</strong> Set $\sum V_i=-q_0 e_0$ with $e_0$ unit. Then $q_0^2=n\sum(\delta_i-\bar\delta)^2/(n-1)\to Q_0^2$. At step $i$ of the first sweep put

$$
L_i=\|z_i u_i+q_{i-1}e_{i-1}\|,\quad e_i=(z_i u_i+q_{i-1}e_{i-1})/L_i,\quad q_i=L_i-z_i .
$$

The new row is $z_i e_i$ and the new sum is $-q_i e_i$, with $q_i$ signed. For $j>i$,

$$
e_0^\top u_j=-\frac{n(\delta_j-\bar\delta)}{(n-1)q_0},\qquad e_i^\top u_j=-\frac{z_i}{(n-1)L_i}+\frac{q_{i-1}}{L_i}e_{i-1}^\top u_j .
$$

Consequently for fixed indices $q_i\to Q_i$, $e_i^\top e_j\to g_{ij}$ for $i<j$, and uniformly over $j>i$ for each fixed $i$,

$$
e_i^\top u_j=-b_{i,n}(\delta_j-\bar\delta)+O_i(1/n), \qquad b_{i,n}=\frac{n}{(n-1)q_0}\prod_{k=1}^i\frac{q_{k-1}}{L_k}\to b_i .
$$

These limits follow successively from the recursion, using $e_i^\top e_j=(z_j e_i^\top u_j+q_{j-1}e_i^\top e_{j-1})/L_j$.

<strong>Control of later rows.</strong> Since $Q_i$ tends rapidly to zero, choose a fixed index after which $|q_i|\le 1/8$ initially. The displayed recursion for $e_i^\top u_j$ keeps all future overlaps $O(\eta+1/n)$ by induction, because $L_i\ge z_i-|q_{i-1}|$. Rationalizing $L_i-z_i$ gives

$$
|q_i|\le |q_{i-1}|\frac{|q_{i-1}|+2z_i|e_{i-1}^\top u_i|}{L_i+z_i}\le |q_{i-1}|/2
$$

from that index onward. Every update changes its row by at most twice the previous residual norm, and the residual norm never increases. Later fixed sweeps therefore add $O(n2^{-n})$ total row change. With $Y=W-V$ and $S_W=\sum W_i$ this proves

$$
\sum_i\|Y_i\|=O(1),\quad \sum_{i>K}\|Y_i\|=O(2^{-K}+n2^{-n}),\quad \|S_W\|=O(2^{-n}).
$$

Here and below the constants can absorb the fixed initial indices. Both $V,W$ have bounded operator norm, by the simplex Gram matrix and this row bound.

### R.1. A cancellation for additive edges {#app-cancel}

The candidate edge has the additive form $c_{ij}=C_0+d_i+d_j$, with $C_0=1+O(1/n)$ and $d_i=(n-4)(z_i^2-1)/(2(n-2))$. Let $y^0$ be the initial edge list before any updates. Direct expansion gives

$$
y^0_{ij}-c_{ij}=\frac{\delta_i+\delta_j-2\bar\delta}{n} +O\left(\frac{\delta_i^2+\delta_j^2}{n}+\frac{1}{n^2}\right).
$$

Hence this difference has entrywise $\ell^1$ norm $O(\sqrt n)$ and $\ell^2$ norm $O(n^{-1/2})$. Using $WW^\top-VV^\top=YW^\top+VY^\top$ gives

$$
\sum|h_{ij}|=O(\sqrt n),\quad \sum h_{ij}^2=O(1),\quad \sum |h_{ij}|\min(|\delta_i|,|\delta_j|)=O(1).
$$

All sums here are over $i<j$ unless a row is specified. For the last bound use Cauchy–Schwarz on the initial difference, and for each changed row use $\sum_j |Y_i^\top W_j||\delta_j|\le\|Y_i\|\|W\|_{\rm op}\|\delta\|_2$. The other term is symmetric. Centering gives the exact identities

$$
\sum_{j\ne i} h_{ij}=W_i^\top S_W,\qquad \sum_{i<j}h_{ij}=\|S_W\|^2/2.
$$

For a function $f$ with Lipschitz derivative of constant $L$, replace $f'(c_{ij})$ in the linear Taylor term by

$$
f'(C_0+d_i)+f'(C_0+d_j)-f'(C_0).
$$

The error per coefficient is at most $2L\min(|d_i|,|d_j|)$. The additive part cancels up to $O(n2^{-n}\|f'\|_\infty)$. If $f'''$ is bounded near the candidate arguments, the coefficient error is at most $\sup |f'''|\,|d_i d_j|$ by integration over the rectangle with sides $d_i,d_j$. Thus

$$
\left|\sum f'(c_{ij})h_{ij}\right| \le O(n2^{-n}\sup_{\rm near}|f'|)+ \begin{cases} O(L),& f'\text{ Lipschitz},\\ O(\eta\sup_{\rm near}|f'''|),& f\text{ smooth}. \end{cases}
$$

Here “near” means within $O(\eta+1/n)$ of 1. For $C_0$ use $(n-4)/(n-2)+\sum z_i^2/((n-1)(n-2))$. The smooth bound uses the mixed difference of $f'$ and therefore holds also if $f''$ is Lipschitz, using its Lipschitz constant in place of the third derivative bound.

For regular sequences $h_{12}\to\alpha_2>0$. For $f(x)=x^q$ and integer $q\ge2$, the nonnegative convex remainder on this one edge is at least

$$
\frac18 q(q-1)h_{12}^2(c_{12}+h_{12}/2)^{q-2}.
$$

This follows by integrating $f''$ over the second half of the Taylor segment with weight $1-s$. It dominates the linear error uniformly in $q\ge2$ for large $n$. Indeed $c_{12}+h_{12}/2>1+\alpha_2/3$, whereas all near arguments are below $1+\alpha_2/4$ eventually, and $\sup_{q\ge2} q\,\rho^q<\infty$ for $0<\rho<1$. For $q=2$ the mixed error is zero. The total at $q=1$ is automatic. Thus <strong>all lower totals pass eventually</strong>, even though the partial-sum test can fail.

### R.2. From deterministic convergence to exponential bounds {#app-typical}

For independent radii and $\mu=N(0,g)$, write $\mu_n=n^{-1}\sum_i\delta_{X_i}$, where $\delta_x$ in this expression denotes a point mass. For every fixed $\epsilon>0$,

<span class="eq-target" id="eq-typical"></span>

$$
\Pr(W_2(\mu_n,\mu)>\epsilon)\le e^{-c_\epsilon n}\tag{R.1}
$$

for all large $n$. Indeed $\chi_d-\sqrt d\Rightarrow N(0,1/2)$ by the chi-square central limit theorem and division by $(r_i+\sqrt d)/\sqrt d$. Multiplication by $\sqrt{n/d}$ gives the stated limit. A chi-square Chernoff bound gives $\Pr(|\chi_d-\sqrt d|>s)\le2e^{-s^2/2}$, using $u^2-1-2\log u\ge(u-1)^2$. The rescaling is bounded, so for fixed small $\theta>0$, $\mathbb E\exp(\theta X_i^2\mathbf1_{|X_i|>K})\to1$ uniformly in $n$ as $K\to\infty$. Exponential Markov therefore controls the empirical second moment outside a large compact interval at exponential speed. Clip to that interval, round to a fine fixed grid, and use the binomial tail bound in each cell. The grid probabilities converge to the corresponding normal probabilities. On the finite grid the squared transportation cost is bounded by squared diameter times total variation. Together these estimates prove the assertion.

Any decision valid eventually along every regular array with this limit, including subsequences, holds throughout some fixed Wasserstein neighborhood for all sufficiently large $n$. Otherwise take a sequence of counterexamples with distances tending to zero. The same argument applies to a fixed positive tolerance in a convergence statement. This is where an exponential error estimate follows from the deterministic proofs.

### R.3. The unfiltered risk difference {#app-gap}

Use the candidate formula even on infeasible samples for the following auxiliary variable,

$$
L_n=2\sum_{i<j}\big[f_{d,t}(y_{ij})-f_{d,t}(c_{ij})\big].
$$

On regular sequences the first three derivatives on compact intervals converge uniformly to those of $e^{t(x-1)}$ by the series. The linear Taylor term tends to zero by Appendix <a class="xref" href="#app-cancel">R.1</a>. Thus, for the coefficients evaluated at the limiting variance,

<span class="eq-target" id="eq-unfiltered"></span>

$$
L_n\longrightarrow 2\left[ \frac{t^2 Q_0^2}{2}\sum_i b_i^2+ \sum_{i<j}(e^{t g_{ij}}-1-t g_{ij}) \right]>0.\tag{R.2}
$$

To prove it, keep only the first $K$ row updates <strong>after</strong> removing the full linear term. This changes the vector of edge differences by $O(2^{-K}+n2^{-n})$ in $\ell^2$ by the operator bound. The sum of remainders changes by the same order since each change is bounded by a constant times $(|h|+|\tilde h|)|h-\tilde h|$. The first $K$ internal pairs give the indicated exponential remainders individually. For $i\le K<j$ the truncated difference equals $-b_i(\delta_j-\bar\delta)$ up to an error tending to zero in $\ell^2$ over $j$, by Appendix <a class="xref" href="#app-sweeps">R</a> and the initial difference estimate. Its maximum vanishes and its sum of squares tends to $b_i^2 Q_0^2$. The remaining pairs have vanishing sum of squares. This proves <a class="xref" href="#eq-unfiltered">(R.2)</a> by first taking $n\to\infty$ and then $K\to\infty$. All series converge because $Q_i$ eventually decays at least geometrically and the factors $\alpha_i$ decrease to zero.

At the normal limit the right side is ${\mathcal D}_g(t)$. The convergence also holds in $L^1$. For every fixed tolerance take the neighborhood just described. Its complement has exponentially small probability. Since $0\le y_{ij},c_{ij}\le 3\max z_i^2$ for large $n$ and $f_{d,t}(x)\le e^{tx}$, ${\mathbb E} L_n^2=O_t(n^5)$ follows by bounding the maximum exponential by a sum and using the chi-square moment generating function. Cauchy–Schwarz handles the complement. This proves the claim used in Theorem <a class="xref" href="#th-bridge">22</a>. It also gives an exponentially small upper bound on the gain whenever acceptance is exponentially rare.

## S. Why cubic hinges suffice {#app-cubic}

<section id="prop-shortcut" class="paper-result">

<strong>Proposition 26</strong> (A sufficient test without sorting). Let $M$ be the maximum of $0,C_0,C_0+d_i,c_{ij}$ over all relevant indices in Appendix <a class="xref" href="#app-cancel">R.1</a>, and $h_{ij}=y_{ij}-c_{ij}$. Then

<span class="eq-target" id="eq-shortcut"></span>

$$
\min_{0\le u\le \max c} B_3(u) \ \ge\ \sum_{i<j}(y_{ij}-M)_+^3 -3M^2\sum_i\left|\sum_{j\ne i}h_{ij}\right| -6\sum_{i<j}|h_{ij}d_i d_j|.\tag{S.1}
$$

Thus, given the labeled edges and a feasible candidate, nonnegativity of the right side and of $M_2$ suffices for the cubic test. This sufficient check uses $O(N)$ arithmetic operations.

</section>

<div class="paper-proof">

<em>Proof.</em> Let $f_u(x)=(x-u)_+^3$. The derivative $f_u'$ at $c_{ij}$ is the sum of the two vertex terms $f_u'(C_0+d_i)-f_u'(C_0)/2$ and $f_u'(C_0+d_j)-f_u'(C_0)/2$ up to an error at most $6|d_i d_j|$, since $f_u''$ is 6-Lipschitz. Each vertex term has absolute value at most $3M^2$. Summing these linear terms gives the last two bounds. The convex remainder is nonnegative on each edge. If $y_{ij}>M$, its integral representation includes
$\int_M^{y_{ij}}(y_{ij}-s)6(s-u)_+\,{\mathrm d} s\ge(y_{ij}-M)^3$. This proves <a class="xref" href="#eq-shortcut">(S.1)</a>. The first moment is automatic.

</div>

<div class="paper-proof">

<em>Proof of Theorem <a class="xref" href="#th-cubic">25</a>.</em> On every regular sequence with the normal limit, $M=1+o(1)$. The first term in <a class="xref" href="#eq-shortcut">(S.1)</a> is at least $\alpha_2^3+o(1)$ from edge $(1,2)$ alone. The row sums cost $O(n2^{-n})$. The last term is $O(\eta)$ by the weighted bound on $h$ in Appendix <a class="xref" href="#app-cancel">R.1</a>. Both lower totals pass there as well. Thus even the sufficient check succeeds with exponentially high probability by <a class="xref" href="#eq-typical">(R.1)</a>. Theorem <a class="xref" href="#th-bridge">22</a> gives the risk claims.

<strong>A quadratic obstruction.</strong> Use just the threshold $u=1$. With $Z_i$ independent $N(0,g)$ and an independent $X\sim N(0,g)$, let

$$
K_b(z)={\mathbb E}[(z+X)_+^2-(z+(1-b)X)_+^2]\ge0 .
$$

The sign follows by conditional Jensen, or convexity along the segment from a centered random variable to its mean. We claim

<span class="eq-target" id="eq-quadratic"></span>

$$
B_2(1)\ \Rightarrow\ g+\sum_{i<j}g_{ij}^2-\sum_{i\ge1} K_{b_i}(Z_i).\tag{S.2}
$$

First compare the initial list $y^0$ with $c$. For $f(x)=(x-1)_+^2$, $f'$ is 2-Lipschitz, so the error after linearization is bounded by $\sum(y^0-c)^2=o(1)$. The expansion in Appendix <a class="xref" href="#app-cancel">R.1</a> gives

$$
2\sum_{i<j}(c_{ij}-1)_+(y^0_{ij}-c_{ij}) =\frac{2}{n^2}\sum_{i<j}(X_i+X_j)_+(X_i+X_j-2\overline X)+o(1)\to g.
$$

Indeed the error in approximating $c_{ij}-1$ by $\delta_i+\delta_j$ has entrywise $\ell^2$ norm $O(1+\sqrt n\,\eta)$, multiplied by $O(n^{-1/2})$ for $y^0-c$. The error in the leading expansion of $y^0-c$ has $\ell^2$ norm $O(\eta/\sqrt n+1/n)$, multiplied by $O(\sqrt n)$ for the other factor. The last limit uses second-moment convergence and symmetry.

Freeze the updates after $K$ rows. For fixed $i<j\le K$ the change tends to $g_{ij}^2$. For $i\le K<j$ the scaled arguments $\sqrt n(y^0_{ij}-1)$ and $\sqrt n(y^{(K)}_{ij}-1)$ are $X_i+X_j$ and $X_i+(1-b_i)X_j$ up to errors vanishing in empirical mean square over $j$, in probability. This follows from the overlap formula, tightness of each fixed $X_i$ and $\sum_j\delta_j^4\le\eta^2\sum_j\delta_j^2=o_{\mathbb P}(1)$. Quadratic Wasserstein convergence and truncation of the first $K$ coordinates then give the first $K$ terms of the negative sum in <a class="xref" href="#eq-quadratic">(S.2)</a>.

To justify this truncation, for a single later change from $v_i$ to $v_i'$ write $a_i'=\|v_i'-v_i\|$ (a local notation). The $\ell^2$ norm of the affected edge changes is at most $C a_i'$ by the uniform operator bound for all intermediate matrices. The affected row of edge deviations from 1 has norm at most $C(1+|X_i|)$ by the same bound and $\sum\delta_j^2=O(1)$. Cauchy–Schwarz thus bounds the change in the sum of squared hinges by $C a_i'(1+|X_i|)$. The residual estimates give $a_i'\le C2^{-i}$ after a fixed initial segment, and $O(2^{-n})$ on subsequent sweeps. All constants may be fixed on a sufficiently small neighborhood of the normal limit by the subsequence argument in Appendix <a class="xref" href="#app-typical">R.2</a>. Since $\sup_{n,i}{\mathbb E}|X_i|<\infty$, the omitted contribution tends to zero in probability as $K$ increases after $n$. Also $K_b(z)\le C_g b(1+|z|)$ by the difference of squares, so the limiting series converges absolutely almost surely. This proves <a class="xref" href="#eq-quadratic">(S.2)</a>.

Finally $K_b(z)\to g(2b-b^2)$ as $z\to+\infty$, by Gaussian tail bounds. Already the first two terms can outweigh the positive constants. In detail, put $q=Q_1<1/4$, $x=q/(1+q)<1/5$. Then $b_1=1-x$, $0.96x<b_2=x/(1+Q_2)<x$ and

$$
(2b_1-b_1^2)+(2b_2-b_2^2)-1 >1.5x,\qquad gx=q^2(2+q)/(1+q)>1.8q^2 .
$$

On the other hand $\alpha_j\le Q_{j-1}$ and $Q_{k+1}\le qQ_k/2$ for $k\ge1$, so

$$
\sum_{i<j}g_{ij}^2\le\frac{\sum_{k\ge1}Q_k^2}{1-q^2} \le\frac{q^2}{(1-q^2)(1-q^2/4)}<1.1q^2.
$$

Thus the limit in <a class="xref" href="#eq-quadratic">(S.2)</a> is negative with positive probability, by taking both $Z_1,Z_2$ sufficiently large. The open-set lower bound for weak convergence proves the quadratic rejection claim. Nesting excludes degree one as well.

</div>

## T. The logarithmic threshold for powered partial sums {#app-threshold}

We prove Theorem <a class="xref" href="#th-threshold">24</a>. Once feasibility and the lower totals are checked, the remaining condition in <a class="xref" href="#eq-power">(O.2)</a> is

$$
H_p(u)=\sum_{i<j}\big[(y_{ij}^p-u^p)_+-(c_{ij}^p-u^p)_+\big]\ge0 \quad\text{for all }u\ge0.
$$

This hinge formulation is equivalent to descending partial sums. For a nonnegative list $a$, $\sum(a_i-s)_+=\max_k(L_k(a)-ks)$, and $L_k(a)=\min_{s\ge0}\{\sum(a_i-s)_++ks\}$. It suffices to check $H_p(0)\ge0$ and the interval $u\in[\min c,\max c]$. Below $\min c$ the difference is nondecreasing in $u$, and above $\max c$ it is nonnegative. Nesting follows from Lemma <a class="xref" href="#lem-tests">20</a>.

### T.1. The degree-one profile {#t-1-the-degree-one-profile}

For independent $X,X'\sim\mu$ define

$$
\begin{aligned} A_\mu(w)&=\tfrac12\mathbb E[(X+X')\mathbf1_{\{X+X'>w\}}],\\ J_{\mu,b}(w)&=\mathbb E[(X-w)_+-((1-b)X-w)_+],\\ \xi_i&=\sqrt n(z_i^2-1)/2. \end{aligned}
$$

The contraction toward zero gives $0\le J_{\mu,b}\le b\,\mathbb E X_+$. For the upper bound, positive $X$ contribute at most $b X$ and negative $X$ cannot contribute positively. Along every regular sequence, uniformly in $w\ge-\sqrt n$,

<span class="eq-target" id="eq-profile"></span>

$$
\frac{H_1(1+w/\sqrt n)}{\sqrt n} =A_\mu(w)-\sum_{i=1}^n J_{\mu,b_i}(w-\xi_i)+o(1).\tag{T.1}
$$

<strong>Initial list versus candidate.</strong> After multiplying each edge displacement from 1 by $\sqrt n$, the hinge sum in <a class="xref" href="#eq-profile">(T.1)</a> has prefactor $1/n$. On $|X_i|,|X_j|\le K$, both scaled edges equal $X_i+X_j+O_K(n^{-1/2})$. Their scaled difference is $(X_i+X_j-2\bar X)/n+O_K(n^{-3/2})$. Except for sums within $O_K(n^{-1/2})$ of $w$, the hinge difference is this displacement times $\mathbf1_{\{X_i+X_j>w\}}$. The fraction of exceptional pairs tends to zero uniformly in $w$, since the empirical law of pair sums converges to the continuous convolution $\mu*\mu$ (include the diagonal and then discard it). For discarded large coordinates the absolute contribution is bounded by the expansion in Appendix <a class="xref" href="#app-cancel">R.1</a>, hence tends uniformly to zero as $K\to\infty$ by the empirical second-moment bound. The weighted half-line sums converge uniformly as well, by truncation and a finite grid for the continuous limiting distribution. This proves the $A_\mu$ term.

<strong>Effect of updating the first rows.</strong> Freeze after the first $K$ updates. All remaining changes cost $O(2^{-K})+o(1)$ in <a class="xref" href="#eq-profile">(T.1)</a>, by the operator-norm row estimate in Appendix <a class="xref" href="#app-cancel">R.1</a> and the Lipschitz hinge. Edges internal to the first $K$ contribute $O_K(n^{-1/2})$. For fixed $i\le K<j$ the scaled initial edge equals $\xi_i+X_j$ up to an error tending to zero in empirical mean absolute value over $j$. The updated one equals $\xi_i+(1-b_i)X_j$ in the same sense, by the overlap formula in Appendix <a class="xref" href="#app-sweeps">R</a>. In detail the change is $\sqrt n z_i z_j(e_i^\top u_j+1/(n-1))=-b_i X_j+o(1)$ in that mean, using $\bar X\to0$ and bounded empirical second moments. The empirical hinge differences converge uniformly even when $\xi_i$ drifts, by the Lipschitz bound in $X_j$ and Wasserstein convergence. This gives $-J_{\mu,b_i}$ for each row. Let $K\to\infty$ and use $\sum b_i=1$.

For $\mu=N(0,g)$, writing $\phi$ for the standard normal density,

$$
A_\mu(w)=\sqrt{g/2}\,\phi(w/\sqrt{2g}),\qquad J_{\mu,b}(0)=b\sqrt{g/(2\pi)} .
$$

At $w=\xi_1$, since $b_1=1/\sqrt{1+g}>1/\sqrt2$,

<span class="eq-target" id="eq-deficit"></span>

$$
H_1(1+\xi_1/\sqrt n)/\sqrt n\le -\kappa_g+o(1),\qquad \kappa_g=\sqrt{g/(2\pi)}(b_1-1/\sqrt2)>0 .\tag{T.2}
$$

Thus a single early row gives a negative comparison at a sample-dependent threshold.

### T.2. The exceptional pair {#t-2-the-exceptional-pair}

In this appendix abbreviate $R={\mathfrak r}(g)$ and $c_*=c_*(g)$. Continue with the normal limiting law. Edge $(1,2)$ is exceptional. We have

$$
y_{12}\to R,\qquad \max_{(i,j)\ne(1,2)} y_{ij}\to R_2=1+\alpha_3<R,\qquad \max_{i<j}|c_{ij}-1|\to0 .
$$

For fixed pairs this follows from the decreasing factors in $g_{ij}$. For pairs with $j>K$, the change of row $j$ from $V_j$ costs $O(2^{-K})+o(1)$, and $e_i^\top u_j=O(\eta+1/n)$ uniformly for $i<j$ in the first sweep. Let $K$ grow after taking the limit.

For any $u=1+o(1)$ define

$$
f(x)=(x^p-u^p)_+-p u^{p-1}(x-u)_+ .
$$

This function has a continuous derivative, Lipschitz with constant at most $p(p-1)M^{p-2}$ on $[0,M]$ for $p\ge2$. It vanishes identically for $p=1$. In the sum of its differences expand to first order at $c_{ij}$. The full linear term is bounded by Appendix <a class="xref" href="#app-cancel">R.1</a> using only arguments close to 1. All remainders except the one on edge $(1,2)$ are bounded in aggregate by $O(p^2 M^p)$ with $M=R_2+o(1)$, since $\sum h^2=O(1)$. The remainder on edge $(1,2)$ is $y_{12}^p+O(p M^p)$ by direct substitution. Thus

<span class="eq-target" id="eq-powerestimate"></span>

$$
H_p(u)=p u^{p-1} H_1(u)+y_{12}^p+O(p^2 M^p).\tag{T.3}
$$

For $p=1$ the bounded extra term is absorbed in the error. The estimate is uniform over the candidate interval and the additional threshold $1+\xi_1/\sqrt n$. One may choose $M$ to be the maximum of the other edges, the near arguments of Appendix <a class="xref" href="#app-cancel">R.1</a>, these thresholds and 1.

If $\limsup p/\log n<c_*$, <a class="xref" href="#eq-deficit">(T.2)</a> and <a class="xref" href="#eq-powerestimate">(T.3)</a> imply rejection along every regular sequence with the normal limit. Indeed $u^{p-1}=n^{o(1)}$ at the chosen threshold, while both exponential terms are smaller than $\sqrt n$ by a fixed power of $n$. If $\liminf p/\log n>c_*$, first reduce by nesting to $p=\lceil c\log n\rceil$ for some fixed $c>c_*$ below that liminf. On the whole candidate interval $|H_1|=O(\sqrt n)$, $y_{12}^p$ dominates $p\sqrt n\, n^{o(1)}$, and $p^2(M/y_{12})^p\to0$. Appendix <a class="xref" href="#app-cancel">R.1</a> handles every lower total. This gives eventual acceptance.

These decisions are eventually uniform on a fixed Wasserstein neighborhood, by Appendix <a class="xref" href="#app-typical">R.2</a>. This proves the exponential upper bounds on the wrong decision, and Appendix <a class="xref" href="#app-gap">R.3</a> gives the corresponding subcritical upper bound on the gain.

### T.3. The critical window {#app-window}

Let $Z_1,Z_2,\ldots$ be independent $N(0,g)$ variables, and use the normal $\mu$ and its coefficients. Define

$$
M_*=\sup_{w\in\mathbb R}\left\{ \sum_{i=1}^\infty J_{\mu,b_i}(w-Z_i)-A_\mu(w)\right\}, \qquad {\mathcal F_g}(a)=\Pr(M_*\le a).
$$

Uniform convergence follows from the summable bounds on $J$. The profile vanishes at both infinities, and $\kappa_g\le M_*\le\sqrt{g/(2\pi)}$, so the maximum is attained.

The law has no atoms. Fix a level and condition on all coordinates except $Z_i$, for $i=1$ or $2$. At almost every point of the resulting level set in the remaining coordinate there are level-set points arbitrarily close on both sides. For any maximizing $w$, the profile at that fixed $w$ is bounded above by the level along both sequences and touches it at the point. Its derivative in $Z_i$ must vanish. For $0<b<1$, the derivative of $J_{\mu,b}(s)$ is $\Pr(X>s/(1-b))-\Pr(X>s)$, which vanishes only at $s=0$. By applying the argument to both coordinates and using Fubini, a positive-probability atom would force $Z_1=Z_2$ on that atom up to null sets. This is impossible.

Set $R_d={\mathfrak r}(g_d)$, $\Lambda_n=R_d^p/(p\sqrt n)$. For the chi sample,

$$
\eta=O_{\mathbb P}(\sqrt{\log n/n}),\qquad q_0-\sqrt{g_d}=O_{\mathbb P}(n^{-1/2}),\qquad y_{12}-R_d=O_{\mathbb P}(\sqrt{\log n/n}).
$$

Indeed $2X_i+X_i^2/\sqrt n=\sqrt n(r_i^2/d-1)$ has mean zero and second moment $2n/d$. Bounded fourth moments give ${\mathbb E} X_i=O(n^{-1/2})$ and ${\mathbb E} X_i^2=g_d+O(n^{-1/2})$. Independence controls the empirical second moment. Now use the first two updates and the tail bound for the maximum. For $p=O(\log n)$ this implies $u^{p-1}=1+o_{\mathbb P}(1)$ uniformly over the candidate interval and $y_{12}^p/R_d^p\to1$ in probability.

The negative minimum of $H_1/\sqrt n$ on this interval converges in distribution to $M_*$. Indeed <a class="xref" href="#eq-profile">(T.1)</a> holds with an error vanishing in probability by the regular-sequence criterion, the first finitely many $\xi_i$ converge jointly to the corresponding $Z_i$, and $\sum_{i>K} b_i\to0$. The interval in the $w$ coordinate contains every fixed compact interval with probability tending to one by the normal empirical limit and the formula for $c_{ij}$. Uniform truncation and tightness of the first finitely many shifts control both tails.

If $\Lambda_n$ stays bounded, then $p=O(\log n)$ and $p^2M^p/(p\sqrt n)=o_{\mathbb P}(1)$ in <a class="xref" href="#eq-powerestimate">(T.3)</a>. For diverging $p$ this follows from $p^2(M/R_d)^p\to0$ in probability, and for bounded $p$ directly. Dividing <a class="xref" href="#eq-powerestimate">(T.3)</a> by $p\sqrt n$ gives the stated transition by continuity of ${\mathcal F_g}$. If $\Lambda_n\to\infty$ with $p=O(\log n)$, the exceptional term dominates uniformly. Larger orders can be capped at $\lceil(c_*+1)\log n\rceil$ by nesting. Passing to subsequences covers arbitrary $\Lambda_n$. Solving $p\log R_d-\log p-\tfrac12\log n=O(1)$ yields the window in Theorem <a class="xref" href="#th-threshold">24</a>(iii).

### T.4. The subcritical lower bound {#app-rare}

We construct a set of probability at least $e^{-Cn}$ that passes order one. This step is needed because strict improvement at each finite $n$ gives no quantitative lower bound on its probability.

Take $a=(9/5)\sqrt3$ and write $X_i=a V_i^*$, where $V_i^*$ denotes a scalar in this section. Consider deterministic arrays in $[-1,1]$ for the $V_i^*$ with empirical distribution tending to uniform on that interval. Set $K_n=\lceil 6\log_2 n\rceil$ and require the first $K_n$ coordinates to approach uniformly the targets

$$
x_1=-0.50,\qquad x_2=0.33,\qquad x_3=0.70,\qquad x_4=0.60,\qquad x_i=0\ \ (i\ge5).
$$

Here $Q_0=9/5$. In <a class="xref" href="#eq-profile">(T.1)</a>, set $w=a s$ and divide the profile by $a$. For $|s|\le2$ its limit is

$$
A(s)-\sum_{i\ge1} J_{b_i}(s-x_i),\qquad A(s)=\frac{(2-|s|)^2(1+|s|)}{24},
$$

$$
J_b(r)=\frac14\left[(1-|r|)_+^2- \frac{(1-b-|r|)_+^2}{1-b}\right].
$$

These follow by integrating the triangular density of the sum of two uniforms and the positive part for one uniform, respectively. Convergence is uniform by <a class="xref" href="#eq-profile">(T.1)</a> and the summable tail.

<strong>A finite interior certificate.</strong> For the first four weights use the upper bounds $(.486,.354,.147,.015)$, respectively. The recursion gives $\sum_{i>4} b_i<10^{-4}$. Call the four upper bounds $b'_i$. The losses are increasing in $b$. For $k=-18,\ldots,18$ direct rational evaluation gives

$$
\min_k\left\{A(k/10)-\sum_{i=1}^4J_{b'_i}(k/10-x_i)\right\} =7/1500.
$$

The companion script <code>verify_constants.py</code> checks these finite inequalities with rational arithmetic, using integer square roots for outward rounding. On $[-1.8,1.8]$ the displayed difference has Lipschitz derivative with constant at most $1/4+4/2=9/4$, by differentiating on each piece. The error of linear interpolation over each step is at most $(9/4)(1/10)^2/8$. The omitted tail costs at most $10^{-4}/4$. Thus the limiting interior profile exceeds $0.0018$ everywhere on this interval.

<strong>The two tails.</strong> Write the scaled edge coordinate as $(y-1)\sqrt n/a$ or $(c-1)\sqrt n/a$. For pairs with both indices beyond $K_n$, the changes after $K_n$ are $O(n^{-6}+n2^{-n})$. The two scaled coordinates equal $V_i^*+V_j^*+o(1)$ uniformly, and

$$
n^{3/2}(y_{ij}-c_{ij})/a=V_i^*+V_j^*-2\overline{V^*}+o(1).
$$

Thus every such candidate edge above $s>1.8$ has $y\ge c$, and every such candidate edge below $s<-1.8$ has $y\le c$. All candidate edges touching the first $K_n$ have scaled coordinates between $-1.7-o(1)$ and $1.7+o(1)$. This already proves the upper-tail hinge comparison.

For the lower tail we must also show that no baseline edge touching the first $K_n$ falls below $-1.8$ in scaled coordinates. We give the details because convergence of the interior profile alone does not control extreme partial sums. With bounded $X_i$, the first-sweep recursions yield $|e_i^\top u_j|=O(n^{-1/2})$ for all $i<j$, and $q_j\ge-O(n^{-1})$ since $L_j^2\ge z_j^2(1-(e_{j-1}^\top u_j)^2)$. Also $e_i^\top e_j\ge-O(n^{-1/2})$ uniformly: fixed early pairs have positive limits, and thereafter the recursion in Appendix <a class="xref" href="#app-sweeps">R</a> has multiplier of magnitude below $1/2$, with negative part $O(n^{-1})$.

If a violating sequence existed, take $i<j$ with $i\le K_n$. Bounded $j$ is impossible because the limiting overlap is positive. If $j\to\infty$, the same recursion and $q_{j-1}\to0$ imply $e_i^\top e_j\ge e_i^\top u_j-o(n^{-1/2})$. For fixed $i$, the scaled baseline coordinate is therefore at least $x_i+(1-b_i)V_j^*+o(1)\ge-1.7-o(1)$. For $i\to\infty$, $e_i^\top u_j=o(n^{-1/2})$ by its recursion and $V_i^*\to0$, giving the lower bound $-1-o(1)$. The subsequent sweeps have negligible effect. This exhausts subsequences.

Now use $(y-u)_+=y-u+(u-y)_+$ and $\sum h\ge0$. In the lower tail every positive candidate lower hinge is on a pair beyond $K_n$ where the baseline lower hinge is at least as large. Thus the lower-tail comparison holds too. We have proved eventual order-one acceptance along every such sequence, and <a class="xref" href="#eq-unfiltered">(R.2)</a> gives a strictly positive limit for $L_n$.

<strong>Probability of the construction.</strong> A fixed sufficiently small tolerance on the empirical distance and the first $K_n$ targets suffices for acceptance and for $L_n$ to be bounded below by a positive constant. This follows by the same subsequence argument, restricted to the box. On $[-a,a]$ the density of $X_i=\sqrt{n/d}(\chi_d-\sqrt d)$ is bounded below independently of large $d$. Substitution into the chi density and Stirling's formula give uniform convergence there to $(2\pi g)^{-1/2}e^{-x^2/(2g)}$. Thus the joint distribution dominates $c_0^n$ times product uniform measure on the box for some $c_0>0$. Under this product measure the restrictions on the first $K_n$ coordinates cost at most an exponential in $K_n$. The remaining coordinates satisfy the empirical tolerance with probability tending to one. Nesting now gives $P_n\ge e^{-Cn}$ at every order, and the gain is at least $c_1 n^{-2} e^{-Cn}$ because accepted blocks never contribute negatively. This proves the matching exponential lower bounds in Theorem <a class="xref" href="#th-threshold">24</a>(i).

## U. Additional comparisons within a simplex block {#sec-experiments}

We integrate out the common rotation for the kernel experiments. Each independent block supplies one observation. We use the same sampled lengths across competing tests and share random draws between samplers where indicated. The companion code contains all seeds and numerical inputs for the figures. Appendix <a class="xref" href="#app-finitechecks">V</a> documents the finite tests and Appendix <a class="xref" href="#app-tests">W</a> the sampling comparisons.

### U.1. Acceptance and gain {#u-1-acceptance-and-gain}

<figure id="fig-hinge" class="paper-figure-float">

<a class="chart-link" href="/images/posts/geometric-couplings/hinge.svg"><img loading="lazy" decoding="async" width="4673" height="1778" src="/images/posts/geometric-couplings/hinge.svg" alt="Acceptance probability and scaled gain of tests for replacing the cyclic design."></a>

<figcaption>

<em>Figure 3.</em> Paired comparisons after a cyclic sweep. (a) Empirical acceptance with pointwise 95% Wilson intervals. (b) The gain $m^2({\mathcal R}_+-{\mathcal R}_{\rm selected})$ of the cubic test with two Monte Carlo standard errors. Dotted lines give ${\mathcal D}_g(1)$ from <a class="xref" href="#eq-cost">(Q.2)</a>. Lines between markers only connect the sampled dimensions.

</figcaption>

</figure>

In Figure <a class="xref" href="#fig-hinge">3</a>, at $m=d=1024$, the powered test ${\mathsf{P}}_8$ passed on none of 96 draws. The quadratic test passed on 72 and the cubic test on 87. The measured scaled cubic gain was $0.3609\pm0.0120$ (one standard error), compared with the asymptote $0.4018$. At $m=1024$, $d=2048$, the gain was $0.1962\pm0.0061$ versus $0.2171$. All observed ${\mathsf{P}}_8$ successes passed the cubic check. These samples cannot establish containment or an exponential rate.

### U.2. Comparing the samplers {#u-2-comparing-the-samplers}

<figure id="tab-real" class="paper-table-float">

<figcaption>

<em>Table 4.</em> Relative kernel MSE multiplied by $10^3$, $m=d$, $t=1$. The last column compares the scale-aware corrected sampler with scale-free cyclic SimRFs+. For the interval comparison see Table <a class="xref" href="#tab-main">1</a>. PNC uses orthogonal directions and paired radii.

</figcaption>

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">IID</th><th scope="col">ORF</th><th scope="col">PNC</th><th scope="col">SimRF</th><th scope="col">Cyclic {{< tex-cell `+` >}}</th><th scope="col">Corrected</th><th scope="col">Minimax</th><th scope="col">Reduction</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>53.696</td><td>40.282</td><td>39.880</td><td>11.206</td><td>10.298</td><td>9.170</td><td>9.549</td><td>10.95%</td></tr>
<tr><td>64</td><td>26.848</td><td>19.628</td><td>19.518</td><td>4.578</td><td>4.334</td><td>4.021</td><td>4.078</td><td>7.22%</td></tr>
<tr><td>128</td><td>13.424</td><td>9.672</td><td>9.643</td><td>2.007</td><td>1.943</td><td>1.862</td><td>1.872</td><td>4.21%</td></tr>
<tr><td>256</td><td>6.712</td><td>4.798</td><td>4.791</td><td>0.929</td><td>0.913</td><td>0.892</td><td>0.895</td><td>2.25%</td></tr>
</tbody>
</table>

</figure>

<strong>Finite-dimensional comparison.</strong> Table <a class="xref" href="#tab-real">4</a> compares the same positive feature family. The minimax rule knows only $T=2$. The corrected sampler knows $t=1$. We use the exact rotation model for all methods. At $d=128$ the estimated gains over SimRFs, multiplied by $m^2$, are $1.0448\pm0.0082$ for cyclic SimRFs+ and $2.3843\pm0.0050$ for the corrected rule. Error bars report one standard error. The difference between the two gains is much larger than their sampling errors. At $d=256$ the mean angular certificate is $0.000375$ in the same scaled units. This certificate only compares directions conditional on each draw.

<figure id="fig-gain" class="paper-figure-float">

<a class="chart-link" href="/images/posts/geometric-couplings/gain.svg"><img loading="lazy" decoding="async" width="4673" height="1778" src="/images/posts/geometric-couplings/gain.svg" alt="Comparison with independent-length simplex features and the conditional angular bound."></a>

<figcaption>

<em>Figure 4.</em> (a) Scaled gain over SimRFs divided by its limit. The mixture gives equal weights to $1$ and $4$. Bars denote two standard errors. (b) Mean upper bounds <a class="xref" href="#eq-certificate">(J.1)</a> on $m^2$ times conditional angular regret at $m=d$, $t=1$.

</figcaption>

</figure>

<strong>Convergence and failure cases.</strong> At $d=512$, $m=d$ and $t=1$, the uncorrected gain $m^2({\mathcal R}_{{\mathsf S}}-{\mathcal R}_\pi)$ is $2.4694\pm0.0006$ versus the limit $2.5$. At $m=d/2$ it is $1.2286\pm0.0005$ versus $1.25$. For the equal mixture of $1$ and $4$, the analogous $m=d=512$ result is $27.344\pm0.016$ versus $28.641$. The tilt feasibility check failed on all 4,096 draws at $m=d=16$ for this mixture and on 329 at $m=d=32$. It never failed in these mixture runs at $m=d\ge64$. We report outcomes with the fallback included.

<strong>Uniform regret and pooling.</strong> Figure <a class="xref" href="#fig-regret">2</a> compares the interval rule to the uncorrected tuned rule. At $t=2$ the measured difference is $-0.0959\pm0.0050$ at $d=64$ and $0.22685\pm0.00035$ at $d=4096$, approaching the prediction $0.23001$. The negative difference at small $d$ is possible because the tuned comparator is only asymptotically optimal. For the heterogeneous prior in Section <a class="xref" href="#sec-bayes">6</a>, independent finite linear programs give regret $0.367884$ at 32 bins and $0.367848$ at 256 bins, versus $0.367847$ analytically. We then sampled using four lower bins and one pooled tail. At $d=m=2048$ the measured $m^2$-scaled gain over ordinary stratification was $0.0940\pm0.0081$, against the continuum prediction $0.1026$ (Figure <a class="xref" href="#fig-pool">5</a>). The angular parameters are identical.

<figure id="fig-pool" class="paper-figure-float">

<a class="chart-link" href="/images/posts/geometric-couplings/pool.svg"><img loading="lazy" decoding="async" width="4673" height="1778" src="/images/posts/geometric-couplings/pool.svg" alt="Pooling cutoff for the two-scale prior and measured reduction in prior-averaged risk."></a>

<figcaption>

<em>Figure 5.</em> Heterogeneous scales $0.4$ and $4$ with probabilities $0.95$ and $0.05$. (a) The scalar cost meets its supporting line at the cutoff $c$ and the conditional tail mean $y$. (b) Paired sampling estimates of the scaled reduction in prior-averaged kernel risk, with two standard errors. The dashed line uses a continuum of lower cells.

</figcaption>

</figure>

The ranking can change in a normalized attention experiment. At $d=32$ the minimax rule did worse than cyclic SimRFs+ on synthetic attention matrices (Appendix <a class="xref" href="#app-attention">W.1</a>).

## V. Numerical details for the geometric tests {#app-finitechecks}

### V.1. Perturbation and feasibility checks {#v-1-perturbation-and-feasibility-checks}

We evaluated <a class="xref" href="#eq-pert">(P.1)</a> with $\varepsilon=10^{-4}$ for $m\in\{4,5,6,9,17,64,150\}$. We used the rows of $\sqrt{m/(m-1)}P$ as the unit simplex and set the first updated vector to the negative sum of the others. For every listed $m$, the smallest proper partial-sum difference $L_k(\ell^+)-L_k(\ell^{\mathrm c})$ was positive, and the absolute total-sum discrepancy was below $10^{-8}$. To reduce cancellation we computed the difference of the sums of squares after subtracting each list's mean.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `m` >}}</th><th scope="col">Observed {{< tex-cell `\Delta_2/\varepsilon^2` >}}</th><th scope="col">Coefficient in <a class="xref" href="#eq-gapcoef">(P.3)</a></th></tr>
</thead>
<tbody>
<tr><td>4</td><td>7.11111115</td><td>7.11111111</td></tr>
<tr><td>5</td><td>8.33333338</td><td>8.33333333</td></tr>
<tr><td>6</td><td>8.64000006</td><td>8.64000000</td></tr>
<tr><td>9</td><td>8.67857150</td><td>8.67857143</td></tr>
<tr><td>17</td><td>8.42916674</td><td>8.42916667</td></tr>
<tr><td>64</td><td>8.12282292</td><td>8.12282284</td></tr>
<tr><td>150</td><td>8.05296093</td><td>8.05296085</td></tr>
</tbody>
</table>

### V.2. Importance sampling of the four-row failure probability {#v-2-importance-sampling-of-the-four-row-failure-probability}

Proposition <a class="xref" href="#prop-four">15</a> predicts $\sqrt d(9/5)^d p_d\to3\sqrt{15}/(2\sqrt\pi)\approx3.27765$. Direct sampling becomes inefficient because failures are exponentially rare. We used a proposal density $g$ that equally mixes the six Dirichlet laws with parameter vectors given by permutations of $4\alpha(1,1,5,5)/12$. Let $f$ be the symmetric Dirichlet density with parameter $\alpha=d/2$. For a proposal draw $p$, define the scaled contribution

$$
Z(p)=\sqrt d(9/5)^d\,\mathbf1_{\{e_2(y)<0\ \mathrm{or}\ e_3(y)<0\}} \frac{f(p)}{g(p)}.
$$

Both the failure event and the density ratio are permutation invariant. The law of $Z$ is therefore identical under each proposal component and under the mixture. We sampled only the displayed component, evaluated the full mixture denominator in logarithmic arithmetic, and used $n=400{,}000$ independent draws per dimension. A NumPy default random generator initialized with seed 587 was used sequentially in the order shown. The last column reports $\sqrt{\sum_{i=1}^n Z_i^2}/n$, an empirical second-moment scale for Monte Carlo error. This quantity describes sampling variability.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Estimated scaled probability</th><th scope="col">Empirical error scale</th></tr>
</thead>
<tbody>
<tr><td>4</td><td>2.8009</td><td>0.0092</td></tr>
<tr><td>8</td><td>3.2847</td><td>0.0137</td></tr>
<tr><td>16</td><td>3.3365</td><td>0.0178</td></tr>
<tr><td>40</td><td>3.2781</td><td>0.0203</td></tr>
<tr><td>128</td><td>3.2316</td><td>0.0262</td></tr>
<tr><td>512</td><td>3.3414</td><td>0.0372</td></tr>
<tr><td>2048</td><td>3.2895</td><td>0.0683</td></tr>
</tbody>
</table>

The estimates at large dimensions are consistent with the predicted constant at the resolution of this check. They do not establish a finite-dimensional error bound for the asymptotic approximation.

### V.3. Exact constructions and finite powers {#v-3-exact-constructions-and-finite-powers}

We evaluated five complete sweeps of <a class="xref" href="#eq-sweep">(O.1)</a> with $m=d$ in $\{4,5,7,12,25,50\}$. For each size and each $\varepsilon\in\{10^{-2},10^{-3}\}$ we drew 12 perturbations of <a class="xref" href="#eq-pert">(P.1)</a>, adding independent uniform noise in $[-0.02\varepsilon/m^2,0.02\varepsilon/m^2]$ to each radius. We used a NumPy default random generator seeded with 440, traversing sizes and perturbation levels in the order listed. All 144 configurations passed the proper partial-sum tests strictly. Evaluation of $e^t\varphi_t$ via the confluent hypergeometric limit function ${}_0F_1$ at $\sqrt t\in\{0.5,1,3,6\}$ gave a positive decrease in all 576 comparisons. This targeted check samples a neighborhood of the proof construction. It gives no estimate of the acceptance frequency for unconditioned radii.

Continuing with the same generator, we sampled 20,000 independent quadruples of $\chi_4^2$ variables. In all cases <a class="xref" href="#eq-psd">(K.6)</a> agreed with an eigenvalue check on $P\operatorname{diag}(y)P$ using a numerical lower tolerance of $-10^{-10}$.
We sampled 17,000 independent blocks with $m=d$ and $a_i$ independent $\chi_d^2$ variables. Within each block all orders used the same lengths, five cyclic sweeps, and the same candidate. We evaluated $p\in\{1,2,4,8,16,32,64\}$ and report three orders below. The acceptance counts are independent of the input scale. The last two columns give the relative reduction in expected MSE at $t=1$ against cyclic SimRFs+, in percent, with one paired standard error in percentage points.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `m=d` >}}</th><th scope="col">Blocks</th><th scope="col">{{< tex-cell `p=1` >}}</th><th scope="col">{{< tex-cell `p=8` >}}</th><th scope="col">{{< tex-cell `p=64` >}}</th><th scope="col">Gain, {{< tex-cell `p=8` >}}</th><th scope="col">Gain, {{< tex-cell `p=64` >}}</th></tr>
</thead>
<tbody>
<tr><td>8</td><td>4,000</td><td>2,157</td><td>3,249</td><td>3,328</td><td>{{< tex-cell `3.646\pm0.057` >}}</td><td>{{< tex-cell `3.717\pm0.056` >}}</td></tr>
<tr><td>16</td><td>4,000</td><td>238</td><td>2,966</td><td>3,256</td><td>{{< tex-cell `3.184\pm0.036` >}}</td><td>{{< tex-cell `3.447\pm0.034` >}}</td></tr>
<tr><td>32</td><td>4,000</td><td>3</td><td>2,888</td><td>3,329</td><td>{{< tex-cell `2.387\pm0.025` >}}</td><td>{{< tex-cell `2.689\pm0.021` >}}</td></tr>
<tr><td>64</td><td>4,000</td><td>0</td><td>2,826</td><td>3,478</td><td>{{< tex-cell `1.498\pm0.016` >}}</td><td>{{< tex-cell `1.804\pm0.012` >}}</td></tr>
<tr><td>128</td><td>1,000</td><td>0</td><td>659</td><td>878</td><td>{{< tex-cell `0.809\pm0.019` >}}</td><td>{{< tex-cell `1.059\pm0.014` >}}</td></tr>
</tbody>
</table>

Write $G_p$ for the selected matrix and $b=2(m-2)/(m-1)$. At $t=1$ the script uses the following two statistics up to a common factor $e$,

$$
X_p=\frac{2}{m^2}\big[\mathcal J_t(G_+)-\mathcal J_t(G_p)\big],\qquad Y=\frac{e^t}{m}-1+\frac{2}{m^2}\left[\mathcal J_t(G_+)-(m-2)\varphi_t'(bd)({A_0}-md)\right].
$$

Then ${\mathbb E} Y={\mathcal R}_+(t)$ by <a class="xref" href="#eq-exact">(2.4)</a> and ${\mathbb E}{A_0}=md$. The reported gain is $100\widehat g_p=100\overline X_p/\overline Y$ with standard error $100\,{\rm sd}(X_p-\widehat g_pY)/(\sqrt n\,\overline Y)$ over $n$ blocks. The NumPy seed was $81553+m$. After rescaling by the largest edge, required differences had to exceed $10^{-10}$ except the automatic total at order one. We used a degree-52 series with spot checks against SciPy.

### V.4. Large-block checks {#v-4-large-block-checks}

<code>diagnostics.py</code> uses an independent run at $m=d=n$, integrating by the degree-34 series at $t=1$, with the first sweep stopped at a normalized residual below $2\cdot10^{-14}$. It permits absolute roundoff up to $10^{-9}$ in the powered normalized-edge comparisons. The table reports acceptance counts and the mean of $L_n$ in <a class="xref" href="#eq-unfiltered">(R.2)</a> with one standard error. Its limit is $0.401825$. The raw CSV retains the factor $e$ removed in the table.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `n` >}}</th><th scope="col">Draws</th><th scope="col">{{< tex-cell `p=8` >}}</th><th scope="col">{{< tex-cell `p=16` >}}</th><th scope="col">{{< tex-cell `p=32` >}}</th><th scope="col">Mean {{< tex-cell `L_n` >}} and SE</th></tr>
</thead>
<tbody>
<tr><td>64</td><td>800</td><td>563</td><td>663</td><td>699</td><td>{{< tex-cell `0.3624\pm0.0027` >}}</td></tr>
<tr><td>128</td><td>500</td><td>336</td><td>407</td><td>453</td><td>{{< tex-cell `0.3817\pm0.0026` >}}</td></tr>
<tr><td>256</td><td>400</td><td>230</td><td>313</td><td>364</td><td>{{< tex-cell `0.3936\pm0.0020` >}}</td></tr>
<tr><td>512</td><td>240</td><td>75</td><td>183</td><td>227</td><td>{{< tex-cell `0.3961\pm0.0018` >}}</td></tr>
<tr><td>1024</td><td>80</td><td>5</td><td>59</td><td>77</td><td>{{< tex-cell `0.4022\pm0.0023` >}}</td></tr>
<tr><td>2048</td><td>20</td><td>0</td><td>13</td><td>20</td><td>{{< tex-cell `0.4006\pm0.0030` >}}</td></tr>
</tbody>
</table>

<strong>Cubic and quadratic comparisons.</strong> Figure <a class="xref" href="#fig-hinge">3</a> uses a different set of draws. The block counts at $m=32,64,128,256,512,1024$ are $1200,1000,800,512,256,96$ at each aspect ratio. The seed is $350119+10d+d/m$. The script <code>hinges.py</code> stops after one sweep or when the normalized residual falls below $2\cdot10^{-14}$. It requires strictly positive $\beta_i$. It evaluates the degree-40 kernel series at $t=1$ and uses a $10^{-9}$ margin for powered prefixes and lower totals other than the automatic first moment.

For the hinge checks, let $u_0$ be the largest candidate value at an index where the two descending lists satisfy $y^\downarrow_i<c^\downarrow_i$. For $u\ge u_0$ the comparison follows term by term. If there is no such index the check is complete. On $[0,u_0]$ the code computes polynomial coefficients in the coordinate $u-1$ and checks endpoints and interior local minima with a $10^{-9}$ margin. A quadratic success also implies cubic success by integration. This treatment avoids rejecting tiny positive cubic differences solely because of near-coincident top edges. All floating-point decisions are diagnostics. The finite rational check in Appendix <a class="xref" href="#app-rare">T.4</a> and the examples are also available in exact arithmetic in the companion files.

## W. Experimental protocol and checks {#app-tests}

All gains in this appendix are differences in relative kernel risk multiplied by $m^2$. They are dimensionless. A positive gain indicates a reduction, whereas a positive regret indicates an increase. All numerical certificates are floating-point evaluations of exact inequalities. They are not interval enclosures.

<strong>Radial control variate.</strong> Let $K_{ij}$ be the expected normalized spherical kernel at the simplex angle with two independent radii from quantile bins $i,j$. The radial gain is exactly

$$
(1-1/m)\sum_{ij}K_{ij}-\sum_{i\ne j}K_{ij} =\sum_i K_{ii}-m^{-1}\sum_{ij}K_{ij}.
$$

Two independent stratified blocks estimate the first term by matching bins, and the second by an independent random permutation of the second block. We then compare directions on the same radii. Sorted radii are used internally because these constructions are permutation equivariant.

<strong>Table <a class="xref" href="#tab-real">4</a>.</strong> The script <code>finite.py</code> uses $512,384,256,128$ independent blocks respectively at the four dimensions. IID risk is $(e^t-1)/m$. For the ORF and simplex baselines we use product generalized Gauss–Laguerre quadrature for the two gamma radii, comparing 72 and 96 nodes per axis. Orthogonal PNC replaces the one matched neighbor of each row by a complementary-quantile radius using one-dimensional integration. The cyclic baseline starts at the regular simplex with independent radii and updates sequentially for five sweeps, stopping early at residual norm below $10^{-14}$ in units of $\sqrt d$. All unordered pairs are used. The degree-55 series is evaluated at $t=1$ and arguments below 10. The empirical gain over SimRFs and the mean conditional bound, with one Monte Carlo standard error for each gain, are given below.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Cyclic gain</th><th scope="col">Corrected gain</th><th scope="col">Bound at {{< tex-cell `s=t` >}}</th><th scope="col">Corrected bound</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>{{< tex-cell `0.9302\pm0.0131` >}}</td><td>{{< tex-cell `2.0849\pm0.0161` >}}</td><td>1.7638</td><td>0.023055</td></tr>
<tr><td>64</td><td>{{< tex-cell `0.9969\pm0.0102` >}}</td><td>{{< tex-cell `2.2787\pm0.0078` >}}</td><td>0.9391</td><td>0.005813</td></tr>
<tr><td>128</td><td>{{< tex-cell `1.0448\pm0.0082` >}}</td><td>{{< tex-cell `2.3843\pm0.0050` >}}</td><td>0.4918</td><td>0.001498</td></tr>
<tr><td>256</td><td>{{< tex-cell `1.0884\pm0.0100` >}}</td><td>{{< tex-cell `2.4357\pm0.0039` >}}</td><td>0.2522</td><td>0.000375</td></tr>
</tbody>
</table>

<strong>Proportional scaling.</strong> The script <code>paired.py</code> uses 4,096 blocks at $d\le64$, then 2,048. The spherical series stops at degree 96 with $t x\le24$. Small blocks use all pairs, otherwise 1,024 uniform ordered pairs with replacement. The linear and affine-in-$D$ terms of the Taylor comparison are summed exactly using matrix-vector products. Only the residual is subsampled. There is a direct all-pairs identity check on small blocks. If tilt feasibility fails the code first tries the untilted centered construction, then the simplex, before applying any admissible contraction. This convention affects finite-dimensional numbers but only exponentially rare events asymptotically.

<strong>Comparison against a tuned sampler.</strong> The script <code>robust.py</code> uses 128 blocks per dimension and 4,096 ordered pairs per block, shared across scales. The exact rank-one linear comparison uses $q_t^\top(R-H_t)q_t$ times $\kappa_t$. The residual is estimated by pair sampling with a degree-50 series, $t x<8$. The known and unknown scale methods share the same stratified radii. In all three experiments truncating the series at $N$ has absolute error at most $e^{-t}(tx)^{N+1}/(N+1)!$ divided by $1-tx/(N+2)$ whenever this denominator is positive. This excludes floating-point rounding. Across-scale estimates within a block are correlated.

<strong>Independent scalar check.</strong> The program <code>pooling.py</code> replaces $X$ by the conditional means of equal-probability bins. It minimizes a linear objective over masses on a fixed grid with equal means and positive-part constraints at every source atom. The constraints suffice between atoms by convexity. The analytic cutoff is not supplied to the linear program. At $g=1/2$ the binary example in Section <a class="xref" href="#sec-bayes">6</a> gives the following results.

<table>
<thead>
<tr><th class="cell-l" scope="col">Source bins</th><th scope="col">32</th><th scope="col">64</th><th scope="col">128</th><th scope="col">256</th></tr>
</thead>
<tbody>
<tr><td class="cell-l">Numerical minimum</td><td>0.367884</td><td>0.367857</td><td>0.367852</td><td>0.367848</td></tr>
</tbody>
</table>

<strong>A direct test of the nonconstant radial law.</strong> The program <code>binary.py</code> implements <a class="xref" href="#eq-perturb">(F.2)</a> with four equal-width cells of $X$ below $c$ and one cell above. Its conditional distribution on the uniform quantile axis has piecewise constant density. Compute the sign adjustments $\eta_{j,d}^{(0)}$ for zero smoothing by integrating the gamma quantile via the incomplete gamma function. With $b=1/(1+1.01\max_j|\eta_{j,d}^{(0)}|)$ set $\epsilon=1-b$ and use $\eta_{j,d}=b\eta_{j,d}^{(0)}$, which follows from linearity of <a class="xref" href="#eq-perturb">(F.2)</a>. Thus the densities are nonnegative, integrate to one, and mix back to the uniform density. The code checks these conditions before interpolating the inverse conditional CDF. The smoothing decreases from $0.1543$ at $d=128$ to $0.0223$ at $d=8192$.

We average over the five labels exactly and use 128 independent outer replications with common uniforms for both schemes. The score is computed for each positive scale. Put $a_i=e^{tD_i}$, $\mu={\mathbb E} a_i$ and $v_i=z_i a_i$. From each ordered edge subtract

$$
f(1+D_i)+f(1+D_j)-f(1)+(a_i-1)(a_j-1) +\kappa_t v_i v_j R_{ij}.
$$

For differences across laws with identical marginals, it suffices to restore $(\sum_i(a_i-\mu))^2+\kappa_t v^\top Rv$ in expectation, since every omitted term is a sum of one-row functions or a constant. This permits unbiased pair subsampling for the residual in exact arithmetic. The implementation uses 4,096 pairs and a degree-62 series with $tx<12$. The four-bin implementation is a finite approximation. Holding its bin count fixed need not give precisely the continuum limit. The table separates the two quantities.

<table>
<thead>
<tr><th class="cell-l" scope="col">{{< tex-cell `d=m` >}}</th><th scope="col">128</th><th scope="col">512</th><th scope="col">2048</th><th scope="col">8192</th></tr>
</thead>
<tbody>
<tr><td class="cell-l">Four-bin gain</td><td>0.12946</td><td>0.09288</td><td>0.09401</td><td>0.10258</td></tr>
<tr><td class="cell-l">Standard error</td><td>0.00636</td><td>0.00560</td><td>0.00815</td><td>0.00719</td></tr>
<tr><td class="cell-l">Continuum prediction</td><td>0.10259</td><td>0.10259</td><td>0.10259</td><td>0.10259</td></tr>
</tbody>
</table>

All entries concern the prior average of squared relative kernel error, multiplied by $m^2$ before differencing. The apparent agreement in the last decimal places at $d=8192$ is well inside sampling noise.

### W.1. Stress test after attention normalization {#app-attention}

The script <code>attention.py</code> samples 48 queries and 96 keys independently and uniformly from the unit sphere and reuses each sampled matrix for every pair. Thus $t\in[0,4]$. It uses $m=d$, $T=4$ and 512 independent trials per dimension. Whole trials, rather than individual entries, are the sampling units for standard errors. On each trial the structured methods share a Haar frame. The simplex and cyclic methods share their independent radii. Normalized attention is computed as $A_{ij}=K_{ij}/\sum_kK_{ik}$, and the same normalization is applied to the approximate kernel. We report the mean of $\|\widehat A-A\|_F^2/\|A\|_F^2$. The final column subtracts the minimax error from the cyclic error. Negative values favor the cyclic baseline.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Cyclic</th><th scope="col">Minimax</th><th scope="col">Paired difference {{< tex-cell `\pm` >}} one SE</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>0.074646</td><td>0.080401</td><td>{{< tex-cell `-0.005755\pm0.001873` >}}</td></tr>
<tr><td>64</td><td>0.036632</td><td>0.037879</td><td>{{< tex-cell `-0.001247\pm0.000803` >}}</td></tr>
<tr><td>128</td><td>0.017589</td><td>0.017921</td><td>{{< tex-cell `-0.000332\pm0.000163` >}}</td></tr>
<tr><td>256</td><td>0.008745</td><td>0.008704</td><td>{{< tex-cell `\phantom{-}0.000041\pm0.000051` >}}</td></tr>
</tbody>
</table>

The test uses synthetic inputs, no value vectors, and no fitted network. Its input scale concentrates near 2, so the scale distribution is different from the least favorable prior. The criterion changes twice. We average over synthetic inputs and normalize the kernel rows. Either can change the empirical ranking. The comparison therefore cannot isolate a causal effect of normalization.

<strong>Cost of implementation.</strong> For context, on a Ryzen 7 5800H CPU with one BLAS thread, at $d=256$ the median over the same trials was $6.00$ ms for sampling the common frame including QR. After that step the measured median times were $1.04$ ms for stratified radii and the minimax transformation, and $0.22$ ms for the cyclic transformation with independent radii precomputed. These are partial timings from Python 3.11 and NumPy 2.4.6. They exclude feature application, and the cyclic code stops at a residual of $10^{-14}$ or five sweeps. The experiment supports no speedup claim.

## X. Feature budgets and matched-scale controls {#app-newdata}

### X.1. Quadrature and shrinking-scale comparisons {#x-1-quadrature-and-shrinking-scale-comparisons}

The program <code>two_blocks.py</code> evaluates <a class="xref" href="#eq-crossmoment">(A.5)</a> at $t=1$. Write $v(r)={\mathbb E} f_{d,1}(A_{12}+z_1z_2r)$ for two independent radii. For two independent simplex blocks, $m{\mathcal R}=e-1+(d-1)(v(-1/(d-1))-1)$. For a simplex with its negative, replace the last term in <a class="xref" href="#eq-crossmoment">(A.5)</a> by $(d-1)(v(-1/(d-1))+v(1/(d-1))-2)$. We evaluate these expectations by product Gauss–Laguerre quadrature for the two gamma variables. The recurrence matrix is diagonalized with normalized weights, avoiding gamma-function overflow. The code compares 72 and 96 nodes per axis and checks $v(0)$ independently against the confluent hypergeometric function. Figure <a class="xref" href="#fig-budget">1</a>a uses the degree-80 series. Agreement across quadrature orders is a numerical check.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Independent blocks</th><th scope="col">Paired simplex</th><th scope="col">Paired orthogonal</th><th scope="col">Saving vs independent</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>.358606</td><td>.256051</td><td>.227631</td><td>36.52%</td></tr>
<tr><td>64</td><td>.292964</td><td>.176887</td><td>.162036</td><td>44.69%</td></tr>
<tr><td>128</td><td>.256908</td><td>.133173</td><td>.125564</td><td>51.13%</td></tr>
<tr><td>256</td><td>.237940</td><td>.110110</td><td>.106256</td><td>55.34%</td></tr>
<tr><td>512</td><td>.228200</td><td>.098250</td><td>.096311</td><td>57.80%</td></tr>
<tr><td>{{< tex-cell `\infty` >}}</td><td>.218282</td><td>.086161</td><td>.086161</td><td>60.53%</td></tr>
</tbody>
</table>

All entries except the last column are $m{\mathcal R}$ with $m=2d$. A paired block uses $d$ projections and both signs of each exponential. We count exponential features throughout. The independent blocks can require twice as many independent projections. This comparison makes no throughput claim.

For Figure <a class="xref" href="#fig-budget">1</a>b, <code>small_scales.py</code> uses $m=d$, $t=c/\sqrt d$ and $8{,}192$ independent blocks per dimension. The simplex denominator is evaluated by the same quadrature with 64 and 88 nodes. At each draw let $x^S,x^{\rm c}$ denote the original and centered lists. The sum of their differences over ordered pairs, divided by $m$, is $z^\top Sz/m$, the sample variance of the $z_i$ with divisor $m-1$. We sum this linear contribution times $f'(1)$ exactly and sample the residual on 64 uniform ordered pairs per block with replacement. The degree-32 series is evaluated for $tx<3$ on sampled edges. An infeasible draw under the positive-$\beta$ check would give zero gain. None occurred. The standard error uses independent blocks. The same draws are shared across $c$ within each dimension.

### X.2. Matching the distribution of the input scale {#x-2-matching-the-distribution-of-the-input-scale}

The entries in the <code>kernel</code> column of <code>attention.csv</code> are averages of squared relative errors per entry. For independent uniform unit vectors $q,k$, $t=2+2q^\top k$ has mean $2$, second moment $4+4/d$, and third moment $8+24/d$. Inserting these into Theorem <a class="xref" href="#th-bayes">7</a> gives

$$
s_d=2+2/d,\qquad \lambda_d=2(d-1)/(d(d+1)).
$$

Here $\mathrm{CV}^2=1/d$ suggests ordinary stratification. We call this rule <em>matched</em>. These are plug-in parameters for a dimension-dependent prior, without a finite-dimensional Bayes claim. The derivation supplies no optimality guarantee for normalized attention.

The program <code>attention_paired.py</code> replays Appendix <a class="xref" href="#app-attention">W.1</a>, checks that both original means agree with the supplied CSV, and reuses the interval rule's radii and frame for the matched rule and a fixed $s=2,\lambda=0$ control. The entries below are paired differences in error times $10^3$ with one standard error. Negative values favor the first method. The kernel column uses the per-entry loss above. The last two columns use the normalized loss in Appendix <a class="xref" href="#app-attention">W.1</a>.

<table>
<thead>
<tr><th scope="col"></th><th scope="col">Kernel</th><th colspan="2" class="cell-c" scope="colgroup">Normalized attention</th></tr>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Matched {{< tex-cell `-` >}} interval</th><th scope="col">Matched {{< tex-cell `-` >}} interval</th><th scope="col">Matched {{< tex-cell `-` >}} cyclic</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>{{< tex-cell `-0.253\pm4.005` >}}</td><td>{{< tex-cell `-2.495\pm0.963` >}}</td><td>{{< tex-cell `3.260\pm1.699` >}}</td></tr>
<tr><td>64</td><td>{{< tex-cell `-0.312\pm0.435` >}}</td><td>{{< tex-cell `-0.471\pm0.173` >}}</td><td>{{< tex-cell `0.776\pm0.882` >}}</td></tr>
<tr><td>128</td><td>{{< tex-cell `-0.115\pm0.021` >}}</td><td>{{< tex-cell `-0.076\pm0.011` >}}</td><td>{{< tex-cell `0.256\pm0.163` >}}</td></tr>
<tr><td>256</td><td>{{< tex-cell `-0.023\pm0.006` >}}</td><td>{{< tex-cell `-0.018\pm0.004` >}}</td><td>{{< tex-cell `-0.059\pm0.050` >}}</td></tr>
</tbody>
</table>

At $d=32$, $14/512$ interval draws failed the positive-$\beta$ check. No matched or fixed-$2$ draws failed it. Restricting to the 498 draws without a failure still gave a matched minus interval difference of $-0.002834\pm0.000977$ for normalized attention. This conditional diagnostic is subject to selection. The fixed-$2$ control was close to the matched rule and slightly better in mean normalized error at every tested dimension. At $d=64,128$ the original unnormalized cyclic minus interval differences were $-0.000352\pm0.001163$ and $-0.000247\pm0.000246$, respectively. The signs alone do not establish systematic degradation before normalization. The data support sensitivity to the choice of scale, without identifying an optimal normalized rule.

### X.3. Two-block attention controls {#x-3-two-block-attention-controls}

<code>overcomplete.py</code> uses the same input law and loss, with $1{,}024$ independent trials per dimension and seed $292833+d$. All methods use $2d$ exponential features. The orthogonal antipodal map and the paired simplex share the first Haar frame and lengths. The independent simplex comparator uses that simplex plus a second independent one. The matched comparator uses two independent matched blocks, sharing frames with the two simplex blocks. An additional control uses independent Gaussian axes and their negatives. All methods use the same queries and keys within a trial.

<figure id="tab-over" class="paper-table-float">

<figcaption>

<em>Table 5.</em> Normalized attention with $m=2d$ exponential features. Mean error of the orthogonal antipodal map and excess error of each alternative over that map, all times $10^3$. Uncertainties are one paired standard error.

</figcaption>

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Orthogonal {{< tex-cell `\pm` >}}</th><th scope="col">Independent simplex</th><th scope="col">Independent matched</th><th scope="col">Paired simplex</th><th scope="col">IID axes {{< tex-cell `\pm` >}}</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>34.045</td><td>{{< tex-cell `10.267\pm0.508` >}}</td><td>{{< tex-cell `10.126\pm0.832` >}}</td><td>{{< tex-cell `1.236\pm0.209` >}}</td><td>{{< tex-cell `34.184\pm0.913` >}}</td></tr>
<tr><td>64</td><td>14.404</td><td>{{< tex-cell `5.420\pm0.164` >}}</td><td>{{< tex-cell `5.359\pm0.223` >}}</td><td>{{< tex-cell `0.366\pm0.046` >}}</td><td>{{< tex-cell `20.309\pm0.239` >}}</td></tr>
<tr><td>128</td><td>6.528</td><td>{{< tex-cell `2.737\pm0.047` >}}</td><td>{{< tex-cell `2.631\pm0.076` >}}</td><td>{{< tex-cell `0.085\pm0.011` >}}</td><td>{{< tex-cell `10.858\pm0.081` >}}</td></tr>
<tr><td>256</td><td>3.027</td><td>{{< tex-cell `1.448\pm0.018` >}}</td><td>{{< tex-cell `1.384\pm0.021` >}}</td><td>{{< tex-cell `0.024\pm0.003` >}}</td><td>{{< tex-cell `5.573\pm0.028` >}}</td></tr>
</tbody>
</table>

</figure>

The paired estimates appear in Table <a class="xref" href="#tab-over">5</a>.

At $d=64$ the corresponding unnormalized kernel errors were $0.01661$ for the orthogonal antipodal map, $0.02314$ for independent simplex blocks, $0.02202$ for independent matched blocks and $0.01712$ for the paired simplex. Thus the leading contrast with independent blocks is already visible before normalization on these inputs. The paired simplex control shows that little of the gain requires switching a paired design from simplex to orthogonal directions.

## Y. The radial law after row normalization {#app-rowproof}

We first prove Theorem <a class="xref" href="#th-row">8</a> for fixed input counts and allow unequal query and key norms and length-dependent directions. Sections <a class="xref" href="#app-boundary">Y.7</a>–<a class="xref" href="#app-mass">Y.10</a> treat deterministic inputs with bounded query-key sums and growing counts for the radial comparison. The comparison concerns the attention matrix itself. For random inputs, expectations include their law unless we condition on them. The same random map is used for every entry.

### Y.1. General statement {#y-1-general-statement}

Let $p\ge1$ queries and $n\ge2$ keys be mutually independent and uniform on spheres of squared radii $a\ge0$ and $b>0$, respectively. They are independent of the sampler. The numbers $p,n,a,b$ are fixed. Write $r=a+b$, $h_n=1-1/n$, and $m/d\to\gamma\in(0,1]$ with $m\le d+1$. Write $\mathcal A$ for the expected relative squared Frobenius error after normalization and $\mathcal K$ for the average expected squared relative error per kernel entry. For an arbitrary coupling of $\chi_d$ lengths let $z_i=\|w_i\|/\sqrt d$, $D_i=(z_i^2-1)/2$, and

$$
\rho_d=\frac{1}{m(m-1)}\sum_{i\ne j}\operatorname{Corr}(z_i,z_j),\qquad -\frac1{m-1}\le\rho_d\le1.
$$

The bounds follow by taking the variance of the sum and by Cauchy–Schwarz. We use $\rho_d$ only as a scalar summary of the radial law. No parametric dependence model is assumed. Let ${\mathsf S}$ denote independent lengths with simplex directions and let $S,z$ denote the same geometry with the proposed lengths. Each configuration is rotated by a common Haar matrix independent of the lengths and inputs. Isotropy allows us to do calculations at a fixed orientation.

<section id="th-rowgeneral" class="paper-result">

<strong>Theorem 27</strong> (Radial correlation and angular tilt). Define the positive constant

<span class="eq-target" id="eq-rowconstant"></span>

$$
\begin{aligned} 2C={}&5r^2(e^r-e^a)+4rb e^a+(1-2r)b -2\gamma b\{(r-1)b+2ra\}. \end{aligned}\tag{Y.1}
$$

Uniformly over the radial laws,

<span class="eq-target" id="eq-rowraw"></span><span class="eq-target" id="eq-rowsimplex"></span>

$$
\begin{aligned} d(\mathcal K_{S,z}-\mathcal K_{\mathsf S})&=\rho_d r^2/2+o(1),&\qquad\text{(Y.2)}\\ \frac{md}{h_n}(\mathcal A_{\mathsf S}-\mathcal A_{S,z})&=\rho_d C+o(1).&\qquad\text{(Y.3)} \end{aligned}
$$

For $m\le d$, also allow the transformations in steps 2–4 of Section <a class="xref" href="#sec-sample">4.1</a> with these same radii, deterministic bounded tilt $s$ and $0\le\lambda=O(1/d)$. Denote the resulting error by $\mathcal A_{s,\lambda,z}$. Then

<span class="eq-target" id="eq-rowtilt"></span>

$$
\frac{md}{h_n}(\mathcal A_{\mathsf S}-\mathcal A_{s,\lambda,z}) =\rho_d C+(1-\rho_d)\frac b2\{(1+r)^2-(s-r)^2\}+o(1).\tag{Y.4}
$$

The shared radius attains the largest limiting saving in both classes. Attaining it requires $\rho_d\to1$.

</section>

In fact $2C/b\ge(1+r)^2+2\gamma(r+1)b$ by $e^r-e^a\ge b$, $e^a\ge1$, $a=r-b$ and $\gamma\le1$. Thus even optimizing $s$ leaves a strict gap when $\rho_d$ stays below one. With all lengths equal, the tilt produces simplex directions and $Y^\top D=0$. For the stratified lengths in step 1, ${\operatorname{Var}}(\sum z_i)\le m{\operatorname{Var}}(z_1)$ by independence across strata and total variance, so $\rho_d\to0$. The matched sampler of Appendix <a class="xref" href="#app-newdata">X</a> has $s\to2$ and $\lambda=O(1/d)$. For $a=b=\gamma=1$ its limiting saving in <a class="xref" href="#eq-rowtilt">(Y.4)</a> is $4.5$, compared with $C=10e^2-6e-13/2=51.08087\ldots$. Both improvements are of order $1/(md)$. A finite-dimensional loss for the matched rule is compatible with this limit.

### Y.2. Moment estimates and the role of the row sum {#y-2-moment-estimates-and-the-role-of-the-row-sum}

Let $J$ be the $p$ by $n$ matrix of ones, $T_{lj}=q_l^\top k_j$, $K=\exp(T)$ entrywise, and $P_n$ denote centering across keys, acting on the right. Use $\langle U,V\rangle=(pn)^{-1}{\operatorname{tr}}(U^\top V)$ and its associated norm in this appendix. Write $N(H)$ for division of each row of $H$ by its arithmetic mean. This scales ordinary attention by $n$ and leaves its relative error unchanged. Set

$$
L(H,K)=\frac{\|N(H)-N(K)\|^2}{\|N(K)\|^2}.
$$

Derivatives below are in the first matrix unless specified. For unit simplex directions $u_i$ define matrices $X_i$ by $(X_i)_{lj}=\sqrt d\,u_i^\top(q_l+k_j)$. Let

$$
h_i(v)=e^{v X_i-r/2},\quad H=\frac1m\sum_i h_i(1),\quad H_z=\frac1m\sum_i h_i(z_i),\quad B_i=X_i h_i(1),\quad B=\frac1m\sum_i B_i,
$$

where exponential and products of entries are pointwise. We write $O_{\rm mom}(v_d)$ for a bound $O(v_d)$ in every fixed finite $L^k$ norm, with constants allowed to depend on $k,p,n,a,b$ and the aspect ratio bounds. The notation also applies to fixed-size matrices.

<strong>Averaging over simplex coordinates.</strong> For deterministic $c_i$ and functions $f_i$ whose values and first derivatives are bounded by a common constant times $e^{C_0|x|}$, for each entry of $X_i$ we have

<span class="eq-target" id="eq-rowavg"></span>

$$
\frac1m\sum_i c_i\{f_i(X_i)-{\mathbb E} f_i(G)\} = O_{\rm mom}\left(d^{-1/2}\sqrt{m^{-1}\sum_i c_i^2}\right),\qquad G\sim N(0,r).\tag{Y.5}
$$

Here the scalar expectation is over $G$. To prove it, generate each spherical input by normalizing a standard Gaussian in dimension $d$. Its first $m-1$ coordinates in the simplex span can be represented in ${\mathbf1}^\perp\subset{\mathbb R}^m$ by $g-\bar g{\mathbf1}$ for independent standard normals $g_i$. Complete with $d-m+1$ independent coordinates. For the query, the projections are $\sqrt{a m/(m-1)}(g_i-\bar g)\sqrt d/\chi_d$, where $\chi_d$ is the norm of this completed vector. They differ from $\sqrt a\,g_i$ by $O_{\rm mom}(d^{-1/2})$ uniformly in the index by the inverse chi moments and Hölder's inequality. The key has an independent representation. The spherical projections have uniformly bounded exponential moments of every fixed order by their moment series. The mean value theorem and Cauchy–Schwarz therefore bound the averaged replacement error as in <a class="xref" href="#eq-rowavg">(Y.5)</a>. For the independent Gaussian sum, expand any even moment. Only products with every index repeated at least twice survive, giving the same bound. This proof also works conditionally on the lengths when the coefficient and function bounds hold.

<strong>Removing common factors before expanding.</strong> Set $\eta_i=z_i-1$, $\bar\eta=m^{-1}\sum_i\eta_i$ and define

$$
c=\frac1m\sum_i(e^{rD_i}-1),\quad c_1=r\bar\eta,\qquad V=H_z-(1+c)H,\qquad V_1=m^{-1}\sum_i\eta_i(B_i-rH).
$$

We claim

<span class="eq-target" id="eq-rowmom"></span>

$$
\begin{aligned} H-J,\ B-rJ,\ K-J,\ c &= O_{\rm mom}(d^{-1/2}),& c-c_1 &=O_{\rm mom}(d^{-1}),\\ V,\ V_1 &=O_{\rm mom}(d^{-1}),& V-V_1 &=O_{\rm mom}(d^{-3/2}).&\qquad\text{(Y.6)} \end{aligned}
$$

Indeed $\eta_i,D_i=O_{\rm mom}(d^{-1/2})$ by the one-row law. Apply <a class="xref" href="#eq-rowavg">(Y.5)</a> to $h_i(1)$ and $B_i$, and the spherical moments to $T$. For $V_1$, use coefficients $\eta_i$ on $B_i-rJ$ and subtract $c_1(H-J)$. For $V-V_1$, the functions

$$
[h_i(1+\eta_i)-h_i(1)-\eta_i B_i]/\eta_i^2
$$

with continuous extension at zero have a common exponential envelope for values and derivatives on $\max_i|\eta_i|\le1/2$. Their Gaussian means are $(e^{rD_i}-1-r\eta_i)/\eta_i^2$. Apply <a class="xref" href="#eq-rowavg">(Y.5)</a> with coefficients $\eta_i^2$, then subtract $(c-c_1)(H-J)$. The complement has exponentially small probability by a union bound. Its contribution to any of these fixed moments is negligible by Hölder, the chi-square moment generating function at arguments $O(1/d)$ and the uniform spherical exponential bound conditional on the lengths. In particular, no concentration of a sum of dependent lengths is required.

For the raw error $H_z-H=c_1J+O_{\rm mom}(d^{-1})$. The term $c_1$ is independent of $(H,K)$ and ${\mathbb E} c_1=O(d^{-1})$. Since ${\operatorname{Var}}(z_i)=1/(2d)+O(d^{-2})$ by the gamma ratio and $K^{-1}=J+O_{\rm mom}(d^{-1/2})$ entrywise, the change in expected squared relative error is ${\mathbb E} c_1^2+o(d^{-1})$, giving <a class="xref" href="#eq-rowraw">(Y.2)</a>. The larger kernel error comes from a factor shared across keys.

### Y.3. Reduction to a mixed derivative {#y-3-reduction-to-a-mixed-derivative}

By homogeneity $L(H_z,K)=L(H+V/(1+c),K)$. Since $1+c\ge e^{-r/2}$, expansion gives

<span class="eq-target" id="eq-rowtaylor"></span>

$$
L(H_z,K)=L(H,K)+DL[V]-c_1DL[V_1]+\tfrac12D^2L[V_1,V_1]+O_{L^1}(d^{-5/2}),\tag{Y.7}
$$

where the derivatives are at $(H,K)$. For details, the minimum entry of $H$ is at least $e^{-r/2}$ by the zero sum of the simplex. The inverse of any entry of $H_z$ has bounded moments by convexity of inversion and the one-row Gaussian law. The same holds along the interpolating segment after rescaling by $1+c$, by convexity and Hölder. Also $\|N(K)\|\ge1$. Thus derivatives through order three along the segment have bounded moments. At $(H,K)$ the first derivative is $O_{\rm mom}(d^{-1/2})$ because it vanishes at $(J,J)$. Inserting <a class="xref" href="#eq-rowmom">(Y.6)</a> gives <a class="xref" href="#eq-rowtaylor">(Y.7)</a>, including its stated remainder.

The expectation of $DL[V]$ is determined entirely by individual marginals. For the remaining terms use $DL[H]=D^2L[H,H]=0$ and $D^2L[H,U]=-DL[U]$, obtained by differentiating homogeneity. Thus the two quadratic terms combine into $\tfrac12D^2L[m^{-1}\sum_i\eta_i B_i,m^{-1}\sum_i\eta_i B_i]$. The expected mixed derivative is the same for every distinct pair by permutation symmetry of a simplex. Subtracting the independent-radius law cancels diagonal terms and leaves exactly

<span class="eq-target" id="eq-rowmixed"></span>

$$
\mathcal A_{S,z}-\mathcal A_{\mathsf S} = \frac{\rho_d{\operatorname{Var}}(z_1)}{2}{\mathbb E}\left[D^2L[B,B]-m^{-2}\sum_iD^2L[B_i,B_i]\right]+O(d^{-5/2}).\tag{Y.8}
$$

This step explains why pairwise correlations suffice even for an arbitrary, possibly singular, joint radial law.

### Y.4. Evaluation of the mixed derivative {#y-4-evaluation-of-the-mixed-derivative}

Define $H(v)=m^{-1}\sum_i e^{vX_i-rv^2/2}$, so $H(1)=H$ and $H'(1)=B-rH=:U$. In particular $U=O_{\rm mom}(d^{-1/2})$. For scalar $u$ let

$$
F(u)=e^{ru}-e^{au}-bu-\gamma b^2u^2/2.
$$

We need the following two limits, also after one derivative in each argument near one:

<span class="eq-target" id="eq-rowmf"></span><span class="eq-target" id="eq-rowmt"></span>

$$
\begin{aligned} \frac m{h_n}{\mathbb E}\langle H(v)P_n,H(w)P_n\rangle&\longrightarrow F(vw),&\qquad\text{(Y.9)}\\ \frac m{h_n}{\mathbb E}\langle TP_n,H(v)P_n\rangle&\longrightarrow\gamma ab v^2.&\qquad\text{(Y.10)} \end{aligned}
$$

Centering across keys takes the same-key expectation minus the expectation with two distinct keys, multiplied by $h_n$. For a single uniform unit vector $e_0$, write $M_d(y)={\mathbb E}\exp(\sqrt{dy}\,(e_0)_1)$ for $y\ge0$. Its power series gives, locally uniformly with any fixed number of derivatives,

$$
M_d(y)=e^{y/2}(1-y^2/(4d))+O(d^{-2}).
$$

Indeed, the coefficient of $(y/2)^k/k!$ is $\prod_{j<k}(1+2j/d)^{-1}=1-k(k-1)/d+O(k^4/d^2)$, with the product starting at $j=0$. For indices with directional inner product $x$, put $y=v^2+w^2+2vwx$. The same-key minus different-key contribution in <a class="xref" href="#eq-rowmf">(Y.9)</a> is exactly

$$
e^{-r(v^2+w^2)/2} M_d(ay)\{M_d(by)-M_d(bv^2)M_d(bw^2)\}.
$$

The diagonal $x=1$ gives $e^{rvw}-e^{avw}+o(1)$. For $x=-1/(m-1)$ the display is $bvw x-b^2v^2w^2/(2d)+O(d^{-2})$. This proves <a class="xref" href="#eq-rowmf">(Y.9)</a> after multiplication of the latter by $m-1$. In <a class="xref" href="#eq-rowmt">(Y.10)</a> the different-key term vanishes by conditioning on the query. For a single direction $u_i$,

$$
{\mathbb E}[q_l e^{v\sqrt d\,u_i^\top q_l}] =\frac{2av}{\sqrt d}M_d'(av^2)u_i.
$$

Taking its inner product with the corresponding expression for the key and multiplying by $e^{-rv^2/2}$ gives <a class="xref" href="#eq-rowmt">(Y.10)</a>.

Using homogeneity again yields $D^2L[B,B]=D^2L[U,U]-2rDL[U]$. The quadratic Taylor polynomial of $L$ about $(J,J)$ is $\|(H-K)P_n\|^2$. Since $K-J=T+O_{\rm mom}(d^{-1})$, the moment estimates justify

$$
\begin{aligned} \tfrac12D^2L[B,B] &=\|UP_n\|^2-2r\langle(H-J-T)P_n,UP_n\rangle+O_{L^1}(d^{-3/2}),\\ \tfrac12D^2L[B_i,B_i]&=\|B_iP_n\|^2+O_{L^1}(d^{-1/2}). \end{aligned}
$$

The diagonal expectation divided by $h_n$ tends to

$$
D_0=(4r^2+r)e^r-\{(r+a)^2+a\}e^a.
$$

Indeed, the limiting pair of projections is centered Gaussian with marginal variance $r$ and cross covariance $r$ for a repeated key or $a$ for different keys. Differentiate its joint exponential moment, using uniform exponential integrability. Applying <a class="xref" href="#eq-rowmf">(Y.9)</a>–<a class="xref" href="#eq-rowmt">(Y.10)</a>, the expected bracket in <a class="xref" href="#eq-rowmixed">(Y.8)</a> times $m/(2h_n)$ tends to

$$
F'(1)+F''(1)-2r\{F'(1)-2\gamma ab\}-D_0=-2C .
$$

Together with $d{\operatorname{Var}}(z_1)\to1/2$ this proves <a class="xref" href="#eq-rowsimplex">(Y.3)</a>. The same quadratic approximation, using $m{\mathbb E}\|TP_n\|^2/h_n\to\gamma ab$, yields

<span class="eq-target" id="eq-rowlead"></span>

$$
m\mathcal A_{\mathsf S}/h_n \longrightarrow e^r-e^a-b-\gamma(b^2/2+ab).\tag{Y.11}
$$

The leading limit is common to all the radial laws above. For independent lengths $H_z-H=O_{\rm mom}(d^{-1})$ by <a class="xref" href="#eq-rowmom">(Y.6)</a> and the independent sum bound on $\bar\eta$.

### Y.5. Angular adjustment on the same radii {#y-5-angular-adjustment-on-the-same-radii}

We prove <a class="xref" href="#eq-rowtilt">(Y.4)</a>. It suffices to consider exchangeable radii by randomly permuting the whole block, since the transformation commutes with relabeling. In this subsection $m\le d$. Use a common orthonormal frame for the original simplex and its perturbation, and let $Z_i$ be $\sqrt d$ times the projections of $q_l+k_j$ onto frame coordinate $i$, written entrywise. Thus $X_i=c_m(Z_i-\bar Z)$ with $c_m=\sqrt{m/(m-1)}$, where bars average over features. Set $w_i^*=z_i e^{sD_i}$ and write $\delta=\max_i |D_i|=O_{\rm mom}(\sqrt{\log(d)/d})$ by chi-square tails. All expansions below hold on $\delta\le\epsilon$ for a sufficiently small fixed $\epsilon$, where the sampler is feasible. Outside this event the probability is exponentially small, and all input projections have bounded exponential moments of every fixed order after averaging over lengths. Gram entries are bounded by one. These facts allow the stated moment estimates for the actual fallback rule.

<strong>Linearization of the change in the kernel.</strong> Write $H_z+\Delta$ for the transformed kernel. We claim

<span class="eq-target" id="eq-rowdelta"></span>

$$
\Delta=-(1+s)\big(\overline{D Z}-\bar D\bar Z\big) +O_{\rm mom}(d^{-3/2}\log d).\tag{Y.12}
$$

Here and below a scalar multiplying a matrix acts on every entry. For the untilted reference the log feature is $z_iX_i-r/2$. Before contraction its change equals

$$
z_i\left[\left(\frac{\sqrt{\beta_i}}{w_i^*}-c_m\right)Z_i -\frac1m\sum_j\left(\frac{\sqrt{\beta_j}}{w_i^*}-c_m\right)Z_j\right].
$$

The first coefficient in parentheses is $O(\delta/m)$ by expanding the formula for $\beta_i/(w_i^*)^2$ at equal lengths. The second is $c_m(1+s)(D_j-D_i)+O(\delta^2+\delta/m)$. Conditional on the radii, a linear combination of $Z_j$ has fixed-order norms bounded by a constant times the Euclidean norm of its coefficients, by spherical symmetry. Thus the log change is

$$
-(1+s)(\overline{D Z}-D_i\bar Z)+O_{\rm mom}(d^{-3/2}\log d),
$$

of order $O_{\rm mom}(d^{-1})$. The contraction changes a row of $Y$ by at most $O(\lambda |(YY^\top D)_i|\|Y^\top D\|)$ before renormalization. On this event the operator norm of $Y$ is bounded, the off-diagonal entries of $YY^\top$ are $O(1/m)$ and $\|D\|=O_{\rm mom}(1)$. The row change, including renormalization, is therefore $O_{\rm mom}(d^{-3/2}\sqrt{\log d})$ and so is its projected log change. Exponentiate by Taylor expansion, replacing the multiplying feature by $h_i(1)$ at cost $O_{\rm mom}(d^{-3/2})$. Averaging and applying <a class="xref" href="#eq-rowavg">(Y.5)</a> to the coefficients $1,D_i$ gives <a class="xref" href="#eq-rowdelta">(Y.12)</a>.

<strong>Why the denominator can be linearized for this comparison.</strong> Put $M(H,K)=L(H,K)-\|(H-K)P_n\|^2$. Its Taylor polynomial through degree two vanishes at $(J,J)$. Write $\mathcal B$ for the homogeneous quadratic term in the expansion of $D_HM$ there, taking values in linear functionals. We show that

<span class="eq-target" id="eq-rowdenom"></span>

$$
M(H_z+\Delta,K)-M(H_z,K) =\mathcal B(H-J+r\bar D J,T)[\Delta]+O_{L^1}(d^{-5/2}).\tag{Y.13}
$$

All mixed derivatives of $M$ through order four have bounded moments of every fixed order on the segments from $(J,J)$ to $(H_z+u\Delta,K)$, uniformly for $0\le u\le1$. Indeed, the derivatives are finite sums of products of entries, inverse row means and inverse powers of the squared norm of the normalized target. This last norm is at least one. Convexity bounds inverse row means by averages of inverse entries, and bounds inverse entries along the segments by those at the endpoints. Both approximate kernels have bounded positive and inverse moments by Jensen's inequality and the one-row Gaussian marginals. The entries of $K$ are bounded above and away from zero.

Integrate $D_HM(H_z+u\Delta,K)[\Delta]$ over $u$. By <a class="xref" href="#eq-rowmom">(Y.6)</a>, <a class="xref" href="#eq-rowdelta">(Y.12)</a> and $\bar D-\bar\eta=O_{\rm mom}(d^{-1})$,

$$
(H_z+u\Delta-J,K-J) =(H-J+r\bar D J,T)+O_{\rm mom}(d^{-1}) =O_{\rm mom}(d^{-1/2}).
$$

The cubic remainder in the derivative expansion is $O_{\rm mom}(d^{-3/2})$ by the fourth derivative bound and Hölder's inequality. Replacing the arguments of $\mathcal B$ by the displayed leading terms costs the same order by bilinearity. Multiplication by $\Delta=O_{\rm mom}(d^{-1})$ proves <a class="xref" href="#eq-rowdenom">(Y.13)</a>.

After the independent random relabeling of the radii, condition on

$$
\mathcal G=\sigma\big((q_l)_{l=1}^p,(k_j)_{j=1}^n,\text{the orthonormal frame},\bar D\big).
$$

This includes the full inputs, so $T$, every $Z_i$ and $\mathcal B(H-J+r\bar D J,T)$ are measurable even when $m<d$. Independence from the inputs and frame, followed by exchangeability given $\bar D$, gives ${\mathbb E}[D_i\mid\mathcal G]=\bar D$ for every $i$. Hence

$$
{\mathbb E}[\overline{D Z}-\bar D\bar Z\mid\mathcal G] =m^{-1}\sum_i Z_i({\mathbb E}[D_i\mid\mathcal G]-\bar D)=0 .
$$

Only the leading term of <a class="xref" href="#eq-rowdelta">(Y.12)</a> is canceled this way. The functional in <a class="xref" href="#eq-rowdenom">(Y.13)</a> is $O_{\rm mom}(d^{-1})$, so its expected product with the remainder is $O(d^{-5/2}\log d)=o(d^{-2})$. Thus the denominator correction has negligible expectation for this change of directions at the same radii. It contributes at the order of interest in the radial comparison.

<strong>Projected energy.</strong> It remains to compare the expected squared norms after centering across keys. Terms linear in the approximate kernel times $K$ are unchanged since each direction has unit length and the input law is isotropic. Conditional on lengths, the same-key minus different-key pair moment at correlation $x$ is

$$
B_{ij}(x)=e^{-r}M_d(ay)\{M_d(by)-M_d(bz_i^2)M_d(bz_j^2)\},\qquad y=z_i^2+z_j^2+2z_i z_j x.
$$

Uniformly on the good event for $x_0=-1/(m-1)$ we have

$$
B'_{ij}(x_0)=b\,q_{r,i}q_{r,j}+O(d^{-1}),\qquad q_{v,i}=z_i e^{vD_i}.
$$

This follows from the sphere expansion above. Second derivatives stay bounded on $[-1,1]$. For the transformed Gram matrix $R'$ the off-diagonal deviations from $S$ are $O(\delta/m+\lambda\delta^2)$ by the formula for $Y$ and the rank-one update. Put $\alpha_d=\delta/m+\lambda\delta^2$. Since $m\asymp d$ and $d\lambda$ is bounded,

$$
m\alpha_d=o_{\rm mom}(1),\qquad m^2{\mathbb E}(\alpha_d/d+\alpha_d^2) =O\big(\sqrt{\log d/d}+(\log d)/d\big)=o(1).
$$

These bounds control the operator norm of the perturbation and the sum of the linear approximation errors and squared deviations, respectively. On the exceptional event the bounded Gram entries and the one-row moment bounds make the expected contribution negligible even after summing over all pairs. Hence

$$
\frac{m^2}{h_n}(\mathcal A_{s,\lambda,z}-\mathcal A_{S,z}) =b\,{\mathbb E}[q_r^\top(R'-S)q_r]+o(1).
$$

In particular $\|R'-S\|_{{\mathrm{op}}}=o_{\rm mom}(1)$. To control the null direction, let $Y'$ be the matrix after contraction but before row normalization in step 3, and let $L_0$ be the diagonal matrix of inverse row lengths. On the good event, $(Y')^\top q_s=0$ and $\|Y'\|_{{\mathrm{op}}}\le\|Y\|_{{\mathrm{op}}}=O(1)$. Each squared row length changes by $\ell((YY^\top D)_i)^2=O(\lambda\delta^2)$, since the absolute row sums of $YY^\top$ are bounded and $\ell\le\lambda$. Consequently

$$
\sqrt{q_s^\top R'q_s} =\|(Y')^\top(L_0-I)q_s\| \le\|Y'\|_{{\mathrm{op}}}\|L_0-I\|_{{\mathrm{op}}}\|q_s\| =O(\sqrt m\,\lambda\delta^2).
$$

This gives $q_s^\top R'q_s=o_{L^1}(1)$, using $\|R'\|_{{\mathrm{op}}}\le m$ and Hölder's inequality on the exponentially rare complement. Now $q_r-q_s=(r-s)D+o_{\rm mom}(1)$ and $q_r-{\mathbf1}=(1+r)D+o_{\rm mom}(1)$ in Euclidean norm. Positive semidefiniteness and Cauchy–Schwarz give

$$
{\mathbb E}[q_r^\top(R'-S)q_r]=\{(r-s)^2-(1+r)^2\}{\mathbb E}[D^\top SD]+o(1).
$$

Since $\|D-\eta\|=O_{\rm mom}(d^{-1/2})$ and ${\mathbb E}[\eta^\top S\eta]=m{\operatorname{Var}}(z_1)(1-\rho_d)$, this yields <a class="xref" href="#eq-rowtilt">(Y.4)</a> after converting the scaling from $m^2$ to $md$. The leading coefficient in <a class="xref" href="#eq-rowlead">(Y.11)</a> is positive since $e^{a+b}-e^a=e^a(e^b-1)>b+ab+b^2/2$. The conditional moment bounds, including the tail estimates, used only the individual radial marginals. Their constants are uniform on fixed compact sets of tilts and bounded sets of $d\lambda$. This proves Theorem <a class="xref" href="#th-rowgeneral">27</a>. Setting $a=b=1$ and $m=d$ gives Theorem <a class="xref" href="#th-row">8</a> for fixed $p,n$.

### Y.6. The effect of directions at a shared radius {#app-pmgeometry}

The positive monotone norm coupling of <a href="#bib-pnc" class="cite">Reid et al. (2025, Sec. 3.3 and App. B.3)</a> gives one common length per orthogonal block. We compare a single such block with a simplex using the same length. In each case the length is redrawn for each random map.

<section id="cor-pmgeometry" class="paper-result">

<strong>Corollary 28</strong> (Orthogonal and simplex directions with a common radius). Under the input assumptions of Theorem <a class="xref" href="#th-rowgeneral">27</a>, take $m\le d$ with $m/d\to\gamma\in(0,1]$. Draw $R_0\sim\chi_d$ independently of the inputs and the Haar frame, and set every length to $R_0$. Write $\mathcal A_{\rm O,PM}$ and $\mathcal A_{\rm S,PM}$ for the normalized risks on orthogonal and simplex directions. Then

<span class="eq-target" id="eq-pmgap"></span><span class="eq-target" id="eq-pmratio"></span>

$$
\begin{aligned} \frac{m}{h_n}(\mathcal A_{\rm O,PM}-\mathcal A_{\rm S,PM})&\longrightarrow b, &\qquad\text{(Y.14)}\\ 1-\frac{\mathcal A_{\rm S,PM}}{\mathcal A_{\rm O,PM}} &\longrightarrow\frac{b}{e^{a+b}-e^a-\gamma(b^2/2+ab)}. &\qquad\text{(Y.15)} \end{aligned}
$$

</section>

<div class="paper-proof">

<em>Proof.</em> Let $z=R_0/\sqrt d$, and let $H_G$ denote the approximate kernel for either geometry $G$. In both cases $H_G-J=O_{\rm mom}(d^{-1/2})$. For the simplex this follows from <a class="xref" href="#eq-rowmom">(Y.6)</a>. For orthogonal directions use the first $m$ coordinates of each normalized Gaussian input. Replacing the spherical projections by their Gaussian counterparts incurs $O_{\rm mom}(d^{-1/2})$ per coordinate as in <a class="xref" href="#eq-rowavg">(Y.5)</a>, now without subtracting the sample mean. Replacing $z$ by one has the same cost. The exponential factors have bounded moments of every fixed order by the spherical moment series and the Gaussian marginals after radial scaling. The mean value theorem and Hölder's inequality therefore preserve the replacement order after exponentiation. For any one entry the resulting $m$ exponentials are independent with mean one and bounded moments, so their average differs from one by $O_{\rm mom}(m^{-1/2})$.

The same inverse moment bounds used to prove <a class="xref" href="#eq-rowdenom">(Y.13)</a> justify the quadratic expansion

$$
\mathcal A_{G,\mathrm{PM}}={\mathbb E}\|(H_G-K)P_n\|^2+O(d^{-3/2}).
$$

The terms involving $K$ and the diagonal feature terms agree between geometries by the one-row marginals. Conditional on $z$, the difference between same-key and distinct-key moments for two directions with inner product $x$ is

$$
B_{d,z}(x)=e^{-r}M_d(2az^2(1+x)) \big\{M_d(2bz^2(1+x))-M_d(bz^2)^2\big\}.
$$

Centering across keys supplies the factor $h_n$. Counting the $m(m-1)$ ordered pairs of distinct directions gives

$$
\begin{aligned} \frac m{h_n}(\mathcal A_{\rm O,PM}-\mathcal A_{\rm S,PM}) &=(m-1){\mathbb E}\big[B_{d,z}(0)-B_{d,z}(-1/(m-1))\big]+o(1)\\ &=\int_0^1{\mathbb E} B'_{d,z}(-u/(m-1))\,{\mathrm d} u+o(1). \end{aligned}
$$

Since $z\to1$ in probability and $M_d(y)\to e^{y/2}$ locally uniformly with its first derivative, the integrand before expectation converges in probability to $b$, uniformly in $u$. Indeed, the limiting moment at $z=1$ is $e^{ax}(e^{bx}-1)$, with derivative $b$ at zero. The series bounds $M_d(y)\le e^{y/2}$ and $M'_d(y)\le e^{y/2}/2$ bound the absolute derivative by $C_0z^2e^{C_0z^2}$ for a constant $C_0$ depending only on $a,b$. As $dz^2\sim\chi_d^2$, this bound has uniformly bounded second moment for all sufficiently large $d$. This proves <a class="xref" href="#eq-pmgap">(Y.14)</a>. Adding $b$ to the simplex limit in <a class="xref" href="#eq-rowlead">(Y.11)</a> gives the positive denominator in <a class="xref" href="#eq-pmratio">(Y.15)</a>. Taking $a=b=\gamma=1$ yields <a class="xref" href="#eq-pmmain">(7.5)</a>.

</div>

### Y.7. When a shared radius helps or hurts {#app-boundary}

Some methods adapt the kernel and projection law to anisotropic inputs (<a href="#bib-darkformer" class="cite">Farzam et al., 2026</a>). Other bounds concern worst-case kernel MSE on norm balls (<a href="#bib-otsuka" class="cite">Otsuka et al., 2026</a>). We condition on a single row, keeping the kernel and Gaussian marginals fixed. Assume $\|q+k_j\|\le 2B$ for fixed $B$ and arbitrary $n\ge2$. Individual norms can be larger. Define

$$
\begin{aligned} y_j&=q+k_j,\quad G_{jk}=y_j^\top y_k,\quad t_j=G_{jj},& \alpha_j&=\frac{\exp(q^\top k_j)}{\sum_l\exp(q^\top k_l)},\\ t&=\sum_j\alpha_jt_j,\quad \delta_j=t_j-t,& P_\alpha&={\operatorname{diag}}(\alpha)-\alpha\alpha^\top,\quad W=\frac{P_\alpha^2}{\|\alpha\|_2^2},\\ V_\alpha&=\delta^\top W\delta =\frac{\sum_j\alpha_j^2(t_j-t)^2}{\sum_j\alpha_j^2},& U_\alpha&=\sum_j\alpha_j(t_j-t)^2. \end{aligned}
$$

The centering uses $\alpha_j$, while the squared loss uses $\alpha_j^2$. For the relative kernel vector $h_j=\widehat K(q,k_j)/K(q,k_j)$ the exact relative row loss is

<span class="eq-target" id="eq-rowconditional"></span>

$$
L_\alpha(h)=\frac{(h-{\mathbf1})^\top W(h-{\mathbf1})}{(\alpha^\top h)^2}.\tag{Y.16}
$$

In particular $W{\mathbf1}=0$. Write $\langle W,F[G]\rangle=\sum_{jk}W_{jk}F(G_{jk})$ for entrywise application.

Let $M$ count the length variables before coupling. We consider three geometries, each rotated by a common independent Haar matrix. In the simplex design $M=m\le d+1$. In the orthogonal design $M=m\le d$. In the paired design $M=d$, $m=2d$ and the two signs of each orthogonal axis have the same length. Assume $M/d=\beta$ stays bounded away from zero. Couple the $M$ lengths with arbitrary $\chi_d$ marginals, independently of the frame, and denote the average correlation of distinct lengths by $\rho$. Let $\mathcal A_z$ denote the expected loss in <a class="xref" href="#eq-rowconditional">(Y.16)</a> and $\mathcal A_0$ its value at independent lengths in the same geometry. Define

<span class="eq-target" id="eq-scorefunction"></span>

$$
\begin{aligned} 2\Psi_{t,\beta}(s) &=(t^2+4ts)e^s+(1-2t)s+2\beta(1-t)s^2,&\qquad\text{(Y.17)}\\ \Psi(s)&= \begin{cases} \Psi_{t,\beta}(s)&\text{for the simplex},\\ \Psi_{t,\beta}(s)-(1-2t)s/2&\text{for orthogonal directions},\\ \{\Psi_{t,1}(s)+\Psi_{t,1}(-s)\}/2&\text{for paired axes}. \end{cases} \end{aligned}
$$

<section id="th-boundary" class="paper-result">

<strong>Theorem 29</strong> (Radial dependence for bounded query-key sums). Uniformly in $n$, the inputs above and the joint length law,

<span class="eq-target" id="eq-boundary"></span>

$$
Md(\mathcal A_0-\mathcal A_z) =\rho\left\{\langle W,\Psi[G]\rangle-\frac M2 V_\alpha\right\} +O\left(\frac{1+d(V_\alpha+U_\alpha)}{\sqrt d}\right).\tag{Y.18}
$$

The constant depends only on $B$ and a lower bound on $M/d$. The first term $B_d=\langle W,\Psi[G]\rangle$ is bounded and nonnegative. When $U_\alpha=O(V_\alpha)$, as holds for bounded individual norms, the remainder is $O((1+dV_\alpha)/\sqrt d)$. Under this condition, if $dV_\alpha\to\infty$, sharing one radius increases the risk by $(1+o(1))V_\alpha/(2d)$. When $V_\alpha=0$ and the first term stays bounded away from zero, sharing one radius gives the largest saving up to $o((Md)^{-1})$ among all radial laws in that geometry.

</section>

<div class="paper-proof">

<em>Proof.</em> Set $\epsilon=d^{-1/2}$, $\sigma^2=(V_\alpha+U_\alpha)/2$ and $s_*=\epsilon+\sigma$. Let $p_j=\alpha_j^2/\|\alpha\|_2^2$ and $\nu_j=(\alpha_j+p_j)/2$, so $\sigma^2=\sum_j\nu_j\delta_j^2$. When $\|q\|,\|k_j\|\le B$, $\alpha_j,p_j\asymp_B 1/n$ and $U_\alpha\asymp_B V_\alpha$. We also allow weights of order one. For a random vector $v$ use the moment bound

$$
\|v\|_{[k]}=\left(\sum_j\nu_j\|v_j\|_{L^k}^2\right)^{1/2},\qquad k\ge2.
$$

Here $O_{\rm mom}$ for such a vector refers to these bounds at every fixed $k$. The identity
$W={\operatorname{diag}}(p)-p\alpha^\top-\alpha p^\top+\alpha\alpha^\top$ gives $\sum_k|W_{jk}|\le4\nu_j$. By Cauchy–Schwarz,

$$
\|\alpha^\top v\|_{L^k}\le\sqrt2\|v\|_{[k]},\qquad \|v^\top Ww\|_{L^k}\le 4\|v\|_{[2k]}\|w\|_{[2k]} .
$$

These estimates use no maximum over the keys. By <a class="xref" href="#eq-rowconditional">(Y.16)</a>, each directional derivative of fixed order is a sum of products involving one bilinear form, scalar averages and powers of an inverse scalar average. At most two directions enter the bilinear form. Thus Hölder's inequality bounds each derivative applied to directions by the product of their moment bounds, provided the base point and inverse average have bounded moments. At a point within $O_{\rm mom}(\epsilon)$ of ${\mathbf1}$, the first derivative has an extra factor $O(\epsilon)$.

<strong>Reduction to a common change of scale.</strong> For a unit direction $u_i$ put $X_{ij}=\sqrt d\,u_i^\top y_j$. Use $f(x)=e^x$ for the simplex and orthogonal designs and $f(x)=\cosh x$ for paired axes. Set

$$
h_i(v)_j=e^{-t_j/2}f(vX_{ij}),\quad H=\overline{h_i(1)},\quad H_z=\overline{h_i(z_i)},\quad B_i=h_i'(1),\quad B_*=\overline{B_i},
$$

where bars average over $M$ and $z_i$ is the length divided by $\sqrt d$. Write $\eta_i=z_i-1$, $D_i=(z_i^2-1)/2$, $c=\overline{e^{tD_i}-1}$ and $c_1=t\bar\eta$. Then

<span class="eq-target" id="eq-localmom"></span>

$$
\begin{aligned} H-{\mathbf1},\ B_*-(t_j)_j&=O_{\rm mom}(\epsilon),& c&=O_{\rm mom}(\epsilon),\qquad c-c_1=O_{\rm mom}(\epsilon^2),\\ V=H_z-(1+c)H,\quad V_1=\overline{\eta_i B_i}-c_1H &\quad\text{are }O_{\rm mom}(\epsilon s_*),& V-V_1&=O_{\rm mom}(\epsilon^2s_*).&\qquad\text{(Y.19)} \end{aligned}
$$

To verify these bounds, apply <a class="xref" href="#eq-rowavg">(Y.5)</a> separately to each $y_j$ with Gaussian variance $t_j$. The proof uses one uniform vector for a fixed $y_j$ under Haar rotation. For orthogonal axes simply omit subtraction of the coordinate mean. All exponential envelopes are uniform since $t_j\le4B^2$. Conditional on the radii, the Gaussian mean of $B_{i,j}$ is $t_j$ in all three designs. Consequently $V_1$ is the sum of a centered weighted average of order $\epsilon^2$, $\bar\eta\delta$ and $-c_1(H-{\mathbf1})$. For $V-V_1$, apply the same argument to the second divided difference used for <a class="xref" href="#eq-rowmom">(Y.6)</a>, with weights $\eta_i^2$. The centered fluctuation is $O_{\rm mom}(\epsilon^3)$. The remaining discrepancy per key, apart from $-(c-c_1)(H-{\mathbf1})$, is

$$
\overline{e^{t_jD_i}-1-t_j\eta_i} -\overline{e^{tD_i}-1-t\eta_i}.
$$

Its $L^k$ norm is $O_k(\epsilon^2|\delta_j|)$ since
$D_i e^{vD_i}-\eta_i=O_{L^k}(\epsilon^2)$ uniformly for $0\le v\le4B^2$. As before, outside $\max_i|\eta_i|\le1/2$ the contribution is exponentially small by the one-length tails and Hölder's inequality. The union bound is over $M$ lengths only.

Both $H$ and $H_z$ have bounded positive and inverse entry moments. This follows from Jensen's inequality and the spherical and Gaussian projection bounds. Also $1+c\ge e^{-t/2}$ and $1+c$ has bounded moments. Thus the derivative bounds hold along the segment from $H$ to $H_z/(1+c)$ by convexity of inversion. Expanding $L_\alpha(H+V/(1+c))$ as in <a class="xref" href="#eq-rowtaylor">(Y.7)</a> leaves

$$
L_\alpha(H)+DL_\alpha[V]-c_1DL_\alpha[V_1] +\tfrac12D^2L_\alpha[V_1,V_1]+O_{L^1}(\epsilon^3s_*^2).
$$

Indeed the linear remainder costs $O(\epsilon^4s_*)$, the quadratic replacement costs $O(\epsilon^3s_*^2)$, and the cubic remainder costs $O(\epsilon^3s_*^3)$. Use $\epsilon\le s_*=O(1)$. The expectation of the linear term $DL_\alpha[V]$ depends only on the marginals. Homogeneity combines the other two terms as in <a class="xref" href="#eq-rowmixed">(Y.8)</a>. Permuting the directions preserves their joint law, including for the $M$ axes. Writing $Q(v)=D^2 L_\alpha(H)[v,v]/2$, we obtain

<span class="eq-target" id="eq-conditionalmixed"></span>

$$
\mathcal A_z-\mathcal A_0 =\rho{\operatorname{Var}}(z_1){\mathbb E}\left[Q(B_*)-M^{-2}\sum_i Q(B_i)\right]+O(\epsilon^3s_*^2).\tag{Y.20}
$$

Here the average correlation $\rho$ multiplies the common off-diagonal expectation. No permutation symmetry of the length law is required.

<strong>Joint projection moments.</strong> Put $\widetilde H_j(v)=\overline{e^{-v^2t_j/2}f(v X_{ij})}$. For $s=G_{jk}$, write

$$
F_s(u)=e^{su}-1-su-\beta s^2u^2/2
$$

for the simplex. Omit $-su$ for orthogonal directions. For paired axes use the even part in $s$ at $\beta=1$. Uniformly in $j,k$, for $v,w$ near one and also after one derivative in each variable,

<span class="eq-target" id="eq-jointproj"></span>

$$
M{\mathbb E}[(\widetilde H_j(v)-1)(\widetilde H_k(w)-1)]=F_s(vw)+O(d^{-1}).\tag{Y.21}
$$

For the exponential, the same-direction term follows from the spherical moment series at $\|v y_j+w y_k\|^2$, giving $e^{svw}-1+O(d^{-1})$ after centering. For distinct directions write them as $U$ and $xU+\sqrt{1-x^2}U'$ with $x=-1/(M-1)$ or $0$, where $U'$ is uniform on the sphere in $U^\perp$ given $U$. Let $Z=\sqrt d\,U^\top y_k$. The second exponential, including its deterministic prefactor, has conditional mean

$$
\begin{aligned} &e^{wxZ-w^2t_k/2} M_{d-1}\left(w^2\frac d{d-1}(1-x^2)(t_k-Z^2/d)\right)\\ &\hspace{1em}=1+wxZ+\frac{w^2}{2d}(t_k-Z^2)-\frac{w^4t_k^2}{4d}+O_{L^l}(d^{-2}), \end{aligned}
$$

where $M_{d-1}$ is the spherical moment function used in <a class="xref" href="#eq-rowmf">(Y.9)</a>. Its argument ranges over a fixed compact interval. The series expansion and Taylor's formula bound the error, also after differentiation in $w$, by $d^{-2}$ times a fixed polynomial in $|Z|$ times $C e^{C|Z|}$. Here $l$ is any fixed finite moment order. For the first exponential $E_j=\exp(v\sqrt d\,U^\top y_j-v^2t_j/2)$,

$$
{\mathbb E} E_j=1+O(d^{-1}),\quad {\mathbb E} E_j Z=vs+O(d^{-1}),\quad {\mathbb E} E_j Z^2=t_k+v^2s^2+O(d^{-1}).
$$

These follow by differentiating the spherical series at $\|vy_j+h y_k\|^2$ in $h$ at zero and remain valid under a $v$ derivative. Multiplying the conditional mean minus one by $E_j-1$ gives $svwx-s^2v^2w^2/(2d)+O(d^{-2})$ in expectation. Summing the $M-1$ such contributions proves <a class="xref" href="#eq-jointproj">(Y.21)</a> for the simplex. For orthogonal directions $x=0$ eliminates $-su$. For paired axes, averaging over both signs in each factor takes the even part of the same-direction term, and the distinct-direction quadratic correction is unchanged. In particular no linear term remains.

<strong>Combining the terms.</strong> Set $U=B_*-tH=\widetilde H'(1)+\delta\odot H$. By <a class="xref" href="#eq-localmom">(Y.19)</a>, $U=O_{\rm mom}(s_*)$. Twice differentiating homogeneity gives $Q(B_*)=Q(U)-tDL_\alpha(H)[U]$. Expanding <a class="xref" href="#eq-rowconditional">(Y.16)</a> and using the weighted bounds at the start of the proof gives

$$
\begin{aligned} Q(B_*)&= U^\top WU-2t(H-{\mathbf1})^\top W U+O_{L^1}(\epsilon s_*^2),\\ Q(B_i)&= B_i^\top WB_i+O_{L^1}(\epsilon). \end{aligned}
$$

Indeed the gradient replacement costs $O_{L^1}(\epsilon^2s_*)$ and the Hessian replacement costs $O_{L^1}(\epsilon s_*^2)$ in the first line. The single-direction moments of $B_i$ are bounded. The term $\delta\odot(H-{\mathbf1})$ in $U$ is $O_{\rm mom}(\epsilon\sigma)$ and can be dropped at the stated accuracy. Both ${\mathbb E}(H-{\mathbf1})$ and ${\mathbb E}\widetilde H'(1)$ are entrywise $O(\epsilon^2)$ by the one-direction moment series. Hence the cross terms linear in the remaining deterministic $\delta$ cost $O(\epsilon^2\sigma)$ in expectation. The pure term is $V_\alpha$.

For the diagonal feature moment use $D_s=((t+s)^2+s)e^s$ for exponential features and its even part in $s$ in the paired case. In fact the exponential gives

$$
{\mathbb E} B_{i,j} B_{i,k}=\{(t_j+s)(t_k+s)+s\}e^s+O(d^{-1})
$$

by two derivatives of the same-direction moment. Taking the even part gives the signed version. Replacing $t_j,t_k$ by $t$ costs $O(\sigma)$ after summing against $W$, by the absolute row sum bound. Differentiating <a class="xref" href="#eq-jointproj">(Y.21)</a> and combining terms, we get

$$
{\mathbb E}\left[Q(B_*)-M^{-2}\sum_i Q(B_i)\right] = V_\alpha+\frac{1}{M}\sum_{jk}W_{jk} \{(1-2t)F_s'(1)+F_s''(1)-D_s\} +O(\epsilon s_*^2),\qquad s=G_{jk}.
$$

The expression in braces equals $-2\Psi(s)$ in all three cases. Since $d{\operatorname{Var}}(z_1)=1/2+O(d^{-1})$, <a class="xref" href="#eq-conditionalmixed">(Y.20)</a> proves <a class="xref" href="#eq-boundary">(Y.18)</a>. In particular $Md\,\epsilon^3s_*^2=O((1+d(V_\alpha+U_\alpha))/\sqrt d)$.

Finally, the constant term of $\Psi$ drops out against $W$. The linear and quadratic coefficients of $2\Psi_{t,\beta}$ are $(1+t)^2$ and $t^2/2+(4-2\beta)t+2\beta$. For orthogonal directions the linear coefficient becomes $t^2+4t$. All higher coefficients are nonnegative. The even part retains this property. Each positive integer entrywise power of $G$ is a Gram matrix of tensor powers. Its inner product with the positive semidefinite $W$ is nonnegative. Bounded entries of $G$ and the absolute row sum bound on $W$ give the upper bound. The assertions about sharing now follow from $\rho\le1$ and $-1/(M-1)\le\rho$.

</div>

<strong>The leading error at independent lengths.</strong> In the notation of the proof,

<span class="eq-target" id="eq-conditionalfirst"></span>

$$
M\mathcal A_0=\sum_{jk}W_{jk}F_{G_{jk}}(1)+O(d^{-1/2}).\tag{Y.22}
$$

Indeed, with independent lengths $\bar\eta=O_{\rm mom}(d^{-1})$ by the one-length mean and centered moment estimates. The weighted bound in <a class="xref" href="#eq-rowavg">(Y.5)</a> applied to the linear term and the one-length quadratic remainder give $H_z-H=O_{\rm mom}(d^{-1})$. Replacing $H_z$ by $H$ in <a class="xref" href="#eq-rowconditional">(Y.16)</a> and replacing the denominator by one therefore cost $O(d^{-3/2})$ in expectation before multiplying by $M$. Now apply <a class="xref" href="#eq-jointproj">(Y.21)</a> at $v=w=1$.

<strong>Selecting a radial law.</strong> For a fixed geometry and inputs with $U_\alpha=O(V_\alpha)$, set $J_*=\langle W,\Psi[G]\rangle-MV_\alpha/2$. Choose sharing if $J_*\ge0$ and independent radii otherwise. Since $-1/(M-1)\le\rho\le1$, the largest possible extra saving over this choice in $Md$ units is at most

$$
\frac{|J_*|}{M-1}+O((1+dV_\alpha)/\sqrt d) =O((1+dV_\alpha)/\sqrt d).
$$

This is a conditional oracle comparison. Evaluating it can require the exact weights and all pairwise inner products. We make no claim that it speeds up inference.

### Y.8. Identical attention weights and opposite decisions {#app-spikes}

<section id="cor-switch" class="paper-result">

<strong>Corollary 30</strong> (Equal logits across designs and a local spike). Take $m=d$ simplex directions. For a single query $q=e_1$, consider keys $(e_1,e_2)$ and $(e_1,\sqrt3 e_2)$. Both produce logits $(1,0)$. For all sufficiently large $d$, sharing a radius strictly increases the expected normalized error in the first case and strictly decreases it in the second.

For fixed $n\ge2$, instead take

$$
q=e_1,\qquad k_1=\tau e_1+\sqrt{1-\tau^2}\,e_2,\qquad k_j=e_{j+1}\ (2\le j\le n),\qquad \tau=c/\sqrt d
$$

with fixed $c\ge0$. Then, writing $C=10e^2-6e-13/2$ as in Theorem <a class="xref" href="#th-row">8</a>,

<span class="eq-target" id="eq-spike"></span>

$$
\frac{d^2}{h_n}(\mathcal A_0-\mathcal A_z) =\rho\left(C+2-\frac{2c^2}{n}\right)+O(d^{-1/2}).\tag{Y.23}
$$

Consequently the preferred endpoint for the displayed coefficient switches at $c=\sqrt{n(C+2)/2}$. At equality this expansion does not resolve the sign.

</section>

<div class="paper-proof">

<em>Proof.</em> In the first example put $w=e/(1+e)$ and $b_0=4w^2(1-w)^2/(w^2+(1-w)^2)$. The unit keys give $(t_1,t_2)=(4,2)$ and $V_\alpha=2b_0>0$, so $d(\mathcal A_{\rm PM}-\mathcal A_0)\to b_0$.
In the second case the scales are both four and $G_{12}=2$. The coefficient of the saving in $d^2$ units is $b_0(\Psi_{4,1}(4)-\Psi_{4,1}(2))>0$.

For the local spike, $\alpha_j=1/n+O(d^{-1/2})$, $W=P_n/n+O(d^{-1/2})$ entrywise and $\delta$ equals the centered version of $(2\tau,0,\ldots,0)$. Hence $dV_\alpha/(2h_n)=2c^2/n+O(d^{-1/2})$. The diagonal of $G$ tends to two and the off-diagonal entries tend to one, all with errors $O(d^{-1/2})$. It follows that $\langle W,\Psi[G]\rangle/h_n=\Psi_{2,1}(2)-\Psi_{2,1}(1)+O(d^{-1/2})=C+2+O(d^{-1/2})$. Apply Theorem <a class="xref" href="#th-boundary">29</a>.

</div>

### Y.9. Growing numbers of queries and keys {#app-manykeys}

For multiple rows, condition on the whole input array, independent of the map. If $\alpha_l$ is the $l$th row of the exact attention matrix, its weight in the relative Frobenius loss is
$\omega_l=\|\alpha_l\|_2^2/\sum_{i=1}^p\|\alpha_i\|_2^2$.
Thus <a class="xref" href="#eq-boundary">(Y.18)</a> can be averaged using these weights, even with a single map shared by every row. In that case use the weighted average of the coefficients $J_*$ to select a single radial law.

<section id="cor-long" class="paper-result">

<strong>Corollary 31</strong> (Spherical inputs and paired axes). Let the queries and keys be mutually independent and uniform on spheres of fixed squared radii $a\ge0,b>0$, independently of the sampler. Let $p=p_d\ge1$ and $n=n_d\ge2$ be arbitrary finite integers. Put $r=a+b$ and use the corresponding function from <a class="xref" href="#eq-scorefunction">(Y.17)</a> at $t=r$. For all three geometries of Theorem <a class="xref" href="#th-boundary">29</a>,

<span class="eq-target" id="eq-manykeys"></span>

$$
\frac{Md}{h_n}(\mathcal A_0-\mathcal A_z) =\rho\{\Psi(r)-\Psi(a)-2\beta ab\}+O(d^{-1/2}).\tag{Y.24}
$$

Here the risks include the inputs. Moreover $M\mathcal A_z/h_n=F_r(1)-F_a(1)+O(d^{-1/2})$. For the simplex, replacing $\beta$ by its limit gives <a class="xref" href="#eq-rowsimplex">(Y.3)</a> up to $o(1)$. For orthogonal directions the coefficient in braces equals the simplex coefficient plus $(2r-1)b/2$ at the same $M$. At $a=b=1$, $M=d$, the coefficients are $C$ for simplex directions, $C+3/2$ for orthogonal directions and, for the $2d$ signed orthogonal features,

$$
C_\pm=5e^2-3e-5-3e^{-2}+e^{-1}=23.7523086\ldots .
$$

In the latter design, sharing one radius also gives the exact relative kernel risk before row normalization at every squared scale $t\ge0$,

<span class="eq-target" id="eq-axkernel"></span>

$$
2d{\mathcal R}_{\pm,\rm PM}(t)=e^t+e^{-t}-2.\tag{Y.25}
$$

</section>

<div class="paper-proof">

<em>Proof.</em> All moment bounds below are uniform per entry, with no maximum over inputs. For one row write $T_j=q^\top k_j$, $\bar T=n^{-1}\sum_jT_j$. Conditional on $q$, these inner products are independent, centered, with variance $ab/d$ and $T_j=O_{\rm mom}(d^{-1/2})$. They are bounded in absolute value by $\sqrt{ab}$. It follows by the mean value theorem and Jensen that $n\alpha_j=1+O_{\rm mom}(d^{-1/2})$ and that $n\alpha_j$ is bounded above and away from zero. Also $n\|\alpha\|_2^2=1+n^{-1}\sum_j(n\alpha_j-1)^2=1+O_{\rm mom}(d^{-1})$. Consequently $p\omega_l=1+O_{\rm mom}(d^{-1})$, uniformly in $l$.

Since $t_j=r+2T_j$ we have $t=r+2\bar T+O_{\rm mom}(d^{-1})$. Inserting the weight estimates into $V_\alpha$ gives

$$
V_\alpha=\frac4n\sum_j(T_j-\bar T)^2+O_{\rm mom}(d^{-3/2}), \qquad {\mathbb E} V_\alpha=4h_n ab/d+O(d^{-3/2}).
$$

In particular ${\mathbb E}(1+dV_\alpha)$ is bounded. For the other coefficient, the diagonal entries of $G$ are $r+O_{\rm mom}(d^{-1/2})$, and off the diagonal $G_{jk}=a+O_{\rm mom}(d^{-1/2})$. The derivative bounds on $\Psi$ on compact intervals and the deterministic estimates $|W_{jj}|\le C_0/n$, $|W_{jk}|\le C_0/n^2$ for $j\ne k$ allow the corresponding replacements, as well as $t\mapsto r$, at total cost $O_{\rm mom}(d^{-1/2})$. Since $W{\mathbf1}=0$ and

$$
{\operatorname{tr}} W=1-2\sum_j\alpha_j^3/\|\alpha\|_2^2+\|\alpha\|_2^2 =h_n+O_{\rm mom}(d^{-1/2}),
$$

the term is $h_n(\Psi(r)-\Psi(a))+O_{\rm mom}(d^{-1/2})$. Hölder's inequality and the bound on $p\omega_l$ justify replacing the row weights by $1/p$ in the expected scaled comparison at cost $O(d^{-1})$. This proves <a class="xref" href="#eq-manykeys">(Y.24)</a> since $h_n\ge1/2$. Applying the same Gram and weight replacements to <a class="xref" href="#eq-conditionalfirst">(Y.22)</a> yields the asserted leading risk for independent lengths and hence, by <a class="xref" href="#eq-manykeys">(Y.24)</a>, for all length laws. Substitution gives the stated constants. The correction $2\beta ab$ explains the difference between the deterministic zero-spike intercept in <a class="xref" href="#eq-spike">(Y.23)</a> and the independent-sphere coefficient.

In the paired design under shared lengths, the sum of two signed vectors on distinct axes has independent uniform direction and length $\sqrt2 R_0$, hence law $N(0,2I_d)$. The corresponding edge moment in <a class="xref" href="#eq-exact">(2.4)</a> is exactly one. Each feature has one opposite partner with moment $e^{-t}$ and its own diagonal term $e^t$. This proves <a class="xref" href="#eq-axkernel">(Y.25)</a>. In particular the loss of sharing relative to the optimal leading constant of Theorem <a class="xref" href="#th-budget">2</a> is $t^2$ in $2d{\mathcal R}$ units.

</div>

The raw comparison <a class="xref" href="#eq-rowraw">(Y.2)</a> for simplex directions is entrywise and therefore unchanged for growing $p,n$. This completes the growing-size assertion in Theorem <a class="xref" href="#th-row">8</a>. The difference of the orthogonal and simplex leading constants is $b$, so Corollary <a class="xref" href="#cor-pmgeometry">28</a> also holds for growing counts. The length-dependent angular adjustment in Theorem <a class="xref" href="#th-rowgeneral">27</a> retains its fixed-size hypothesis. Fixed input norms imply $\alpha_j=O(1/n)$. We next allow one key to retain positive mass.

### Y.10. One distinguished key in a growing sequence {#app-mass}

Keep the unshifted inputs of Corollary <a class="xref" href="#cor-switch">30</a> with $2\le n\le d-1$, $n\to\infty$ and $0\le\tau\le1$. Only the first key has a nonzero logit when $\tau>0$. A simultaneous translation

$$
q'=q+L e_2,\qquad k'_j=k_j-L e_2
$$

preserves every $y_j$ and hence the joint distribution of all relative kernel estimates. The gap between the first logit and every other logit changes to $\tau+L\sqrt{1-\tau^2}$. For $0\le\tau<1$ choose

<span class="eq-target" id="eq-translation"></span>

$$
L=\frac{\log((n-1)w/(1-w))-\tau}{\sqrt{1-\tau^2}}, \qquad 0<w<1.\tag{Y.26}
$$

This gives the same attention vector $(w,(1-w)/(n-1),\ldots,(1-w)/(n-1))$ for every such $\tau$. All sums have norm at most two. For fixed $w$ and $\tau$ the individual norms grow like $\log n$. The large common shift cancels in the exact softmax and in the relative kernel. This is a controlled input family with strong cancellation between queries and keys.

<section id="cor-mass" class="paper-result">

<strong>Corollary 32</strong> (Dilution and a key of fixed mass). Use a Haar simplex with $m=d$. Write $S_d=\mathcal A_0-\mathcal A_{\rm PM}$ and $D=C+2$. For unshifted inputs and fixed $\tau>0$,

<span class="eq-target" id="eq-dilute"></span>

$$
d^2 S_d=D-2\tau^2 e^{2\tau}d/n+o(1+d/n).\tag{Y.27}
$$

Thus if $n/d\to\kappa$, sharing eventually helps for $\kappa>2\tau^2e^{2\tau}/D$ and hurts for $\kappa$ below this value.

For the translated inputs in <a class="xref" href="#eq-translation">(Y.26)</a> with fixed $w\in(0,1)$, we have

<span class="eq-target" id="eq-fixedmass"></span><span class="eq-target" id="eq-localmass"></span>

$$
\begin{aligned} \frac{d S_d}{(1-w)^2}&\longrightarrow-2\tau^2 &&\text{for fixed }0<\tau<1,&\qquad\text{(Y.28)}\\ \frac{d^2 S_d}{(1-w)^2}&\longrightarrow D-2c^2 &&\text{for }\tau=c/\sqrt d,\quad c\ge0\text{ fixed}.&\qquad\text{(Y.29)} \end{aligned}
$$

The local threshold is $\sqrt{D/2}$, independent of the fixed mass. At the two thresholds the signs require higher-order information.

</section>

<div class="paper-proof">

<em>Proof.</em> Let $v$ be the attention weight of key one, $v=e^\tau/(n-1+e^\tau)$ before translation or $v=w$ afterwards. Then $t=2+2v\tau$. Direct substitution gives

$$
U_\alpha=4\tau^2 v(1-v),\qquad V_\alpha=\frac{4\tau^2v^2(1-v)^2\,n/(n-1)}{v^2+(1-v)^2/(n-1)} .
$$

Without translation, $V_\alpha=4\tau^2e^{2\tau}/n+O(n^{-2})$ and $U_\alpha=O(1/n)$. The first row and column of $W$ have total absolute mass $O(1/n)$ by the bound in Theorem <a class="xref" href="#th-boundary">29</a>. Outside this row and column $G$ has diagonal two and off-diagonal one. Since $W{\mathbf1}=0$, ${\operatorname{tr}} W=1+O(1/n)$ and $t=2+O(1/n)$, we obtain $B_d=D+O(1/n)$ as in <a class="xref" href="#eq-spike">(Y.23)</a>. Equation <a class="xref" href="#eq-boundary">(Y.18)</a> proves <a class="xref" href="#eq-dilute">(Y.27)</a>.

After translation, $V_\alpha=4\tau^2(1-w)^2(1+O_w(1/n))$ and $U_\alpha=O_w(\tau^2)$. Boundedness of $B_d$ suffices for <a class="xref" href="#eq-fixedmass">(Y.28)</a>. For $\tau=c/\sqrt d$, $t=2+O(d^{-1/2})$ and the entire Gram matrix differs entrywise by $O(d^{-1/2})$ from the matrix with diagonal two and off-diagonal one. Hence $B_d=D{\operatorname{tr}} W+O(d^{-1/2})$. The trace formula in the proof of Corollary <a class="xref" href="#cor-long">31</a> gives ${\operatorname{tr}} W\to(1-w)^2$. Substitution proves <a class="xref" href="#eq-localmass">(Y.29)</a>.

</div>

## Z. Replaying and testing the normalization effect {#app-rowdata}

### Z.1. Protocol and the original negative result {#z-1-protocol-and-the-original-negative-result}

We retained the original trials of Appendix <a class="xref" href="#app-attention">W.1</a> as a separate sample. The script <code>row_test.py</code> replays all $512$ blocks at seed $436507+d$, including the random draws for methods omitted from the summary. It checks the original simplex, cyclic, interval and matched means against the archived tables. The unit of analysis is an entire independently sampled map and its inputs. All methods share the $48$ queries, $96$ keys and Haar frame within a trial. We then used fresh seeds $8392171+d$ for $4{,}096$ new trials per dimension, after exploratory comparisons on separate draws. We did not combine the exploratory data or replay with the fresh estimates.

For each map let $z_i$ be the independently drawn normalized lengths of the SimRF baseline. The shared rule uses $z_1$ for every feature. A two-group control uses $z_1$ on the first half and $z_2$ on the second half of the same simplex, giving $\rho_d=(d-2)/(2(d-1))$. Both groups are part of a single simplex. The cyclic baseline uses the original lengths. The interval, matched and fixed-$2$ rules share stratified lengths. All seven rules use $m=d$ equal-weight exponential features. The fixed-$2$ rule sets $(s,\lambda)=(2,0)$. The matched parameters are specified in Appendix <a class="xref" href="#app-newdata">X</a>.

<table>
<thead>
<tr><th scope="col"></th><th colspan="2" class="cell-c" scope="colgroup">Replay, matched {{< tex-cell `-` >}} simplex</th><th colspan="2" class="cell-c" scope="colgroup">Fresh, matched {{< tex-cell `-` >}} simplex</th><th scope="col">Fresh, shared {{< tex-cell `-` >}} cyclic</th></tr>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Difference {{< tex-cell `\pm` >}} SE</th><th scope="col">Adj. {{< tex-cell `p` >}}</th><th scope="col">Difference {{< tex-cell `\pm` >}} SE</th><th scope="col">Adj. {{< tex-cell `p` >}}</th><th scope="col">Difference {{< tex-cell `\pm` >}} SE</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>{{< tex-cell `3.685\pm1.671` >}}</td><td>0.112</td><td>{{< tex-cell `2.537\pm0.645` >}}</td><td>{{< tex-cell `<0.001` >}}</td><td>{{< tex-cell `-25.003\pm0.794` >}}</td></tr>
<tr><td>64</td><td>{{< tex-cell `0.680\pm0.881` >}}</td><td>1.000</td><td>{{< tex-cell `-0.388\pm0.210` >}}</td><td>0.258</td><td>{{< tex-cell `-8.302\pm0.311` >}}</td></tr>
<tr><td>128</td><td>{{< tex-cell `0.229\pm0.163` >}}</td><td>0.635</td><td>{{< tex-cell `-0.139\pm0.065` >}}</td><td>0.128</td><td>{{< tex-cell `-2.225\pm0.121` >}}</td></tr>
<tr><td>256</td><td>{{< tex-cell `-0.074\pm0.050` >}}</td><td>0.542</td><td>{{< tex-cell `-0.064\pm0.018` >}}</td><td>0.002</td><td>{{< tex-cell `-0.735\pm0.042` >}}</td></tr>
</tbody>
</table>

All differences above are for normalized error times $10^3$. A positive value favors the second method. We use two-sided paired $t$ approximations and multiply each $p$-value by four, capped at one, within a given comparison, endpoint and sample. These are separate families, without a simultaneous guarantee across exploratory contrasts. The intervals in Table <a class="xref" href="#tab-row">2</a> are unadjusted and pointwise. The fresh shared versus independent comparison remains significant at every dimension after the same four-way adjustment. For matching, only the disadvantage at 32 and the advantage at 256 clear the adjusted 5% threshold in the fresh data. The original three positive signs do not establish a systematic disadvantage.

<figure id="fig-roweffect" class="paper-figure-float">

<a class="chart-link" href="/images/posts/geometric-couplings/row_effect.svg"><img loading="lazy" decoding="async" width="4673" height="1778" src="/images/posts/geometric-couplings/row_effect.svg" alt="Changes in kernel and attention loss when all simplex directions share one radius."></a>

<figcaption>

<em>Figure 6.</em> (a) Sharing a radius versus independent radii. Error differences are scaled by the observed SimRF mean for that endpoint. Bars show twice the paired standard error of the difference divided by the same mean. (b) The scaled mixed derivative for unit inputs. The dashed line is the limit in <a class="xref" href="#eq-rowmain">(7.3)</a>. Bars show two standard errors.

</figcaption>

</figure>

### Z.2. Identifying the ranking reversal {#z-2-identifying-the-ranking-reversal}

For each trial, record the raw entrywise relative error, then the weighted, centered and fully normalized losses

$$
\frac{\|A\odot\epsilon\|_F^2}{\|A\|_F^2},\qquad \frac{\|A\odot(\epsilon-\bar\epsilon)\|_F^2}{\|A\|_F^2},\qquad \frac{\|\widehat A-A\|_F^2}{\|A\|_F^2},
$$

with row means broadcast along keys. The middle expression keeps the exact numerator of <a class="xref" href="#eq-rowexact">(7.1)</a>. The last step restores the random denominator. All columns use the same underlying matrices. The order of these algebraic steps matters for interpretation.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th class="cell-l" scope="col">Method</th><th scope="col">Kernel</th><th scope="col">Weighted</th><th scope="col">Centered</th><th scope="col">Normalized</th></tr>
</thead>
<tbody>
<tr><td>32</td><td class="cell-l">SimRF</td><td>113.605</td><td>138.720</td><td>113.254</td><td>75.856</td></tr>
<tr><td></td><td class="cell-l">Matched</td><td>103.425</td><td>125.898</td><td>107.823</td><td>78.393</td></tr>
<tr><td></td><td class="cell-l">Two groups</td><td>133.920</td><td>160.058</td><td>104.952</td><td>62.039</td></tr>
<tr><td></td><td class="cell-l">Shared</td><td>157.252</td><td>186.547</td><td>100.346</td><td>51.004</td></tr>
</tbody>
<tbody>
<tr><td>64</td><td class="cell-l">SimRF</td><td>46.491</td><td>51.560</td><td>43.930</td><td>37.004</td></tr>
<tr><td></td><td class="cell-l">Matched</td><td>43.471</td><td>48.182</td><td>42.302</td><td>36.616</td></tr>
<tr><td></td><td class="cell-l">Two groups</td><td>57.876</td><td>63.478</td><td>41.070</td><td>31.994</td></tr>
<tr><td></td><td class="cell-l">Shared</td><td>71.495</td><td>77.986</td><td>40.294</td><td>28.617</td></tr>
</tbody>
<tbody>
<tr><td>128</td><td class="cell-l">SimRF</td><td>21.010</td><td>22.197</td><td>19.370</td><td>17.879</td></tr>
<tr><td></td><td class="cell-l">Matched</td><td>20.388</td><td>21.534</td><td>19.109</td><td>17.740</td></tr>
<tr><td></td><td class="cell-l">Two groups</td><td>28.501</td><td>29.908</td><td>19.243</td><td>16.751</td></tr>
<tr><td></td><td class="cell-l">Shared</td><td>36.512</td><td>38.186</td><td>19.055</td><td>15.607</td></tr>
</tbody>
<tbody>
<tr><td>256</td><td class="cell-l">SimRF</td><td>9.884</td><td>10.158</td><td>8.994</td><td>8.672</td></tr>
<tr><td></td><td class="cell-l">Matched</td><td>9.705</td><td>9.976</td><td>8.915</td><td>8.608</td></tr>
<tr><td></td><td class="cell-l">Two groups</td><td>13.568</td><td>13.896</td><td>8.856</td><td>8.299</td></tr>
<tr><td></td><td class="cell-l">Shared</td><td>17.269</td><td>17.652</td><td>8.678</td><td>7.922</td></tr>
</tbody>
</table>

All entries are fresh means times $10^3$. At $d=32$ the matched rule improves on SimRF through the centered column, then loses in the normalized column. Shared radii already help in the centered column. The two-group control has intermediate normalized error at every dimension. The raw and normalized comparisons have opposite signs for the shared rule at all four dimensions.

<strong>Paired denominator check.</strong> Let $\Delta_{\rm c}$ and $\Delta_{\rm n}$ be the per-trial differences from SimRF in the centered and normalized columns. For the fresh $d=32$ trials the mean of $\Delta_{\rm n}-\Delta_{\rm c}$ is $0.007968$ for matching and $-0.011944$ for sharing in unscaled units. The script <code>row_diagnostic.py</code> resamples the 4,096 whole paired trials with replacement 8,192 times at seed 578264. The pointwise 95% percentile intervals are $[0.002048,0.015040]$ and $[-0.021437,-0.002217]$, respectively. For matching, the centered difference has interval $[-0.013131,0.001159]$ and the normalized difference has interval $[0.001272,0.003816]$. This diagnostic was selected after observing the reversal. It locates the change in the sample ranking, without assigning a separate causal effect to the denominator.

### Z.3. Independent checks of the expansion {#z-3-independent-checks-of-the-expansion}

The script <code>row_hessian.py</code> evaluates the mixed derivative directly, without sampling radii. For one query and eight keys, denote ordinary sum normalization by $P=H/\sum_j H_j$, $f=\sum_j V_j/\sum_j H_j$ and $D=V/\sum_j H_j-fP$. Then

$$
\tfrac12 D^2 L[V,V]=(\|D\|_2^2-2f\langle D,P-A\rangle)/\|A\|_2^2.
$$

The program averages $-m/(4h_n)$ times the derivative difference inside <a class="xref" href="#eq-rowmixed">(Y.8)</a>, checking the common derivative against central differences at $d=64$. A second script, <code>row_tilt.py</code>, uses four queries and 24 keys, independent radii, $m=d$, and compares two tilts directly with the simplex at the same lengths, with $\lambda=0$. Isotropy lets both programs use fixed frame coordinates. The columns report means and one standard error. The last two are the scaled savings on the left of <a class="xref" href="#eq-rowtilt">(Y.4)</a>.

<table>
<thead>
<tr><th scope="col"></th><th colspan="3" class="cell-c" scope="colgroup">Mixed derivative, {{< tex-cell `(a,b,\gamma)` >}}</th><th colspan="2" class="cell-c" scope="colgroup">Direct tilt, {{< tex-cell `(1,1,1)` >}}</th></tr>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">{{< tex-cell `(1,1,1)` >}}</th><th scope="col">{{< tex-cell `(1/4,1/2,1/2)` >}}</th><th scope="col">{{< tex-cell `(0,1,1)` >}}</th><th scope="col">{{< tex-cell `s=0` >}}</th><th scope="col">{{< tex-cell `s=2` >}}</th></tr>
</thead>
<tbody>
<tr><td>64</td><td>{{< tex-cell `23.481\pm0.165` >}}</td><td>{{< tex-cell `1.565\pm0.007` >}}</td><td>{{< tex-cell `4.668\pm0.017` >}}</td><td>{{< tex-cell `1.402\pm0.048` >}}</td><td>{{< tex-cell `1.197\pm0.130` >}}</td></tr>
<tr><td>256</td><td>{{< tex-cell `37.881\pm0.297` >}}</td><td>{{< tex-cell `1.835\pm0.006` >}}</td><td>{{< tex-cell `5.450\pm0.015` >}}</td><td>{{< tex-cell `2.136\pm0.055` >}}</td><td>{{< tex-cell `3.568\pm0.160` >}}</td></tr>
<tr><td>1024</td><td>{{< tex-cell `46.630\pm0.436` >}}</td><td>{{< tex-cell `1.906\pm0.005` >}}</td><td>{{< tex-cell `5.690\pm0.013` >}}</td><td>{{< tex-cell `2.375\pm0.100` >}}</td><td>{{< tex-cell `4.198\pm0.300` >}}</td></tr>
<tr><td>4096</td><td>{{< tex-cell `49.311\pm0.433` >}}</td><td>{{< tex-cell `1.940\pm0.005` >}}</td><td>{{< tex-cell `5.775\pm0.011` >}}</td><td>{{< tex-cell `2.436\pm0.255` >}}</td><td>{{< tex-cell `4.303\pm0.765` >}}</td></tr>
<tr><td>Limit</td><td>51.081</td><td>1.947</td><td>5.796</td><td>2.500</td><td>4.500</td></tr>
</tbody>
</table>

At increasing dimensions, the derivative check uses $16{,}384$, $16{,}384$, $8{,}192$ and $4{,}096$ trials per setting. The direct tilt check uses $16{,}384$, $12{,}288$, $8{,}192$ and $4{,}096$. The corresponding CSVs include each seed. Convergence of the mixed derivative can be slow. The asymptotic formula alone is not a finite-dimensional uncertainty bound.

### Z.4. Holding the shared radius fixed across geometries {#app-pmcontrol}

We compare the orthogonal PM baseline of <a href="#bib-pnc" class="cite">Reid et al. (2025, App. B.3)</a> with the shared-radius simplex in the input model of Theorem <a class="xref" href="#th-row">8</a>. We use a separate sample for this comparison, with seeds $6134207+d$. Each of the $4{,}096$ independent trials per dimension draws $p=48$ queries and $n=96$ keys independently on the unit sphere and $m=d$ independent $\chi_d$ radii. Both PM designs use the first of these radii on all rows. The two independent-radius controls use the full vector of draws. We use the same inputs and frame for all four estimates.

By rotational invariance we fix the frame and use the orthogonal directions $e_i$ and simplex directions $\sqrt{d/(d-1)}(e_i-{\mathbf1}/d)$. The random orientation is thus integrated out by sampling the inputs. Each observation is the relative squared Frobenius error of a whole normalized attention matrix. We average these observations before taking ratios. For the trial differences $D_j^{\rm PM}$, a pointwise interval is $\bar D^{\rm PM}\pm t_{4095,0.975}\,\mathrm{sd}(D_j^{\rm PM})/\sqrt{4096}$, using the sample standard deviation. We keep this sample separate from the trials in Table <a class="xref" href="#tab-row">2</a> and the replay analysis above.

<figure id="tab-pmcontrol" class="paper-table-float">

<figcaption>

<em>Table 6.</em> Normalized attention error for the four combinations of geometry and radius law. Means, the difference $\Delta_{\rm PM}$ (simplex minus orthogonal under PM) and its pointwise paired 95% $t$ interval are in units of $10^{-3}$. The reduction uses orthogonal PM as denominator. The last column estimates the left side of <a class="xref" href="#eq-pmgap">(Y.14)</a> with the unscaled difference.

</figcaption>

<table>
<thead>
<tr><th scope="col"></th><th colspan="2" class="cell-c" scope="colgroup">Orthogonal</th><th colspan="2" class="cell-c" scope="colgroup">Simplex</th><th colspan="4" class="cell-c" scope="colgroup">Change of directions under PM</th></tr>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Indep.</th><th scope="col">PM</th><th scope="col">Indep.</th><th scope="col">PM</th><th scope="col">{{< tex-cell `\Delta_{\rm PM}` >}}</th><th scope="col">95% interval</th><th scope="col">Reduction</th><th scope="col">{{< tex-cell `-d\Delta_{\rm PM}/h_n` >}}</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>101.627</td><td>76.708</td><td>76.413</td><td>51.548</td><td>{{< tex-cell `-25.159` >}}</td><td>{{< tex-cell `[-25.436,-24.883]` >}}</td><td>32.80%</td><td>0.8136</td></tr>
<tr><td>64</td><td>51.220</td><td>42.378</td><td>37.291</td><td>28.526</td><td>{{< tex-cell `-13.852` >}}</td><td>{{< tex-cell `[-13.973,-13.731]` >}}</td><td>32.69%</td><td>0.8959</td></tr>
<tr><td>128</td><td>25.151</td><td>22.714</td><td>17.876</td><td>15.468</td><td>{{< tex-cell `-7.246` >}}</td><td>{{< tex-cell `[-7.302,-7.190]` >}}</td><td>31.90%</td><td>0.9372</td></tr>
<tr><td>256</td><td>12.507</td><td>11.769</td><td>8.746</td><td>8.031</td><td>{{< tex-cell `-3.739` >}}</td><td>{{< tex-cell `[-3.763,-3.714]` >}}</td><td>31.77%</td><td>0.9672</td></tr>
</tbody>
<tbody>
<tr><td>Limit</td><td colspan="6">Corollary <a class="xref" href="#cor-pmgeometry">28</a> with {{< tex-cell `a=b=\gamma=1` >}}</td><td>31.54%</td><td>1.0000</td></tr>
</tbody>
</table>

</figure>

At $d=256$, changing the geometry at a shared radius reduces the empirical risk by $31.77\%$. On a fixed simplex, changing the radius law reduces it by $8.18\%$ in this sample. These percentages have different denominators. The first compares the leading constants in Corollary <a class="xref" href="#cor-pmgeometry">28</a>. The second estimates a relative effect that tends to zero by Theorem <a class="xref" href="#th-row">8</a> and <a class="xref" href="#eq-rowlead">(Y.11)</a>. The script <code>pm_control.py</code> produces <code>pm_control.csv</code>, including the corresponding kernel errors. Figure <a class="xref" href="#fig-pmcontrol">7</a> shows how the two effects separate with dimension.

<figure id="fig-pmcontrol" class="paper-figure-float">

<a class="chart-link" href="/images/posts/geometric-couplings/pm_effect.svg"><img loading="lazy" decoding="async" width="4673" height="1706" src="/images/posts/geometric-couplings/pm_effect.svg" alt="Relative and scaled attention improvements from changing directions or lengths."></a>

<figcaption>

<em>Figure 7.</em> Two changes that lead to the same shared-radius simplex. Blue circles start from orthogonal PM. Red squares start from independent radii on the simplex. (a) Relative reduction in normalized error from each baseline. (b) Absolute reduction times $d/h_n$. Dashed lines give the limits for the change of directions in Corollary <a class="xref" href="#cor-pmgeometry">28</a>. Both limits for the change of lengths are zero. Bars are pointwise 95% intervals and can be smaller than the markers.

</figcaption>

</figure>

For baseline and shared-simplex losses $X_j,Y_j$ on trial $j$, let $v=\bar Y/\bar X$. Panel (a) plots $100(1-v)$, with paired delta-method standard error $100\,\mathrm{sd}(Y_j-vX_j)/(\bar X\sqrt{4096})$. Panel (b) uses the paired standard error of $X_j-Y_j$ multiplied by $d/h_n$. Both use the same $t$ critical value as Table <a class="xref" href="#tab-pmcontrol">6</a>.

### Z.5. Fixed inputs and local changes of a single logit {#app-databoundary}

We chose these controls after exploratory simulations. The samples below use new seeds and are separate from the experiments above. All results in this subsection use $m=d$ and compare the same Haar simplex with independent lengths and with the first length shared across all directions. A replicate consists of the entire random map. With two keys, the relative loss is $2(\widehat\alpha_1-\alpha_1)^2/(\alpha_1^2+\alpha_2^2)$. We represent the two input sums in their span and apply the first two columns of a Haar rotation. Thus for input sums of higher ambient dimension it suffices to reproduce their two-by-two Gram matrix. The script <code>boundary.py</code> writes <code>boundary.csv</code> and <code>spike.csv</code>. Figure <a class="xref" href="#fig-boundary">8</a> shows both comparisons. Confidence intervals are pointwise paired $t$ approximations.

<strong>Fixed configurations.</strong> Use $q=e_1$. The first two settings in Corollary <a class="xref" href="#cor-switch">30</a> hold the attention weights fixed. A third setting uses $(k_1,k_2)=(e_2,\sqrt3 e_2)$ and produces uniform attention with unequal scales. We include the exact norm correction in every exponential. For each dimension we draw $32{,}768$ independent maps at seed $9200451+d$, sharing the underlying frame and lengths across the three configurations. Table <a class="xref" href="#tab-fixedkeys">7</a> shows the smallest dimension. The relative changes from sharing at $d=512$ are $+6.24\%,-4.12\%,+11.07\%$ in table order. At $d=2048$ they are $+5.69\%,-2.20\%,+8.93\%$. Equal entropy alone cannot determine the sign.

<figure id="tab-fixedkeys" class="paper-table-float">

<figcaption>

<em>Table 7.</em> Fixed inputs at $d=128$. Means, differences (shared minus independent) and their 95% intervals are in units of $10^{-3}$. Positive changes indicate that sharing increased the error.

</figcaption>

<table>
<thead>
<tr><th class="cell-c" scope="col">Logits</th><th class="cell-c" scope="col">Scales</th><th scope="col">Independent</th><th scope="col">Shared</th><th scope="col">Difference</th><th scope="col">95% interval</th><th scope="col">Change</th></tr>
</thead>
<tbody>
<tr><td class="cell-c">{{< tex-cell `(1,0)` >}}</td><td class="cell-c">{{< tex-cell `(4,2)` >}}</td><td>10.569</td><td>10.978</td><td>{{< tex-cell `0.409` >}}</td><td>{{< tex-cell `[0.292,0.526]` >}}</td><td>{{< tex-cell `+3.87\%` >}}</td></tr>
<tr><td class="cell-c">{{< tex-cell `(1,0)` >}}</td><td class="cell-c">{{< tex-cell `(4,4)` >}}</td><td>22.000</td><td>19.572</td><td>{{< tex-cell `-2.428` >}}</td><td>{{< tex-cell `[-2.747,-2.108]` >}}</td><td>{{< tex-cell `-11.04\%` >}}</td></tr>
<tr><td class="cell-c">{{< tex-cell `(0,0)` >}}</td><td class="cell-c">{{< tex-cell `(2,4)` >}}</td><td>11.883</td><td>13.502</td><td>{{< tex-cell `1.619` >}}</td><td>{{< tex-cell `[1.422,1.817]` >}}</td><td>{{< tex-cell `+13.63\%` >}}</td></tr>
</tbody>
</table>

</figure>

<strong>Local alternatives.</strong> For <a class="xref" href="#eq-spike">(Y.23)</a> use $n=2$ and $c=0,5,c_*,10$, where $c_*=\sqrt{C+2}=7.28566\ldots$. The two sums have squared lengths $2+2\tau,2$ and inner product $1+\tau$. At $d=256,1024,4096,16384$ we use $16{,}384$, $8{,}192$, $8{,}192$, $4{,}096$ independent trials, respectively, with seeds $6720109+d$. We reuse the underlying two frame coordinates and radii across values of $c$.

<figure id="fig-boundary" class="paper-figure-float">

<a class="chart-link" href="/images/posts/geometric-couplings/boundary.svg"><img loading="lazy" decoding="async" width="4702" height="1886" src="/images/posts/geometric-couplings/boundary.svg" alt="The sign of the saving from sharing depends on the squared scales and on the local spike."></a>

<figcaption>

<em>Figure 8.</em> Normalized error with independent radii minus that with a shared radius. Positive values favor sharing. (a) Fixed inputs labeled by $(t_1,t_2)$, with saving multiplied by $d$. (b) The local spike $\tau=c/\sqrt d$, with saving multiplied by $d^2/h_2=2d^2$. Bars show pointwise 95% paired intervals. Panel (b) uses the mean-zero control below.

</figcaption>

</figure>

<strong>Reducing uncertainty in a small difference.</strong> With the notation of <a class="xref" href="#eq-rowconditional">(Y.16)</a>, let $H_0$ and $H_{\rm PM}$ be relative kernel vectors at independent and shared radii, and $H$ the vector with $z_i=1$. To estimate the saving we use

$$
L_\alpha(H_0)-L_\alpha(H_{\rm PM})-DL_\alpha(H)[H_0-H_{\rm PM}].
$$

Given the frame, ${\mathbb E}[H_0-H_{\rm PM}]=0$ by the individual radial marginals, so the last term has zero conditional expectation. We evaluate both nonlinear losses without truncation. The CSV also includes the direct paired estimate, its standard error and the mixed-derivative diagnostic $-d\,{\mathbb E}[Q(B_*)-d^{-2}\sum_iQ(B_i)]$ estimated on the same frames, appropriate for $h_2=1/2$. At $d=16384$ the estimated scaled savings with the control are $56.76\pm4.25$, $36.13\pm4.39$, $10.37\pm4.58$ and $-33.37\pm5.02$ in order of increasing $c$ (one standard error). The respective limits are $53.08,28.08,0,-46.92$. A positive finite-dimensional estimate at $c_*$ illustrates why <a class="xref" href="#eq-spike">(Y.23)</a> alone cannot locate a finite-dimensional switch.

### Z.6. Sharing across antipodal axes {#app-dataaxes}

We test the two objectives of Corollary <a class="xref" href="#cor-long">31</a> using $48$ queries and $96$ keys on independent unit spheres. We draw $2{,}048$ fresh trials per dimension at seed $3191411+d$. The controls include a signed simplex with and without sharing, and two independent simplex blocks. The first frame and the $d$ underlying radii are common to all methods. The PM variants repeat the first radius across all $2d$ features. Within each antipodal pair both signs always have equal length. The second independent block receives a new Haar frame and new radii. The estimates in Table <a class="xref" href="#tab-axpm">8</a> use only this sample, separately from Table <a class="xref" href="#tab-over">5</a>.

<figure id="tab-axpm" class="paper-table-float">

<figcaption>

<em>Table 8.</em> Normalized error at $m=2d$, times $10^3$. Stacking uses two independent simplex blocks. The signed designs use independent lengths across axes or a single shared length (PM). The last two columns compare PM with independent lengths on orthogonal axes. The interval is for PM minus independent, in the same units as the means.

</figcaption>

<table>
<thead>
<tr><th scope="col"></th><th scope="col"></th><th colspan="2" class="cell-c" scope="colgroup">Signed simplex</th><th colspan="2" class="cell-c" scope="colgroup">Signed orthogonal</th><th colspan="2" class="cell-c" scope="colgroup">Sharing on orthogonal axes</th></tr>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Stacking</th><th scope="col">Indep.</th><th scope="col">PM</th><th scope="col">Indep.</th><th scope="col">PM</th><th scope="col">95% interval</th><th scope="col">Reduction</th></tr>
</thead>
<tbody>
<tr><td>32</td><td>43.582</td><td>34.946</td><td>19.373</td><td>33.619</td><td>18.180</td><td>{{< tex-cell `[-16.475,-14.403]` >}}</td><td>45.92%</td></tr>
<tr><td>64</td><td>19.811</td><td>14.764</td><td>10.139</td><td>14.456</td><td>9.822</td><td>{{< tex-cell `[-5.004,-4.263]` >}}</td><td>32.05%</td></tr>
<tr><td>128</td><td>9.268</td><td>6.656</td><td>5.409</td><td>6.571</td><td>5.329</td><td>{{< tex-cell `[-1.381,-1.104]` >}}</td><td>18.91%</td></tr>
<tr><td>256</td><td>4.432</td><td>3.049</td><td>2.679</td><td>3.026</td><td>2.660</td><td>{{< tex-cell `[-0.414,-0.319]` >}}</td><td>12.11%</td></tr>
</tbody>
</table>

</figure>

Signed orthogonal PM and signed simplex PM have similar errors compared with stacking. At $d=256$, signed orthogonal PM reduced normalized error by $0.74\%$ against signed simplex PM and $39.99\%$ against stacking. On the orthogonal axes, sharing raised the mean entrywise relative kernel error from $0.003290$ to $0.011034$. These kernel numbers average over the random input scale. Equation <a class="xref" href="#eq-axkernel">(Y.25)</a> describes the conditional kernel comparison at fixed scale.

### Z.7. Checking three radial coefficients {#app-threechecks}

For an independent numerical check of Corollary <a class="xref" href="#cor-long">31</a>, we take one uniform unit query and eight independent uniform unit keys. We use $M=d$ length variables in each geometry. The orthogonal and simplex designs use $d$ features. The signed design uses $2d$ features. We evaluate the quantity

$$
-\frac{d}{2h_8}\left[Q(B_*)-\frac{1}{d^2}\sum_i Q(B_i)\right]
$$

from <a class="xref" href="#eq-conditionalmixed">(Y.20)</a> at unit normalized lengths. The script <code>axis_hessian.py</code> uses the kernel matrix itself. Multiplying both $H$ and each perturbation by the exact kernel entrywise converts relative derivatives to these coordinates by the chain rule. In the paired case it differentiates $\cosh(z X)$ to obtain $X\sinh(z X)$. We check the common-direction derivative by central differences at $d=64$. The seed is $1142018+d$. The three estimates use the same inputs per trial. Each entry is the mean plus or minus one standard error.

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">Trials</th><th scope="col">Simplex</th><th scope="col">Orthogonal</th><th scope="col">Paired axes</th></tr>
</thead>
<tbody>
<tr><td>64</td><td>8192</td><td>{{< tex-cell `23.691\pm0.240` >}}</td><td>{{< tex-cell `24.074\pm0.237` >}}</td><td>{{< tex-cell `13.377\pm0.150` >}}</td></tr>
<tr><td>256</td><td>8192</td><td>{{< tex-cell `37.951\pm0.432` >}}</td><td>{{< tex-cell `39.128\pm0.440` >}}</td><td>{{< tex-cell `19.374\pm0.232` >}}</td></tr>
<tr><td>1024</td><td>4096</td><td>{{< tex-cell `45.785\pm0.570` >}}</td><td>{{< tex-cell `47.056\pm0.565` >}}</td><td>{{< tex-cell `22.037\pm0.257` >}}</td></tr>
<tr><td>4096</td><td>4096</td><td>{{< tex-cell `49.954\pm0.491` >}}</td><td>{{< tex-cell `51.307\pm0.483` >}}</td><td>{{< tex-cell `23.154\pm0.179` >}}</td></tr>
</tbody>
<tbody>
<tr><td>Limit</td><td></td><td>{{< tex-cell `51.081` >}}</td><td>{{< tex-cell `52.581` >}}</td><td>{{< tex-cell `23.752` >}}</td></tr>
</tbody>
</table>

The limits compare radial laws <em>within</em> each geometry. They cannot rank the three designs by total error. The leading constants differ across the columns, and the paired coefficient scales the loss difference by $d^2$ even though it uses $2d$ features.

### Z.8. One key with 95 percent of the attention mass {#app-datamass}

In Corollary <a class="xref" href="#cor-mass">32</a>, take $w=0.95$, $n=\sqrt d$ and $\tau\in\{0,0.4,0.8\}$. The corresponding gaps in squared scale are $0,0.8,1.6$. In each dimension all three problems have exactly the same attention vector. The translation keeps that vector fixed as we vary $\tau$. Individual query and key norms can be large, so we compute relative kernels before applying the exact weights. On the first batch we also check against the original exponential estimator with separate query and key norm corrections. All comparisons share one underlying Haar simplex and the same $d$ radii within a trial. As before, PM uses the first radius for every feature. The script <code>concentrated.py</code> uses seed $8716323+d$ and $8{,}192$, $8{,}192$ and $4{,}096$ maps, respectively.

<figure id="tab-mass" class="paper-table-float">

<figcaption>

<em>Table 9.</em> One key of fixed mass. Direct and controlled estimates of $10^6 S_d$ and pointwise 95% paired intervals for the controlled estimate. The last column divides the controlled saving by the mean error at independent lengths. Positive savings favor sharing.

</figcaption>

<table>
<thead>
<tr><th scope="col">{{< tex-cell `d` >}}</th><th scope="col">{{< tex-cell `n` >}}</th><th class="cell-c" scope="col">{{< tex-cell `\tau` >}}</th><th scope="col">Direct</th><th scope="col">Controlled</th><th scope="col">95% interval</th><th scope="col">Saving</th></tr>
</thead>
<tbody>
<tr><td>64</td><td>8</td><td class="cell-c">0.0</td><td>{{< tex-cell `20.798` >}}</td><td>{{< tex-cell `17.888` >}}</td><td>{{< tex-cell `[16.668,19.107]` >}}</td><td>{{< tex-cell `+19.36\%` >}}</td></tr>
<tr><td>64</td><td>8</td><td class="cell-c">0.4</td><td>{{< tex-cell `23.714` >}}</td><td>{{< tex-cell `18.139` >}}</td><td>{{< tex-cell `[16.663,19.615]` >}}</td><td>{{< tex-cell `+11.26\%` >}}</td></tr>
<tr><td>64</td><td>8</td><td class="cell-c">0.8</td><td>{{< tex-cell `1.482` >}}</td><td>{{< tex-cell `-3.439` >}}</td><td>{{< tex-cell `[-6.076,-0.802]` >}}</td><td>{{< tex-cell `-1.25\%` >}}</td></tr>
</tbody>
<tbody>
<tr><td>256</td><td>16</td><td class="cell-c">0.0</td><td>{{< tex-cell `1.655` >}}</td><td>{{< tex-cell `1.441` >}}</td><td>{{< tex-cell `[1.273,1.609]` >}}</td><td>{{< tex-cell `+6.84\%` >}}</td></tr>
<tr><td>256</td><td>16</td><td class="cell-c">0.4</td><td>{{< tex-cell `1.034` >}}</td><td>{{< tex-cell `0.472` >}}</td><td>{{< tex-cell `[0.201,0.742]` >}}</td><td>{{< tex-cell `+1.00\%` >}}</td></tr>
<tr><td>256</td><td>16</td><td class="cell-c">0.8</td><td>{{< tex-cell `-4.884` >}}</td><td>{{< tex-cell `-5.490` >}}</td><td>{{< tex-cell `[-6.052,-4.928]` >}}</td><td>{{< tex-cell `-5.86\%` >}}</td></tr>
</tbody>
<tbody>
<tr><td>1024</td><td>32</td><td class="cell-c">0.0</td><td>{{< tex-cell `0.078` >}}</td><td>{{< tex-cell `0.107` >}}</td><td>{{< tex-cell `[0.101,0.112]` >}}</td><td>{{< tex-cell `+2.08\%` >}}</td></tr>
<tr><td>1024</td><td>32</td><td class="cell-c">0.4</td><td>{{< tex-cell `-0.382` >}}</td><td>{{< tex-cell `-0.401` >}}</td><td>{{< tex-cell `[-0.438,-0.365]` >}}</td><td>{{< tex-cell `-2.82\%` >}}</td></tr>
<tr><td>1024</td><td>32</td><td class="cell-c">0.8</td><td>{{< tex-cell `-1.912` >}}</td><td>{{< tex-cell `-2.215` >}}</td><td>{{< tex-cell `[-2.353,-2.078]` >}}</td><td>{{< tex-cell `-6.74\%` >}}</td></tr>
</tbody>
</table>

</figure>

Table <a class="xref" href="#tab-mass">9</a> uses the mean-zero derivative control of Section <a class="xref" href="#app-databoundary">Z.5</a>. At $d=64$, $\tau=0.8$ the two estimates differ in sign. The direct estimate has standard error $2.624$ in table units. The controlled estimate has standard error $1.345$. At $d=1024$ they agree in sign in every case. For $\tau=0.4$ even the controlled estimate changes sign with dimension. The limit in <a class="xref" href="#eq-fixedmass">(Y.28)</a> gives the eventual sign, with no finite-dimensional guarantee. These inputs isolate changes in scale at fixed weights. They provide no evidence about the frequency of such cancellation in trained attention layers.
