<script setup>
import { ref, computed, watch } from 'vue'
import { products, site, waLink, emirates } from '../data/site'

const props = defineProps({ material: { type: String, default: '' }, compact: Boolean })
const options = products.filter((p) => !p.service).map((p) => p.name)
const whens = ['As soon as possible', 'Within this week', 'Within this month', 'Planning ahead']

const mat = ref(options.includes(props.material) ? props.material : options[0])
const qty = ref(50)
const emirate = ref('Dubai')
const when = ref(whens[0])
watch(() => props.material, (v) => { if (options.includes(v)) mat.value = v })

const msg = computed(
  () => `Hello Old City Sand Washing LLC, I would like a quote.\nMaterial: ${mat.value}\nQuantity: ${qty.value} tons\nDelivery: ${emirate.value}\nNeeded: ${when.value}`
)
const wa = computed(() => waLink(msg.value))
const mail = computed(
  () => `mailto:${site.email}?subject=${encodeURIComponent('Quote Request - ' + mat.value)}&body=${encodeURIComponent(msg.value)}`
)
</script>

<template>
  <div class="est" :class="{ compact }" v-reveal>
    <div>
      <div class="field">
        <label for="q-mat">Material</label>
        <select id="q-mat" v-model="mat"><option v-for="o in options" :key="o">{{ o }}</option></select>
      </div>
      <div class="field">
        <label for="q-qty">Quantity (tons) <output>{{ qty }}</output></label>
        <input id="q-qty" type="range" min="5" max="1000" step="5" v-model.number="qty" />
      </div>
      <div class="field">
        <label for="q-em">Delivery Emirate</label>
        <select id="q-em" v-model="emirate"><option v-for="e in emirates" :key="e">{{ e }}</option></select>
      </div>
      <div class="field" style="margin-bottom:0">
        <label for="q-when">Needed By</label>
        <select id="q-when" v-model="when"><option v-for="w in whens" :key="w">{{ w }}</option></select>
      </div>
    </div>
    <div class="est-out">
      <h4>Your Order Summary</h4>
      <div class="est-line">{{ mat }}</div>
      <div class="est-line grad" style="font-size:2.3rem">{{ qty }} tons</div>
      <div class="est-line" style="font-size:1.05rem;color:var(--muted)">Deliver to {{ emirate }} · {{ when }}</div>
      <a :href="wa" target="_blank" rel="noopener" class="btn btn-gold"><i class="bi bi-whatsapp"></i> Send Quote Request</a>
      <a :href="mail" class="btn btn-ghost"><i class="bi bi-envelope"></i> Request by Email</a>
      <div class="est-msg">Final pricing is confirmed by our team based on material, quantity and delivery location.</div>
    </div>
  </div>
</template>
