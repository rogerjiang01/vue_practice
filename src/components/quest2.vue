<script setup>
    import {ref} from 'vue';
    const breakfast = ref('');
    const breakfastResult = ref('');

    const addBreakfast = () => {
        if (breakfast.value.trim() ==='') {
            alert('請輸入早餐名稱');
            return;
        }else {
            breakfastResult.value = breakfast.value;
            breakfast.value = '';
        }
    }

    

</script>

<template>
    <div>
        <h2>Question 2</h2>
        <p>請輸入你想吃的早餐</p>
        <input type="text" v-model="breakfast" />
        <button @click="addBreakfast">確定</button>
        <p>你想吃的早餐是: {{ breakfastResult }}</p>

    </div>

</template>

<style scoped>

    

</style>