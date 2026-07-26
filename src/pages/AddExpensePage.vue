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
        💰
      </div>

      <h1>新增花費</h1>

      <p>
        記錄今天的旅遊支出
      </p>

    </section>

    <section class="card">

      <label>

        <span>花費名稱</span>

        <input
          v-model="title"
          placeholder="例如：山渝成火鍋"
        />

      </label>

      <div class="grid">

        <label>

          <span>金額</span>

          <input
            v-model.number="amount"
            type="number"
            min="0"
          />

        </label>

        <label>

          <span>幣別</span>

          <select v-model="currency">

            <option value="TWD">新台幣</option>
            <option value="CNY">人民幣</option>
            <option value="JPY">日圓</option>
            <option value="USD">美元</option>
            <option value="EUR">歐元</option>
            <option value="HKD">港幣</option>
            <option value="KRW">韓元</option>

          </select>

        </label>

      </div>

      <label>

        <span>分類</span>

        <select v-model="category">

          <option value="餐飲">餐飲</option>
          <option value="住宿">住宿</option>
          <option value="交通">交通</option>
          <option value="門票">門票</option>
          <option value="咖啡">咖啡</option>
          <option value="伴手禮">伴手禮</option>
          <option value="購物">購物</option>
          <option value="娛樂">娛樂</option>
          <option value="其他">其他</option>

        </select>

      </label>

      <label>

        <span>付款人</span>

        <select v-model="payer">

          <option
            v-for="member in trip?.members"
            :key="member"
            :value="member"
          >
            {{ member }}
          </option>

        </select>

      </label>

      <label>

        <span>分帳方式</span>

        <select v-model="splitType">

          <option value="自己支付">自己支付</option>
          <option value="平均分帳">平均分帳</option>
          <option value="自訂金額">自訂金額</option>

        </select>

      </label>

      <div
        v-if="splitType !== '自己支付'"
        class="card-section"
      >

        <h3>參與分帳</h3>

        <label
          v-for="member in trip?.members"
          :key="member"
          class="checkbox"
        >

          <input
            type="checkbox"
            :value="member"
            v-model="participants"
          />

          <span>{{ member }}</span>

        </label>

      </div>

      <div
        v-if="splitType === '自訂金額'"
        class="card-section"
      >

        <h3>自訂金額</h3>

        <div
          v-for="member in participants"
          :key="member"
          class="split-item"
        >

          <label>

            <span>{{ member }}</span>

            <input
              type="number"
              min="0"
              v-model.number="splitAmounts[member]"
            />

          </label>

        </div>

      </div>

      <label>

        <span>備註</span>

        <textarea
          v-model="note"
          rows="4"
          placeholder="例如：兩人一起吃火鍋"
        />

      </label>

    </section>

    <button
      class="save-btn"
      @click="saveExpense"
    >
      儲存花費
    </button>

  </div>

</template>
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
  margin: 10px 0 0;
  color: #666;
}

.card {
  background: white;
  border-radius: 20px;
  padding: 22px;
  box-shadow: 0 8px 24px rgba(0,0,0,.08);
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

.card-section {
  background: #f7f8f5;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 18px;
}

.card-section h3 {
  margin: 0 0 14px;
  font-size: 17px;
}
input,
select,
textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #dddddd;
  border-radius: 14px;
  font-size: 15px;
  outline: none;
  transition: .2s;
}

input:focus,
select:focus,
textarea:focus {
  border-color: #77b48a;
  box-shadow: 0 0 0 3px rgba(119,180,138,.15);
}

textarea {
  min-height: 130px;
  resize: vertical;
  font-family: inherit;
  line-height: 1.6;
}

.checkbox {
  flex-direction: row;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.checkbox input {
  width: auto;
}

.checkbox span {
  font-weight: 500;
}

.split-item {
  margin-bottom: 14px;
}

.split-item label {
  margin-bottom: 0;
}

.save-btn {
  width: 100%;
  margin-top: 24px;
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

  .card {
    padding: 20px;
  }
}

</style>