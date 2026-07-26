<template>
  <div
    v-if="trip && day"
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
        📅
      </div>

      <h1>
        Day {{ day.day }}
      </h1>

      <p>
        {{ day.title || "未命名行程" }}
      </p>

      <small>
        {{ day.date || "尚未設定日期" }}
      </small>
    </section>

    <!-- 景點 -->

    <section class="card">

      <div class="title-row">

        <h2>
          📍 景點
        </h2>

        <button
          class="add-btn"
          @click="goAddPlace"
        >
          ＋
        </button>

      </div>

      <div
        v-if="day.places.length === 0"
        class="empty"
      >
        尚未新增景點
      </div>

      <div
        v-for="place in day.places"
        :key="place.id"
        class="item"
      >

        <div>

          <strong>
            {{ place.name }}
          </strong>

          <p v-if="place.address">
            {{ place.address }}
          </p>

        </div>

      </div>

    </section>

    <!-- 花費 -->

    <section class="card">

      <div class="title-row">

        <h2>
          💰 花費
        </h2>

        <button
          class="add-btn"
          @click="goAddExpense"
        >
          ＋
        </button>

      </div>

      <div
        v-if="day.expenses.length===0"
        class="empty"
      >
        尚未新增花費
      </div>

      <div
        v-for="expense in day.expenses"
        :key="expense.id"
        class="expense-item"
      >

        <div>

          <strong>
            {{ expense.title }}
          </strong>

          <p>
            {{ expense.category }}
          </p>

        </div>

        <strong>

          {{ expense.currency }}

          {{ expense.amount }}

        </strong>

      </div>

      <div class="total">

        今日合計

        <strong>

          {{ trip.defaultCurrency }}

          {{ totalExpense }}

        </strong>

      </div>

    </section>

    <!-- 備註 -->

    <section class="card">

      <h2>
        📝 備註
      </h2>

      <textarea
        v-model="day.note"
        @change="save"
        placeholder="今天有什麼想記錄的..."
      />

    </section>

  </div>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTripStore } from "../stores/tripStore";

const route = useRoute();
const router = useRouter();
const store = useTripStore();

const trip = computed(() =>
  store.getTripById(route.params.tripId as string)
);

const day = computed(() => {
  if (!trip.value) return null;

  return (
    trip.value.days.find(
      item => item.id === route.params.dayId
    ) ?? null
  );
});

const totalExpense = computed(() => {
  if (!day.value) return 0;

  return day.value.expenses.reduce(
    (total, item) => total + item.amount,
    0
  );
});

function save() {
  store.save();
}

function goAddPlace() {
  if (!trip.value || !day.value) return;

  router.push({
    name: "add-place",
    params: {
      tripId: trip.value.id,
      dayId: day.value.id,
    },
  });
}

function goAddExpense() {
  if (!trip.value || !day.value) return;

  router.push({
    name: "add-expense",
    params: {
      tripId: trip.value.id,
      dayId: day.value.id,
    },
  });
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
  cursor: pointer;
  font-size: 15px;
  margin-bottom: 18px;
  padding: 0;
}

.hero {
  background: white;
  border-radius: 24px;
  padding: 28px 20px;
  text-align: center;
  margin-bottom: 24px;
  box-shadow: 0 10px 28px rgba(0,0,0,.08);
}

.cover {
  width: 88px;
  height: 88px;
  margin: 0 auto 18px;
  border-radius: 50%;
  background: linear-gradient(135deg,#9cc49b,#bfd9b9);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 42px;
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

.card {
  background: white;
  border-radius: 20px;
  padding: 22px;
  margin-bottom: 22px;
  box-shadow: 0 8px 24px rgba(0,0,0,.08);
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.card h2 {
  margin: 0;
  font-size: 20px;
}
.add-btn {
  width: 38px;
  height: 38px;
  border: none;
  border-radius: 50%;
  background: #77b48a;
  color: white;
  font-size: 20px;
  cursor: pointer;
  transition: .2s;
}

.add-btn:hover {
  background: #689d79;
  transform: scale(1.05);
}

.empty {
  text-align: center;
  color: #999;
  padding: 26px 0;
}

.item,
.expense-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #eeeeee;
}

.item:last-child,
.expense-item:last-child {
  border-bottom: none;
}

.item strong,
.expense-item strong {
  font-size: 16px;
}

.item p,
.expense-item p {
  margin: 6px 0 0;
  color: #777;
  font-size: 14px;
}

.total {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 2px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
}

.total strong {
  color: #77b48a;
  font-size: 20px;
}

textarea {
  width: 100%;
  min-height: 180px;
  margin-top: 18px;
  padding: 16px;
  border: 1px solid #dddddd;
  border-radius: 16px;
  resize: vertical;
  font-size: 15px;
  outline: none;
  transition: .2s;
}

textarea:focus {
  border-color: #77b48a;
  box-shadow: 0 0 0 3px rgba(119, 180, 138, .15);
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
    font-size: 36px;
  }

  .title-row {
    margin-bottom: 14px;
  }

  .item,
  .expense-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .expense-item strong {
    align-self: flex-end;
  }

  .total {
    font-size: 15px;
  }

  .total strong {
    font-size: 18px;
  }
}

</style>