<template>
  <div class="person">
    <p>姓名：{{ name }}</p>
    <p>年龄：{{ age }}</p>
    <button @click="changeName">改名字</button>
    <button @click="changeAge">改年龄</button>

    <button @click="showTel">显示电话</button>
  </div>
</template>
<script lang="ts">
export default {
  name: "Person"
}
</script>
<script lang="ts" setup> // composition API vue3.0
//setup 函数是一个组合式 API 的入口函数，在组件创建之前执行，setup 函数的返回值会暴露给模板使用。
//data 中的数据需要使用 ref 来定义，ref 是一个函数，用于创建一个响应式的数据对象，接受一个初始值作为参数，并返回一个包含该值的响应式对象。
// methods 中的方法直接定义在 setup 函数中，并且不需要使用 this 关键字来访问数据，因为 setup 函数中的变量和函数会直接暴露给模板使用。
// return ()=> "haha" // setup 函数也可以返回一个渲染函数，直接返回一个字符串或者一个 JSX 元素，这样就不需要在模板中使用变量了。
import { ref, reactive } from 'vue'
const name = ref('张三')
const age = ref(18)
const tel = ref('12345678901')
const showTel = () => {
  alert(tel.value);
}
function changeName() {
  name.value = '王五';
}
function changeAge() {
  age.value = age.value + 1
}
//不需要return 了，因为 setup 函数中的变量和函数会直接暴露给模板使用。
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
}
</style>