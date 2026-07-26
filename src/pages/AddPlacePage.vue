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
        📍
      </div>

      <h1>新增景點</h1>

      <p>
        記錄旅途中每一個美好的地方
      </p>

    </section>

    <section class="card">

      <label>

        <span>景點名稱</span>

        <input
          v-model="place.name"
          placeholder="例如：洱海生態廊道"
          maxlength="50"
        />

      </label>

      <label>

        <span>地址</span>

        <input
          v-model="place.address"
          placeholder="例如：大理市"
          maxlength="100"
        />

      </label>

      <label>

        <span>旅行備註</span>

        <textarea
          v-model="place.note"
          placeholder="今天有什麼值得記錄的..."
          maxlength="500"
        />

      </label>

    </section>

    <button
      class="save"
      @click="savePlace"
    >
      儲存景點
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
input,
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
textarea:focus {
  border-color: #77b48a;
  box-shadow: 0 0 0 3px rgba(119, 180, 138, .15);
}

textarea {
  min-height: 150px;
  resize: vertical;
  font-family: inherit;
  line-height: 1.6;
}

.save {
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

.save:hover {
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

  .card {
    padding: 20px;
  }

  textarea {
    min-height: 130px;
  }
}

</style>