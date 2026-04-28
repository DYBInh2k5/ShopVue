<template>
  <div class="search-page">
    <StatusBar />
    <div class="search-header">
      <div class="search-box">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input ref="searchInput" v-model="query" placeholder="Search products..." @input="onSearch" />
        <button v-if="query" class="clear-btn" @click="query = ''">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- Recent searches -->
    <div v-if="!query && recentSearches.length" class="section">
      <div class="section-header">
        <h3>Recent</h3>
        <button class="clear-all" @click="recentSearches = []">Clear all</button>
      </div>
      <div class="recent-list">
        <button v-for="s in recentSearches" :key="s" class="recent-chip" @click="query = s; onSearch()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.51"/></svg>
          {{ s }}
        </button>
      </div>
    </div>

    <!-- Trending -->
    <div v-if="!query" class="section">
      <h3>Trending</h3>
      <div class="trending-grid">
        <div v-for="product in trending" :key="product.id" class="trending-card" @click="$router.push(`/products/${product.id}`)">
          <img :src="product.images[0]" :alt="product.name" />
          <div class="trending-info">
            <p>{{ product.name }}</p>
            <span>${{ product.price }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Results -->
    <div v-if="query" class="section">
      <p class="results-count">{{ results.length }} results for "{{ query }}"</p>
      <div v-if="results.length === 0" class="no-results">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--border)" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <p>No products found</p>
      </div>
      <div class="results-grid">
        <div v-for="product in results" :key="product.id" class="product-card" @click="goToProduct(product)">
          <div class="product-img">
            <img :src="product.images[0]" :alt="product.name" />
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
import { products } from '../data/products.js'

export default {
  name: 'SearchView',
  components: { StatusBar, BottomNav },
  data() {
    return {
      query: '',
      results: [],
      recentSearches: JSON.parse(localStorage.getItem('recentSearches') || '[]'),
      trending: products.slice(0, 4)
    }
  },
  mounted() { this.$refs.searchInput?.focus() },
  methods: {
    onSearch() {
      if (!this.query.trim()) { this.results = []; return }
      const q = this.query.toLowerCase()
      this.results = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    },
    goToProduct(product) {
      if (this.query && !this.recentSearches.includes(this.query)) {
        this.recentSearches.unshift(this.query)
        this.recentSearches = this.recentSearches.slice(0, 5)
        localStorage.setItem('recentSearches', JSON.stringify(this.recentSearches))
      }
      this.$router.push(`/products/${product.id}`)
    }
  }
}
</script>

<style scoped>
.search-page { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); }
.search-header { padding: 8px 16px 12px; }
.search-box { display: flex; align-items: center; gap: 10px; background: var(--surface); border-radius: 14px; padding: 12px 16px; border: 1px solid var(--border); }
.search-box svg { color: var(--text-muted); flex-shrink: 0; }
.search-box input { flex: 1; border: none; outline: none; font-size: 15px; background: transparent; color: var(--text-primary); }
.search-box input::placeholder { color: var(--text-muted); }
.clear-btn { background: none; border: none; cursor: pointer; color: var(--text-muted); display: flex; }

.section { padding: 0 16px 16px; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.section h3 { font-size: 16px; font-weight: 700; color: var(--text-primary); margin: 0 0 12px; }
.clear-all { background: none; border: none; color: var(--accent); font-size: 13px; cursor: pointer; }

.recent-list { display: flex; flex-wrap: wrap; gap: 8px; }
.recent-chip { display: flex; align-items: center; gap: 6px; background: var(--surface); border: 1px solid var(--border); border-radius: 9999px; padding: 7px 14px; font-size: 13px; color: var(--text-secondary); cursor: pointer; }

.trending-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.trending-card { background: var(--surface); border-radius: 14px; overflow: hidden; cursor: pointer; }
.trending-card img { width: 100%; height: 120px; object-fit: cover; }
.trending-info { padding: 10px; }
.trending-info p { font-size: 13px; font-weight: 600; color: var(--text-primary); margin: 0 0 4px; }
.trending-info span { font-size: 13px; font-weight: 700; color: var(--accent); }

.results-count { font-size: 13px; color: var(--text-muted); margin-bottom: 12px; }
.no-results { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 40px 0; }
.no-results p { color: var(--text-muted); font-size: 15px; }
.results-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.product-card { background: var(--surface); border-radius: 14px; overflow: hidden; cursor: pointer; }
.product-img { height: 140px; }
.product-img img { width: 100%; height: 100%; object-fit: cover; }
.product-info { padding: 10px; }
.product-name { font-size: 13px; font-weight: 600; color: var(--text-primary); margin: 0 0 4px; }
.product-price { font-size: 14px; font-weight: 700; color: var(--accent); margin: 0 0 4px; }
.product-rating { font-size: 11px; color: #F59E0B; margin: 0; }
</style>
