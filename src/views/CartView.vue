<template>
  <div class="cart-page">
    <StatusBar />
    <header class="top-bar">
      <button class="icon-btn" @click="$router.back()">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </button>
      <h1>My Cart <span v-if="items.length">({{ items.length }})</span></h1>
      <button v-if="items.length" class="icon-btn" @click="clearCart">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
      </button>
      <div v-else style="width:32px"></div>
    </header>

    <div v-if="items.length === 0" class="empty-cart">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--border)" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
      <p>Your cart is empty</p>
      <button @click="$router.push('/products')">Start Shopping</button>
    </div>

    <template v-else>
      <div class="cart-items">
        <div
          v-for="item in items" :key="`${item.id}-${item.size}`"
          class="cart-item-wrap"
          @touchstart="swipeStart($event, item)"
          @touchmove="swipeMove($event, item)"
          @touchend="swipeEnd(item)"
        >
          <div class="swipe-delete">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
          </div>
          <div class="cart-item" :style="{ transform: `translateX(${item._swipeX || 0}px)` }">
            <img :src="item.images[0]" :alt="item.name" @click="$router.push(`/products/${item.id}`)" />
            <div class="item-info">
              <p class="item-name">{{ item.name }}</p>
              <p class="item-size">Size: {{ item.size }}</p>
              <p class="item-price">${{ item.price }}</p>
            </div>
            <div class="item-qty">
              <button class="qty-btn plus" @click="increment(item.id, item.size)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </button>
              <span>{{ item.qty }}</span>
              <button class="qty-btn minus" @click="decrement(item.id, item.size)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="promo-section">
        <div class="promo-input">
          <input v-model="promoCode" placeholder="Promo code" />
        </div>
        <button class="apply-btn">Apply</button>
      </div>

      <div class="summary-card">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${{ totalPrice.toFixed(2) }}</span></div>
        <div class="summary-row"><span>Shipping</span><span class="free">Free</span></div>
        <div class="divider"></div>
        <div class="summary-row total"><span>Total</span><span class="total-price">${{ totalPrice.toFixed(2) }}</span></div>
      </div>

      <div class="checkout-bar">
        <button class="checkout-btn" @click="$router.push('/checkout')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
          Checkout  •  ${{ totalPrice.toFixed(2) }}
        </button>
      </div>
    </template>
  </div>
</template>

<script>
import StatusBar from '../components/StatusBar.vue'
import { useCart } from '../store/cart.js'
import { reactive } from 'vue'

export default {
  name: 'CartView',
  components: { StatusBar },
  setup() {
    const { items, totalPrice, increment, decrement, clearCart } = useCart()
    return { items, totalPrice, increment, decrement, clearCart }
  },
  data() {
    return { promoCode: '', swipeTouchX: 0, swipingItem: null }
  },
  methods: {
    swipeStart(e, item) {
      this.swipeTouchX = e.touches[0].clientX
      this.swipingItem = item
    },
    swipeMove(e, item) {
      const diff = e.touches[0].clientX - this.swipeTouchX
      if (diff < 0) item._swipeX = Math.max(diff, -80)
    },
    swipeEnd(item) {
      if ((item._swipeX || 0) < -60) {
        this.decrement(item.id, item.size)
        item._swipeX = 0
      } else {
        item._swipeX = 0
      }
    }
  }
}
</script>

<style scoped>
.cart-page { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); padding-bottom: 90px; }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 0 20px; height: 56px; }
.top-bar h1 { font-size: 18px; font-weight: 700; color: var(--text-primary); }
.top-bar h1 span { color: var(--text-muted); font-weight: 400; }
.icon-btn { background: none; border: none; cursor: pointer; color: var(--text-primary); }

.empty-cart { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 60px 0; }
.empty-cart p { color: var(--text-muted); font-size: 15px; }
.empty-cart button { background: var(--accent); color: #fff; border: none; padding: 12px 24px; border-radius: 12px; font-size: 14px; font-weight: 600; cursor: pointer; }

.cart-items { display: flex; flex-direction: column; gap: 10px; padding: 0 16px 16px; }
.cart-item-wrap { position: relative; border-radius: 16px; overflow: hidden; }
.swipe-delete { position: absolute; right: 0; top: 0; bottom: 0; width: 80px; background: #E53E3E; display: flex; align-items: center; justify-content: center; }
.cart-item { display: flex; gap: 12px; align-items: center; background: var(--surface); padding: 12px; transition: transform 0.2s; }
.cart-item img { width: 80px; height: 80px; border-radius: 12px; object-fit: cover; cursor: pointer; }
.item-info { flex: 1; }
.item-name { font-size: 14px; font-weight: 600; color: var(--text-primary); margin: 0 0 4px; }
.item-size { font-size: 12px; color: var(--text-muted); margin: 0 0 4px; }
.item-price { font-size: 15px; font-weight: 700; color: var(--accent); margin: 0; }
.item-qty { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.qty-btn { width: 28px; height: 28px; border-radius: 8px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; }
.qty-btn.plus { background: var(--accent); }
.qty-btn.plus svg { stroke: #fff; }
.qty-btn.minus { background: var(--input-bg); color: var(--text-primary); }
.item-qty span { font-size: 14px; font-weight: 600; color: var(--text-primary); }

.promo-section { display: flex; gap: 8px; padding: 0 16px 16px; }
.promo-input { flex: 1; height: 48px; border-radius: 12px; background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; padding: 0 16px; }
.promo-input input { border: none; outline: none; font-size: 14px; color: var(--text-primary); width: 100%; background: transparent; }
.promo-input input::placeholder { color: var(--text-muted); }
.apply-btn { height: 48px; padding: 0 20px; border-radius: 12px; background: var(--text-primary); color: var(--bg); border: none; font-size: 14px; font-weight: 600; cursor: pointer; }

.summary-card { background: var(--surface); margin: 0 16px; border-radius: 16px; padding: 16px; }
.summary-card h3 { font-size: 16px; font-weight: 700; color: var(--text-primary); margin: 0 0 12px; }
.summary-row { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; color: var(--text-secondary); }
.free { color: #22C55E; font-weight: 600; }
.divider { height: 1px; background: var(--border); margin: 8px 0; }
.total { font-size: 16px; font-weight: 700; color: var(--text-primary); margin-bottom: 0; }
.total-price { font-size: 18px; font-weight: 700; color: var(--accent); }

.checkout-bar { position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 390px; padding: 12px 20px; background: var(--nav-bg); box-shadow: 0 -1px 0 var(--border); }
.checkout-btn { width: 100%; height: 52px; border-radius: 14px; background: var(--accent); color: #fff; border: none; font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; }
</style>
