import { reactive, computed } from 'vue'

const state = reactive({
  items: JSON.parse(localStorage.getItem('wishlist') || '[]')
})

function save() {
  localStorage.setItem('wishlist', JSON.stringify(state.items))
}

export function useWishlist() {
  const isWishlisted = computed(() => (id) => state.items.some(i => i.id === id))
  const count = computed(() => state.items.length)

  function toggle(product) {
    const idx = state.items.findIndex(i => i.id === product.id)
    if (idx >= 0) {
      state.items.splice(idx, 1)
    } else {
      state.items.push(product)
    }
    save()
  }

  return { items: state.items, isWishlisted, count, toggle }
}
