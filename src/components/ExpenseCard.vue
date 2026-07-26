<script setup lang="ts">
import { computed } from "vue";
import type { Day } from "../types/trip";

const props = defineProps<{
  day: Day;
}>();

const totalCost = computed(() =>
  props.day.expenses
    .reduce((sum, item) => sum + item.amount, 0)
    .toLocaleString()
);

const totalPlaces = computed(() => props.day.places.length);

const totalPhotos = computed(() => props.day.photos.length);
</script>

<template>

  <section class="summary-card">

    <div class="hero">

      <div class="cover">
        🌿
      </div>

      <h1>Day {{ day.day }}</h1>

      <p>{{ day.date }}</p>

      <h2>
        {{ day.title || "今日旅程" }}
      </h2>

    </div>

    <div class="stats">

      <div class="item">

        <div class="emoji">👣</div>

        <strong>{{ day.steps || 0 }}</strong>

        <span>步數</span>

      </div>

      <div class="item">

        <div class="emoji">💰</div>

        <strong>NT$ {{ totalCost }}</strong>

        <span>花費</span>

      </div>

      <div class="item">

        <div class="emoji">📍</div>

        <strong>{{ totalPlaces }}</strong>

        <span>景點</span>

      </div>

      <div class="item">

        <div class="emoji">📷</div>

        <strong>{{ totalPhotos }}</strong>

        <span>照片</span>

      </div>

    </div>

  </section>

</template>

<style scoped>

*{
  box-sizing:border-box;
}

.summary-card{
  background:white;
  border-radius:24px;
  padding:28px;
  margin:22px 0;
  box-shadow:0 10px 28px rgba(0,0,0,.08);
}

.hero{
  text-align:center;
}

.cover{
  width:88px;
  height:88px;
  margin:0 auto 18px;

  border-radius:50%;

  display:flex;
  justify-content:center;
  align-items:center;

  font-size:40px;

  background:linear-gradient(
    135deg,
    #9cc49b,
    #bfd9b9
  );
}

.hero h1{
  margin:0;
  font-size:30px;
}

.hero p{
  margin:10px 0;
  color:#888;
}

.hero h2{
  margin:0;
  font-size:22px;
  color:#444;
}

.stats{
  margin-top:28px;

  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:18px;
}

.item{
  background:#f7f8f5;
  border-radius:18px;
  padding:20px;
  text-align:center;
}

.emoji{
  font-size:34px;
  margin-bottom:10px;
}

.item strong{
  display:block;
  font-size:22px;
  color:#333;
}

.item span{
  display:block;
  margin-top:6px;
  color:#777;
}

@media (max-width:480px){

  .summary-card{
    padding:20px;
  }

  .cover{
    width:72px;
    height:72px;
    font-size:34px;
  }

  .hero h1{
    font-size:26px;
  }

  .hero h2{
    font-size:20px;
  }

  .stats{
    gap:12px;
  }

  .item{
    padding:16px;
  }

}

</style>