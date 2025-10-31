<!-- src/components/StudentCard.vue -->

<template>
  <div class="student-card">
    <img 
      :src="student.avatar || 'https://via.placeholder.com/100'" 
      :alt="student.name" 
      class="student-avatar" 
    />
    
    <h3 class="student-name">{{ student.name }}</h3>
    
    
    <p class="student-info"> Age: {{ student.age }}</p>
    <p class="student-info"> Group {{ student.group }}</p>
    <p class="student-info"> {{ student.email }}</p>
    
    <!-- 🔥 Өзі туралы -->
    <div v-if="student.about" class="student-about">
      <p class="about-text">
        {{ showFullAbout ? student.about : truncatedAbout }}
      </p>
      <button 
        v-if="student.about.length > 80" 
        class="btn-read-more"
        @click="toggleAbout"
      >
        {{ showFullAbout ? '▲ Жасыру' : '▼ Толығырақ' }}
      </button>
    </div>
    
    <div class="card-actions">
      <button class="btn btn-primary" @click="handleEdit">
        Rewrite
      </button>
      <button class="btn btn-danger" @click="handleDelete">
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineProps, defineEmits } from 'vue';

// Props
const props = defineProps({
  student: {
    type: Object,
    required: true
  }
});

// Emit
const emit = defineEmits(['edit', 'delete']);

// Local state
const showFullAbout = ref(false);

// Қысқартылған about (80 символ)
const truncatedAbout = computed(() => {
  if (!props.student.about) return '';
  if (props.student.about.length <= 80) return props.student.about;
  return props.student.about.substring(0, 80) + '...';
});

function toggleAbout() {
  showFullAbout.value = !showFullAbout.value;
}

function handleEdit() {
  emit('edit', props.student);
}

function handleDelete() {
  emit('delete', props.student.id);
}
</script>

<style scoped>
.student-profession {
  color: #667eea;
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: 10px;
  text-align: center;
}

.text-muted {
  color: #a0aec0;
  font-style: italic;
}

.student-about {
  background: #f7fafc;
  padding: 12px;
  border-radius: 8px;
  margin: 15px 0;
  border-left: 3px solid #667eea;
}

.about-text {
  color: #4a5568;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0;
  text-align: left;
}

.btn-read-more {
  background: none;
  border: none;
  color: #667eea;
  font-size: 0.85rem;
  cursor: pointer;
  margin-top: 8px;
  padding: 0;
  font-weight: 600;
}

.btn-read-more:hover {
  color: #5568d3;
  text-decoration: underline;
}
</style>
