// Browsers mark `finished` as handled when an animation is cancelled; happy-dom
// does not, so the animation library's cancellations surface as unhandled errors.
if (globalThis.Animation) {
  const { cancel } = globalThis.Animation.prototype
  globalThis.Animation.prototype.cancel = function () {
    this.finished.catch(() => {})
    cancel.call(this)
  }
}
