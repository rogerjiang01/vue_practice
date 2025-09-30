<script setup>
    import {ref} from 'vue';
    const schedule = ref('');
    const scheduleList = ref([]);
    const scheduleTitle = ref(`第1個行程: `);
    const buttonName = ref('新增行程');
    const addSchedule = () => {
        if (scheduleList.value.length >= 3){
            scheduleList.value = [];
            schedule.value = '';
            buttonName.value = '新增行程';
            scheduleTitle.value = `第1個行程: `;
            return;
        }
        if (schedule.value.trim() === ''){
            alert('請輸入行程內容');
            return;
        }else{
            scheduleList.value.push(schedule.value);
            schedule.value = '';
            scheduleTitle.value = `第${scheduleList.value.length + 1}個行程: `;
            if (scheduleList.value.length >= 3){
                buttonName.value = '重新排行程';
                scheduleTitle.value = '今日行程已滿';
            }
        }
    }

</script>

<template>

    <div>
        <h2>Question 4</h2>
        <p>請依序輸入今天的三個行程：</p>
        <label for="schedule">{{ scheduleTitle }}</label>
        <input type="text" id="schedule" v-model="schedule" />
        <button @click="addSchedule">{{ buttonName }}</button>
        <div>今日行程：
            <ul>
                <li v-for="(item) in scheduleList">{{ item }}</li>
            </ul>
        </div>
    </div>

</template>

<style scoped>

    

</style>