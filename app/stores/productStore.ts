import { defineStore } from 'pinia'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [] as any[],
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null

      try {
        const { data } = await useFetch('https://fakestoreapi.com/products')
        if (data.value) this.products = data.value
      } catch (err) {
        this.error = 'Failed to load products.'
      } finally {
        this.loading = false
      }
    },
  },

  getters: {
    productCount: (state) => state.products.length,
    getProductById: (state) => (id: number) =>
      state.products.find((p) => p.id === id),
  },
})
