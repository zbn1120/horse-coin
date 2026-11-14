export default defineBackground(() => {
  // Chrome/Edge: 点击工具栏图标打开 side panel
  // Firefox 没有 sidePanel API（侧边栏由 sidebar_action 提供，图标点击默认即打开），
  // 因此这里必须按浏览器分支，否则 Firefox 上会抛 TypeError。
  if (import.meta.env.BROWSER !== "firefox") {
    browser.sidePanel
      .setPanelBehavior({ openPanelOnActionClick: true })
      .catch((e) => console.error(e));
  }
});
