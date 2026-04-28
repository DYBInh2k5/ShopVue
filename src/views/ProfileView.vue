<template>
  <div class="profile-page">
    <StatusBar />
    <header class="top-bar">
      <h1>Profile</h1>
      <button class="icon-btn" @click="themeStore.toggle()">
        <svg v-if="isDark" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      </button>
    </header>

    <!-- Not logged in -->
    <div v-if="!isLoggedIn" class="auth-prompt">
      <div class="avatar-placeholder">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </div>
      <p>Sign in to access your profile</p>
      <div class="auth-btns">
        <button class="login-btn" @click="$router.push('/login')">Sign In</button>
        <button class="register-btn" @click="$router.push('/register')">Create Account</button>
      </div>
    </div>

    <!-- Logged in -->
    <template v-else>
      <div class="user-card">
        <div class="user-avatar">{{ user.user?.name?.[0]?.toUpperCase() || 'U' }}</div>
        <div class="user-info">
          <p class="user-name">{{ user.user?.name }}</p>
          <p class="user-email">{{ user.user?.email }}</p>
        </div>
      </div>

      <!-- Stats -->
      <div class="stats-row">
        <div class="stat-item">
          <span class="stat-num">{{ user.orders?.length || 0 }}</span>
          <span class="stat-label">Orders</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-num">{{ wishlistCount }}</span>
          <span class="stat-label">Wishlist</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <span class="stat-num">{{ totalItems }}</span>
          <span class="stat-label">In Cart</span>
        </div>
      </div>

      <!-- Orders -->
      <div class="section">
        <h3>Recent Orders</h3>
        <div v-if="!user.orders?.length" class="empty-orders">
          <p>No orders yet</p>
          <button @click="$router.push('/products')">Start Shopping</button>
        </div>
        <div v-for="order in user.orders" :key="order.id" class="order-item">
          <div class="order-info">
            <p class="order-id">#{{ order.id }}</p>
            <p class="order-date">{{ new Date(order.date).toLocaleDateString() }}</p>
          </div>
          <div class="order-right">
            <span class="order-status">{{ order.status }}</span>
            <p class="order-total">${{ order.total?.toFixed(2) }}</p>
          </div>
        </div>
      </div>

      <!-- Menu -->
      <div class="menu-section">
        <button class="menu-item" @click="$router.push('/wishlist')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          <span>My Wishlist</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
        <button class="menu-item" @click="$router.push('/cart')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          <span>My Cart</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
        <button class="menu-item logout" @click="handleLogout">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span>Sign Out</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </div>
    </template>

    <BottomNav />
  </div>
</template>

<script>
import StatusBar from '../components/StatusBar.vue'
import BottomNav from '../components/BottomNav.vue'
import { useAuth } from '../store/auth.js'
import { useWishlist } from '../store/wishlist.js'
import { useCart } from '../store/cart.js'
import { useTheme } from '../store/theme.js'

export default {
  name: 'ProfileView',
  components: { StatusBar, BottomNav },
  setup() {
    const { user, isLoggedIn, logout } = useAuth()
    const { count: wishlistCount } = useWishlist()
    const { totalItems } = useCart()
    const themeStore = useTheme()
    return { user, isLoggedIn, logout, wishlistCount, totalItems, themeStore, isDark: themeStore.isDark }
  },
  methods: {
    handleLogout() { this.logout(); this.$router.push('/') }
  }
}
</script>

<style scoped>
.profile-page { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); }
.top-bar { display: flex; justify-content: space-between; align-items: center; padding: 0 20px; height: 56px; }
.top-bar h1 { font-size: 18px; font-weight: 700; color: var(--text-primary); }
.icon-btn { background: none; border: none; cursor: pointer; color: var(--text-primary); }

.auth-prompt { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 60px 20px; }
.avatar-placeholder { width: 80px; height: 80px; border-radius: 50%; background: var(--surface); border: 2px dashed var(--border); display: flex; align-items: center; justify-content: center; color: var(--text-muted); }
.auth-prompt p { color: var(--text-muted); font-size: 15px; }
.auth-btns { display: flex; gap: 12px; width: 100%; }
.login-btn { flex: 1; padding: 14px; border-radius: 12px; background: var(--accent); color: #fff; border: none; font-size: 15px; font-weight: 600; cursor: pointer; }
.register-btn { flex: 1; padding: 14px; border-radius: 12px; background: var(--surface); color: var(--text-primary); border: 1px solid var(--border); font-size: 15px; font-weight: 600; cursor: pointer; }

.user-card { display: flex; align-items: center; gap: 16px; padding: 20px; background: var(--surface); margin: 0 16px; border-radius: 16px; }
.user-avatar { width: 56px; height: 56px; border-radius: 50%; background: var(--accent); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700; }
.user-name { font-size: 17px; font-weight: 700; color: var(--text-primary); margin: 0 0 4px; text-transform: capitalize; }
.user-email { font-size: 13px; color: var(--text-muted); margin: 0; }

.stats-row { display: flex; align-items: center; background: var(--surface); margin: 12px 16px; border-radius: 16px; padding: 16px; }
.stat-item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
.stat-num { font-size: 20px; font-weight: 700; color: var(--accent); }
.stat-label { font-size: 12px; color: var(--text-muted); }
.stat-divider { width: 1px; height: 36px; background: var(--border); }

.section { padding: 16px; }
.section h3 { font-size: 16px; font-weight: 700; color: var(--text-primary); margin: 0 0 12px; }
.empty-orders { text-align: center; padding: 20px; }
.empty-orders p { color: var(--text-muted); margin-bottom: 12px; }
.empty-orders button { background: var(--accent); color: #fff; border: none; padding: 10px 20px; border-radius: 10px; font-size: 13px; font-weight: 600; cursor: pointer; }
.order-item { display: flex; justify-content: space-between; align-items: center; background: var(--surface); border-radius: 12px; padding: 14px; margin-bottom: 8px; }
.order-id { font-size: 13px; font-weight: 600; color: var(--text-primary); margin: 0 0 4px; }
.order-date { font-size: 12px; color: var(--text-muted); margin: 0; }
.order-status { font-size: 11px; font-weight: 600; color: #22C55E; background: #E8FFF0; padding: 3px 8px; border-radius: 6px; }
.order-total { font-size: 14px; font-weight: 700; color: var(--accent); margin: 4px 0 0; text-align: right; }

.menu-section { padding: 0 16px 16px; display: flex; flex-direction: column; gap: 8px; }
.menu-item { display: flex; align-items: center; gap: 14px; background: var(--surface); border: none; border-radius: 14px; padding: 16px; cursor: pointer; color: var(--text-primary); font-size: 15px; font-weight: 500; }
.menu-item svg:first-child { color: var(--accent); }
.menu-item span { flex: 1; text-align: left; }
.menu-item svg:last-child { color: var(--text-muted); }
.menu-item.logout { color: #E53E3E; }
.menu-item.logout svg { color: #E53E3E; }
</style>
