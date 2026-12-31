"use client";

import { useSyncExternalStore } from "react";
import { MOTION_KEY } from "./motion-script";

const EVENT = "dmgolden-motion-change";

const subscribe = (onChange: () => void) => {
  addEventListener(EVENT, onChange);
  return () => removeEventListener(EVENT, onChange);
};
const isOn = () => document.documentElement.dataset.motion !== "off";

const toggle = () => {
  const next = isOn() ? "off" : "on";
  document.documentElement.dataset.motion = next;
  try {
    localStorage.setItem(MOTION_KEY, next);
  } catch {
    // Storage can be blocked; the choice then lasts for this page only.
  }
  dispatchEvent(new Event(EVENT));
};

/** Whether animation is on (the default), and a function to switch it. The CSS reads `data-motion` on <html>. */
export const useMotion = () => ({ on: useSyncExternalStore(subscribe, isOn, () => true), toggle });
