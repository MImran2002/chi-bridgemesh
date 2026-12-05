if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(new URL('../sw.js', import.meta.url))
    .catch(error => console.error('Could not register BridgeMesh offline support.', error));
}
