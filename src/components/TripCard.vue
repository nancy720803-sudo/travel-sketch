<script setup lang="ts">
defineProps<{
  title: string
  start: string
  end: string
}>()
</script>

<template>

  <div class="card">

    <div class="content">

      <div class="icon">
        ✈️
      </div>

      <div class="info">

        <h3>{{ title }}</h3>

        <p>{{ start }} ～ {{ end }}</p>

      </div>

    </div>

    <button>
      開啟
    </button>

  </div>

</template>

<style scoped>

*{
  box-sizing:border-box;
}

.card{
  background:white;
  border-radius:22px;
  padding:20px;
  margin-bottom:18px;

  display:flex;
  justify-content:space-between;
  align-items:center;

  box-shadow:0 10px 24px rgba(0,0,0,.08);

  transition:.25s;
}

.card:hover{
  transform:translateY(-3px);
}

.content{
  display:flex;
  align-items:center;
  gap:16px;
}

.icon{
  width:60px;
  height:60px;
  border-radius:18px;

  display:flex;
  justify-content:center;
  align-items:center;

  font-size:28px;

  background:linear-gradient(
    135deg,
    #9cc49b,
    #bfd9b9
  );
}

.info h3{
  margin:0;
  font-size:20px;
  color:#333;
}

.info p{
  margin-top:6px;
  color:#777;
  font-size:14px;
}

button{
  border:none;
  background:#77b48a;
  color:white;

  padding:12px 22px;

  border-radius:14px;

  cursor:pointer;

  font-size:15px;
  font-weight:600;

  transition:.2s;
}

button:hover{
  background:#689d79;
}

@media (max-width:480px){

  .card{
    padding:18px;
  }

  .icon{
    width:52px;
    height:52px;
    font-size:24px;
  }

  .info h3{
    font-size:18px;
  }

  button{
    padding:10px 18px;
    font-size:14px;
  }

}

</style>