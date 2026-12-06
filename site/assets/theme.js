(() => {
  const root = document.documentElement;
  let saved;
  try {
    saved = localStorage.getItem("atlas-theme");
  } catch {
    // The system preference remains available when storage is blocked.
  }
  if (saved === "dark" || saved === "light") root.dataset.theme = saved;
})();
