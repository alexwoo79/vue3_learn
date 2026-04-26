<template>
  <div class="person">
    <h2>车的品牌：{{ car.brand }}</h2>
    <h2>车的价格：{{ car.price }}</h2>
    <button @click="addPrice">加价</button>
    <br>
    <h2>游戏列表：</h2>
    <ul>
      <li v-for="game in games" :key="game.id">{{ game.name }}</li>
    </ul>
    <button @click="changeFirstGameName">改第一个游戏的名字</button>
    <br>
    <h2> test 多层级显示{{ multi.a.b.c }}</h2>
    <button @click="changeObj">改变多层级对象的值</button>
  </div>
</template>
<script lang="ts" setup name="Person">
import { reactive } from "vue"
//data
//创建响应式对象,reactive 是一个函数，用于创建一个响应式的数据对象，接受一个普通对象作为参数，并返回一个包含该对象的响应式对象。
let car = reactive({ brand: "BMW", price: 100 })
let games = reactive([
  { id: "001", name: "王者荣耀" },
  { id: "002", name: "和平精英" },
  { id: "003", name: "英雄联盟" },
  { id: "004", name: "穿越火线" },
  { id: "005", name: "绝地求生" }])

let multi = reactive({
  a: {
    b: {
      c: 666
    }
  }
})

//print 
console.log(car)
console.log(games)
console.log(multi)
function addPrice() {
  car.price = car.price + 10

}
function changeFirstGameName() {
  if (games[0]) {
    games[0].name = "Counter Strike"
  }
}
function changeObj() {
  multi.a.b.c = 999
  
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