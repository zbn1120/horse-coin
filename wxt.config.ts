import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  modules: ["@wxt-dev/module-react"],
  manifest: {
    permissions: [
      "sidePanel",
      "contentSettings",
      "storage",
      "tabs",
      "activeTab",
      "scripting",
      "nativeMessaging",
    ],
    host_permissions: ["https://*/*", "http://*/*", "file:///*"],
  },
  srcDir: "src",
  outDir: "dist",
  // package.json 的 name 是中文，默认会被清洗成 "-1.0.0-chrome.zip"，这里显式指定产物名
  zip: {
    name: "horse-coin",
  },
});
