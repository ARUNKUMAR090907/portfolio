"use client";

import { useEffect, useState } from "react";

export type DeviceTier = "desktop" | "tablet" | "mobile";

export interface DeviceCapability {
  tier: DeviceTier;
  webglSupported: boolean;
  dpr: number;
  particleCount: number;
  isTouch: boolean;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>({
    tier: "desktop",
    webglSupported: true,
    dpr: 1.5,
    particleCount: 160,
    isTouch: false,
  });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      const isTouch =
        window.matchMedia("(pointer: coarse)").matches ||
        "ontouchstart" in window;
      const webglSupported = detectWebGL();
      const rawDpr = window.devicePixelRatio || 1;

      if (width < 768) {
        setCapability({
          tier: "mobile",
          webglSupported,
          dpr: Math.min(rawDpr, 1.25),
          particleCount: 55,
          isTouch,
        });
      } else if (width < 1100) {
        setCapability({
          tier: "tablet",
          webglSupported,
          dpr: Math.min(rawDpr, 1.5),
          particleCount: 100,
          isTouch,
        });
      } else {
        setCapability({
          tier: "desktop",
          webglSupported,
          dpr: Math.min(rawDpr, 2),
          particleCount: 180,
          isTouch,
        });
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return capability;
}
