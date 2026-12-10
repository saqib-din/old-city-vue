// While a page with a full-bleed hero is mounted, <html> gets .has-hero so the
// navbar can float transparently over the image until the user scrolls.
import { onMounted, onBeforeUnmount } from 'vue'

let count = 0
const sync = () => document.documentElement.classList.toggle('has-hero', count > 0)

export function useHeroHeader() {
  onMounted(() => { count++; sync() })
  onBeforeUnmount(() => { count = Math.max(0, count - 1); sync() })
}
