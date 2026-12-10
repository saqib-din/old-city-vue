<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useContent, useWa } from '../data/content'

const props = defineProps({ material: { type: String, default: '' }, compact: Boolean })
const { t, tm, rt } = useI18n()
const c = useContent()
const wa = useWa()

const has = (slug) => c.value.materials.some((m) => m.slug === slug)
const mat = ref(has(props.material) ? props.material : 'white-sand')
const qty = ref(60)
const areaIdx = ref(0) // index into deliveryAreas; -1 = other emirate
const whenIdx = ref(0)
watch(() => props.material, (v) => { if (has(v)) mat.value = v })

const whens = computed(() => tm('calc.whens').map((w) => rt(w)))
const m = computed(() => c.value.findMaterial(mat.value))
const tonnes = computed(() => Math.round(qty.value * m.value.density))
const areaLabel = computed(() => (areaIdx.value < 0 ? t('common.otherEmirate') : c.value.deliveryAreas[areaIdx.value]))
const fmt = (n) => n.toLocaleString('en-US')

// best truck mix: fewest loads, with a penalty for unused capacity
const plan = computed(() => {
  const trucks = c.value.trucks
  const q = qty.value
  const [p, s, tr] = trucks // 3, 20, 45 m³
  let best = null
  for (let a = 0; a <= Math.ceil(q / tr.m3); a++) {
    for (let b = 0; b <= 6; b++) {
      const rest = q - a * tr.m3 - b * s.m3
      const cc = rest > 0 ? Math.ceil(rest / p.m3) : 0
      const cap = a * tr.m3 + b * s.m3 + cc * p.m3
      if (cap < q) continue
      const cost = a + b + cc + (cap - q) / 15
      if (!best || cost < best.cost) best = { cost, n: [cc, b, a] }
    }
  }
  return [tr, s, p].map((x) => ({ ...x, n: best.n[trucks.indexOf(x)] })).filter((x) => x.n > 0)
})
const loads = computed(() => plan.value.reduce((a, x) => a + x.n, 0))

const params = computed(() => ({ mat: m.value.name, qty: fmt(qty.value), tonnes: fmt(tonnes.value), area: areaLabel.value, when: whens.value[whenIdx.value] }))
const waHref = computed(() => wa('wa.quote', params.value))
const mail = computed(() =>
  `mailto:${c.value.site.email}?subject=${encodeURIComponent(t('wa.priceSubject', { name: m.value.name }))}&body=${encodeURIComponent(t('wa.quote', params.value))}`
)
</script>

<template>
  <div class="calc" :class="{ compact }" v-reveal>
    <div class="calc-in">
      <div class="fld">
        <span class="fld-label">{{ $t('calc.material') }}</span>
        <div class="pick">
          <button v-for="x in c.materials" :key="x.slug" type="button" :class="{ on: mat === x.slug }" :aria-pressed="mat === x.slug" @click="mat = x.slug">
            <img :src="x.img" alt="" />{{ x.name }}
          </button>
        </div>
      </div>
      <div class="fld">
        <label :for="'q-qty' + (compact ? '-c' : '')">{{ $t('calc.quantity') }} <output>{{ fmt(qty) }} m³</output></label>
        <input :id="'q-qty' + (compact ? '-c' : '')" type="range" min="3" max="2700" step="1" v-model.number="qty" />
        <div class="pick plain" style="margin-top:12px">
          <button v-for="v in [3, 20, 45, 90, 450, 1800]" :key="v" type="button" :class="{ on: qty === v }" @click="qty = v">{{ fmt(v) }} m³</button>
        </div>
      </div>
      <div class="grid g2" style="gap:14px">
        <div class="fld" style="margin:0">
          <label :for="'q-area' + (compact ? '-c' : '')">{{ $t('calc.deliverTo') }}</label>
          <select :id="'q-area' + (compact ? '-c' : '')" v-model.number="areaIdx">
            <option v-for="(e, i) in c.deliveryAreas" :key="i" :value="i">{{ e }}</option>
            <option :value="-1">{{ $t('common.otherEmirate') }}</option>
          </select>
        </div>
        <div class="fld" style="margin:0">
          <label :for="'q-when' + (compact ? '-c' : '')">{{ $t('calc.needed') }}</label>
          <select :id="'q-when' + (compact ? '-c' : '')" v-model.number="whenIdx"><option v-for="(w, i) in whens" :key="i" :value="i">{{ w }}</option></select>
        </div>
      </div>
    </div>

    <div class="calc-out">
      <h4>{{ $t('calc.plan') }}</h4>
      <div class="lp-head">
        <img :src="m.img" alt="" />
        <div><b>{{ m.name }}</b><small>{{ $t('calc.tonnes', { qty: fmt(qty), t: fmt(tonnes) }) }}</small></div>
      </div>
      <div v-for="x in plan" :key="x.key" class="lp-row">
        <i class="bi" :class="x.icon"></i>
        <span>{{ x.name }} <small>{{ x.m3 }} m³</small></span>
        <b>× {{ x.n }}</b>
      </div>
      <div class="lp-total"><span>{{ $t('calc.totalLoads') }}</span><b>{{ loads }}</b></div>
      <a :href="waHref" target="_blank" rel="noopener" class="btn btn-wa"><i class="bi bi-whatsapp"></i> {{ $t('calc.send') }}</a>
      <a :href="mail" class="btn btn-outline"><i class="bi bi-envelope"></i> {{ $t('calc.byEmail') }}</a>
      <p class="calc-note">{{ $t('calc.note', { d: m.density }) }}</p>
    </div>
  </div>
</template>
