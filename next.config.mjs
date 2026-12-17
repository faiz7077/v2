import createMDX from "@next/mdx";
import rehypePrism from "rehype-prism-plus";
import remarkToc from "remark-toc";
import rehypeSlug from "rehype-slug";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  // faizanshaikhdev.vercel.app/resume shows the resume PDF (public/resume.pdf)
  async rewrites() {
    return [{ source: "/resume", destination: "/resume.pdf" }];
  },
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  options: {
    remarkPlugins: [
      [remarkToc, { tight: true, maxDepth: 3 }]
    ],
    rehypePlugins: [rehypePrism, rehypeSlug],
  },
});

export default withMDX(nextConfig);
