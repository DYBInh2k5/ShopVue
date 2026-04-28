import { reactive, computed } from 'vue'

const state = reactive({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  orders: JSON.parse(localStorage.getItem('orders') || '[]')
})

export function useAuth() {
  const isLoggedIn = computed(() => !!state.user)

  function login(email, password) {
    // Mock login
    if (!email || !password) throw new Error('Please fill all fields')
    const user = { id: 1, name: email.split('@')[0], email, avatar: null }
    state.user = user
    localStorage.setItem('user', JSON.stringify(user))
    return user
  }

  function register(name, email, password) {
    if (!name || !email || !password) throw new Error('Please fill all fields')
    const user = { id: Date.now(), name, email, avatar: null }
    state.user = user
    localStorage.setItem('user', JSON.stringify(user))
    return user
  }

  function logout() {
    state.user = null
    localStorage.removeItem('user')
  }

  function addOrder(order) {
    state.orders.unshift({ ...order, id: Date.now(), date: new Date().toISOString(), status: 'Processing' })
    localStorage.setItem('orders', JSON.stringify(state.orders))
  }

  return { user: state, isLoggedIn, login, register, logout, addOrder }
}
