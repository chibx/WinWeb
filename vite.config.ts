import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
// import vueDevTools from 'vite-plugin-vue-devtools'

const customElements = new Set(["c2pa:manifest"]);

// https://vite.dev/config/
export default defineConfig((m) => {
  return {
    plugins: [
      vue({
        features: {
          optionsAPI: false,
        },
        template: {
          compilerOptions: {
            isCustomElement(name: string) {
              return customElements.has(name);
            },
          },
        },
      }),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@@": fileURLToPath(new URL(".", import.meta.url)),
      },
    },
    define: {
      "import.meta.dev": JSON.stringify(m.mode == "development"),
    },
    server: {
      port: 3000,
      allowedHosts: true,
    },
    preview: {
      port: 3001,
    },
    build: {},
  };
});
