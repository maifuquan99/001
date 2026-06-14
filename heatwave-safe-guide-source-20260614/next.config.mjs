/** @type {import('next').NextConfig} */
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const isGithubPagesBuild = process.env.GITHUB_PAGES === "true";
const isUserOrOrgSite = repositoryName.endsWith(".github.io");
const basePath = isGithubPagesBuild && repositoryName && !isUserOrOrgSite ? `/${repositoryName}` : "";

const nextConfig = {
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath
  },
  images: {
    unoptimized: isGithubPagesBuild
  },
  output: isGithubPagesBuild ? "export" : undefined,
  trailingSlash: isGithubPagesBuild
};

export default nextConfig;
