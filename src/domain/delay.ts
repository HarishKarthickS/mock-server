export function wait(ms: number): Promise<void> {
  const clamped = Number.isFinite(ms) ? Math.max(0, Math.floor(ms)) : 0;
  if (clamped === 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    setTimeout(resolve, clamped);
  });
}
