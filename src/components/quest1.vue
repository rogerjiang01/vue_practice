<script setup>
    import {ref} from 'vue';
    const drink = ref('');
    const drinkResult = ref('');

    const addDrink = () => {
        if (drink.value.trim() ==='') {
            alert('請輸入飲料名稱');
            return;
        }else {
            drinkResult.value = drink.value;
            drink.value = '';
        }
    }

    

</script>

<template>
    <div>
        <h2>Question 1</h2>
        <p>請輸入你想喝的飲料</p>
        <input type="text" v-model="drink" />
        <button @click="addDrink">確定</button>
        <p>你想喝的飲料是: {{ drinkResult }}</p>

    </div>
    
    

</template>

<style scoped>

    

</style>