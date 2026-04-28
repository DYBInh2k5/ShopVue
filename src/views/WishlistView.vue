<template>
  <div class="wishlist-page">
    <StatusBar />
    <header class="top-bar">
      <button class="icon-btn" @click="$router.back()">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </button>
      <h1>Wishlist <span v-if="items.length">({{ items.length }})</span></h1>
      <div style="width:32px"></div>
    </header>

    <div v-if="items.length === 0" class="empty">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--border)" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      <p>Your wishlist is empty</p>
      <button @click="$router.push('/products')">Explore Products</button>
    </div>

    <div v-else class="grid">
      <div v-for="product in items" :key="product.id" class="product-card" @click="$router.push(`/products/${product.id}`)">
        <div class="product-img">
          <img :src="product.images[0]" :alt="product.name" />
          <button class="remove-btn" @click.stop="toggle(product)">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF6B35" stroke="#FF6B35" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
        <div class="product-info">
          <p class="product-name">{{ product.name }}</p>
          <p class="product-price">${{ product.price }}</p>
          <button class="add-cart-btn" @click.stop="addToCart(product, product.sizes[0])">Add to Cart</button>
        </div>
      </div>
    </div>

    <BottomNav />
  </div>
</template>

<script>
import StatusBar from '../components/StatusBar.vue'
import BottomNav from '../components/BottomNav.vue'
import { useWishlist } from '../store/wishlist.js'
import { useCart } from '../store/cart.js'

export default {
  name: 'WishlistView',
  components: { StatusBar, BottomNav },
  setup() {
    const { items, toggle } = useWishlist()
    const { addToCart } = useCart()
    return { items, toggle, addToCart }
  }
}
</script>

<style scoped>
.wishlist-page { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 0 20px; height: 56px; }
.top-bar h1 { font-size: 18px; font-weight: 700; color: var(--text-primary); }
.top-bar h1 span { color: var(--text-muted); font-weight: 400; }
.icon-btn { background: none; border: none; cursor: pointer; color: var(--text-primary); }

.empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 60px 0; }
.empty p { color: var(--text-muted); font-size: 15px; }
.empty button { background: var(--accent); color: #fff; border: none; padding: 12px 24px; border-radius: 12px; font-size: 14px; font-weight: 600; cursor: pointer; }

.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 0 16px 16px; }
.product-card { background: var(--surface); border-radius: 16px; overflow: hidden; cursor: pointer; }
.product-img { height: 150px; position: relative; }
.product-img img { width: 100%; height: 100%; object-fit: cover; }
.remove-btn { position: absolute; top: 8px; right: 8px; background: rgba(255,255,255,0.9); border: none; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.product-info { padding: 10px 12px 12px; }
.product-name { font-size: 13px; font-weight: 600; color: var(--text-primary); margin: 0 0 4px; }
.product-price { font-size: 14px; font-weight: 700; color: var(--accent); margin: 0 0 8px; }
.add-cart-btn { width: 100%; padding: 8px; border-radius: 8px; background: var(--accent); color: #fff; border: none; font-size: 12px; font-weight: 600; cursor: pointer; }
</style>
