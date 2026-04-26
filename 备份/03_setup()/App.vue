
<template>
  <div class="app">
    <h1>你好啊!</h1> 
    <Person></Person>
  </div>
</template>
<script lang="ts">
import Person from './components/Person.vue';
export default {
  name: "App",
  components: {
    Person
  },
};
</script>
<style>
    .app {
        font-family: Avenir, Helvetica, Arial, sans-serif;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-align: center;
        color: #2c3e50;
        margin-top: 60px;
        border: 1px solid rgb(0, 255, 136);
        background-color: aquamarine;
    }
</style>