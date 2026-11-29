export function installDomStubs() {
  if (!('matchMedia' in window)) {
    // @ts-expect-error test stub
    window.matchMedia = (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener() {},
      removeEventListener() {},
      addListener() {},
      removeListener() {},
      dispatchEvent() { return false },
    })
  }
  class IO {
    constructor(private cb: IntersectionObserverCallback) {}
    observe(el: Element) { this.cb([{ isIntersecting: true, target: el } as IntersectionObserverEntry], this as unknown as IntersectionObserver) }
    unobserve() {}
    disconnect() {}
    takeRecords() { return [] }
    root = null; rootMargin = ''; thresholds = []
  }
  window.IntersectionObserver = IO as unknown as typeof IntersectionObserver
  global.IntersectionObserver = IO as unknown as typeof IntersectionObserver
}
