
<template>
  <div class="search-container">
    <input 
      type="text"
      v-model="search"
      @input="handleSearch"
      class="search-input"
      placeholder="Find students..."
    />

    <select 
      v-model="selectedGroup"
      @change="handleFilter"
      class="filter-select"
    >
      <option value="all">All groups</option>
   
      <option value="3F-1">3F-1</option>
      <option value="3F-2">3F-2</option>
      <option value="3F-3">3F-3</option>
      <option value="3F-4">3F-4</option>
      <option value="3D-1">3D-1</option>
      <option value="3D-2">3D-2</option>
  
      
    </select>
   
    <button class="button" @click="handleAdd">
      New Student
    </button>
  </div>
</template>

<script setup>
import { ref, computed, defineProps, defineEmits } from 'vue';

const props = defineProps({
  groups: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['search', 'filter', 'add']);

const search = ref('');
const selectedGroup = ref('all');

const fixedGroups = ['3F-1', '3F-2', '3F-3', '3F-4', '3D-1', '3D-2'];

const dynamicGroups = computed(() => {
  return props.groups.filter(group => !fixedGroups.includes(group));
});

function handleSearch() {
  emit('search', search.value);
}

function handleFilter() {
  emit('filter', selectedGroup.value);
}

function handleAdd() {
  emit('add');
}
</script>