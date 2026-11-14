import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  modules: ["@wxt-dev/module-react"],
  // 按浏览器区分权限：sidePanel 是 Chrome 专有，Firefox 走 sidebar_action（WXT 自动生成）
  manifest: ({ browser }) => {
    const isFirefox = browser === "firefox";
    const permissions = isFirefox
      ? ["storage", "tabs", "activeTab", "scripting"]
      : [
          "sidePanel",
          "contentSettings",
          "storage",
          "tabs",
          "activeTab",
          "scripting",
          "nativeMessaging",
        ];
    const manifest = {
      permissions,
      host_permissions: ["https://*/*", "http://*/*", "file:///*"],
      // 工具栏入口：Chrome 用 action(MV3)，Firefox 由 WXT 转成 browser_action(MV2)
      action: {
        default_title: "马钞预约",
      },
    };
    if (isFirefox) {
      return {
        ...manifest,
        browser_specific_settings: {
          gecko: {
            // 固定 addon id，否则每次打包 ID 变化会导致升级时数据丢失
            id: "horse-coin@dandelion-promise520.github.io",
            // FF 140 是当前 ESR，也是 data_collection_permissions 的最低要求
            strict_min_version: "140.0",
            // 本扩展不收集任何数据，声明必须项为 none
            data_collection_permissions: { required: ["none"] },
          },
        },
      };
    }
    return manifest;
  },
  srcDir: "src",
  outDir: "dist",
  // package.json 的 name 是中文，默认会被清洗成 "-1.0.0-chrome.zip"，这里显式指定产物名
  zip: {
    name: "horse-coin",
  },
});
