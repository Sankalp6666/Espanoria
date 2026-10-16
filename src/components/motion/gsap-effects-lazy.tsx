"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

/*
 * GSAP and its ScrollTrigger plugin are about 50 KB of JavaScript, and they
 * only animate sections further down the page. They are loaded after the page
 * has appeared and the browser is idle, so they never delay the first paint.
 * Until they load, everything on the page is simply visible, so no content
 * waits for them.
 */
const GsapEffects = dynamic(() => import("./gsap-effects").then((module) => module.GsapEffects), { ssr: false });

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export function LazyGsapEffects() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const idleWindow = window as IdleWindow;
    let handle: number;
    if (idleWindow.requestIdleCallback) {
      handle = idleWindow.requestIdleCallback(() => setReady(true), { timeout: 2000 });
      return () => idleWindow.cancelIdleCallback?.(handle);
    }
    handle = window.setTimeout(() => setReady(true), 600);
    return () => window.clearTimeout(handle);
  }, []);

  return ready ? <GsapEffects /> : null;
}
