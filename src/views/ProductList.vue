<template>
  <div>
    <h2>Список товарів</h2>
    <ul>
      <li v-for="product in store.products" :key="product.id">
        {{ product.name }} – {{ product.unit }} – {{ product.barcode }}
        <button @click="edit(product)">Редагувати</button>
      </li>
    </ul>

    <ProductForm v-model="selected" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useProductStore } from '../stores/productStore';
import ProductForm from '../components/ProductForm.vue';

const store = useProductStore();
const selected = ref(null);

const edit = (product) => {
  selected.value = product;
};
</script>
