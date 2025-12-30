import { initWebGL, activator } from "./engine/initializer";

/**
 * FluidEngine
 * Core WebGL fluid simulation controller
 *
 * Licensed to Ahmar Faraz
 * https://github.com/iamahmarfaraz
 */
export default class FluidEngine {
  constructor(canvas) {
    this.canvas = canvas;

    this.webGL = null;
    this.programs = null;
    this.colorFormats = null;
    this.pointers = null;

    this.active = false;
    this._started = false;
  }

  start() {
    if (this.active) return;

    // Initialize WebGL only once
    if (!this._started) {
      const { webGL, programs, colorFormats, pointers } =
        initWebGL(this.canvas);

      this.webGL = webGL;
      this.programs = programs;
      this.colorFormats = colorFormats;
      this.pointers = pointers;

      activator(
        this.canvas,
        this.webGL,
        this.colorFormats,
        this.programs,
        this.pointers
      );

      this._started = true;
    }

    this.active = true;
  }

  pause() {
    if (!this.active) return;
    this.active = false;

    // Freeze rendering without destroying buffers
    if (this.webGL) {
      this.webGL.clear(this.webGL.COLOR_BUFFER_BIT);
    }
  }

  destroy() {
    // Soft destroy (no hard WebGL context kill)
    this.active = false;
    this.webGL = null;
    this.programs = null;
    this.colorFormats = null;
    this.pointers = null;
    this._started = false;
  }
}