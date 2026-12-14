// Keeps the resume lightweight and adds a print option with Ctrl/Cmd + P.
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "p") {
    // Let the browser's native print dialog open.
  }
});
