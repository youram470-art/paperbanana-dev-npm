const metadata = {
  name: "Paper Banana",
  domain: "paperbanana.dev",
  homepage: "https://paperbanana.dev",
  documentation: "https://paperbanana.dev/docs",
  packageName: "paperbanana-dev",
  repository: "https://github.com/youram470-art/paperbanana-dev-npm",
  localRepository: "/Users/mac/Documents/code/paperbanana",
  contentPath: "content",
  appPath: "src/app",
  focus: "AI academic drawing, research visuals, and paper-ready diagram generation workflows",
};

function hello() {
  return `hello from paperbanana.dev`;
}

function getSiteInfo() {
  return { ...metadata };
}

module.exports = {
  metadata,
  hello,
  getSiteInfo,
};
