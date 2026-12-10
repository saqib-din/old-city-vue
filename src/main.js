import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./assets/style.css";

const app = createApp(App);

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

app.use(router).mount("#app");
