<script setup lang="ts">
import { ref } from "vue"

const inTrip = ref(false)

function openTrip() {
  inTrip.value = true
}
</script>

<template>
  <div class="app">
    <header class="hero">
      <h1>🌿 旅繪</h1>
      <p>記錄每一次旅行，留下每一段回憶。</p>
    </header>

<main<main v-else class="content">

  <h2>2026 雲南之旅</h2>

  <div class="trip-card">
    Day 1
  </div>

  <div class="trip-card">
    Day 2
  </div>

  <div class="trip-card">
    Day 3
  </div>

  <div class="trip-card">
    Day 4
  </div>

</main> v-if="!inTrip" class="content">
     <div class="trip-card" @click="openTrip">
        <div class="trip-info">
          <h2>2026 雲南之旅</h2>
          <p>2026/08/20 ～ 2026/09/03</p>
          <span>14 天</span>
        </div>

      </div>

<button class="fab">
  +
</button>    </main>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.app {
  min-height: 100vh;
  background: #f6f1e8;
  padding: 40px;
  font-family: "Noto Sans TC", sans-serif;
}

.hero {
  text-align: center;
  margin-bottom: 40px;
}

.hero h1 {
  color: #7e9e7a;
  font-size: 42px;
  margin-bottom: 10px;
}

.hero p {
  color: #666;
}

.trip-card {
  background: white;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 8px 20px rgba(0,0,0,.08);

  display:flex;
  justify-content:space-between;
  align-items:center;
}

.trip-info h2{
  margin:0;
  color:#333;
}

.trip-info p{
  color:#666;
  margin:8px 0;
}

.trip-info span{
  background:#7E9E7A;
  color:white;
  padding:4px 10px;
  border-radius:20px;
  font-size:14px;
}

button{
  border:none;
  cursor:pointer;
  border-radius:12px;
}

.trip-card button{
  background:#7E9E7A;
  color:white;
  padding:12px 22px;
}

.new-trip{
  margin-top:30px;
  width:100%;
  background:white;
  padding:18px;
  font-size:18px;
  color:#7E9E7A;
  border:2px dashed #7E9E7A;
}
.new-trip{
  margin-top:30px;
  width:100%;
  background:white;
  padding:18px;
  font-size:18px;
  color:#7E9E7A;
  border:2px dashed #7E9E7A;
}

/* 👇 就貼在這裡 */

.fab{
  position:fixed;
  right:30px;
  bottom:30px;

  width:64px;
  height:64px;

  border:none;
  border-radius:50%;

  background:#7E9E7A;
  color:white;

  font-size:36px;

  cursor:pointer;

  box-shadow:0 8px 20px rgba(0,0,0,.2);
}

</style>