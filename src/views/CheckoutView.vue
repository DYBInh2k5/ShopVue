<template>
  <div class="checkout-page">
    <StatusBar />
    <header class="top-bar">
      <button class="icon-btn" @click="$router.back()">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </button>
      <h1>Checkout</h1>
      <div style="width:32px"></div>
    </header>

    <!-- Steps -->
    <div class="steps">
      <div v-for="(step, i) in steps" :key="i" class="step" :class="{ active: currentStep === i, done: currentStep > i }">
        <div class="step-circle">
          <svg v-if="currentStep > i" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          <span v-else>{{ i + 1 }}</span>
        </div>
        <span class="step-label">{{ step }}</span>
      </div>
    </div>

    <!-- Step 1: Address -->
    <div v-if="currentStep === 0" class="step-content">
      <h3>Delivery Address</h3>
      <div class="form">
        <div class="row-2">
          <div class="field">
            <label>First Name</label>
            <input v-model="address.firstName" placeholder="John" />
          </div>
          <div class="field">
            <label>Last Name</label>
            <input v-model="address.lastName" placeholder="Doe" />
          </div>
        </div>
        <div class="field">
          <label>Phone</label>
          <input v-model="address.phone" placeholder="+1 234 567 8900" />
        </div>
        <div class="field">
          <label>Address</label>
          <input v-model="address.street" placeholder="123 Main Street" />
        </div>
        <div class="row-2">
          <div class="field">
            <label>City</label>
            <input v-model="address.city" placeholder="New York" />
          </div>
          <div class="field">
            <label>ZIP Code</label>
            <input v-model="address.zip" placeholder="10001" />
          </div>
        </div>
      </div>
    </div>

    <!-- Step 2: Payment -->
    <div v-if="currentStep === 1" class="step-content">
      <h3>Payment Method</h3>
      <div class="payment-options">
        <label v-for="method in paymentMethods" :key="method.id" class="payment-option" :class="{ selected: selectedPayment === method.id }">
          <input type="radio" v-model="selectedPayment" :value="method.id" />
          <span class="payment-icon">{{ method.icon }}</span>
          <span class="payment-name">{{ method.name }}</span>
          <div class="radio-dot" :class="{ active: selectedPayment === method.id }"></div>
        </label>
      </div>
      <div v-if="selectedPayment === 'card'" class="card-form">
        <div class="field">
          <label>Card Number</label>
          <input v-model="card.number" placeholder="1234 5678 9012 3456" maxlength="19" />
        </div>
        <div class="row-2">
          <div class="field">
            <label>Expiry</label>
            <input v-model="card.expiry" placeholder="MM/YY" maxlength="5" />
          </div>
          <div class="field">
            <label>CVV</label>
            <input v-model="card.cvv" placeholder="123" maxlength="3" type="password" />
          </div>
        </div>
      </div>
    </div>

    <!-- Step 3: Review -->
    <div v-if="currentStep === 2" class="step-content">
      <h3>Order Review</h3>
      <div class="review-items">
        <div v-for="item in items" :key="`${item.id}-${item.size}`" class="review-item">
          <img :src="item.images[0]" :alt="item.name" />
          <div class="review-info">
            <p>{{ item.name }}</p>
            <span>Size: {{ item.size }} × {{ item.qty }}</span>
          </div>
          <p class="review-price">${{ (item.price * item.qty).toFixed(2) }}</p>
        </div>
      </div>
      <div class="review-summary">
        <div class="sum-row"><span>Subtotal</span><span>${{ totalPrice.toFixed(2) }}</span></div>
        <div class="sum-row"><span>Shipping</span><span class="free">Free</span></div>
        <div class="sum-row total"><span>Total</span><span>${{ totalPrice.toFixed(2) }}</span></div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="bottom-bar">
      <button v-if="currentStep > 0" class="back-step-btn" @click="currentStep--">Back</button>
      <button class="next-btn" :class="{ full: currentStep === 0 }" @click="handleNext" :disabled="loading">
        <span v-if="loading">Processing...</span>
        <span v-else-if="currentStep < 2">Continue</span>
        <span v-else>Place Order  •  ${{ totalPrice.toFixed(2) }}</span>
      </button>
    </div>
  </div>
</template>

<script>
import StatusBar from '../components/StatusBar.vue'
import { useCart } from '../store/cart.js'
import { useAuth } from '../store/auth.js'

export default {
  name: 'CheckoutView',
  components: { StatusBar },
  setup() {
    const { items, totalPrice, clearCart } = useCart()
    const { addOrder } = useAuth()
    return { items, totalPrice, clearCart, addOrder }
  },
  data() {
    return {
      currentStep: 0,
      steps: ['Address', 'Payment', 'Review'],
      loading: false,
      address: { firstName: '', lastName: '', phone: '', street: '', city: '', zip: '' },
      selectedPayment: 'card',
      card: { number: '', expiry: '', cvv: '' },
      paymentMethods: [
        { id: 'card', name: 'Credit / Debit Card', icon: '💳' },
        { id: 'paypal', name: 'PayPal', icon: '🅿️' },
        { id: 'cod', name: 'Cash on Delivery', icon: '💵' }
      ]
    }
  },
  methods: {
    async handleNext() {
      if (this.currentStep < 2) { this.currentStep++; return }
      this.loading = true
      await new Promise(r => setTimeout(r, 1500))
      this.addOrder({ items: [...this.items], total: this.totalPrice })
      this.clearCart()
      this.$router.push('/order-success')
    }
  }
}
</script>

<style scoped>
.checkout-page { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); padding-bottom: 90px; }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 0 20px; height: 56px; }
.top-bar h1 { font-size: 18px; font-weight: 700; color: var(--text-primary); }
.icon-btn { background: none; border: none; cursor: pointer; color: var(--text-primary); }

.steps { display: flex; align-items: center; padding: 16px 20px; gap: 0; }
.step { display: flex; align-items: center; gap: 8px; flex: 1; }
.step:not(:last-child)::after { content: ''; flex: 1; height: 1px; background: var(--border); margin: 0 8px; }
.step-circle { width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: var(--text-muted); background: var(--surface); flex-shrink: 0; }
.step.active .step-circle { border-color: var(--accent); color: var(--accent); }
.step.done .step-circle { border-color: var(--accent); background: var(--accent); color: #fff; }
.step-label { font-size: 12px; color: var(--text-muted); white-space: nowrap; }
.step.active .step-label { color: var(--accent); font-weight: 600; }

.step-content { padding: 0 16px; }
.step-content h3 { font-size: 16px; font-weight: 700; color: var(--text-primary); margin-bottom: 16px; }
.form { display: flex; flex-direction: column; gap: 12px; }
.row-2 { display: flex; gap: 12px; }
.row-2 .field { flex: 1; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field label { font-size: 13px; font-weight: 600; color: var(--text-secondary); }
.field input { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 13px 16px; font-size: 14px; color: var(--text-primary); outline: none; }
.field input:focus { border-color: var(--accent); }

.payment-options { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }
.payment-option { display: flex; align-items: center; gap: 12px; background: var(--surface); border-radius: 14px; padding: 16px; cursor: pointer; border: 2px solid transparent; transition: border-color 0.2s; }
.payment-option input { display: none; }
.payment-option.selected { border-color: var(--accent); }
.payment-icon { font-size: 22px; }
.payment-name { flex: 1; font-size: 15px; font-weight: 500; color: var(--text-primary); }
.radio-dot { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--border); transition: all 0.2s; }
.radio-dot.active { border-color: var(--accent); background: var(--accent); }
.card-form { display: flex; flex-direction: column; gap: 12px; }

.review-items { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }
.review-item { display: flex; align-items: center; gap: 12px; background: var(--surface); border-radius: 12px; padding: 12px; }
.review-item img { width: 56px; height: 56px; border-radius: 10px; object-fit: cover; }
.review-info { flex: 1; }
.review-info p { font-size: 14px; font-weight: 600; color: var(--text-primary); margin: 0 0 4px; }
.review-info span { font-size: 12px; color: var(--text-muted); }
.review-price { font-size: 14px; font-weight: 700; color: var(--accent); }
.review-summary { background: var(--surface); border-radius: 14px; padding: 16px; }
.sum-row { display: flex; justify-content: space-between; font-size: 14px; color: var(--text-secondary); margin-bottom: 10px; }
.sum-row.total { font-size: 16px; font-weight: 700; color: var(--text-primary); margin-bottom: 0; }
.free { color: #22C55E; font-weight: 600; }

.bottom-bar { position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 390px; display: flex; gap: 12px; padding: 12px 20px; background: var(--nav-bg); box-shadow: 0 -1px 0 var(--border); }
.back-step-btn { padding: 0 20px; height: 52px; border-radius: 14px; background: var(--surface); border: 1px solid var(--border); color: var(--text-primary); font-size: 15px; font-weight: 600; cursor: pointer; }
.next-btn { flex: 1; height: 52px; border-radius: 14px; background: var(--accent); color: #fff; border: none; font-size: 15px; font-weight: 700; cursor: pointer; }
.next-btn.full { width: 100%; }
.next-btn:disabled { opacity: 0.7; }
</style>
