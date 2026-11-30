import { defineConfig, build as viteBuild } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { prerender } from "./scripts/prerender.mjs";

let isPrerendering = false;

function nexasoftPrerenderPlugin() {
  let isSsrBuild = false;

  return {
    name: "nexasoft-ssg-prerender",
    apply: "build",
    configResolved(config) {
      isSsrBuild = Boolean(config.build?.ssr);
    },
    async closeBundle() {
      if (isSsrBuild || isPrerendering) {
        return;
      }
      isPrerendering = true;
      try {
        await viteBuild({
          configFile: false,
          plugins: [react(), tailwindcss()],
          ssr: {
            noExternal: ["react-helmet-async"],
          },
          build: {
            ssr: "src/entry-server.jsx",
            outDir: "dist-ssr",
            emptyOutDir: true,
          },
          logLevel: "warn",
        });
        await prerender();
      } finally {
        isPrerendering = false;
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), nexasoftPrerenderPlugin()],
  ssr: {
    noExternal: ["react-helmet-async"],
  },
});
