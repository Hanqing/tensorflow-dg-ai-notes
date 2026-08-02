import Link from 'next/link';
import { ArrowRight, Boxes, GitBranch, Layers3, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="tf-home">
      <section className="tf-hero">
        <div className="tf-eyebrow"><span className="tf-dot" /> 源码阅读计划 · TensorFlow 2.22.0</div>
        <h1>把一行 <span>tf.matmul</span>，追到设备上的最后一个 kernel。</h1>
        <p className="tf-lede">参考 dg-ai-notes 的拆解方式，从公开 API 反向追踪到 Python 胶水、Graph/Eager 运行时、C++ Executor、设备内核与部署格式。</p>
        <div className="tf-actions">
          <Link href="/docs" className="tf-primary">开始阅读 <ArrowRight size={17} /></Link>
          <a href="https://github.com/tensorflow/tensorflow" className="tf-secondary">查看 TensorFlow 源码 <GitBranch size={16} /></a>
        </div>
      </section>

      <section className="tf-route">
        <div className="tf-route-line" />
        <div className="tf-route-card"><span>01</span><strong>API</strong><small>tf.function / Keras</small></div>
        <div className="tf-route-card"><span>02</span><strong>IR</strong><small>Tensor / GraphDef / MLIR</small></div>
        <div className="tf-route-card"><span>03</span><strong>RUNTIME</strong><small>Context / Executor / Kernel</small></div>
        <div className="tf-route-card"><span>04</span><strong>DEVICE</strong><small>CPU / GPU / TPU / Lite</small></div>
      </section>

      <section className="tf-feature-grid">
        <article><Layers3 /><h2>12 个主线章节</h2><p>按调用链、数据结构和边界组织内容，不按目录机械罗列。</p></article>
        <article><Boxes /><h2>源码级锚点</h2><p>每个结论都给出模块、类、函数或注册宏，方便回到源码验证。</p></article>
        <article><Zap /><h2>可执行心智模型</h2><p>把 eager、graph、autodiff、input pipeline 和部署串成一条可追踪路径。</p></article>
      </section>

      <section className="tf-note"><span>阅读提示</span> 先读第 0 章建立地图，再按兴趣进入运行时、训练或部署分支；页面内的“源码锚点”是最短回查路径。</section>
    </main>
  );
}
