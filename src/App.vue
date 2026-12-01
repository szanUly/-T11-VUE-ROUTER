<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="layout">
    <header>
      <nav>
        <RouterLink to="/">Beranda</RouterLink>
        <RouterLink to="/wisata">Daftar</RouterLink>
        <RouterLink to="/tentang">Tentang</RouterLink>
      </nav>
    </header>

    <main><RouterView /></main>

    <footer>Sri Zul'aini Ulya (F1D02410096)</footer>
  </div>
</template>

<style>
body { font-family: sans-serif; margin: 0; }
.layout { min-height: 100vh; display: flex; flex-direction: column; }
nav { display: flex; gap: 1rem; padding: 1rem 2rem; background: #0f766e; }
nav a { color: #ccfbf1; text-decoration: none; padding: 0.3rem 0.8rem; border-radius: 6px; }
nav a.router-link-active { background: #fff; color: #0f766e; font-weight: bold; }
main { flex: 1; padding: 2rem; max-width: 900px; width: 100%; margin: 0 auto; box-sizing: border-box; }
.kartu { border: 1px solid #ddd; border-radius: 8px; padding: 1rem; margin-bottom: 0.8rem; }
footer { text-align: center; padding: 1rem; background: #f1f5f9; color: #334155; font-size: 0.9rem; }
</style>