// DevTools Extension — TabBar へデバッグボタンを追加する
// 文言は locales/（manifest の locales）にある

function registerDevToolsButton() {
  var tooltip = app.i18n.t('devtools.tooltip');

  app.ui.registerNavItem({
    id: 'devtools',
    icon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M12 8v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    tooltip: tooltip,
    invoke: 'debug_open_window',
    target: 'tabbar',
  });
}

registerDevToolsButton();

app.hooks.register('app-started', function() {
  registerDevToolsButton();
});

app.hooks.register('locale-changed', function() {
  registerDevToolsButton();
});
