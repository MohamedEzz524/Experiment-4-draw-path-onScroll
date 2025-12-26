import { defineConfig } from "vite";

// Update this to match your GitHub repository name
// If your repo is "draw-path-onScroll", keep it as "/draw-path-onScroll/"
// If your repo is "username.github.io", use "/"
const repoName = "Experiment-4-draw-path-onScroll";

export default defineConfig({
  base: `/${repoName}/`,
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
