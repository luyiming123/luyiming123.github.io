---
title: "[Paper Notes] Attention Is All You Need (Transformer)"
date: 2026-12-18
draft: false
summary: "精读 Transformer 原论文：分析自注意力机制如何替代循环与卷积结构，整理 Scaled Dot-Product Attention、Multi-Head Attention、位置编码与复杂度对比，并附带原文页码与关键词双向定位。"
tags: ["Paper Notes", "Deep Learning", "Transformer"]
categories: ["Paper Notes"]
ShowToc: true
paper:
  title: "Attention Is All You Need"
  authors: "Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin"
  venue: "NeurIPS"
  year: 2017
  arxiv: "https://arxiv.org/abs/1706.03762"
  pdf: "/papers/attention-is-all-you-need.pdf"
---

## 1. 核心动机：为什么放弃循环（RNN）与卷积（CNN）？

在 Transformer 之前，主流的序列建模与机器翻译（sequence transduction）架构长期由循环神经网络（RNN / LSTM / GRU）主导 [p.1](#p1 "dominant sequence transduction models")。这类模型的根本瓶颈在于**计算过程沿时间步严格串行**：

> "Recurrent models typically factor computation along the symbol positions of the input and output sequences. Aligning the positions to steps in computation time, they generate a sequence of hidden states $h_t$, as a function of the previous hidden state $h_{t-1}$ and the input for position $t$." [p.2](#p2 "Recurrent models typically factor computation")

这种按时间步展开的顺序依赖带来了两个直接问题：
1. **无法在单个样本内部并行**：序列长度越长，训练时的批处理（batching）与显存并行越受限。
2. **长程依赖的路径长度**：任意两个位置之间传递信号需要经过 $O(n)$ 步（CNN 需要 $O(\log_k n)$ 层），信息在长距离传递过程中容易衰减。

Transformer 的核心主张非常干脆——**完全抛弃循环与卷积，仅靠自注意力（Self-Attention）和逐位置前馈网络构建 Encoder–Decoder 架构** [p.3](#p3 "Figure 1: The Transformer - model architecture.")。

---

## 2. 模型核心结构

### 2.1 Encoder 与 Decoder 堆叠

论文将 Encoder 与 Decoder 各自堆叠 $N = 6$ 层，每个子层外部都包裹残差连接与层归一化（LayerNorm），即 $\mathrm{LayerNorm}(x + \mathrm{Sublayer}(x))$ [p.3](#p3 "3.1 Encoder and Decoder Stacks")。Decoder 中的自注意力额外加入掩码（masking），确保预测第 $i$ 个位置时只能依赖位置 $< i$ 的已知输出。

### 2.2 Scaled Dot-Product Attention

注意力机制本质上是将一个 Query 和一组 Key–Value 对映射到输出，输出是 Value 的加权和 [p.4](#p4 "3.2.1 Scaled Dot-Product Attention")：

$$\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{Q K^\top}{\sqrt{d_k}}\right) V$$

- **为什么除以 $\sqrt{d_k}$？** 当 $d_k$ 较大时，点积 $q \cdot k$ 的方差会按 $d_k$ 线性放大（若各分量均值为 0、方差为 1，则点积方差为 $d_k$），导致 $\mathrm{softmax}$ 进入梯度极小的饱和区。缩放因子 $1/\sqrt{d_k}$ 把方差拉回 1，使梯度稳定 [p.4](#p4 "divide each by")。

### 2.3 Multi-Head Attention

如果只做单头注意力，模型在同一位置只能对不同子空间的特征取平均；因此论文将 $Q, K, V$ 通过 $h = 8$ 组不同的线性投影映射到 $d_k = d_v = d_{\text{model}} / h = 64$ 维子空间并行计算，再拼接投影回原维度 [p.5](#p5 "Multi-head attention allows the model to jointly attend")：

$$\mathrm{MultiHead}(Q, K, V) = \mathrm{Concat}(\mathrm{head}_1, \dots, \mathrm{head}_h) W^O, \quad \mathrm{head}_i = \mathrm{Attention}(Q W_i^Q, K W_i^K, V W_i^V)$$

这样做的总计算代价与全维度的单头注意力相当，但允许模型同时关注来自不同表示子空间、不同位置的信息。

### 2.4 Positional Encoding（位置编码）

由于模型完全不包含循环和卷积，必须显式注入词元在序列中的绝对/相对位置信息。论文采用不同频率的正弦与余弦函数 [p.6](#p6 "3.5 Positional Encoding")：

$$PE_{(pos, 2i)} = \sin\!\left(\frac{pos}{10000^{2i/d_{\text{model}}}}\right), \qquad PE_{(pos, 2i+1)} = \cos\!\left(\frac{pos}{10000^{2i/d_{\text{model}}}}\right)$$

选择正余弦的一个重要直觉是：对任意固定偏移 $k$，$PE_{pos+k}$ 都可以表示为 $PE_{pos}$ 的线性函数，从而便于模型学习相对位置关系。

---

## 3. 复杂度对比与实验结果

### 3.1 为什么 Self-Attention 更适合长距离建模？

论文在 Table 1 中系统比较了 Self-Attention、RNN 与 CNN 的每层复杂度、顺序操作数和最大路径长度 [p.6](#p6 "Table 1: Maximum path lengths")：

- **最大路径长度**：Self-Attention 任意两位置之间只需 **$O(1)$** 步即可直接建立联系，而 Recurrent 为 $O(n)$、Convolutional 为 $O(\log_k n)$。
- **每层计算复杂度**：Self-Attention 为 $O(n^2 \cdot d)$，Recurrent 为 $O(n \cdot d^2)$。当序列长度 $n < d$（常见机器翻译句子长度远小于表征维度 $d = 512$）时，Self-Attention 反而比循环层更快。

### 3.2 WMT 2014 翻译基准

在 WMT 2014 英德（EN-DE）与英法（EN-FR）翻译任务上，Transformer 不仅刷新了当时的 BLEU 记录，而且训练浮点运算量（FLOPs）比此前基于 RNN/CNN 的集成模型低 1–2 个数量级 [p.8](#p8 "Table 2: The Transformer achieves better BLEU scores")。此外，Table 3 的消融实验也验证了多头数量 $h$、维度 $d_k$ 与 Dropout 对性能的敏感性 [p.9](#p9 "Table 3: Variations on the Transformer architecture.")。

---

## 4. 个人思考与延伸

- **二次复杂度 $O(n^2)$ 的伏笔**：论文第 7 页就已经意识到长序列下 $n^2$ 的代价，并提出了局部受限注意力（restricted self-attention）的思路，这也直接开启了后来 Longformer、FlashAttention 等长上下文优化路线。
- **阅读提示**：点击上方 `[Open Paper Split-View]` 或文中任意蓝色 `[p.N ↗]` 徽标即可展开右侧论文原文；在右侧翻看论文时，工具栏下方也会实时列出当前页关联的笔记段落，方便两边互相跳转对照。
