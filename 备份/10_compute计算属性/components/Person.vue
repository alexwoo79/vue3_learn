<template>
  <div class="person">
    First Name: <input type="text" v-model="firstName"> <br>
    Last Name: <input type="text" v-model="lastName"> <br>
    Full Name: <span>{{ fullName }}</span> <br>
    <button @click="changeName">changeName</button>
    
  </div>
</template>
<script lang="ts" setup name="Person">

import { ref, computed } from 'vue'
let firstName = ref('张');
let lastName = ref('三');
// computed 可缓存 ，这么样写，每次访问 fullName 都会重新计算
let fullName = computed(() => {
  return firstName.value.slice(0,1).toUpperCase() + firstName.value.slice(1) + " " + lastName.value
})

function changeName() {
  // fullName.value += "~" // computed 的值是只读的，不能直接修改 fullName.value 的值，如果需要修改 fullName 的值，可以修改 firstName 或者 lastName 的值，这样 fullName 的值就会自动更新了。
  firstName.value += "~"
  console.log(firstName.value,fullName) 
  // firstName.value 是通过 toRefs 转换后的 ref 对象的值，而 fullName 是 computed 函数的返回值，它们是相同的，所以修改 firstName.value 也会修改 fullName 的值。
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