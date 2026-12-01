<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { wisataAwal } from '../data/wisata'

const route = useRoute()
// route.params.id bertipe string, jadi diubah ke angka dulu
const wisata = computed(() => wisataAwal.find((w) => w.id === Number(route.params.id)))
</script>

<template>
  <div v-if="wisata">
    <h1>{{ wisata.nama }}</h1>
    <p><b>ID:</b> {{ wisata.id }}</p>
    <p><b>Lokasi:</b> {{ wisata.lokasi }}</p>
    <p><b>Kategori:</b> {{ wisata.kategori }}</p>
    <p><b>Deskripsi:</b> {{ wisata.deskripsi }}</p>
    <RouterLink to="/wisata">← Kembali ke daftar</RouterLink>
  </div>
  <div v-else>
    <h1>Data tidak ditemukan</h1>
    <p>Destinasi dengan id "{{ route.params.id }}" tidak ada.</p>
    <RouterLink to="/wisata">← Kembali ke daftar</RouterLink>
  </div>
</template>