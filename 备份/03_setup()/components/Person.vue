<template>
  <div class="person">
    <p>姓名：{{name}}</p>
    <p>年龄：{{age}}</p>
    <button @click="changeName">改名字</button>
    <button @click="changeAge">改年龄</button>

    <button @click="showTel">显示电话</button>
  </div>
</template>

<script lang="ts">
import { fr } from 'element-plus/es/locale/index.mjs';
import { ref } from 'vue';
export default {
  name: "Person",
  //composition API vue3.0
  //setup 函数是一个组合式 API 的入口函数，在组件创建之前执行，setup 函数的返回值会暴露给模板使用。
  setup() {
    //data 中的数据需要使用 ref 来定义，ref 是一个函数，用于创建一个响应式的数据对象，接受一个初始值作为参数，并返回一个包含该值的响应式对象。
    let name = ref('张三')
    let age = ref(18)
    let tel = ref('12345678901')
    // methods 中的方法直接定义在 setup 函数中，并且不需要使用 this 关键字来访问数据，因为 setup 函数中的变量和函数会直接暴露给模板使用。
    function changeName() {
      name.value = Math.random() > 0.5 ? '张三' : '李四'
    }
    function changeAge() {
      age.value = age.value + 1
    }
    function showTel() {
      alert(tel.value);
    }
    return {
      name,
      age,
      tel,
      changeName,
      changeAge,
      showTel
    }
    // return ()=> "haha" // setup 函数也可以返回一个渲染函数，直接返回一个字符串或者一个 JSX 元素，这样就不需要在模板中使用变量了。
  }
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
}
</style>