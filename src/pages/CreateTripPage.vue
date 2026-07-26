<template>
  <div class="page">

    <button
      class="back"
      @click="router.back()"
    >
      ← 返回
    </button>

    <section class="hero">

      <div class="cover">
        ✈️
      </div>

      <h1>建立旅程</h1>

      <p>
        建立一趟新的旅行
      </p>

    </section>

    <section class="card">

      <label>

        <span>旅程名稱</span>

        <input
          v-model="tripName"
          placeholder="例如：雲南14天自由行"
        />

      </label>

      <label>

        <span>國家</span>

        <input
          v-model="country"
          placeholder="例如：中國"
        />

      </label>

      <label>

        <span>城市</span>

        <input
          v-model="city"
          placeholder="例如：昆明、大理、麗江"
        />

      </label>

      <div class="grid">

        <label>

          <span>開始日期</span>

          <input
            type="date"
            v-model="startDate"
          />

        </label>

        <label>

          <span>結束日期</span>

          <input
            type="date"
            v-model="endDate"
          />

        </label>

      </div>

      <label>

        <span>預設幣別</span>

        <select v-model="defaultCurrency">

          <option value="TWD">台幣</option>
          <option value="CNY">人民幣</option>
          <option value="JPY">日圓</option>
          <option value="USD">美元</option>
          <option value="EUR">歐元</option>
          <option value="HKD">港幣</option>
          <option value="KRW">韓元</option>

        </select>

      </label>

    </section>

    <section class="card">

      <div class="title-row">

        <h2>
          👥 旅伴
        </h2>

      </div>

      <div class="member-input">

        <input
          v-model="newMember"
          placeholder="輸入旅伴姓名"
          @keyup.enter="addMember"
        />

        <button
          class="add-btn"
          type="button"
          @click="addMember"
        >
          ＋
        </button>

      </div>

      <div
        v-if="members.length"
        class="member-list"
      >

        <div
          v-for="member in members"
          :key="member"
          class="member-item"
        >

          <span>
            👤 {{ member }}
          </span>

          <button
            class="delete-btn"
            @click="removeMember(member)"
          >
            ✕
          </button>

        </div>

      </div>

      <div
        v-else
        class="empty"
      >
        尚未新增旅伴
      </div>

    </section>

    <button
      class="save-btn"
      @click="createTrip"
    >
      建立旅程
    </button>

  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useTripStore } from "../stores/tripStore";
import type { CurrencyType } from "../types/trip";

const router = useRouter();
const store = useTripStore();

const tripName = ref("");
const country = ref("");
const city = ref("");
const startDate = ref("");
const endDate = ref("");

const defaultCurrency = ref<CurrencyType>("TWD");

const newMember = ref("");
const members = ref<string[]>([]);

function addMember() {
  const name = newMember.value.trim();

  if (!name) return;

  if (members.value.includes(name)) {
    newMember.value = "";
    return;
  }

  members.value.push(name);
  newMember.value = "";
}

function removeMember(name: string) {
  members.value = members.value.filter(
    item => item !== name
  );
}

function createTrip() {
  if (!tripName.value.trim()) {
    alert("請輸入旅程名稱");
    return;
  }

  if (!startDate.value || !endDate.value) {
    alert("請選擇日期");
    return;
  }

  const trip = store.addTrip({
    name: tripName.value,
    country: country.value,
    city: city.value,
    startDate: startDate.value,
    endDate: endDate.value,
    defaultCurrency: defaultCurrency.value,
    members: members.value,
  });

  router.push(`/trip/${trip.id}`);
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
  box-shadow: 0 10px 28px rgba(0, 0, 0, .08);
}

.cover {
  width: 88px;
  height: 88px;
  margin: 0 auto 18px;
  border-radius: 50%;
  background: linear-gradient(135deg, #9cc49b, #bfd9b9);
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
  margin: 10px 0 0;
  color: #666;
}

.card {
  background: white;
  border-radius: 20px;
  padding: 22px;
  margin-bottom: 22px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, .08);
}

label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}

label span {
  font-weight: 600;
  color: #555;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
input,
select {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #dddddd;
  border-radius: 14px;
  font-size: 15px;
  outline: none;
  transition: .2s;
}

input:focus,
select:focus {
  border-color: #77b48a;
  box-shadow: 0 0 0 3px rgba(119, 180, 138, .15);
}

.title-row {
  margin-bottom: 18px;
}

.title-row h2 {
  margin: 0;
  font-size: 20px;
}

.member-input {
  display: flex;
  gap: 12px;
  margin-bottom: 18px;
}

.member-input input {
  flex: 1;
}

.add-btn {
  width: 46px;
  border: none;
  border-radius: 14px;
  background: #77b48a;
  color: white;
  font-size: 22px;
  cursor: pointer;
  transition: .2s;
}

.add-btn:hover {
  background: #689d79;
}

.member-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.member-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  border-radius: 14px;
  background: #f7f8f5;
}

.delete-btn {
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 50%;
  background: #ef5350;
  color: white;
  cursor: pointer;
  transition: .2s;
}

.delete-btn:hover {
  background: #e53935;
}

.empty {
  text-align: center;
  color: #999;
  padding: 20px 0;
}

.save-btn {
  width: 100%;
  border: none;
  border-radius: 18px;
  padding: 16px;
  background: #77b48a;
  color: white;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: .2s;
}

.save-btn:hover {
  background: #689d79;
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

  .grid {
    grid-template-columns: 1fr;
  }

  .member-input {
    flex-direction: column;
  }

  .add-btn {
    width: 100%;
    height: 46px;
    border-radius: 12px;
  }
}

</style>