<script setup>
import { ref, computed, watch } from 'vue'
import { materials, trucks, site, waLink, deliveryAreas } from '../data/site'

const props = defineProps({ material: { type: String, default: '' }, compact: Boolean })

const mat = ref(materials.some((m) => m.slug === props.material) ? props.material : materials[0].slug)
const qty = ref(60)
const area = ref(deliveryAreas[0])
const when = ref('As soon as possible')
const whens = ['As soon as possible', 'Tomorrow', 'This week', 'Planning ahead']
watch(() => props.material, (v) => { if (materials.some((m) => m.slug === v)) mat.value = v })

const m = computed(() => materials.find((x) => x.slug === mat.value))
const tonnes = computed(() => Math.round(qty.value * m.value.density))

// best truck mix: fewest loads, with a penalty for unused capacity
const plan = computed(() => {
  const q = qty.value
  const [p, s, t] = trucks // 3, 20, 45 m³
  let best = null
  for (let a = 0; a <= Math.ceil(q / t.m3); a++) {
    for (let b = 0; b <= 6; b++) {
      const rest = q - a * t.m3 - b * s.m3
      const c = rest > 0 ? Math.ceil(rest / p.m3) : 0
      const cap = a * t.m3 + b * s.m3 + c * p.m3
      if (cap < q) continue
      const cost = a + b + c + (cap - q) / 15
      if (!best || cost < best.cost) best = { cost, n: [c, b, a] }
    }
  }
  return [t, s, p].map((x) => ({ ...x, n: best.n[trucks.indexOf(x)] })).filter((x) => x.n > 0)
})
const loads = computed(() => plan.value.reduce((a, t) => a + t.n, 0))

const msg = computed(() =>
  `Hello Old City Sand Washing LLC, I would like a price.\nMaterial: ${m.value.name}\nQuantity: ${qty.value} m³ (≈ ${tonnes.value} t)\nDelivery: ${area.value}\nNeeded: ${when.value}`
)
const wa = computed(() => waLink(msg.value))
const mail = computed(() =>
  `mailto:${site.email}?subject=${encodeURIComponent('Price request - ' + m.value.name)}&body=${encodeURIComponent(msg.value)}`
)
</script>

<template>
  <div class="calc" :class="{ compact }" v-reveal>
    <div class="calc-in">
      <div class="fld">
        <span class="fld-label">Material</span>
        <div class="pick">
          <button v-for="x in materials" :key="x.slug" type="button" :class="{ on: mat === x.slug }" @click="mat = x.slug">
            <img :src="x.img" alt="" />{{ x.name }}
          </button>
        </div>
      </div>
      <div class="fld">
        <label for="q-qty">Quantity <output>{{ qty.toLocaleString('en-US') }} m³</output></label>
        <input id="q-qty" type="range" min="3" max="2700" step="1" v-model.number="qty" />
        <div class="pick plain" style="margin-top:12px">
          <button v-for="v in [3, 20, 45, 90, 450, 1800]" :key="v" type="button" :class="{ on: qty === v }" @click="qty = v">{{ v.toLocaleString('en-US') }} m³</button>
        </div>
      </div>
      <div class="grid g2" style="gap:14px">
        <div class="fld" style="margin:0">
          <label for="q-area">Deliver to</label>
          <select id="q-area" v-model="area"><option v-for="e in deliveryAreas" :key="e">{{ e }}</option><option>Other emirate</option></select>
        </div>
        <div class="fld" style="margin:0">
          <label for="q-when">Needed</label>
          <select id="q-when" v-model="when"><option v-for="w in whens" :key="w">{{ w }}</option></select>
        </div>
      </div>
    </div>

    <div class="calc-out">
      <h4>Your load plan</h4>
      <div class="lp-head">
        <img :src="m.img" alt="" />
        <div><b>{{ m.name }}</b><small>{{ qty.toLocaleString('en-US') }} m³ · ≈ {{ tonnes.toLocaleString('en-US') }} tonnes</small></div>
      </div>
      <div v-for="t in plan" :key="t.key" class="lp-row">
        <i class="bi" :class="t.icon"></i>
        <span>{{ t.name }} <small>{{ t.m3 }} m³</small></span>
        <b>× {{ t.n }}</b>
      </div>
      <div class="lp-total"><span>Total truck loads</span><b>{{ loads }}</b></div>
      <a :href="wa" target="_blank" rel="noopener" class="btn btn-wa"><i class="bi bi-whatsapp"></i> Send for a price</a>
      <a :href="mail" class="btn btn-outline"><i class="bi bi-envelope"></i> Request by email</a>
      <p class="calc-note">Weights are estimates (≈ {{ m.density }} t/m³ loose). Minimum order 3 m³; road base from 20 m³. Final price confirmed by our team.</p>
    </div>
  </div>
</template>
