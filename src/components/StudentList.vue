

<template>
  <div>
    <SearchBar 
      :groups="uniqueGroups"
      @search="handleSearch"
      @filter="handleFilter"
      @add="openAddModal"
    />

    <LoadingSpinner v-if="loading" />

    <div v-if="error" class="error">
      {{ error }}
    </div>

    <div v-if="!loading && filteredStudents.length === 0" class="empty-state">
      <h3>Students not found 🔍</h3>
    </div>

    <div v-else class="students-grid">
      <StudentCard 
        v-for="student in filteredStudents"
        :key="student.id"
        :student="student"
        @edit="openEditModal"
        @delete="confirmDelete"
      />
    </div>

    <Modal 
      v-if="showModal"
      :title="modalTitle"
      @close="closeModal"
    >
      <StudentForm 
        :student="editingStudent"
        @submit="handleFormSubmit"
        @cancel="closeModal"
      />
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { studentAPI } from '@/services/api';
import SearchBar from './SearchBar.vue';
import StudentCard from './StudentCard.vue';
import StudentForm from './StudentForm.vue';
import Modal from './Modal.vue';
import LoadingSpinner from './LoadingSpinner.vue';

// State - Pinia орнына ref() қолданамыз
const students = ref([]);
const loading = ref(false);
const error = ref(null);
const searchQuery = ref('');
const selectedGroup = ref('all');
const showModal = ref(false);
const editingStudent = ref(null);

// Computed - фильтрленген студенттер
const filteredStudents = computed(() => {
  let filtered = students.value;

  // Іздеу бойынша
  if (searchQuery.value) {
    filtered = filtered.filter(student =>
      student.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  // Топ бойынша
  if (selectedGroup.value !== 'all') {
    filtered = filtered.filter(student => 
      student.group === selectedGroup.value
    );
  }

  return filtered;
});

// Computed уникалды топтар
const uniqueGroups = computed(() => {
  const groups = students.value.map(s => s.group);
  return [...new Set(groups)];
});

// Computed modal тақырыбы
const modalTitle = computed(() => {
  return editingStudent.value ? 'Студентті өңдеу' : 'Жаңа студент қосу';
});

// Студенттерді жүктеу
async function fetchStudents() {
  loading.value = true;
  error.value = null;
  try {
    students.value = await studentAPI.getAllStudents();
  } catch (err) {
    error.value = 'Студенттерді жүктеу мүмкін болмады';
    console.error(err);
  } finally {
    loading.value = false;
  }
}

// Іздеу
function handleSearch(query) {
  searchQuery.value = query;
}

// Фильтр
function handleFilter(group) {
  selectedGroup.value = group;
}

// Modal ашу қосу
function openAddModal() {
  editingStudent.value = null;
  showModal.value = true;
}

// Modal ашу өңдеу
function openEditModal(student) {
  editingStudent.value = student;
  showModal.value = true;
}

// Modal жабу
function closeModal() {
  showModal.value = false;
  editingStudent.value = null;
}

// Форма submit
async function handleFormSubmit(formData) {
  loading.value = true;
  try {
    if (editingStudent.value) {
      // Өңдеу
      const updated = await studentAPI.updateStudent(editingStudent.value.id, formData);
      const index = students.value.findIndex(s => s.id === editingStudent.value.id);
      if (index !== -1) {
        students.value[index] = updated;
      }
    } else {
      // Қосу
      const newStudent = await studentAPI.createStudent(formData);
      students.value.push(newStudent);
    }
    closeModal();
  } catch (err) {
    error.value = 'Операция мүмкін болмады';
    console.error(err);
  } finally {
    loading.value = false;
  }
}

// Жоюды растау
function confirmDelete(id) {
  if (confirm('Студентті жоюға сенімдісіз бе?')) {
    deleteStudent(id);
  }
}

// Жою
async function deleteStudent(id) {
  loading.value = true;
  try {
    await studentAPI.deleteStudent(id);
    students.value = students.value.filter(s => s.id !== id);
  } catch (err) {
    error.value = 'Студентті жою мүмкін болмады';
    console.error(err);
  } finally {
    loading.value = false;
  }
}

// Компонент жүктелгенде
onMounted(() => {
  fetchStudents();
});
</script>