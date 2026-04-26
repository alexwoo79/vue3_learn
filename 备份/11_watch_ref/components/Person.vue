<template>
  <div class="person">
    <h1>case 1: watch ref basic type data </h1>
    <h2>current sum value {{ sum }}</h2>
    <button @click="changeSum">add</button>
    <h1>case 2: watch ref object type data </h1>
    <h2>current person name {{ person.name }}</h2>
    <h2>current person age {{ person.age }}</h2>
    <h2>current person  {{ person }}</h2>
    <button @click="changeName">change name</button>
    <button @click="changeAge">change age</button>
    <button @click="changePerson">change person</button>


     

  </div>
</template>
<script lang="ts" setup name="Person">

import { watch, ref } from "vue";
//data
let sum = ref(0);
let person = ref({
  name: "Tom",
  age: 18,
});
//methods
function changeSum() {
  sum.value += 1;
}
function changeName() {
  person.value.name +="~"
}
function changeAge() {
  person.value.age += 1;
}
function changePerson() {
  person.value = {
    name: "Jerry",
    age: 20,
  }
}
//watch
const stopWatch = watch(sum, (newValue, oldValue) => {
  console.log(newValue, oldValue);
  if (newValue>=10) {
    stopWatch(); // 取消监听
  }

})
// watch 监听对象类型数据时，默认是浅层监听，如果对象内部的属性发生变化，watch 是无法监听到的，需要使用 deep 选项来进行深度监听。
//
watch(person, (newValue, oldValue) => {
  console.log(newValue, oldValue);
}, { deep: true }) // 深度监听对象类型数据

</script>

<style scoped>
.person {
  width: 300px;
  background-color: rgb(192, 255, 227);
  margin: 20px auto;
  padding: 10px;
  border: 1px solid rgb(251, 255, 0);

  button {
    margin: 5px 5px;
  }

  li {
    margin: 5px 0;
    text-align: center;

  }
}
</style>