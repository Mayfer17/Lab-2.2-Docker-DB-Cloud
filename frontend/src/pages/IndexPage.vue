<template>
  <q-page padding>
    <div class="text-h4 q-mb-md">
      Task จาก Supabase
    </div>

    <q-btn
      label="Reload"
      color="primary"
      class="q-mb-md"
      @click="fetchTasks"
      :loading="loading"
    />

    <div v-if="error" class="text-negative">
      {{ error }}
    </div>

    <q-list v-if="tasks.length" bordered separator>
      <q-item v-for="t in tasks" :key="t.id">
        <q-item-section>
          <q-item-label>{{ t.title }}</q-item-label>
          <q-item-label caption>{{ t.description }}</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>

    <div v-else class="text-grey">
      ยังไม่มี task 😢
    </div>
  </q-page>
</template>


<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";

// 🔧 ลองเปลี่ยนจาก type เป็น interface (บางครั้ง ESLint ยอมรับได้มากกว่า)
interface Task {
  id: string;        // 👈 แก้จาก number → string
  title: string;
  description: string;
}


const API_URL = "http://localhost:3000";

// 🔥 หากยัง Error ที่คำว่า Task ให้ใช้ ref<any[]>([]) ไปก่อนเพื่อเช็คว่า App รันขึ้นไหม
const tasks = ref<Task[]>([]); 
const loading = ref(false);
const error = ref("");

const fetchTasks = async () => {
  loading.value = true;
  error.value = "";

  try {
    const res = await axios.get(`${API_URL}/api/tasks`);

    console.log("API result:", res.data);

    tasks.value = res.data.data as Task[];   // 👈 cast ให้ TS รู้จัก
  } catch (err) {
    console.error(err);
    error.value = "โหลด task ไม่ได้";
  } finally {
    loading.value = false;
  }
};


onMounted(fetchTasks);
</script>