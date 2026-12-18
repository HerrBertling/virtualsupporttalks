import netlifyPlugin from "@netlify/vite-plugin-react-router";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter(), netlifyPlugin(), tsconfigPaths()],
  ssr: {
    // This package ships ESM syntax in a .js file without "type": "module".
    // Node then loads it as CommonJS and the named import fails at startup.
    // Bundling it avoids the problem.
    noExternal: ["@contentful/rich-text-react-renderer"],
  },
});
