<template>
  <div
    v-if="trip"
    class="page"
  >
    <button
      class="back"
      @click="router.back()"
    >
      ← 返回
    </button>

    <section class="hero">
      <div class="cover">
        🏔️
      </div>

      <h1>{{ trip.name }}</h1>

      <p>
        {{ trip.country }}
        <span v-if="trip.city">
          ・{{ trip.city }}
        </span>
      </p>

      <small>
        {{ trip.startDate }}
        ～ {{ trip.endDate }}
      </small>
    </section>

    <section class="trip-info">
      <div class="info-card">
        <div class="title">
          ✈️ 旅程資訊
        </div>

        <div class="row">
          <span>旅行天數</span>
          <strong>{{ trip.days.length }} 天</strong>
        </div>

        <div class="row">
          <span>旅伴</span>
          <strong>{{ trip.members.length }} 人</strong>
        </div>

        <div class="row">
          <span>景點</span>
          <strong>{{ totalPlaces }}</strong>
        </div>

        <div class="row total">
          <span>總花費</span>

          <strong>
            {{ trip.defaultCurrency }}
            {{ totalExpense.toLocaleString() }}
          </strong>
        </div>
      </div>
    </section>

    <section class="section">

      <div class="section-header">

        <h2>
          每日行程
        </h2>

        <button
          class="add-day"
        >
          ＋ 新增 Day
        </button>

      </div>

      <div
        v-for="day in trip.days"
        :key="day.id"
        class="day-card"
        @click="openDay(day.id)"
      >

        <div class="circle">
          Day {{ day.day }}
        </div>

        <div class="content">

          <h3>
            {{ day.title || "未命名行程" }}
          </h3>

          <p>
            {{ day.date }}
          </p>

          <div class="info">

            <span>
              📍 {{ day.places.length }}
            </span>

            <span>
              💰
              {{
                day.expenses.reduce(
                  (t, e) => t + e.amount,
                  0
                ).toLocaleString()
              }}
            </span>

            <span>
              📷 {{ day.photos.length }}
            </span>

          </div>

        </div>

      </div>

    </section>

  </div>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTripStore } from "@/stores/tripStore";

const route = useRoute();
const router = useRouter();
const tripStore = useTripStore();

const trip = computed(() =>
  tripStore.trips.find((t) => t.id === route.params.id)
);

const totalExpense = computed(() => {
  if (!trip.value) return 0;

  return trip.value.days.reduce((tripTotal, day) => {
    return (
      tripTotal +
      day.expenses.reduce((dayTotal, expense) => {
        return dayTotal + expense.amount;
      }, 0)
    );
  }, 0);
});

const totalPlaces = computed(() => {
  if (!trip.value) return 0;

  return trip.value.days.reduce((total, day) => {
    return total + day.places.length;
  }, 0);
});

function openDay(dayId: string) {
  router.push(`/trip/${route.params.id}/day/${dayId}`);
}

function addDay() {
  router.push(`/trip/${route.params.id}/day/new`);
}

function goExpenseStats() {
  router.push(`/trip/${route.params.id}/stats`);
}

function goPoster() {
  router.push(`/trip/${route.params.id}/poster`);
}

function exportTrip() {
  if (!trip.value) return;

  const data = JSON.stringify(trip.value, null, 2);

  const blob = new Blob([data], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = `${trip.value.name}.json`;

  a.click();

  URL.revokeObjectURL(url);
}
</script>
<style scoped>

* {
  box-sizing: border-box;
}

.page {
  max-width: 430px;
  margin: 0 auto;
  padding: 20px 18px 40px;
  background: #f7f8f5;
  min-height: 100vh;
}

.back {
  border: none;
  background: none;
  color: #77b48a;
  font-size: 15px;
  cursor: pointer;
  margin-bottom: 18px;
  padding: 0;
}

.hero {
  background: white;
  border-radius: 24px;
  padding: 28px 20px;
  text-align: center;
  box-shadow: 0 10px 28px rgba(0, 0, 0, .08);
  margin-bottom: 22px;
}

.cover {
  width: 90px;
  height: 90px;
  margin: 0 auto 18px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9cc49b, #bfd9b9);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 46px;
}

.hero h1 {
  margin: 0;
  font-size: 28px;
}

.hero p {
  margin: 10px 0 6px;
  color: #666;
}

.hero small {
  color: #999;
}

.trip-info {
  margin-bottom: 24px;
}

.info-card {
  background: white;
  border-radius: 20px;
  padding: 22px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .08);
}

.title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 18px;
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid #eeeeee;
}

.row:last-child {
  border-bottom: none;
}

.row span {
  color: #666;
  font-size: 15px;
}

.row strong {
  font-size: 16px;
  color: #333;
}

.total strong {
  font-size: 20px;
  color: #77b48a;
}

.section {
  margin-top: 28px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.section-header h2 {
  margin: 0;
  font-size: 22px;
}

.add-day {
  border: none;
  background: #77b48a;
  color: white;
  border-radius: 12px;
  padding: 10px 16px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: .2s;
}

.add-day:hover {
  background: #689d79;
}

.day-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: white;
  border-radius: 20px;
  padding: 18px;
  margin-bottom: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .08);
  cursor: pointer;
  transition: .25s;
}

.day-card:hover {
  transform: translateY(-3px);
}

.circle {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background: #77b48a;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  font-weight: 700;
  flex-shrink: 0;
}

.content {
  flex: 1;
}

.content h3 {
  margin: 0;
  font-size: 18px;
}

.content p {
  margin: 8px 0;
  color: #777;
}

.info {
  display: flex;
  gap: 18px;
  color: #666;
  font-size: 14px;
}

@media (max-width: 480px) {
  .page {
    padding: 16px;
  }

  .hero {
    padding: 24px 18px;
  }

  .hero h1 {
    font-size: 24px;
  }

  .cover {
    width: 76px;
    height: 76px;
    font-size: 40px;
  }

  .section-header {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .add-day {
    width: 100%;
  }

  .circle {
    width: 56px;
    height: 56px;
    font-size: 12px;
  }

  .info {
    gap: 12px;
    flex-wrap: wrap;
  }
}

</style>