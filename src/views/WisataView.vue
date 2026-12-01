<script setup>
import { wisataAwal } from '../data/wisata'
</script>

<template>
  <h1>Daftar Destinasi</h1>
  <div v-for="w in wisataAwal" :key="w.id" class="kartu">
    <h3>{{ w.nama }}</h3>
    <p>{{ w.lokasi }} · {{ w.kategori }}</p>
    <RouterLink :to="`/wisata/${w.id}`">Lihat detail</RouterLink>
  </div>
</template>