import { defineStore } from 'pinia'
import { toast } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'


export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as { id: number; title: string; price: number; image: string; qty: number }[],
  }),

  getters: {
    totalItems: (state) => state.items.reduce((sum, item) => sum + item.qty, 0),
    totalPrice: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2),
  },

  actions: {
    addToCart(product: any) {
      const existing = this.items.find((p) => p.id === product.id)
      if (existing) {
        existing.qty++
      } else {
        this.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          qty: 1,
        })
      }
      toast.success('Added to Cart', {
      autoClose: 5000,
      newestOnTop: true,
      closeOnClick: false,
      theme: 'colored',
      pauseOnFocusLoss: false,
    })
    },

    removeFromCart(id: number) {
      this.items = this.items.filter((item) => item.id !== id)
      toast.error('Removed from Cart', {
      autoClose: 5000,
      newestOnTop: true,
      closeOnClick: false,
      theme: 'colored',
      pauseOnFocusLoss: false,
    })
    },

    decreaseQty(id: number) {
      const item = this.items.find((p) => p.id === id)
      if (item) {
        if (item.qty > 1) item.qty--
        else this.removeFromCart(id)
      }
    },

    clearCart() {
      this.items = []
    },
  },
})
