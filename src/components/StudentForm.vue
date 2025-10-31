<!-- src/components/StudentForm.vue -->

<template>
  <form @submit.prevent="handleSubmit">
    <!-- Аты -->
    <div class="form-group">
      <label class="form-label">Name</label>
      <input 
        v-model="formData.name"
        type="text"
        class="form-input"
        required
        placeholder="Дамир Саматович"
      />
    </div>

    <!-- Жасы -->
    <div class="form-group">
      <label class="form-label">Age</label>
      <input 
        v-model.number="formData.age"
        type="number"
        class="form-input"
        required
        min="16"
        max="100"
        placeholder="20"
      />
    </div>

    <!-- Тобы -->
    <div class="form-group">
      <label class="form-label">Group</label>
      <select 
        v-model="formData.group"
        class="form-input"
        required
      >
        <option value=""> Group </option>
        <option value="3F-1">3F-1</option>
        <option value="3F-2">3F-2</option>
        <option value="3F-3">3F-3</option>
        <option value="3F-4">3F-4</option>
        <option value="3D-1">3D-1</option>
        <option value="3D-2">3D-2</option>
      </select>
    </div>

    <!-- Email -->
    <div class="form-group">
      <label class="form-label">Email </label>
      <input 
        v-model="formData.email"
        type="email"
        class="form-input"
        required
        placeholder="aidos@example.com"
      />
    </div>


    <!-- 🔥 Өзі туралы (textarea) -->
    <div class="form-group">
      <label class="form-label">About you</label>
      <textarea 
        v-model="formData.about"
        class="form-textarea"
        rows="4"
        placeholder="I am IT developer. My profession is WEB, Design....."
      ></textarea>
      <small class="form-hint">Write about yourself</small>
    </div>

    <!-- Аватар -->
    <div class="form-group">
      <label class="form-label">Avatar URL</label>
      <input 
        v-model="formData.avatar"
        type="url"
        class="form-input"
        placeholder="https://..."
      />
      <small class="form-hint">Image</small>
    </div>

    <!-- Батырмалар -->
    <div class="form-actions">
      <button type="submit" class="btn btn-success">
        Save
      </button>
      <button type="button" class="btn btn-secondary" @click="handleCancel">
        Unsave
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, defineProps, defineEmits, watch } from 'vue';

// Props
const props = defineProps({
  student: {
    type: Object,
    default: null
  }
});

// Emit
const emit = defineEmits(['submit', 'cancel']);

// Form data
const formData = ref({
  name: '',
  age: '',
  group: '',
  email: '',
  about: '',       
  avatar: ''
});


watch(() => props.student, (newStudent) => {
  if (newStudent) {
    formData.value = { 
      name: newStudent.name || '',
      age: newStudent.age || '',
      group: newStudent.group || '',
      email: newStudent.email || '',
      about: newStudent.about || '',
      avatar: newStudent.avatar || ''
    };
  } else {
    formData.value = {
      name: '',
      age: '',
      group: '',
      email: '',
      about: '',
      avatar: ''
    };
  }
}, { immediate: true });

function handleSubmit() {
  emit('submit', formData.value);
}

function handleCancel() {
  emit('cancel');
}
</script>

<style scoped>
.form-textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  resize: vertical;
  min-height: 100px;
}

.form-textarea:focus {
  outline: none;
  border-color: #667eea;
}

.form-hint {
  display: block;
  color: #718096;
  font-size: 14px;
  margin-top: 5px;
}
</style>