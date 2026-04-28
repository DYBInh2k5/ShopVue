<template>
  <div v-if="product" class="detail-page">
    <StatusBar />

    <header class="top-bar">
      <button class="icon-btn" @click="$router.back()">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </button>
      <h1>Product Detail</h1>
      <button class="icon-btn heart-btn" @click="wishlist.toggle(product)">
        <svg width="24" height="24" viewBox="0 0 24 24" :fill="isWishlisted(product.id) ? '#FF6B35' : 'none'" stroke="#FF6B35" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
    </header>

    <!-- Image Gallery -->
    <div class="gallery" @touchstart="onTouchStart" @touchend="onTouchEnd">
      <div class="gallery-track" :style="{ transform: `translateX(-${activeImg * 100}%)` }">
        <div v-for="(img, i) in product.images" :key="i" class="gallery-slide">
          <img :src="img" :alt="product.name" />
        </div>
      </div>
      <div class="img-dots">
        <span v-for="(_, i) in product.images" :key="i" class="dot" :class="{ active: activeImg === i }" @click="activeImg = i"></span>
      </div>
    </div>

    <div class="detail-info">
      <div class="brand-row">
        <span class="brand-badge">{{ product.brand }}</span>
        <div class="rating-row">
          <span class="stars">{{ '★'.repeat(Math.floor(product.rating)) }}</span>
          <span class="rating-count">{{ product.rating }} ({{ (product.reviews/1000).toFixed(1) }}k)</span>
        </div>
      </div>
      <h2 class="product-name">{{ product.name }}</h2>
      <div class="price-row">
        <span class="current-price">${{ product.price }}</span>
        <span v-if="product.oldPrice" class="old-price">${{ product.oldPrice }}</span>
        <span v-if="product.discount" class="discount-badge">-{{ product.discount }}%</span>
      </div>
      <p class="size-label">Select Size</p>
      <div class="size-row">
        <button v-for="size in product.sizes" :key="size" class="size-btn" :class="{ active: selectedSize === size }" @click="selectedSize = size">{{ size }}</button>
      </div>
    </div>

    <div class="desc-section">
      <h3>Description</h3>
      <p>{{ product.description }}</p>
    </div>

    <!-- Reviews preview -->
    <div class="reviews-section">
      <h3>Reviews <span class="review-count">({{ product.reviews.toLocaleString() }})</span></h3>
      <div v-for="review in mockReviews" :key="review.id" class="review-item">
        <div class="review-header">
          <div class="reviewer-avatar">{{ review.name[0] }}</div>
          <div>
            <p class="reviewer-name">{{ review.name }}</p>
            <span class="review-stars">{{ '★'.repeat(review.rating) }}</span>
          </div>
        </div>
        <p class="review-text">{{ review.text }}</p>
      </div>
    </div>

    <div class="add-to-cart-bar">
      <div class="qty-frame">
        <button @click="qty = Math.max(1, qty - 1)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <span>{{ qty }}</span>
        <button @click="qty++">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
      </div>
      <button class="add-btn" @click="handleAddToCart">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        Add to Cart
      </button>
    </div>

    <!-- Toast -->
    <transition name="slide-up">
      <div v-if="showToast" class="toast">✓ Added to cart!</div>
    </transition>
  </div>
</template>

<script>
import StatusBar from '../components/StatusBar.vue'
import { products } from '../data/products.js'
import { useCart } from '../store/cart.js'
import { useWishlist } from '../store/wishlist.js'

export default {
  name: 'ProductDetailView',
  components: { StatusBar },
  setup() {
    const { addToCart } = useCart()
    const wishlist = useWishlist()
    return { addToCart, wishlist, isWishlisted: wishlist.isWishlisted }
  },
  data() {
    return {
      product: null, selectedSize: null, qty: 1,
      activeImg: 0, touchStartX: 0, showToast: false,
      mockReviews: [
        { id: 1, name: 'Sarah M.', rating: 5, text: 'Absolutely love this! Great quality and fast shipping.' },
        { id: 2, name: 'James K.', rating: 4, text: 'Very comfortable and stylish. Runs true to size.' }
      ]
    }
  },
  mounted() {
    const id = parseInt(this.$route.params.id)
    this.product = products.find(p => p.id === id)
    if (this.product) this.selectedSize = this.product.sizes[0]
  },
  methods: {
    handleAddToCart() {
      if (!this.selectedSize) return
      for (let i = 0; i < this.qty; i++) this.addToCart(this.product, this.selectedSize)
      this.showToast = true
      setTimeout(() => { this.showToast = false }, 2000)
    },
    onTouchStart(e) { this.touchStartX = e.touches[0].clientX },
    onTouchEnd(e) {
      const diff = this.touchStartX - e.changedTouches[0].clientX
      if (Math.abs(diff) > 50) {
        if (diff > 0) this.activeImg = Math.min(this.activeImg + 1, this.product.images.length - 1)
        else this.activeImg = Math.max(this.activeImg - 1, 0)
      }
    }
  }
}
</script>

<style scoped>
.detail-page { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); padding-bottom: 80px; }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 0 20px; height: 56px; }
.top-bar h1 { font-size: 18px; font-weight: 700; color: var(--text-primary); }
.icon-btn { background: none; border: none; cursor: pointer; padding: 4px; color: var(--text-primary); }

.gallery { position: relative; overflow: hidden; height: 300px; background: var(--surface); }
.gallery-track { display: flex; height: 100%; transition: transform 0.3s ease; }
.gallery-slide { min-width: 100%; height: 100%; }
.gallery-slide img { width: 100%; height: 100%; object-fit: cover; }
.img-dots { position: absolute; bottom: 10px; left: 0; right: 0; display: flex; justify-content: center; gap: 6px; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.5); cursor: pointer; transition: all 0.2s; }
.dot.active { background: var(--accent); width: 20px; border-radius: 4px; }

.detail-info { padding: 20px; display: flex; flex-direction: column; gap: 12px; background: var(--bg); }
.brand-row { display: flex; justify-content: space-between; align-items: center; }
.brand-badge { background: var(--accent-light); color: var(--accent); font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 9999px; }
.rating-row { display: flex; gap: 4px; align-items: center; }
.stars { font-size: 13px; color: #F59E0B; }
.rating-count { font-size: 12px; color: var(--text-muted); }
.product-name { font-size: 24px; font-weight: 700; color: var(--text-primary); }
.price-row { display: flex; align-items: center; gap: 12px; }
.current-price { font-size: 26px; font-weight: 700; color: var(--accent); }
.old-price { font-size: 16px; color: var(--text-muted); text-decoration: line-through; }
.discount-badge { background: var(--accent-light); color: var(--accent); font-size: 12px; font-weight: 700; padding: 4px 8px; border-radius: 6px; }
.size-label { font-size: 15px; font-weight: 600; color: var(--text-primary); }
.size-row { display: flex; gap: 10px; flex-wrap: wrap; }
.size-btn { min-width: 52px; height: 52px; padding: 0 8px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface); font-size: 14px; color: var(--text-primary); cursor: pointer; transition: all 0.2s; }
.size-btn.active { background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 600; }

.desc-section { padding: 0 20px 20px; }
.desc-section h3 { font-size: 15px; font-weight: 600; color: var(--text-primary); margin-bottom: 8px; }
.desc-section p { font-size: 13px; color: var(--text-secondary); line-height: 1.6; }

.reviews-section { padding: 0 20px 20px; }
.reviews-section h3 { font-size: 15px; font-weight: 600; color: var(--text-primary); margin-bottom: 12px; }
.review-count { color: var(--text-muted); font-weight: 400; }
.review-item { background: var(--surface); border-radius: 12px; padding: 12px; margin-bottom: 10px; }
.review-header { display: flex; gap: 10px; align-items: center; margin-bottom: 8px; }
.reviewer-avatar { width: 36px; height: 36px; border-radius: 50%; background: var(--accent); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; }
.reviewer-name { font-size: 13px; font-weight: 600; color: var(--text-primary); margin: 0 0 2px; }
.review-stars { font-size: 12px; color: #F59E0B; }
.review-text { font-size: 13px; color: var(--text-secondary); margin: 0; line-height: 1.5; }

.add-to-cart-bar { position: fixed; bottom: 0; left: 50%; transform: translateX(-50%); width: 100%; max-width: 390px; display: flex; gap: 12px; align-items: center; padding: 12px 20px; background: var(--nav-bg); box-shadow: 0 -1px 0 var(--border); }
.qty-frame { display: flex; gap: 12px; align-items: center; padding: 10px 16px; border-radius: 12px; background: var(--input-bg); }
.qty-frame button { background: none; border: none; cursor: pointer; display: flex; color: var(--text-primary); }
.qty-frame span { font-size: 16px; font-weight: 600; color: var(--text-primary); min-width: 20px; text-align: center; }
.add-btn { flex: 1; height: 52px; border-radius: 14px; background: var(--accent); color: #fff; border: none; font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; }

.toast { position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%); background: #22C55E; color: #fff; padding: 10px 24px; border-radius: 9999px; font-size: 14px; font-weight: 600; z-index: 100; }
</style>
