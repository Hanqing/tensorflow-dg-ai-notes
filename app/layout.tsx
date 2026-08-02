import { Provider } from '@/components/provider';
import './global.css';

export const metadata = {
  metadataBase: new URL('https://hanqing.github.io/tensorflow-dg-ai-notes'),
  title: {
    default: 'TensorFlow 源码拆解',
    template: '%s · TensorFlow 源码拆解',
  },
  description: '以 TensorFlow 2.22.0 源码为锚点，拆解张量、执行、自动微分、数据、分布式与部署链路。',
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
