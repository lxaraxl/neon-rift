function allowGameWindow() {
  if (window.top === window) return true;

  const link = document.createElement('a');
  link.href = location.origin + location.pathname;
  link.target = '_top';
  link.rel = 'noreferrer';
  link.textContent = 'Открыть Neon Rift в браузере';
  document.body.replaceChildren(link);
  return false;
}
