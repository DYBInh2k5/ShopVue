<template>
  <nav class="bottom-nav">
    <router-link to="/" class="nav-item" :class="{ active: $route.path === '/' }">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      <span>Home</span>
    </router-link>
    <router-link to="/search" class="nav-item" :class="{ active: $route.path === '/search' }">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <span>Search</span>
    </router-link>
    <router-link to="/wishlist" class="nav-item" :class="{ active: $route.path === '/wishlist' }">
      <div class="icon-wrap">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <span v-if="wishlistCount > 0" class="badge">{{ wishlistCount }}</span>
      </div>
      <span>Wishlist</span>
    </router-link>
    <router-link to="/profile" class="nav-item" :class="{ active: $route.path === '/profile' }">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span>Profile</span>
    </router-link>
  </nav>
</template>

<script>
import { useWishlist } from '../store/wishlist.js'
export default {
  name: 'BottomNav',
  setup() {
    const { count: wishlistCount } = useWishlist()
    return { wishlistCount }
  }
}
</script>

<style scoped>
.bottom-nav {
  display: flex; justify-content: space-around; align-items: center;
  height: 72px; background: var(--nav-bg);
  box-shadow: 0 -1px 0 var(--border);
  padding: 8px 20px 16px;
}
.nav-item {
  display: flex; flex-direction: column; align-items: center; gap: 3px;
  text-decoration: none; color: var(--text-muted);
  font-size: 10px; font-weight: 500; width: 60px;
  transition: color 0.2s;
}
.nav-item.active { color: var(--accent); }
.icon-wrap { position: relative; }
.badge {
  position: absolute; top: -4px; right: -6px;
  background: var(--accent); color: #fff;
  font-size: 9px; font-weight: 700;
  width: 15px; height: 15px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}
</style>
