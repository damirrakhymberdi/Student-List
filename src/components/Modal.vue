<template>
  <div class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h2 class="modal-title">{{ title }}</h2>
        <button class="close-btn" @click="closeModal">✕</button>
      </div>
      
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';


const props = defineProps({
  title: {
    type: String,
    default: 'Modal'
  }
});


const emit = defineEmits(['close']);

function closeModal() {
  emit('close');
}
</script>