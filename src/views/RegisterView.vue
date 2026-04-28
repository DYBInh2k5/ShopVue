<template>
  <div class="register-page">
    <StatusBar />
    <button class="back-btn" @click="$router.back()">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
    </button>
    <div class="content">
      <div class="logo-wrap">
        <span class="logo">ShopVue</span>
        <p>Create your account to get started</p>
      </div>
      <form @submit.prevent="handleRegister" class="form">
        <div class="field">
          <label>Full Name</label>
          <div class="input-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <input v-model="name" type="text" placeholder="Your name" />
          </div>
        </div>
        <div class="field">
          <label>Email</label>
          <div class="input-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            <input v-model="email" type="email" placeholder="your@email.com" />
          </div>
        </div>
        <div class="field">
          <label>Password</label>
          <div class="input-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <input v-model="password" :type="showPass ? 'text' : 'password'" placeholder="Min 6 characters" />
            <button type="button" class="eye-btn" @click="showPass = !showPass">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit" class="submit-btn" :disabled="loading">
          <span v-if="loading">Creating account...</span>
          <span v-else>Create Account</span>
        </button>
      </form>
      <p class="switch-text">
        Already have an account?
        <button @click="$router.push('/login')">Sign in</button>
      </p>
    </div>
  </div>
</template>

<script>
import StatusBar from '../components/StatusBar.vue'
import { useAuth } from '../store/auth.js'

export default {
  name: 'RegisterView',
  components: { StatusBar },
  setup() {
    const { register } = useAuth()
    return { register }
  },
  data() {
    return { name: '', email: '', password: '', showPass: false, loading: false, error: '' }
  },
  methods: {
    async handleRegister() {
      this.error = ''
      if (this.password.length < 6) { this.error = 'Password must be at least 6 characters'; return }
      this.loading = true
      try {
        await new Promise(r => setTimeout(r, 800))
        this.register(this.name, this.email, this.password)
        this.$router.push('/profile')
      } catch (e) {
        this.error = e.message
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.register-page { display: flex; flex-direction: column; min-height: 100vh; background: var(--bg); }
.back-btn { background: none; border: none; cursor: pointer; padding: 8px 20px; color: var(--text-primary); }
.content { padding: 20px; flex: 1; }
.logo-wrap { margin-bottom: 32px; }
.logo { font-size: 28px; font-weight: 700; color: var(--accent); }
.logo-wrap p { color: var(--text-muted); font-size: 15px; margin-top: 6px; }
.form { display: flex; flex-direction: column; gap: 16px; }
.field { display: flex; flex-direction: column; gap: 8px; }
.field label { font-size: 14px; font-weight: 600; color: var(--text-primary); }
.input-wrap { display: flex; align-items: center; gap: 10px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 14px 16px; }
.input-wrap svg { color: var(--text-muted); flex-shrink: 0; }
.input-wrap input { flex: 1; border: none; outline: none; font-size: 15px; background: transparent; color: var(--text-primary); }
.input-wrap input::placeholder { color: var(--text-muted); }
.eye-btn { background: none; border: none; cursor: pointer; color: var(--text-muted); display: flex; }
.error { color: #E53E3E; font-size: 13px; text-align: center; }
.submit-btn { width: 100%; padding: 16px; border-radius: 14px; background: var(--accent); color: #fff; border: none; font-size: 16px; font-weight: 700; cursor: pointer; margin-top: 8px; }
.submit-btn:disabled { opacity: 0.7; }
.switch-text { text-align: center; color: var(--text-muted); font-size: 14px; margin-top: 24px; }
.switch-text button { background: none; border: none; color: var(--accent); font-weight: 600; cursor: pointer; font-size: 14px; }
</style>
