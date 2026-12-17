/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Deployment mode for ncharacter.online is not confirmed yet.
  // The default output keeps both hosting options viable:
  // - Node/SSR hosting (and future server routes such as /api/llm) works as-is.
  // - Pure static hosting can be enabled by adding `output: 'export'`, which
  //   requires moving server-only features (the LLM proxy) to hosted functions.
};

export default nextConfig;
