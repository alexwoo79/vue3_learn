<template>
  <div class="person">
    <h2>姓名：{{ person.name }}</h2>
    <h2>年龄：{{ person.age }}</h2>
    <h2>年龄_toRef：{{ ageSingle }}</h2>
    <button @click="changeName">改名字</button>

    <button @click="changeAge">改年龄</button>

  </div>
</template>
<script lang="ts" setup name="Person">
import { reactive, ref, toRefs ,toRef} from "vue"
//data
let person = reactive({ name: "张三", age: 18 })
let { name, age } = toRefs(person)
// toRefs 可以将 reactive 对象中的属性转换为 ref 对象，这样就可以在模板中直接使用 name 和 age 了，而不需要通过 person.name 和 person.age 来访问了。

let ageSingle = toRef(person, 'age') 
// toRef 可以将 reactive 对象中的某个属性转换为 ref 对象，这样就可以在模板中直接使用 ageSingle 了，而不需要通过 person.age 来访问了。

//methods
function changeName() {
  name.value += "~"
  console.log(name.value,person.name) 
  // name.value 是通过 toRefs 转换后的 ref 对象的值，而 person.name 是 reactive 对象中的属性值，它们是相同的，所以修改 name.value 也会修改 person.name 的值。
}
function changeAge() {
  age.value += 1
  console.log(age.value,person.age) 
  // age.value 是通过 toRefs 转换后的 ref 对象的值，而 person.age 是 reactive 对象中的属性值，它们是相同的，所以修改 age.value 也会修改 person.age 的值。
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