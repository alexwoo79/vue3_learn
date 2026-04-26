<template>
  <div class="person">
    <h2>车的品牌：{{ car.brand }}</h2>
    <h2>车的价格：{{ car.price }}</h2>
    <button @click="addPrice">加价</button>
    <button @click="changeCar">换车</button>
    <hr>
    <h2>当前求和为{{ sum }}</h2>
    <button @click="addSum">求和</button>
  </div>
</template>
<script lang="ts" setup name="Person">
import { reactive, ref } from "vue"
//data
//创建响应式对象,reactive 是一个函数，用于创建一个响应式的数据对象，接受一个普通对象作为参数，并返回一个包含该对象的响应式对象。
let car = reactive ({ brand: "BMW", price: 100 })
let sum = ref(0)

function addPrice() {
  car.price = car.price + 10
}
function changeCar() {
  // car = reactive({ brand: "Audi", price: 200 }) 
  // car.brand = "Audi"
  // car.price = 200
  //下面这个写法页面可以更新
  Object.assign(car, { brand: "Audi", price: 200 }) //reactive
}
function addSum() {
  sum.value=sum.value + 1
}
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