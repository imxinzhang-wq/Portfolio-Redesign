import styles from "./reel.css?raw";
import { createScenes } from "./scenes.js";

// Scope the phone UI and its animation clocks to the lifetime of this case study.
class DarmiReel extends HTMLElement {
  connectedCallback() {
    const root = this.shadowRoot || this.attachShadow({ mode: "open" });
    this.controller = new AbortController();
    const { signal } = this.controller;
    root.innerHTML = `<style>${styles}</style><div id="darmi-reel" class="swipe" lang="en">
  <div class="pin">
    <div class="frame">
      <div class="phones">
        <div class="device"><div data-demo="meal"></div><button type="button" class="select-phone" aria-label="Play meal logging"></button></div>
        <div class="device"><div data-demo="insights"></div><button type="button" class="select-phone" aria-label="Play insights"></button></div>
        <div class="device"><div data-demo="share"></div><button type="button" class="select-phone" aria-label="Play AI sharing"></button></div>
      </div>
    </div>
  </div>
</div>`;
    const reel = root.getElementById("darmi-reel");
    createScenes(reel, signal);
    bindPlayback(reel, signal);
  }
  disconnectedCallback() {
    this.controller.abort();
  }
}
if (!customElements.get("darmi-reel"))
  customElements.define("darmi-reel", DarmiReel);

function bindPlayback(reel, signal) {
  const devices = [...reel.querySelectorAll(".device")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = matchMedia("(max-width:760px)");

  const strip = reel.querySelector(".phones");

  const settings = { tilt: 10, fade: 0.62 };
  const clamp = (x) => Math.max(0, Math.min(1, x)),
    ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
  // Fractions of the 500svh desktop scroll range.
  const stops = [0.1, 0.38, 0.66, 0.94];
  const buttons = [...reel.querySelectorAll(".select-phone")];
  const screens = [...reel.querySelectorAll("[data-demo]")];
  const decks = screens.map((host) => host.tracks);
  // A visible phone is not necessarily focused. Start on the real first frame.
  const poster = [6500, 0, 5500];
  decks.forEach((tracks, k) =>
    tracks.forEach((track) => {
      track.pause();
      track.currentTime = reduce ? poster[k] : 0;
    }),
  );

  let progress = 0;
  let active = -1;
  let pending = -1;
  let lastPlayed = -1;
  let startFrame;
  let paused = reduce;
  let clickTop = null;
  let switchTimer;

  function setFocus(index) {
    const next = document.hidden || paused || clickTop !== null ? -1 : index;
    if (pending === next) return;
    cancelAnimationFrame(startFrame);
    pending = next;
    if (active !== -1) {
      decks[active].forEach((track) => track.pause());
      screens[active].settle?.();
      buttons[active].setAttribute("aria-pressed", "false");
      active = -1;
    }
    if (next < 0) return;

    // Play on the first focused frame. Cancel if focus moves before it is drawn.
    startFrame = requestAnimationFrame(() => {
      if (
        signal.aborted ||
        pending !== next ||
        document.hidden ||
        clickTop !== null
      )
        return;
      active = next;
      buttons[next].setAttribute("aria-pressed", "true");
      // Brief reversals resume. A genuine change of scene starts at zero.
      if (lastPlayed >= 0 && lastPlayed !== next) {
        decks[lastPlayed].forEach((track) => {
          track.currentTime = 0;
        });
      }
      lastPlayed = next;
      decks[next].forEach((track) => track.play());
    });
  }
  signal.addEventListener("abort", () => cancelAnimationFrame(startFrame), {
    once: true,
  });

  // The opening follows the scroll position directly, as in the original gallery.
  // Only explicit clicks need to animate between two discrete positions.
  let lastPose;
  function paint(p, direct = false) {
    const position = clamp(p);
    // A short reversal near a boundary shouldn't swap the active phone twice.
    // Taper the slack to zero outside the two handoffs. Never trap page scroll.
    const slack = direct
      ? 0
      : 0.012 *
        Math.max(
          ...stops
            .slice(1, -1)
            .map((stop) => ease(1 - Math.abs(position - stop) / 0.11)),
        );
    progress = Math.max(position - slack, Math.min(progress, position + slack));
    const spread = ease(position / stops[0]);
    const weights = devices.map(
      (_, i) =>
        ease((progress - stops[i] + 0.032) / 0.064) *
        (1 - ease((progress - stops[i + 1] + 0.032) / 0.064)),
    );

    // A weight of one means scale and tint have both reached their final values.
    setFocus(spread === 1 ? weights.indexOf(1) : -1);
    const pose = [spread, ...weights];
    if (lastPose && lastPose.every((value, i) => value === pose[i])) return;
    lastPose = pose;
    const amount = weights.reduce((a, b) => a + b, 0);
    devices.forEach((el, i) => {
      const s = i - 1,
        w = weights[i];
      const stack = 1 - spread,
        pos = s * (stack * 47 + spread * 109);

      const scale =
        1 -
        stack * (0.05 + 0.095 * Math.abs(s)) +
        0.045 * w -
        (amount - w) * 0.045;

      el.style.transform =
        "translate(-50%,-50%) translate(" +
        pos +
        "%," +
        stack * (Math.abs(s) * 7 - 2) +
        "%) rotate(" +
        s * settings.tilt * stack +
        "deg) scale(" +
        scale +
        ")";
      buttons[i].style.setProperty(
        "--tint",
        String((amount - w) * (1 - settings.fade)),
      );
      // Keep the centre phone in front until the cards have separated.
      el.style.zIndex = i === 1 ? "3" : "1";
    });
  }
  // Require horizontal snap and enough vertical visibility to read the UI.
  function mobileView() {
    const boxes = devices.map((d) => d.getBoundingClientRect());
    const distance = boxes.map((b) =>
      Math.abs(b.left + b.width / 2 - document.documentElement.clientWidth / 2),
    );
    // Interpolate by actual swipe distance instead of snapping opacity halfway.
    const step = Math.max(1, Math.abs(boxes[1].left - boxes[0].left));
    devices.forEach((device, i) => {
      const weight = ease(1 - distance[i] / step);
      device.style.setProperty("--swipe-opacity", String(0.65 + 0.35 * weight));
    });
    const next = distance.indexOf(Math.min(...distance));
    const box = boxes[next];
    const visible = Math.min(innerHeight, box.bottom) - Math.max(0, box.top);
    const centered = distance[next] <= 2;
    const readable = visible >= Math.min(innerHeight, box.height) * 0.8;
    setFocus(centered && readable ? next : -1);
  }
  function stopSwitch() {
    clickTop = null;
    clearTimeout(switchTimer);
    reel.classList.remove("switching");
  }
  function finishSwitch() {
    stopSwitch();
    scrollView();
  }
  signal.addEventListener("abort", stopSwitch, { once: true });
  buttons.forEach((button, i) =>
    button.addEventListener(
      "click",
      () => {
        paused = false;
        if (mobile.matches) {
          const behavior = reduce ? "instant" : "smooth";

          const next = i === pending && !reduce ? (i + 1) % devices.length : i;
          setFocus(-1);
          strip.scrollTo({
            left:
              devices[next].offsetLeft +
              (devices[next].offsetWidth - strip.clientWidth) / 2,
            behavior,
          });
          if (next === i) mobileView();
          return;
        }
        // Leave a full viewport for reading after a click.
        const target = stops[i] + 0.06;
        const distance =
          reel.offsetHeight - reel.querySelector(".pin").offsetHeight;
        // Keep the native scroll position in sync without playing intermediate scenes.
        const replay = active === i;
        setFocus(-1);
        if (replay)
          decks[i].forEach((track) => {
            track.currentTime = 0;
          });
        clickTop =
          window.scrollY + reel.getBoundingClientRect().top + distance * target;
        reel.classList.add("switching");
        clearTimeout(switchTimer);
        switchTimer = setTimeout(finishSwitch, reduce ? 0 : 500);
        window.scrollTo({ top: clickTop, behavior: "instant" });
        paint(target, true);
      },
      { signal },
    ),
  );
  function scrollView() {
    if (clickTop !== null && Math.abs(window.scrollY - clickTop) > 1)
      stopSwitch();
    if (mobile.matches) {
      if (clickTop !== null) stopSwitch();
      lastPose = null;
      mobileView();
      return;
    }
    const distance =
      reel.offsetHeight - reel.querySelector(".pin").offsetHeight;
    paint(-reel.getBoundingClientRect().top / Math.max(1, distance));
  }
  strip.addEventListener(
    "scroll",
    () => {
      if (mobile.matches) mobileView();
    },
    { passive: true, signal },
  );
  window.addEventListener("scroll", scrollView, { passive: true, signal });
  window.addEventListener("resize", scrollView, { signal });
  document.addEventListener("visibilitychange", scrollView, { signal });
  scrollView();

  const observer = new ResizeObserver(scrollView);
  observer.observe(reel);
  signal.addEventListener("abort", () => observer.disconnect(), { once: true });
}
