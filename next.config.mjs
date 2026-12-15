import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // This PC has a stray package-lock.json in the home folder; pin the
  // workspace root to this project so Next does not get confused.
  outputFileTracingRoot: projectRoot,
};

export default nextConfig;
