import { useEffect, useRef } from "react";
import FluidEngine from "./fluid/FluidEngine";



// Liscensed to AHMAR FARAZ - https://github.com/iamahmarfaraz
export default function LiquidBG({
  enabled = true,
  style = {},
  className = "",
  pointerEvents = true
}) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Init engine only once
    if (!engineRef.current) {
      engineRef.current = new FluidEngine(canvasRef.current);
    }

    const engine = engineRef.current;

    if (enabled) {
      engine.start();
    } else {
      engine.pause();
    }

    return () => {
      if (engineRef.current) {
        engineRef.current.destroy?.();
        engineRef.current = null;
      }
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: pointerEvents ? "auto" : "none",
        ...style
      }}
    />
  );
}