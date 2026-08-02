import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  basePath: process.env.GITHUB_ACTIONS ? '/tensorflow-dg-ai-notes' : undefined,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
};

export default withMDX(config);
