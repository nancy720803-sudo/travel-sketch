<template>
  <div class="page">
    <header class="header">
      <button class="back" @click="router.back()">
        ← 返回
      </button>

      <h1>新增旅行</h1>

      <p>建立一趟新的旅程</p>
    </header>

    <div class="card">
      <div class="form-group">
        <label>旅行名稱</label>

        <input
          v-model="trip.name"
          placeholder="例如：2026 雲南之旅"
        />
      </div>

      <div class="form-group">
        <label>國家</label>

        <input
          v-model="trip.country"
          placeholder="例如：中國"
        />
      </div>

      <div class="form-group">
        <label>城市</label>

        <input
          v-model="trip.city"
          placeholder="例如：雲南"
        />
      </div>

      <div class="form-group">
        <label>開始日期</label>

        <input
          type="date"
          v-model="trip.startDate"
        />
      </div>

      <div class="form-group">
        <label>結束日期</label>

        <input
          type="date"
          v-model="trip.endDate"
        />
      </div>

      <button
        class="save"
        @click="save"
      >
        建立旅行
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";

import { useTripStore } from "../stores/tripStore";
import type { Trip } from "../types/trip";

const router = useRouter();

const tripStore = useTripStore();

const trip = reactive({
  name: "",
  country: "",
  city: "",
  startDate: "",
  endDate: "",
});

function save() {
  if (!trip.name) return;

  const newTrip: Trip = {
    id: crypto.randomUUID(),

    name: trip.name,

    country: trip.country,

    city: trip.city,

    startDate: trip.startDate,

    endDate: trip.endDate,

    companions: [],

    exchangeRate: {
      新台幣: 1,
      人民幣: 4.2,
      日圓: 0.22,
      韓元: 0.024,
      港幣: 4.1,
      美元: 30,
      歐元: 34,
    },

    days: [],
  };

  tripStore.addTrip(newTrip);

  router.push("/");
}
</script>

<style scoped>
* {
  box-sizing: border-box;
}

.page {
  max-width: 430px;
  margin: auto;
  padding: 24px;
}

.header {
  margin-bottom: 28px;
}

.back {
  border: none;
  background: none;
  cursor: pointer;
  font-size: 18px;
  margin-bottom: 18px;
}

.header h1 {
  margin: 0;
  font-size: 34px;
}

.header p {
  margin-top: 8px;
  color: #777;
}

.card {
  background: white;
  border-radius: 22px;
  padding: 24px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, .08);
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 18px;
}

label {
  margin-bottom: 8px;
  font-weight: 600;
}

input {
  width: 100%;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #ddd;
  font-size: 16px;
  outline: none;
}

input:focus {
  border-color: #7a9b76;
}

.save {
  width: 100%;
  margin-top: 12px;
  padding: 16px;
  border: none;
  border-radius: 14px;
  background: #7a9b76;
  color: white;
  font-size: 17px;
  cursor: pointer;
}

.save:hover {
  opacity: .92;
}

@media (max-width: 480px) {
  .page {
    padding: 16px;
  }

  .header h1 {
    font-size: 30px;
  }

  .card {
    padding: 18px;
  }
}

</style>