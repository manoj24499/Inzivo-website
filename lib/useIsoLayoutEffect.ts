import { useEffect, useLayoutEffect } from "react";

/**
 * useLayoutEffect on the client, useEffect on the server — avoids React's
 * "useLayoutEffect does nothing on the server" warning while still letting
 * GSAP set its from-states before the browser paints.
 */
export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
