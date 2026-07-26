<script setup lang="ts">
import { computed } from "vue";
import type { Day } from "../types/trip";

const props = defineProps<{
  day: Day;
}>();

const totalCost = computed(() => {
  return props.day.expenses
    .reduce((total, expense) => total + expense.amount, 0)
    .toLocaleString();
});
</script>

<template>

  <section class="summary-card">

    <div class="hero">

      <div class="cover">
        🌿
      </div>

      <h1>Day {{ day.day }}</h1>

      <p>{{ day.date }}</p>

    </div>

    <h2>
      {{ day.title || "今日旅程" }}
    </h2>

    <div class="info">

      <div class="item">

        <div class="emoji">
          👣
        </div>

        <strong>
          {{ day.steps || 0 }}
        </strong>

        <span>步數</span>

      </div>

      <div class="item">

        <div class="emoji">
          💰
        </div>

        <strong>
          NT$ {{ totalCost }}
        </strong>

        <span>今日花費</span>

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
  padding:26px;
  margin:22px 0;
  box-shadow:0 10px 28px rgba(0,0,0,.08);
}

.hero{
  text-align:center;
}

.cover{
  width:84px;
  height:84px;
  margin:0 auto 16px;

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
  color:#333;
}

.hero p{
  margin-top:10px;
  color:#888;
}

.summary-card h2{
  text-align:center;
  margin:24px 0;
  font-size:22px;
  color:#444;
}

.info{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:18px;
}

.item{
  background:#f7f8f5;
  border-radius:20px;
  padding:22px 16px;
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
  margin-top:8px;
  color:#777;
  font-size:14px;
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

  .summary-card h2{
    font-size:20px;
  }

  .info{
    gap:12px;
  }

  .item{
    padding:18px 10px;
  }

  .item strong{
    font-size:18px;
  }

}

</style>