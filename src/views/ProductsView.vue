<template>
  <div class="products-page">
    <StatusBar />
    <header class="top-bar">
      <button class="icon-btn" @click="$router.back()">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </button>
      <h1>All Products</h1>
      <button class="icon-btn" @click="$router.push('/search')">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      </button>
    </header>

    <div class="filter-row">
      <button v-for="cat in categories" :key="cat" class="filter-chip" :class="{ active: activeCategory === cat }" @click="activeCategory = cat">{{ cat }}</button>
    </div>

    <!-- Skeleton loading -->
    <div v-if="loading" class="grid-wrap">
      <div class="products-grid">
        <div v-for="i in 4" :key="i" class="skeleton-card">
          <div class="skeleton" style="height:150px;border-radius:0"></div>
          <div style="padding:12px;display:flex;flex-direction:column;gap:8px">
            <div class="skeleton" style="height:14px;width:80%"></div>
            <div class="skeleton" style="height:14px;width:50%"></div>
            <div class="skeleton" style="height:12px;width:60%"></div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="grid-wrap">
      <div v-if="filteredProducts.length === 0" class="empty">
        <p>No products in this category</p>
      </div>
      <div class="products-grid">
        <div v-for="product in filteredProducts" :key="product.id" class="product-card" @click="$router.push(`/products/${product.id}`)">
          <div class="product-img">
            <img :src="product.images[0]" :alt="product.name" />
            <span v-if="product.discount" class="discount-tag">-{{ product.discount }}%</span>
            <button class="wish-btn" @click.stop="wishlist.toggle(product)">
              <svg width="16" height="16" viewBox="0 0 24 24" :fill="isWishlisted(product.id) ? '#FF6B35' : 'none'" stroke="#FF6B35" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
          <div class="product-info">
            <p class="product-name">{{ product.name }}</p>
            <p class="product-price">${{ product.price }}</p>
            <p class="product-rating">{{ '★'.repeat(Math.floor(product.rating)) }} {{ product.rating }}</p>
          </div>
        </div>
      </div>
    </div>

    <BottomNav />
  </div>
</template>

<script>
import StatusBar from '../components/StatusBar.vue'
import BottomNav from '../components/BottomNav.vue'
import { products, categories } from '../data/products.js'
import { useWishlist } from '../store/wishlist.js'

export default {
  name: 'ProductsView',
  components: { StatusBar, BottomNav },
  setup() {
    const wishlist = useWishlist()
    return { wishlist, isWishlisted: wishlist.isWishlisted }
  },
  data() {
    return {
      categories,
      activeCategory: 'All',
      allProducts: products,
      loading: true
    }
  },
  computed: {
    filteredProducts() {
      if (this.activeCategory === 'All') return this.allProducts
      return this.allProducts.filter(p => p.category === this.activeCategory)
    }
  },
  mounted() {
    // Simulate loading
    const cat = this.$route.query.cat
    if (cat) this.activeCategory = cat
    setTimeout(() => { this.loading = false }, 600)
  }
}
</script>

<style scoped>
.products-page { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 0 20px; height: 56px; }
.top-bar h1 { font-size: 18px; font-weight: 700; color: var(--text-primary); }
.icon-btn { background: none; border: none; cursor: pointer; color: var(--text-primary); }

.filter-row { display: flex; gap: 8px; padding: 8px 16px; overflow-x: auto; scrollbar-width: none; }
.filter-row::-webkit-scrollbar { display: none; }
.filter-chip { flex-shrink: 0; padding: 8px 16px; border-radius: 9999px; border: 1px solid var(--border); background: var(--surface); font-size: 13px; color: var(--text-secondary); cursor: pointer; transition: all 0.2s; }
.filter-chip.active { background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 600; }

.grid-wrap { padding: 0 16px 16px; flex: 1; }
.products-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.empty { text-align: center; padding: 40px; color: var(--text-muted); }

.skeleton-card { background: var(--surface); border-radius: 16px; overflow: hidden; }

.product-card { background: var(--surface); border-radius: 16px; overflow: hidden; cursor: pointer; box-shadow: 0 1px 4px var(--shadow); transition: transform 0.15s; }
.product-card:active { transform: scale(0.97); }
.product-img { height: 150px; overflow: hidden; position: relative; }
.product-img img { width: 100%; height: 100%; object-fit: cover; }
.discount-tag { position: absolute; top: 8px; left: 8px; background: var(--accent); color: #fff; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 6px; }
.wish-btn { position: absolute; top: 8px; right: 8px; background: rgba(255,255,255,0.9); border: none; border-radius: 50%; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
.product-info { padding: 12px; }
.product-name { font-size: 13px; font-weight: 600; color: var(--text-primary); margin: 0 0 4px; }
.product-price { font-size: 14px; font-weight: 700; color: var(--accent); margin: 0 0 4px; }
.product-rating { font-size: 11px; color: #F59E0B; margin: 0; }
</style>
