/**
 * ============================================================================
 * AUREA VITRINA™ v2.0 — MOTOR DE VIDRIERA DIGITAL HDMI (SANITIZADO CLOUDFLARE)
 * ============================================================================
 * - 0 dependencias externas | 0 innerHTML (100% seguro contra XSS / CSP A+)
 * - Escenas cinematográficas 16:9 precargadas con crossfade de doble buffer
 * - Espiral Logarítmica Áurea convergente al centro exacto del Código QR
 * - Síntesis musical Web Audio en proporciones áureas (φ = 1.618, 216/432 Hz)
 * - Locución suave con Sidechain Ducking + Reinicio Perpetuo cada 89s (F_11)
 * - Soporte HDMI: WakeLock 24/7, cursor auto-oculto y Fullscreen (doble clic / F)
 * ============================================================================
 */

(function () {
  "use strict";

  const PHI = 1.618033988749895;
  const GOLDEN_ANGLE = (2 * Math.PI) / (PHI * PHI);
  const CAMPAIGN = window.AUREA_CAMPAIGN;
  if (!CAMPAIGN || !Array.isArray(CAMPAIGN.acts)) return;

  const params = new URLSearchParams(window.location.search);
  const IS_KIOSK = params.get("kiosk") === "1";
  const IS_SILENT = params.get("silent") === "1";

  // Sanitización estricta de cualquier URL personalizada recibida por parámetro ?qr=
  function sanitizeQrTarget(rawUrl, fallbackUrl) {
    if (!rawUrl) return fallbackUrl;
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (_) {}
    return fallbackUrl;
  }

  const FINAL_QR_URL = sanitizeQrTarget(params.get("qr"), CAMPAIGN.brand.qrUrl);

  /* ==========================================================================
     1. GENERADOR QR VECTORIAL SANITIZADO (DOM createElementNS, Cero innerHTML)
     Usado automáticamente si un nuevo cliente cambia `qrUrl` en `campaign.js`.
     ========================================================================== */
  const DynamicQrSvg = (function () {
    const VERSIONS = [
      null,
      { size: 21, dataBytes: 16, ecBytes: 10, blocks: 1, align: [] },
      { size: 25, dataBytes: 28, ecBytes: 16, blocks: 1, align: [6, 18] },
      { size: 29, dataBytes: 44, ecBytes: 13, blocks: 2, align: [6, 22] },
      { size: 33, dataBytes: 64, ecBytes: 18, blocks: 2, align: [6, 26] },
      { size: 37, dataBytes: 86, ecBytes: 24, blocks: 2, align: [6, 30] },
      { size: 41, dataBytes: 108, ecBytes: 16, blocks: 4, align: [6, 34] }
    ];

    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    (function initGF() {
      let v = 1;
      for (let i = 0; i < 255; i++) {
        EXP[i] = v;
        LOG[v] = i;
        v <<= 1;
        if (v & 0x100) v ^= 0x11d;
      }
      for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    })();

    const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

    function rsEncode(data, ecLen) {
      let gen = [1];
      for (let i = 0; i < ecLen; i++) {
        const next = new Array(gen.length + 1).fill(0);
        const f = EXP[i];
        for (let j = 0; j < gen.length; j++) {
          next[j] ^= gen[j];
          next[j + 1] ^= gfMul(gen[j], f);
        }
        gen = next;
      }
      const msg = new Uint8Array(data.length + ecLen);
      msg.set(data, 0);
      for (let i = 0; i < data.length; i++) {
        const coef = msg[i];
        if (coef !== 0) {
          for (let j = 0; j < gen.length; j++) msg[i + j] ^= gfMul(gen[j], coef);
        }
      }
      return msg.slice(data.length);
    }

    function buildSvgNode(text) {
      const bytes = new TextEncoder().encode(text);
      let ver = 1;
      while (ver <= 6 && VERSIONS[ver].dataBytes - 2 < bytes.length) ver++;
      if (ver > 6) return null;

      const spec = VERSIONS[ver];
      const bits = [];
      const push = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
      };

      push(0b0100, 4);
      push(bytes.length, 8);
      for (const b of bytes) push(b, 8);
      const maxBits = spec.dataBytes * 8;
      for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
      while (bits.length % 8 !== 0) bits.push(0);

      const pads = [0xec, 0x11];
      let pIdx = 0;
      while (bits.length < maxBits) push(pads[pIdx++ % 2], 8);

      const cw = new Uint8Array(spec.dataBytes);
      for (let i = 0; i < spec.dataBytes; i++) {
        let byte = 0;
        for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i * 8 + b];
        cw[i] = byte;
      }

      const blockLen = spec.dataBytes / spec.blocks;
      const dBlocks = [];
      const eBlocks = [];
      for (let b = 0; b < spec.blocks; b++) {
        const slice = cw.slice(b * blockLen, (b + 1) * blockLen);
        dBlocks.push(slice);
        eBlocks.push(rsEncode(slice, spec.ecBytes));
      }

      const stream = [];
      for (let i = 0; i < blockLen; i++) {
        for (let b = 0; b < spec.blocks; b++) stream.push(dBlocks[b][i]);
      }
      for (let i = 0; i < spec.ecBytes; i++) {
        for (let b = 0; b < spec.blocks; b++) stream.push(eBlocks[b][i]);
      }

      const N = spec.size;
      const grid = Array.from({ length: N }, () => new Int8Array(N));
      const resv = Array.from({ length: N }, () => new Uint8Array(N));

      const placeFinder = (r0, c0) => {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const rr = r0 + r, cc = c0 + c;
            if (rr < 0 || rr >= N || cc < 0 || cc >= N) continue;
            const inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
            const ring = r === 0 || r === 6 || c === 0 || c === 6;
            const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
            grid[rr][cc] = inBox && (ring || core) ? 1 : 0;
            resv[rr][cc] = 1;
          }
        }
      };

      placeFinder(0, 0);
      placeFinder(0, N - 7);
      placeFinder(N - 7, 0);

      for (const r0 of spec.align) {
        for (const c0 of spec.align) {
          if (resv[r0][c0]) continue;
          for (let r = -2; r <= 2; r++) {
            for (let c = -2; c <= 2; c++) {
              grid[r0 + r][c0 + c] = Math.max(Math.abs(r), Math.abs(c)) !== 1 ? 1 : 0;
              resv[r0 + r][c0 + c] = 1;
            }
          }
        }
      }

      for (let i = 8; i < N - 8; i++) {
        if (!resv[6][i]) { grid[6][i] = i % 2 === 0 ? 1 : 0; resv[6][i] = 1; }
        if (!resv[i][6]) { grid[i][6] = i % 2 === 0 ? 1 : 0; resv[i][6] = 1; }
      }

      grid[4 * ver + 9][8] = 1;
      resv[4 * ver + 9][8] = 1;
      for (let i = 0; i < 9; i++) { resv[8][i] = 1; resv[i][8] = 1; }
      for (let i = 0; i < 8; i++) { resv[8][N - 1 - i] = 1; resv[N - 1 - i][8] = 1; }

      const outBits = [];
      for (const byte of stream) {
        for (let b = 7; b >= 0; b--) outBits.push((byte >>> b) & 1);
      }

      let ptr = 0;
      let up = true;
      for (let col = N - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        for (let s = 0; s < N; s++) {
          const r = up ? N - 1 - s : s;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (!resv[r][c]) {
              const bit = ptr < outBits.length ? outBits[ptr++] : 0;
              grid[r][c] = (r + c) % 2 === 0 ? bit ^ 1 : bit;
            }
          }
        }
        up = !up;
      }

      // Format M (00) + Mask 0 (000) -> 0x5412
      const fmt = 0b101010000010010;
      const fBits = Array.from({ length: 15 }, (_, i) => (fmt >>> i) & 1);
      const pos = [
        [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
        [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
      ];
      for (let i = 0; i < 15; i++) grid[pos[i][0]][pos[i][1]] = fBits[14 - i];
      for (let i = 0; i < 7; i++) grid[N - 1 - i][8] = fBits[14 - i];
      for (let i = 7; i < 15; i++) grid[8][N - 15 + i] = fBits[14 - i];

      const quiet = 2;
      const total = N + quiet * 2;
      let d = "";
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (grid[r][c]) d += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }

      const ns = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(ns, "svg");
      svg.setAttribute("viewBox", `0 0 ${total} ${total}`);
      svg.setAttribute("shape-rendering", "crispEdges");

      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("width", String(total));
      rect.setAttribute("height", String(total));
      rect.setAttribute("fill", "#fffdf7");

      const path = document.createElementNS(ns, "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "#0b1017");

      svg.appendChild(rect);
      svg.appendChild(path);
      return svg;
    }

    return { buildSvgNode };
  })();

  /* ==========================================================================
     2. SINTETIZADOR PSICOACÚSTICO EN PROPORCIONES ÁUREAS (PhiHarmonicSynth)
     ========================================================================== */
  class PhiHarmonicSynth {
    constructor() {
      this.ctx = null;
      this.musicBus = null;
      this.voiceBus = null;
      this.analyser = null;
      this.freqData = new Uint8Array(64);
      this.isRunning = false;
      this.noteStep = 1;
      this.padTimer = null;
      this.arpTimer = null;
      this.currentAct = CAMPAIGN.acts[0];
      this.cycleSeed = 0;
    }

    init() {
      if (IS_SILENT) return false;
      if (this.ctx) return true;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.88;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

      const masterComp = this.ctx.createDynamicsCompressor();
      masterComp.threshold.value = -14;
      masterComp.knee.value = 18;
      masterComp.ratio.value = 3.5;
      masterComp.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.musicBus = this.ctx.createGain();
      this.musicBus.gain.value = 0.74;

      const silkFilter = this.ctx.createBiquadFilter();
      silkFilter.type = "lowpass";
      silkFilter.frequency.value = 1920;
      silkFilter.Q.value = 0.618;

      this.musicBus.connect(silkFilter);
      silkFilter.connect(masterComp);

      // Delay Estéreo Fibonacci: 377ms (F_14) L | 610ms (F_15) R -> Razón exacta ≈ φ
      const merger = this.ctx.createChannelMerger(2);
      const dLeft = this.ctx.createDelay(1.0);
      const dRight = this.ctx.createDelay(1.0);
      dLeft.delayTime.value = 0.377;
      dRight.delayTime.value = 0.610;

      const fb = this.ctx.createGain();
      fb.gain.value = 0.25;
      const wetDelay = this.ctx.createGain();
      wetDelay.gain.value = 0.24;

      silkFilter.connect(dLeft);
      dLeft.connect(dRight);
      dRight.connect(fb);
      fb.connect(dLeft);
      dLeft.connect(merger, 0, 0);
      dRight.connect(merger, 0, 1);
      merger.connect(wetDelay);
      wetDelay.connect(masterComp);

      // Reverberación Algorítmica φ² (2.618 segundos)
      const reverb = this.ctx.createConvolver();
      reverb.buffer = this._createVelvetIR(2.618);
      const wetRev = this.ctx.createGain();
      wetRev.gain.value = 0.35;

      silkFilter.connect(reverb);
      reverb.connect(wetRev);
      wetRev.connect(masterComp);

      // Cadena Vocal Cálida
      this.voiceBus = this.ctx.createGain();
      this.voiceBus.gain.value = 1.06;

      const lowWarm = this.ctx.createBiquadFilter();
      lowWarm.type = "lowshelf";
      lowWarm.frequency.value = 240;
      lowWarm.gain.value = 2.2;

      const deEss = this.ctx.createBiquadFilter();
      deEss.type = "highshelf";
      deEss.frequency.value = 4800;
      deEss.gain.value = -2.6;

      const vRevSend = this.ctx.createGain();
      vRevSend.gain.value = 0.13;

      this.voiceBus.connect(lowWarm);
      lowWarm.connect(deEss);
      deEss.connect(masterComp);
      deEss.connect(vRevSend);
      vRevSend.connect(reverb);

      return true;
    }

    _createVelvetIR(seconds) {
      const sr = this.ctx.sampleRate;
      const len = Math.floor(sr * seconds);
      const buf = this.ctx.createBuffer(2, len, sr);
      for (let ch = 0; ch < 2; ch++) {
        const data = buf.getChannelData(ch);
        let smooth = 0;
        for (let i = 0; i < len; i++) {
          const env = Math.pow(1 - i / len, PHI * 1.35);
          smooth = smooth * 0.73 + (Math.random() * 2 - 1) * 0.27;
          data[i] = smooth * env * 0.55;
        }
      }
      return buf;
    }

    async tryUnlock() {
      if (IS_SILENT || !this.init()) return false;
      try {
        if (this.ctx.state === "suspended") await this.ctx.resume();
      } catch (_) {}

      if (this.ctx.state === "running") {
        if (!this.isRunning) {
          this.isRunning = true;
          this._spawnPad();
          this._loopPad();
          this._loopArp();
        }
        return true;
      }
      return false;
    }

    setAct(act, cycleNum) {
      this.currentAct = act;
      this.cycleSeed = (cycleNum - 1) * PHI;
      if (this.isRunning && this.ctx && this.ctx.state === "running") {
        this._chime(act.harmonicRootHz || 144);
      }
    }

    duck(speaking) {
      if (!this.ctx || !this.musicBus) return;
      const t = this.ctx.currentTime;
      this.musicBus.gain.cancelScheduledValues(t);
      this.musicBus.gain.setValueAtTime(this.musicBus.gain.value, t);
      this.musicBus.gain.linearRampToValueAtTime(
        speaking ? 0.27 : 0.74,
        t + (speaking ? 0.382 : 0.987)
      );
    }

    _loopPad() {
      clearTimeout(this.padTimer);
      if (!this.isRunning) return;
      const waitMs = (this.noteStep % 3 === 0 ? 8000 : 5000);
      this.padTimer = setTimeout(() => {
        if (this.ctx && this.ctx.state === "running") this._spawnPad();
        this._loopPad();
      }, waitMs);
    }

    _loopArp() {
      clearTimeout(this.arpTimer);
      if (!this.isRunning) return;
      const tempo = (this.currentAct && this.currentAct.tempoFactor) || 1.0;
      const rhythm = [0.618, 1.0, 1.0, 1.618, 0.618, 2.618];
      const durMs = (rhythm[this.noteStep % rhythm.length] / tempo) * 1000;
      this.arpTimer = setTimeout(() => {
        if (this.ctx && this.ctx.state === "running") this._spawnPluck();
        this._loopArp();
      }, durMs);
    }

    _spawnPad() {
      const now = this.ctx.currentTime;
      const root = (this.currentAct && this.currentAct.harmonicRootHz) || 144;
      const scale = (this.currentAct && this.currentAct.harmonicScale) || [1, 1.25, 1.5, PHI, 2];
      const inv = Math.floor(((this.noteStep * PHI) % 1) * 3);
      const chord = [1, scale[(2 + inv) % scale.length], 1.5];

      chord.forEach((ratio, idx) => {
        const osc = this.ctx.createOscillator();
        const tri = this.ctx.createOscillator();
        const triG = this.ctx.createGain();
        const env = this.ctx.createGain();
        const pan = this.ctx.createStereoPanner();

        const f = root * ratio * (idx === 0 ? 0.5 : 1.0);
        osc.type = "sine";
        osc.frequency.value = f;
        osc.detune.value = (idx - 1) * PHI * 1.4;

        tri.type = "triangle";
        tri.frequency.value = f;
        triG.gain.value = 0.16;

        pan.pan.value = Math.sin(this.noteStep * GOLDEN_ANGLE + idx) * 0.42;

        const peak = idx === 0 ? 0.13 : 0.085;
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(peak, now + 1.618);
        env.gain.setValueAtTime(peak, now + 4.236);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 7.472);

        osc.connect(env);
        tri.connect(triG);
        triG.connect(env);
        env.connect(pan);
        pan.connect(this.musicBus);

        osc.start(now);
        tri.start(now);
        osc.stop(now + 7.6);
        tri.stop(now + 7.6);
      });
    }

    _spawnPluck() {
      this.noteStep++;
      const now = this.ctx.currentTime;
      const root = (this.currentAct && this.currentAct.harmonicRootHz) || 144;
      const scale = (this.currentAct && this.currentAct.harmonicScale) || [1, 1.125, 1.25, 1.5, PHI, 2];

      const frac = ((this.noteStep * PHI + this.cycleSeed) % 1 + 1) % 1;
      const deg = Math.floor(frac * scale.length);
      const oct = this.noteStep % 5 === 0 ? 4 : 2;
      const freq = root * scale[deg] * oct;

      const osc = this.ctx.createOscillator();
      const phiOvertone = this.ctx.createOscillator();
      const overG = this.ctx.createGain();
      const env = this.ctx.createGain();
      const pan = this.ctx.createStereoPanner();

      osc.type = "sine";
      osc.frequency.value = freq;

      phiOvertone.type = "sine";
      phiOvertone.frequency.value = freq * (PHI * 0.5);
      overG.gain.value = 0.085;

      pan.pan.value = Math.cos(this.noteStep * GOLDEN_ANGLE) * 0.618;

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.092, now + 0.035);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 2.618);

      osc.connect(env);
      phiOvertone.connect(overG);
      overG.connect(env);
      env.connect(pan);
      pan.connect(this.musicBus);

      osc.start(now);
      phiOvertone.start(now);
      osc.stop(now + 2.7);
      phiOvertone.stop(now + 2.7);
    }

    _chime(rootHz) {
      const now = this.ctx.currentTime;
      [2.0, 3.0, PHI * 2, 4.0].forEach((m, idx) => {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = rootHz * m;
        const t0 = now + idx * 0.089;
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(0.052 / (idx + 1), t0 + 0.025);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.236);
        osc.connect(env);
        env.connect(this.musicBus);
        osc.start(t0);
        osc.stop(t0 + 3.35);
      });
    }

    getEnergy() {
      if (!this.analyser || !this.isRunning) return 0.16;
      this.analyser.getByteFrequencyData(this.freqData);
      let total = 0;
      for (let i = 0; i < 24; i++) total += this.freqData[i];
      return Math.min(1, total / (24 * 160));
    }
  }

  /* ==========================================================================
     3. NARRADOR DE VOZ SUAVE (MP3 Neural + Fallback TTS Automático)
     ========================================================================== */
  class SoftVoiceNarrator {
    constructor(synth, onSpeakChange) {
      this.synth = synth;
      this.onSpeakChange = onSpeakChange;
      this.cache = new Map();
      this.currentSrc = null;
      this.delayTimer = null;
      this.isSpeaking = false;
    }

    async preload(acts) {
      if (IS_SILENT || !window.fetch) return;
      for (const act of acts) {
        if (act.voiceAudio && !this.cache.has(act.voiceAudio)) {
          try {
            const res = await fetch(act.voiceAudio);
            if (res.ok) this.cache.set(act.voiceAudio, await res.arrayBuffer());
          } catch (_) {}
        }
      }
    }

    stop() {
      clearTimeout(this.delayTimer);
      if (this.currentSrc) {
        try { this.currentSrc.stop(); } catch (_) {}
        this.currentSrc = null;
      }
      if ("speechSynthesis" in window) {
        try { window.speechSynthesis.cancel(); } catch (_) {}
      }
      this.isSpeaking = false;
      this.synth.duck(false);
      this.onSpeakChange(false);
    }

    speakAct(act) {
      if (IS_SILENT) return;
      this.stop();

      this.delayTimer = setTimeout(async () => {
        const ctx = this.synth.ctx;
        if (!ctx || ctx.state !== "running") return;

        if (act.voiceAudio && this.cache.has(act.voiceAudio)) {
          try {
            let decoded = this.cache.get(act.voiceAudio);
            if (decoded instanceof ArrayBuffer) {
              decoded = await ctx.decodeAudioData(decoded.slice(0));
              this.cache.set(act.voiceAudio, decoded);
            }
            const src = ctx.createBufferSource();
            src.buffer = decoded;
            src.connect(this.synth.voiceBus);

            this.currentSrc = src;
            this.isSpeaking = true;
            this.synth.duck(true);
            this.onSpeakChange(true);

            src.onended = () => {
              if (this.currentSrc === src) {
                this.currentSrc = null;
                this.isSpeaking = false;
                this.synth.duck(false);
                this.onSpeakChange(false);
              }
            };
            src.start(0);
            return;
          } catch (_) {}
        }

        this._fallbackSpeech(act.voiceTranscript);
      }, 920);
    }

    _fallbackSpeech(text) {
      if (!text || !("speechSynthesis" in window)) return;
      try {
        const u = new SpeechSynthesisUtterance(text);
        const voices = window.speechSynthesis.getVoices();
        const match = voices.find(v => /es[-_](AR|UY|MX|ES)/i.test(v.lang) && /elena|dalia|sabina|elvira|natural|google/i.test(v.name))
          || voices.find(v => /^es/i.test(v.lang));
        if (match) u.voice = match;
        u.lang = (CAMPAIGN.audio && CAMPAIGN.audio.voiceFallbackLang) || "es-AR";
        u.rate = (CAMPAIGN.audio && CAMPAIGN.audio.voiceFallbackRate) || 0.87;
        u.pitch = (CAMPAIGN.audio && CAMPAIGN.audio.voiceFallbackPitch) || 0.96;
        u.volume = 0.9;

        u.onstart = () => {
          this.isSpeaking = true;
          this.synth.duck(true);
          this.onSpeakChange(true);
        };
        u.onend = u.onerror = () => {
          this.isSpeaking = false;
          this.synth.duck(false);
          this.onSpeakChange(false);
        };
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  /* ==========================================================================
     4. LIENZO DE ESPIRAL ÁUREA CONVERGENTE AL CENTRO EXACTO DEL CÓDIGO QR
     La vista del transeúnte es conducida matemáticamente hacia el QR.
     ========================================================================== */
  class PhiQrConvergentCanvas {
    constructor(canvas, qrBoxEl, synth, narrator) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.qrBoxEl = qrBoxEl;
      this.synth = synth;
      this.narrator = narrator;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = 0;
      this.h = 0;
      this.qrX = 0;
      this.qrY = 0;
      this.qrRadius = 140;
      this.particles = [];
      this._initParticles(89); // Fibonacci F_11 = 89 partículas de polvo de oro

      this.resize();
      window.addEventListener("resize", () => this.resize(), { passive: true });
    }

    _initParticles(count) {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          xFrac: ((i * PHI) % 1),
          yFrac: ((i * PHI * PHI) % 1),
          radius: i % 8 === 0 ? 3.1 : i % 3 === 0 ? 1.9 : 1.1,
          speedY: 0.008 + (i % 5) * 0.0035,
          driftPhase: i * GOLDEN_ANGLE,
          isTeal: i % 4 === 0
        });
      }
    }

    resize() {
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.floor(this.w * this.dpr);
      this.canvas.height = Math.floor(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this._measureQrCenter();
    }

    _measureQrCenter() {
      if (!this.qrBoxEl) return;
      const rect = this.qrBoxEl.getBoundingClientRect();
      if (rect.width > 0) {
        this.qrX = rect.left + rect.width * 0.5;
        this.qrY = rect.top + rect.height * 0.5;
        this.qrRadius = Math.max(rect.width, rect.height) * 0.56;
      } else {
        this.qrX = this.w * 0.81;
        this.qrY = this.h * 0.5;
        this.qrRadius = 150;
      }
    }

    render(elapsedSec) {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;
      ctx.clearRect(0, 0, w, h);

      const energy = this.synth.getEnergy();
      const voiceBoost = this.narrator.isSpeaking ? 0.14 : 0.0;

      // 1. Partículas ascendentes de luz dorada / bokeh de profundidad
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        const yNorm = (p.yFrac - elapsedSec * p.speedY % 1 + 1) % 1;
        const x = p.xFrac * w + Math.sin(elapsedSec * 0.45 + p.driftPhase) * 24;
        const y = yNorm * h;
        const alpha = Math.sin(yNorm * Math.PI) * (0.18 + energy * 0.25);

        ctx.beginPath();
        ctx.arc(x, y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isTeal
          ? `rgba(100, 223, 223, ${(alpha * 0.75).toFixed(3)})`
          : `rgba(255, 209, 102, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Anillos Acústicos Áureos irradiando desde el corazón del Código QR
      for (let k = 0; k < 3; k++) {
        const pulse = ((elapsedSec * 0.32 + k * 0.333) % 1);
        const rad = this.qrRadius * (0.95 + pulse * (PHI * 0.85));
        const ringAlpha = (1 - pulse) * (0.13 + energy * 0.12 + voiceBoost * 0.5);

        ctx.beginPath();
        ctx.arc(this.qrX, this.qrY, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 209, 102, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 3. Espiral Logarítmica Áurea r(θ) = a * φ^(2θ/π) cuyo polo converge al QR
      const b = (2 * Math.log(PHI)) / Math.PI;
      const a = 6.5;
      const maxReach = Math.hypot(w, h) * 1.1;

      ctx.save();
      ctx.translate(this.qrX, this.qrY);
      ctx.rotate(-elapsedSec * 0.048);
      ctx.beginPath();

      for (let theta = 2.2; theta <= Math.PI * 4.8; theta += 0.05) {
        const r = a * Math.exp(b * theta) * (1 + energy * 0.03);
        if (r > maxReach) break;
        const sx = Math.cos(theta) * r;
        const sy = Math.sin(theta) * r;
        if (theta === 2.2) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }

      ctx.strokeStyle = `rgba(255, 209, 102, ${(0.095 + energy * 0.08 + voiceBoost * 0.35).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }
  }

  /* ==========================================================================
     5. DIRECTOR DE VIDRIERA AUTÓNOMA Y REINICIO PERPETUO (89s FIBONACCI)
     ========================================================================== */
  class VidrieraDirector {
    constructor() {
      this.acts = CAMPAIGN.acts;
      this.totalCycleSec = this.acts.reduce((s, a) => s + a.durationSec, 0);
      this.timeline = [];
      let t = 0;
      for (const act of this.acts) {
        this.timeline.push({ start: t, end: t + act.durationSec, act });
        t += act.durationSec;
      }

      this.cycleCount = 1;
      this.cycleSec = 0;
      this.totalSec = 0;
      this.lastMs = performance.now();
      this.activeActIdx = -1;
      this.activeHighlightIdx = -1;
      this.backdropSlot = "A";

      this._cacheDom();
      this._preloadScenes();
      this._hydrateBrandAndQr();
      this._buildPillarsRail();

      this.synth = new PhiHarmonicSynth();
      this.narrator = new SoftVoiceNarrator(this.synth, (speaking) => {
        this.dom.whisperKicker.classList.toggle("speaking", speaking);
      });
      this.canvasEngine = new PhiQrConvergentCanvas(
        document.getElementById("phiCanvas"),
        this.dom.qrTargetBox,
        this.synth,
        this.narrator
      );

      this._setupHdmiEnvironment();
    }

    _cacheDom() {
      this.dom = {
        body: document.body,
        backdropA: document.getElementById("backdropA"),
        backdropB: document.getElementById("backdropB"),
        brandLogo: document.getElementById("brandLogo"),
        brandName: document.getElementById("brandName"),
        brandSubtitle: document.getElementById("brandSubtitle"),
        heroCopyBlock: document.getElementById("heroCopyBlock"),
        whisperKicker: document.getElementById("whisperKicker"),
        actKicker: document.getElementById("actKicker"),
        actHeadlineTop: document.getElementById("actHeadlineTop"),
        actHeadlineAccent: document.getElementById("actHeadlineAccent"),
        actLead: document.getElementById("actLead"),
        featuredPlaque: document.getElementById("featuredPlaque"),
        highlightLabel: document.getElementById("highlightLabel"),
        highlightValue: document.getElementById("highlightValue"),
        pillarsRail: document.getElementById("pillarsRail"),
        qrContextBadge: document.getElementById("qrContextBadge"),
        qrLinkAnchor: document.getElementById("qrLinkAnchor"),
        qrTargetBox: document.getElementById("qrTargetBox"),
        qrSvgMount: document.getElementById("qrSvgMount"),
        qrFallbackImg: document.getElementById("qrFallbackImg"),
        qrCenterLogo: document.getElementById("qrCenterLogo"),
        qrActionTop: document.getElementById("qrActionTop"),
        qrActionMain: document.getElementById("qrActionMain"),
        qrDomain: document.getElementById("qrDomain"),
        legalWhisper: document.getElementById("legalWhisper"),
        cycleProgressFill: document.getElementById("cycleProgressFill"),
        operatorAudioDot: document.getElementById("operatorAudioDot")
      };
    }

    _preloadScenes() {
      const seen = new Set();
      for (const act of this.acts) {
        if (act.sceneImage && !seen.has(act.sceneImage)) {
          seen.add(act.sceneImage);
          const img = new Image();
          img.src = act.sceneImage;
        }
      }
    }

    _hydrateBrandAndQr() {
      const b = CAMPAIGN.brand;
      this.dom.brandLogo.src = b.logo;
      this.dom.qrCenterLogo.src = b.logo;
      this.dom.brandName.textContent = b.name;
      this.dom.brandSubtitle.textContent = b.subtitle;
      this.dom.qrActionTop.textContent = b.qrActionTop;
      this.dom.qrActionMain.textContent = b.qrActionMain;
      this.dom.legalWhisper.textContent = b.legalNotice;
      this.dom.qrLinkAnchor.href = FINAL_QR_URL;

      try {
        const u = new URL(FINAL_QR_URL);
        this.dom.qrDomain.textContent = u.host + (u.pathname !== "/" ? u.pathname : "");
      } catch (_) {
        this.dom.qrDomain.textContent = b.qrDisplayDomain;
      }

      const mountDynamicQr = () => {
        const svgNode = DynamicQrSvg.buildSvgNode(FINAL_QR_URL);
        if (svgNode) {
          this.dom.qrSvgMount.replaceChildren(svgNode);
        }
      };

      if (FINAL_QR_URL !== "https://paisanabebidastiendaweb.pages.dev/") {
        mountDynamicQr();
      } else if (this.dom.qrFallbackImg) {
        this.dom.qrFallbackImg.addEventListener("error", mountDynamicQr, { once: true });
      }
    }

    _buildPillarsRail() {
      const navItems = CAMPAIGN.pillarsNav || [];
      const frag = document.createDocumentFragment();
      this.railNodes = navItems.map((label) => {
        const span = document.createElement("span");
        span.className = "rail-item";
        span.textContent = label;
        frag.appendChild(span);
        return span;
      });
      this.dom.pillarsRail.replaceChildren(frag);
    }

    _setupHdmiEnvironment() {
      if (IS_KIOSK) this.dom.body.classList.add("kiosk-locked");

      // Cursor oculto automáticamente tras 2.2s de reposo
      let idleTimer = null;
      const onMove = () => {
        this.dom.body.classList.remove("idle-cursor");
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => this.dom.body.classList.add("idle-cursor"), 2200);
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      onMove();

      // Conveniencia HDMI para el comerciante: Doble clic o tecla 'F' alterna Fullscreen
      const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.().catch(() => {});
        } else {
          document.exitFullscreen?.().catch(() => {});
        }
      };
      window.addEventListener("dblclick", toggleFullscreen);
      window.addEventListener("keydown", (ev) => {
        if (ev.key === "f" || ev.key === "F") toggleFullscreen();
      });

      // Wake Lock permanente para pantallas de vidriera 24/7
      const acquireWakeLock = async () => {
        if ("wakeLock" in navigator) {
          try { await navigator.wakeLock.request("screen"); } catch (_) {}
        }
      };
      acquireWakeLock();
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          this.lastMs = performance.now();
          this.canvasEngine.resize();
          acquireWakeLock();
        }
      });

      this._startAudioEngine();
    }

    async _startAudioEngine() {
      if (IS_SILENT) return;
      await this.narrator.preload(this.acts);
      const started = await this.synth.tryUnlock();

      if (started) {
        this.dom.operatorAudioDot.classList.remove("pending");
        const act = this.acts[Math.max(0, this.activeActIdx)];
        this.synth.setAct(act, this.cycleCount);
        this.narrator.speakAct(act);
      } else {
        this.dom.operatorAudioDot.classList.add("pending");
        const events = ["pointerdown", "touchstart", "keydown", "click"];
        const unlock = async () => {
          const ok = await this.synth.tryUnlock();
          if (ok) {
            events.forEach(e => window.removeEventListener(e, unlock));
            this.dom.operatorAudioDot.classList.remove("pending");
            const act = this.acts[Math.max(0, this.activeActIdx)];
            this.synth.setAct(act, this.cycleCount);
            this.narrator.speakAct(act);
          }
        };
        events.forEach(e => window.addEventListener(e, unlock, { passive: true }));
      }
    }

    start() {
      this._activateAct(0);
      this.canvasEngine.resize();
      this.lastMs = performance.now();

      const frame = (now) => {
        const dt = Math.min(Math.max((now - this.lastMs) / 1000, 0), 0.25);
        this.lastMs = now;

        this._step(dt);
        this.canvasEngine.render(this.totalSec);
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }

    _step(dt) {
      this.totalSec += dt;
      this.cycleSec += dt;

      // Reinicio perpetuo exacto al concluir los 89s
      if (this.cycleSec >= this.totalCycleSec) {
        this.cycleSec = this.cycleSec % this.totalCycleSec;
        this.cycleCount++;
        this.activeActIdx = -1;
        this.activeHighlightIdx = -1;
      }

      let idx = 0;
      for (let i = 0; i < this.timeline.length; i++) {
        if (this.cycleSec >= this.timeline[i].start && this.cycleSec < this.timeline[i].end) {
          idx = i;
          break;
        }
      }

      if (idx !== this.activeActIdx) {
        this._activateAct(idx);
      }

      // Rotación suave de ofertas destacadas dentro del capítulo actual
      const slot = this.timeline[idx];
      const localSec = this.cycleSec - slot.start;
      const list = slot.act.highlights || [];
      if (list.length > 0) {
        const subDur = slot.act.durationSec / list.length;
        const hIdx = Math.min(list.length - 1, Math.floor(localSec / subDur));
        if (hIdx !== this.activeHighlightIdx) {
          this._swapHighlight(list[hIdx], hIdx);
        }
      }

      const pct = (this.cycleSec / this.totalCycleSec) * 100;
      this.dom.cycleProgressFill.style.width = `${pct.toFixed(2)}%`;
    }

    _activateAct(idx) {
      this.activeActIdx = idx;
      this.activeHighlightIdx = -1;
      const act = this.acts[idx];

      // Crossfade Full-Bleed de Escena Cinematográfica 16:9
      const incoming = this.backdropSlot === "A" ? this.dom.backdropB : this.dom.backdropA;
      const outgoing = this.backdropSlot === "A" ? this.dom.backdropA : this.dom.backdropB;

      incoming.style.backgroundImage = `url("${encodeURI(act.sceneImage)}")`;
      incoming.classList.remove("motion-a", "motion-b", "active");
      void incoming.offsetWidth;
      incoming.classList.add(idx % 2 === 0 ? "motion-a" : "motion-b", "active");
      outgoing.classList.remove("active");
      this.backdropSlot = this.backdropSlot === "A" ? "B" : "A";

      this.dom.body.setAttribute("data-accent", act.accent || "gold");
      this.dom.heroCopyBlock.classList.add("is-changing");

      setTimeout(() => {
        this.dom.actKicker.textContent = act.kicker;
        this.dom.actHeadlineTop.textContent = act.headlineTop;
        this.dom.actHeadlineAccent.textContent = act.headlineAccent;
        this.dom.actLead.textContent = act.lead;
        this.dom.qrContextBadge.textContent = act.qrBadge;

        this.railNodes.forEach((node, pIdx) => {
          node.classList.toggle("active", pIdx === act.pillarIndex);
        });

        if (act.highlights && act.highlights[0]) {
          this.activeHighlightIdx = 0;
          this.dom.highlightLabel.textContent = act.highlights[0].label;
          this.dom.highlightValue.textContent = act.highlights[0].value;
        }

        this.dom.heroCopyBlock.classList.remove("is-changing");
      }, 250);

      this.synth.setAct(act, this.cycleCount);
      this.narrator.speakAct(act);
    }

    _swapHighlight(item, hIdx) {
      if (this.activeHighlightIdx === -1) {
        this.activeHighlightIdx = hIdx;
        this.dom.highlightLabel.textContent = item.label;
        this.dom.highlightValue.textContent = item.value;
        return;
      }
      this.activeHighlightIdx = hIdx;
      this.dom.featuredPlaque.classList.add("swapping");
      setTimeout(() => {
        this.dom.highlightLabel.textContent = item.label;
        this.dom.highlightValue.textContent = item.value;
        this.dom.featuredPlaque.classList.remove("swapping");
      }, 210);
    }
  }

  const boot = () => {
    const director = new VidrieraDirector();
    director.start();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
