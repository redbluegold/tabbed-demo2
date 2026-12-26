"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type DeviceClass = "mobile" | "tablet" | "laptop" | "desktop";
export type InputType = "touch" | "mouse";
export type OrientationType = "portrait" | "landscape";

export interface DeviceState {
  device: DeviceClass;
  input: InputType;
  orientation: OrientationType;
  reducedMotion: boolean;
  ready: boolean;
}

const DEFAULT_STATE: DeviceState = {
  device: "desktop",
  input: "mouse",
  orientation: "landscape",
  reducedMotion: false,
  ready: false,
};

const DeviceContext = createContext<DeviceState>(DEFAULT_STATE);

function detectDeviceState(): DeviceState {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const orientation: OrientationType = h >= w ? "portrait" : "landscape";
  const input: InputType = isCoarse ? "touch" : "mouse";

  let device: DeviceClass;
  if (w <= 767) {
    device = "mobile";
  } else if (
    (w >= 768 && w <= 1023) ||
    (isCoarse && orientation === "portrait" && w <= 1180)
  ) {
    device = "tablet";
  } else if (w >= 1024 && h <= 780) {
    device = "laptop";
  } else {
    device = "desktop";
  }

  return { device, input, orientation, reducedMotion, ready: true };
}

function applyRootAttributes(state: DeviceState) {
  const root = document.documentElement;
  root.setAttribute("data-device", state.device);
  root.setAttribute("data-input", state.input);
  root.setAttribute("data-orientation", state.orientation);
  root.setAttribute(
    "data-reduced-motion",
    state.reducedMotion ? "true" : "false"
  );
}

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DeviceState>(DEFAULT_STATE);

  useEffect(() => {
    let rafId = 0;
    let timerId = 0;

    const update = () => {
      const next = detectDeviceState();
      applyRootAttributes(next);
      setState((prev) =>
        prev.device === next.device &&
        prev.input === next.input &&
        prev.orientation === next.orientation &&
        prev.reducedMotion === next.reducedMotion &&
        prev.ready === next.ready
          ? prev
          : next
      );
    };

    const scheduleUpdate = () => {
      window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(update);
      }, 90);
    };

    update();

    const pointerMq = window.matchMedia("(pointer: coarse)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("orientationchange", scheduleUpdate, {
      passive: true,
    });
    pointerMq.addEventListener("change", update);
    motionMq.addEventListener("change", update);

    return () => {
      window.clearTimeout(timerId);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("orientationchange", scheduleUpdate);
      pointerMq.removeEventListener("change", update);
      motionMq.removeEventListener("change", update);
    };
  }, []);

  return (
    <DeviceContext.Provider value={state}>{children}</DeviceContext.Provider>
  );
}

export function useDevice() {
  return useContext(DeviceContext);
}
