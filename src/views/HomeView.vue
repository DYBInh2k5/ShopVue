<template>
  <div class="home">
    <StatusBar />
    <header class="top-nav">
      <span class="logo">ShopVue</span>
      <div class="nav-icons">
        <button class="icon-btn" @click="themeStore.toggle()">
          <svg v-if="isDark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
        <button class="icon-btn cart-btn" @click="$router.push('/cart')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span v-if="totalItems > 0" class="cart-badge">{{ totalItems }}</span>
        </button>
      </div>
    </header>

    <!-- Banner Carousel -->
    <div class="hero-wrap">
      <div class="hero-carousel" @touchstart="bannerTouchStart" @touchend="bannerTouchEnd">
        <div class="hero-track" :style="{ transform: `translateX(-${activeBanner * 100}%)` }">
          <div v-for="banner in banners" :key="banner.id" class="hero-slide">
            <img :src="banner.image" :alt="banner.title" />
            <div class="hero-overlay">
              <span class="hero-badge">NEW ARRIVALS</span>
              <h1>{{ banner.title }}</h1>
              <p>{{ banner.subtitle }}</p>
              <button class="shop-btn" @click="$router.push('/products')">
                Shop Now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </button>
            </div>
          </div>
        </div>
        <div class="banner-dots">
          <span v-for="(_, i) in banners" :key="i" class="dot" :class="{ active: activeBanner === i }" @click="activeBanner = i"></span>
        </div>
      </div>
    </div>

    <!-- Categories -->
    <section class="section">
      <h2 class="section-title">Categories</h2>
      <div class="categories">
        <div v-for="cat in categories" :key="cat.name" class="cat-item" @click="$router.push(`/products?cat=${cat.name}`)">
          <div class="cat-icon" :style="{ background: cat.bg }">
            <span class="cat-emoji">{{ cat.icon }}</span>
          </div>
          <span class="cat-label">{{ cat.name }}</span>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Featured Products</h2>
        <button class="see-all" @click="$router.push('/products')">See all</button>
      </div>
      <div class="products-row">
        <div v-for="product in featuredProducts" :key="product.id" class="product-card" @click="$router.push(`/products/${product.id}`)">
          <div class="product-img">
            <img :src="product.images[0]" :alt="product.name" />
            <button class="wish-btn" @click.stop="wishlist.toggle(product)">
              <svg width="18" height="18" viewBox="0 0 24 24" :fill="isWishlisted(product.id) ? '#FF6B35' : 'none'" stroke="#FF6B35" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <div class="product-info">
            <p class="product-name">{{ product.name }}</p>
            <p class="product-price">${{ product.price }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- New Arrivals -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">New Arrivals</h2>
        <button class="see-all" @click="$router.push('/products')">See all</button>
      </div>
      <div class="products-row">
        <div v-for="product in newArrivals" :key="product.id" class="product-card" @click="$router.push(`/products/${product.id}`)">
          <div class="product-img">
            <img :src="product.images[0]" :alt="product.name" />
            <span v-if="product.discount" class="discount-tag">-{{ product.discount }}%</span>
          </div>
          <div class="product-info">
            <p class="product-name">{{ product.name }}</p>
            <p class="product-price">${{ product.price }}</p>
          </div>
        </div>
      </div>
    </section>

    <div style="height: 16px" />
    <BottomNav />
  </div>
</template>

<script>
import StatusBar from '../components/StatusBar.vue'
import BottomNav from '../components/BottomNav.vue'
import { products, banners } from '../data/products.js'
import { useCart } from '../store/cart.js'
import { useWishlist } from '../store/wishlist.js'
import { useTheme } from '../store/theme.js'

export default {
  name: 'HomeView',
  components: { StatusBar, BottomNav },
  setup() {
    const { totalItems } = useCart()
    const wishlist = useWishlist()
    const themeStore = useTheme()
    return { totalItems, wishlist, isWishlisted: wishlist.isWishlisted, themeStore, isDark: themeStore.isDark }
  },
  data() {
    return {
      banners,
      activeBanner: 0,
      bannerTouchX: 0,
      bannerTimer: null,
      categories: [
        { name: 'Clothing', icon: '👕', bg: '#FFE8E0' },
        { name: 'Shoes', icon: '👟', bg: '#E8F0FF' },
        { name: 'Accessories', icon: '⌚', bg: '#E8FFF0' },
        { name: 'Jewelry', icon: '💎', bg: '#FFF8E0' }
      ],
      featuredProducts: products.slice(0, 2),
      newArrivals: products.slice(2, 4)
    }
  },
  mounted() {
    this.bannerTimer = setInterval(() => {
      this.activeBanner = (this.activeBanner + 1) % this.banners.length
    }, 3500)
  },
  beforeUnmount() { clearInterval(this.bannerTimer) },
  methods: {
    bannerTouchStart(e) { this.bannerTouchX = e.touches[0].clientX },
    bannerTouchEnd(e) {
      const diff = this.bannerTouchX - e.changedTouches[0].clientX
      if (Math.abs(diff) > 50) {
        if (diff > 0) this.activeBanner = Math.min(this.activeBanner + 1, this.banners.length - 1)
        else this.activeBanner = Math.max(this.activeBanner - 1, 0)
      }
    }
  }
}
</script>

<style scoped>
.home { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); }
.top-nav { display: flex; justify-content: space-between; align-items: center; padding: 0 20px; height: 56px; }
.logo { font-size: 22px; font-weight: 700; color: var(--accent); }
.nav-icons { display: flex; gap: 12px; align-items: center; }
.icon-btn { background: none; border: none; cursor: pointer; padding: 4px; position: relative; color: var(--text-primary); }
.cart-badge { position: absolute; top: -2px; right: -4px; background: var(--accent); color: #fff; font-size: 10px; font-weight: 700; width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }

.hero-wrap { padding: 0 16px; }
.hero-carousel { position: relative; border-radius: 16px; overflow: hidden; height: 200px; }
.hero-track { display: flex; height: 100%; transition: transform 0.4s ease; }
.hero-slide { min-width: 100%; position: relative; }
.hero-slide img { width: 100%; height: 100%; object-fit: cover; }
.hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 60%); display: flex; flex-direction: column; justify-content: flex-end; padding: 20px; gap: 5px; }
.hero-badge { background: var(--accent); color: #fff; font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: 9999px; width: fit-content; }
.hero-overlay h1 { font-size: 20px; font-weight: 700; color: #fff; margin: 0; }
.hero-overlay p { font-size: 13px; color: rgba(255,255,255,0.85); margin: 0; }
.shop-btn { display: flex; align-items: center; gap: 6px; background: #fff; color: var(--accent); border: none; border-radius: 9999px; padding: 8px 16px; font-size: 13px; font-weight: 600; cursor: pointer; width: fit-content; margin-top: 4px; }
.banner-dots { position: absolute; bottom: 10px; right: 16px; display: flex; gap: 5px; }
.dot { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,0.5); cursor: pointer; transition: all 0.2s; }
.dot.active { background: #fff; width: 16px; border-radius: 3px; }

.section { padding: 16px 16px 0; }
.section-title { font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 12px; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.section-header .section-title { margin-bottom: 0; }
.see-all { background: none; border: none; color: var(--accent); font-size: 14px; cursor: pointer; }

.categories { display: flex; gap: 10px; }
.cat-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; }
.cat-icon { width: 100%; aspect-ratio: 1; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
.cat-emoji { font-size: 22px; }
.cat-label { font-size: 11px; font-weight: 600; color: var(--text-primary); }

.products-row { display: flex; gap: 12px; }
.product-card { flex: 1; background: var(--surface); border-radius: 16px; overflow: hidden; cursor: pointer; box-shadow: 0 1px 4px var(--shadow); transition: transform 0.15s; }
.product-card:active { transform: scale(0.97); }
.product-img { height: 140px; overflow: hidden; position: relative; }
.product-img img { width: 100%; height: 100%; object-fit: cover; }
.wish-btn { position: absolute; top: 8px; right: 8px; background: rgba(255,255,255,0.9); border: none; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.discount-tag { position: absolute; top: 8px; left: 8px; background: var(--accent); color: #fff; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px; }
.product-info { padding: 10px 12px 12px; }
.product-name { font-size: 13px; font-weight: 600; color: var(--text-primary); margin-bottom: 4px; }
.product-price { font-size: 15px; font-weight: 700; color: var(--accent); }
</style>
