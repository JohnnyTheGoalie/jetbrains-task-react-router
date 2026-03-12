import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  ssr: {
    noExternal: [/^@jetbrains\/kotlin-web-site-ui/, /^@rescui\//],
    optimizeDeps: {
      include: [
        "@jetbrains/kotlin-web-site-ui/dist/header.js",
        "@jetbrains/kotlin-web-site-ui/dist/footer.js",
      ],
      exclude: ["react", "react-dom"],
      esbuildOptions: {
        external: ["react", "react-dom"],
      },
    },
  },
});
