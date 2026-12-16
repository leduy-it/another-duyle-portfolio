// Loaded as a classic script in <head> so it is listening before the first
// render. A skipped cross-document view transition rejects its promises, and
// with no handler that shows up as an uncaught error on every navigation.
(() => {
  const settle = (event) => {
    const transition = event.viewTransition;
    if (!transition) return;
    for (const promise of [
      transition.ready,
      transition.finished,
      transition.updateCallbackDone,
    ])
      promise?.catch(() => {});
  };
  addEventListener("pagereveal", settle);
  addEventListener("pageswap", settle);
})();
