import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ScrollReveal, SplitFillRow } from '@/components/ScrollReveal';

type ObserverCallback = (
  entries: IntersectionObserverEntry[],
  observer: IntersectionObserver,
) => void;

function installMockIntersectionObserver() {
  const callbacks: ObserverCallback[] = [];
  const observe = vi.fn();
  const disconnect = vi.fn();
  const unobserve = vi.fn();

  class MockIntersectionObserver {
    observe = observe;
    disconnect = disconnect;
    unobserve = unobserve;
    takeRecords = vi.fn(() => []);
    root = null;
    rootMargin = '';
    thresholds = [0];

    constructor(cb: ObserverCallback) {
      callbacks.push(cb);
    }
  }

  Object.defineProperty(window, 'IntersectionObserver', {
    configurable: true,
    writable: true,
    value: MockIntersectionObserver,
  });

  const trigger = (isIntersecting: boolean, index = 0) => {
    const cb = callbacks[index];
    if (!cb) {
      throw new Error(`Missing IntersectionObserver callback at index ${index}`);
    }
    act(() => {
      cb(
        [{ isIntersecting } as IntersectionObserverEntry],
        new MockIntersectionObserver(cb) as unknown as IntersectionObserver,
      );
    });
  };

  return { observe, disconnect, trigger };
}

function installMatchMedia(reducedMotion: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion') ? reducedMotion : false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('ScrollReveal & SplitFillRow', () => {
  const originalIO = window.IntersectionObserver;
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    window.sessionStorage?.clear?.();
    delete document.documentElement.dataset.forceMotion;
    window.history.replaceState(null, '', '/');
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: originalIO,
    });
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  it('starts hidden with direction class, renders split bar when enabled, and reveals + disconnects on intersect', () => {
    installMatchMedia(false);
    const { observe, disconnect, trigger } = installMockIntersectionObserver();

    const { container } = render(
      <>
        <ScrollReveal direction="left" delayMs={80} showSplitBar>
          <span>Khối trái</span>
        </ScrollReveal>
        <ScrollReveal direction="right">
          <span>Khối phải</span>
        </ScrollReveal>
      </>,
    );

    const nodes = container.querySelectorAll('.reveal-node');
    expect(nodes).toHaveLength(2);

    const leftNode = nodes[0] as HTMLElement;
    const rightNode = nodes[1] as HTMLElement;

    expect(leftNode.getAttribute('data-revealed')).toBe('false');
    expect(leftNode.classList.contains('reveal-left')).toBe(true);
    expect(leftNode.style.transitionDelay).toBe('80ms');
    expect(leftNode.querySelector('.split-fill-half-left')).not.toBeNull();
    expect(leftNode.querySelector('.split-fill-half-right')).not.toBeNull();

    expect(rightNode.getAttribute('data-revealed')).toBe('false');
    expect(rightNode.classList.contains('reveal-right')).toBe(true);
    expect(rightNode.querySelector('.split-fill-half-left')).toBeNull();

    expect(observe).toHaveBeenCalledTimes(2);

    trigger(false, 0);
    expect(leftNode.getAttribute('data-revealed')).toBe('false');
    expect(disconnect).not.toHaveBeenCalled();

    trigger(true, 0);
    expect(leftNode.getAttribute('data-revealed')).toBe('true');
    expect(disconnect).toHaveBeenCalledTimes(1);

    trigger(true, 1);
    expect(rightNode.getAttribute('data-revealed')).toBe('true');
    expect(disconnect).toHaveBeenCalledTimes(2);
  });

  it('reveals SplitFillRow left and right slots cleanly when intersecting', () => {
    installMatchMedia(false);
    const { disconnect, trigger } = installMockIntersectionObserver();

    const { container } = render(
      <SplitFillRow
        left={<span>Samsung</span>}
        right={<span>Tivi 4K</span>}
        delayMs={40}
      />,
    );

    const row = container.firstElementChild as HTMLElement;
    expect(row.getAttribute('data-revealed')).toBe('false');
    expect(screen.getByText('Samsung').closest('.reveal-split-left')).not.toBeNull();
    expect(screen.getByText('Tivi 4K').closest('.reveal-split-right')).not.toBeNull();
    expect(row.querySelector('.split-fill-half-left')).not.toBeNull();
    expect(row.querySelector('.split-fill-half-right')).not.toBeNull();

    trigger(true, 0);
    expect(row.getAttribute('data-revealed')).toBe('true');
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

  it('reveals immediately on mount when prefers-reduced-motion is reduce', () => {
    installMatchMedia(true);
    const { observe } = installMockIntersectionObserver();

    const { container } = render(
      <>
        <ScrollReveal direction="left" showSplitBar>
          <span>Giảm chuyển động</span>
        </ScrollReveal>
        <SplitFillRow left={<span>Trái</span>} right={<span>Phải</span>} />
      </>,
    );

    const revealNode = container.querySelector('.reveal-node') as HTMLElement;
    const splitRow = container.lastElementChild as HTMLElement;

    expect(revealNode.getAttribute('data-revealed')).toBe('true');
    expect(splitRow.getAttribute('data-revealed')).toBe('true');
    expect(observe).not.toHaveBeenCalled();
  });

  it('reveals immediately on mount as fallback when IntersectionObserver is undefined', () => {
    installMatchMedia(false);
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: undefined,
    });

    const { container } = render(
      <>
        <ScrollReveal direction="right">
          <span>Fallback ScrollReveal</span>
        </ScrollReveal>
        <SplitFillRow left={<span>A</span>} right={<span>B</span>} />
      </>,
    );

    const revealNode = container.querySelector('.reveal-node') as HTMLElement;
    const splitRow = container.lastElementChild as HTMLElement;

    expect(revealNode.getAttribute('data-revealed')).toBe('true');
    expect(splitRow.getAttribute('data-revealed')).toBe('true');
  });

  it('overrides reduced-motion when ?anim=on is set and resets when ?anim=auto is set', () => {
    installMatchMedia(true);
    const { observe, trigger } = installMockIntersectionObserver();
    window.history.replaceState(null, '', '/?anim=on');

    const { container, unmount } = render(
      <ScrollReveal direction="left">
        <span>Preview Forced Motion</span>
      </ScrollReveal>,
    );

    const node = container.querySelector('.reveal-node') as HTMLElement;
    expect(document.documentElement.dataset.forceMotion).toBe('true');
    expect(node.getAttribute('data-revealed')).toBe('false');
    expect(observe).toHaveBeenCalledTimes(1);

    trigger(true, 0);
    expect(node.getAttribute('data-revealed')).toBe('true');

    unmount();
    window.history.replaceState(null, '', '/?anim=auto');

    const { container: secondContainer } = render(
      <ScrollReveal direction="right">
        <span>Restored Reduced Motion</span>
      </ScrollReveal>,
    );

    const secondNode = secondContainer.querySelector(
      '.reveal-node',
    ) as HTMLElement;
    expect(document.documentElement.dataset.forceMotion).toBeUndefined();
    expect(secondNode.getAttribute('data-revealed')).toBe('true');
  });
});
