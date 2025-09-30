<script setup>
  import { ref } from 'vue'
  import quest1 from './components/quest1.vue';
  import quest2 from './components/quest2.vue';
  import quest3 from './components/quest3.vue';
  import quest4 from './components/quest4.vue';
  import quest5 from './components/quest5.vue';

</script>

<template>
  <div class="container mb-4">
    <router-link to="/quest1"><button>Question 1</button></router-link>
    <router-link to="/quest2"><button>Question 2</button></router-link>
    <router-link to="/quest3"><button>Question 3</button></router-link>
    <router-link to="/quest4"><button>Question 4</button></router-link>
    <router-link to="/quest5"><button>Question 5</button></router-link>
  </div>
  <router-view></router-view>
</template>

<style scoped>
  button {
    margin-right: 10px;
  }
  .mb-4{
    margin-bottom: 48px;
  }
</style>
  
