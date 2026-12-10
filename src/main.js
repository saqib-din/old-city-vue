import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { i18n, localeReady } from "./i18n";
import "./assets/main.css";

const app = createApp(App);
const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// v-reveal : fade-up on scroll. Usage: v-reveal  or  v-reveal="2" (delay step 1-4)
let io = null;
if ("IntersectionObserver" in window) {
  io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 },
  );
}
app.directive("reveal", {
  mounted(el, binding) {
    el.classList.add("rv");
    if (binding.value) el.classList.add("d" + binding.value);
    io ? io.observe(el) : el.classList.add("in");
  },
});

// v-count="2700" : counts up from 0 when it scrolls into view
app.directive("count", {
  mounted(el, { value, arg }) {
    const end = Number(value) || 0;
    const fmt = (n) => (arg === "plain" ? String(n) : n.toLocaleString("en-US"));
    if (reduced || !("IntersectionObserver" in window)) { el.textContent = fmt(end); return; }
    el.textContent = "0";
    const ob = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ob.disconnect();
      const t0 = performance.now(), dur = 1600;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    ob.observe(el);
  },
});

localeReady.finally(() => app.use(i18n).use(router).mount("#app"));
