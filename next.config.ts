import type { NextConfig } from "next";

// /work was renamed /projects (Dec 2026). Before that, the pre-redesign site had /projects/<slug> detail
// pages, which now point at the matching row on /projects.
const oldProjectSlugs: Record<string, string> = {
  "amazon-alexa-integration": "amazon-alexa-case-competition",
  "autonomous-rescue-bots": "rescue-robots-with-rt-x",
  "benchsci-ai-platform": "benchsci-case-competition",
  capsuledger: "capsuledger",
  "cibc-digital-banking": "cibc-case-competition",
  daylee: "daylee",
  "electricity-demand-forecasting": "electricity-demand-forecasting",
  eventchain: "eventchain",
  "internet-routing-optimization": "smart-networks",
  "meye-vote": "meye-vote",
  photonix: "photonix",
  "web3-twitter": "web3-twitter",
  "zk-snark-identity": "zk-snark-circuit",
};

const nextConfig: NextConfig = {
  // Video thumbnails on /projects
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" },
      { protocol: "https", hostname: "cdn.loom.com", pathname: "/sessions/thumbnails/**" },
    ],
  },
  async redirects() {
    return [
      { source: "/work", destination: "/projects", permanent: true },
      { source: "/work/:slug*", destination: "/projects/:slug*", permanent: true },
      { source: "/projects/ai-agents-healthcare", destination: "/projects/clinic-agents", permanent: true },
      ...Object.entries(oldProjectSlugs).map(([from, to]) => ({
        source: `/projects/${from}`,
        destination: `/projects#${to}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
