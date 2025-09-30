<script setup>

    import {ref} from 'vue';
    const wakeUpTime = ref('');
    const wakeUpTimeMessage = ref('');
    const submitWakeUpTime = () => {
        if (wakeUpTime.value === '' || wakeUpTime.value < 0 || wakeUpTime.value >23) {
            alert('請輸入正確的時間(0-23)');
            return;
        }else{
            if (wakeUpTime.value <= 8){
                wakeUpTimeMessage.value = '早起的鬧鐘已設定！';
            }else{
                wakeUpTimeMessage.value = '晚起的鬧鐘已設定！請確保有足夠睡眠。'
            }
        }
    }

    

</script>

<template>

    <div>
        <h2>Question 3</h2>
        <p>請輸入你預計要起床的時間(0-23)</p>
        <input type="number" v-model="wakeUpTime" />
        <button @click="submitWakeUpTime">確定</button>
        <p>{{ wakeUpTimeMessage }}</p>
    </div>

</template>

<style scoped>

    

</style>