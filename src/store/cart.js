import { reactive, computed } from 'vue'

const state = reactive({
  items: JSON.parse(localStorage.getItem('cart') || '[]')
})

function save() {
  localStorage.setItem('cart', JSON.stringify(state.items))
}

export function useCart() {
  const totalItems = computed(() => state.items.reduce((s, i) => s + i.qty, 0))
  const totalPrice = computed(() => state.items.reduce((s, i) => s + i.price * i.qty, 0))

  function addToCart(product, size) {
    const existing = state.items.find(i => i.id === product.id && i.size === size)
    if (existing) { existing.qty++; } else { state.items.push({ ...product, size, qty: 1 }) }
    save()
  }

  function increment(id, size) {
    const item = state.items.find(i => i.id === id && i.size === size)
    if (item) { item.qty++; save() }
  }

  function decrement(id, size) {
    const item = state.items.find(i => i.id === id && i.size === size)
    if (item) {
      item.qty--
      if (item.qty <= 0) state.items.splice(state.items.indexOf(item), 1)
      save()
    }
  }

  function clearCart() { state.items.splice(0); save() }

  return { items: state.items, totalItems, totalPrice, addToCart, increment, decrement, clearCart }
}
