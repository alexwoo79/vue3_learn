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

export default {
  name: "Person",
    data() {
    return {
        name: "张三",
        age: 18,
        tel: "12345678901"
    }
    },
    methods: {
        showTel() {
            alert(this.tel);
        },
        changeName() {
            this.name = "李四";
        },
        changeAge() {
            this.age++;
        }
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