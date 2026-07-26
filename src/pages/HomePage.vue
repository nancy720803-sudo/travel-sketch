<template>
  <div class="home">
    <section class="hero">
      <div class="hero-text">
        <h1>🌿 旅繪</h1>
        <p>開始記錄每一次旅行</p>
      </div>

      <button
        class="add-btn"
        @click="goAddTrip"
      >
        ✈️ 建立旅行
      </button>
    </section>

    <section
      v-if="trips.length === 0"
      class="empty"
    >
      <div class="emoji">
        🧳
      </div>

      <h2>還沒有任何旅行</h2>

      <p>
        建立第一趟旅行，開始留下美好的回憶。
      </p>

      <button
        class="empty-btn"
        @click="goAddTrip"
      >
        ＋ 建立第一趟旅行
      </button>
    </section>

    <section
      v-else
      class="trip-list"
    >
      <article
        v-for="trip in trips"
        :key="trip.id"
        class="trip-card"
        @click="openTrip(trip.id)"
      >
        <div class="cover">
          🏔️
        </div>

        <div class="content">
          <h2>{{ trip.name }}</h2>

          <div class="date">
            📅 {{ trip.startDate }} ～ {{ trip.endDate }}
          </div>

          <div class="bottom">
            <div class="info">
              <span class="value">{{ trip.days.length }}</span>
              <span class="label">天</span>
            </div>

            <div class="info">
              <span class="value">{{ totalExpense(trip) }}</span>
              <span class="label">總花費</span>
            </div>
          </div>
        </div>
      </article>
    </section>
  </div>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";

import { useTripStore } from "../stores/tripStore";
import type { Trip } from "../types/trip";

const router = useRouter();
const tripStore = useTripStore();

const trips = computed(() => tripStore.trips);

const goAddTrip = () => {
  router.push("/add");
};

const openTrip = (id: string) => {
  router.push(`/trip/${id}`);
};

const totalExpense = (trip: Trip) => {
  const total = trip.days.reduce((sum, day) => {
    return (
      sum +
      day.expenses.reduce((expenseSum, expense) => {
        return expenseSum + expense.amount;
      }, 0)
    );
  }, 0);

  return `NT$ ${total.toLocaleString()}`;
};
</script>
<style scoped>

* {
  box-sizing: border-box;
}

.home {
  max-width: 430px;
  margin: 0 auto;
  padding: 20px 18px 40px;
  background: #f7f8f5;
  min-height: 100vh;
}

.hero {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: 28px;
}

.hero-text h1 {
  margin: 0;
  font-size: 38px;
  font-weight: 700;
}

.hero-text p {
  margin-top: 8px;
  color: #777;
  font-size: 15px;
}

.add-btn,
.empty-btn {
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 16px;
  background: #77b48a;
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: .2s;
}

.add-btn:hover,
.empty-btn:hover {
  background: #689d79;
  transform: translateY(-2px);
}

.trip-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.trip-card {
  background: #fff;
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 10px 28px rgba(0, 0, 0, .08);
  transition: .25s;
}

.trip-card:hover {
  transform: translateY(-4px);
}

.cover {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #9cc49b, #bfd9b9);
  font-size: 72px;
}

.content {
  padding: 20px;
}

.content h2 {
  margin: 0;
  font-size: 22px;
}
.content h2 {
  margin-bottom: 14px;
}

.date {
  color: #7d7d7d;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.bottom {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid #ececec;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info {
  display: flex;
  flex-direction: column;
}

.value {
  font-size: 18px;
  font-weight: 700;
  color: #333;
}

.label {
  margin-top: 4px;
  font-size: 12px;
  color: #999;
}

.empty {
  margin-top: 80px;
  text-align: center;
}

.emoji {
  font-size: 72px;
  margin-bottom: 20px;
}

.empty h2 {
  margin-bottom: 12px;
  color: #333;
}

.empty p {
  margin-bottom: 28px;
  color: #888;
  line-height: 1.6;
}

@media (max-width: 480px) {
  .home {
    padding: 16px;
  }

  .hero-text h1 {
    font-size: 34px;
  }

  .hero-text p {
    font-size: 14px;
  }

  .cover {
    height: 120px;
    font-size: 60px;
  }

  .content {
    padding: 18px;
  }

  .content h2 {
    font-size: 20px;
  }

  .bottom {
    gap: 16px;
  }

  .value {
    font-size: 16px;
  }

  .add-btn,
  .empty-btn {
    height: 48px;
    font-size: 15px;
  }
}

</style>