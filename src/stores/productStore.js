import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useProductStore = defineStore('products', () => {
  const products = ref(JSON.parse(localStorage.getItem('products') || '[]'));

  const save = () => {
    localStorage.setItem('products', JSON.stringify(products.value));
  };

  const addProduct = (product) => {
    products.value.push({ ...product, id: Date.now() });
    save();
  };

  const updateProduct = (updated) => {
    const idx = products.value.findIndex(p => p.id === updated.id);
    if (idx !== -1) {
      products.value[idx] = updated;
      save();
    }
  };

  return { products, addProduct, updateProduct };
});
