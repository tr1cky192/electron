<template>
  <div>
    <h3>{{ editing ? 'Редагування' : 'Новий товар' }}</h3>
    <form @submit.prevent="onSubmit">
      <input v-model="form.name" placeholder="Назва товару" required />
      <input v-model="form.unit" placeholder="Одиниця виміру" required />
      <input v-model="form.barcode" placeholder="Штрихкод" required />
      <button type="submit">Зберегти</button>
      <button v-if="editing" @click="cancelEdit" type="button">Скасувати</button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useProductStore } from '../stores/productStore';

const props = defineProps(['modelValue']);
const emit = defineEmits(['update:modelValue']);

const store = useProductStore();

const editing = ref(false);
const form = ref({ name: '', unit: '', barcode: '', id: null });

watch(() => props.modelValue, (val) => {
  if (val) {
    editing.value = true;
    form.value = { ...val };
  }
});

const onSubmit = () => {
  if (editing.value) {
    store.updateProduct(form.value);
  } else {
    store.addProduct(form.value);
  }
  reset();
};

const reset = () => {
  editing.value = false;
  form.value = { name: '', unit: '', barcode: '', id: null };
  emit('update:modelValue', null);
};

const cancelEdit = reset;
</script>
