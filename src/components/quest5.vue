<script setup>
    import {ref} from 'vue';
    const familyMembers = ref(0);
    const familyMemberResult = ref(0);
    const familyList = ref([]);
    const familyListWilling = ref([]);
    const buttonName = ref('新增成員');
    const memberName = ref('');
    const isWilling = ref('');
    const result = ref('今天做家務的人有：');
    const addFamilyMembers = () => {
        if (familyMembers.value > 5 || familyMembers.value <= 0){
            alert('家庭成員數量不可超過5人');
            familyMembers.value = 0;
            return;
        }else{
            familyMemberResult.value = familyMembers.value;
        }
    }
    const addFamilyList = () => {
        if (familyList.value.length >= familyMembers.value){
            familyList.value = [];
            familyListWilling.value = [];
            result.value = '今天做家務的人有：';
            buttonName.value = '新增成員';
            return;
        }

        if (memberName.value.trim() === '' || isWilling.value.trim() === ''){
            alert('請輸入完整資訊');
            return;
        }else{
            familyList.value.push({name: memberName.value, willing: isWilling.value});
            if (isWilling.value === '是'){
                familyListWilling.value.push(memberName.value);
            }
            memberName.value = '';
            isWilling.value = '';
            if (familyList.value.length >= familyMembers.value){
                alert('已達家庭成員數量上限');
                memberName.value = '';
                isWilling.value = '';
                buttonName.value = '重新輸入';
                if (familyListWilling.value.length === 0){
                    result.value = '今天沒有人做家務';
                }else{
                    for (const item of familyListWilling.value){
                        result.value += `${item} `;
                    }
                }
                return;
            }
        }
    }


</script>

<template>
    <div>
        <h2>Question 5</h2>
        <p>請輸入家庭成員數量：</p>
        <label for="familyMembers">家庭成員數量(最多5人)：</label>
        <input type="number" id="familyMembers" v-model="familyMembers" max="5"/>
        <button @click="addFamilyMembers">新增家庭成員</button>
        <p>家庭成員一共 {{ familyMemberResult }} 人</p>
        <div>
            <p>請輸入家庭成員名字與是否願意做家務</p>
            <label for="memberName">家庭成員名字：</label>
            <input type="text" id="memberName" v-model="memberName" class="me-3"/>
            <label for="isWilling">是否願意做家務(輸入「是/否」)：</label>
            <input type="text" id="isWilling" v-model="isWilling" />
            <button @click="addFamilyList">{{buttonName}}</button>
            <div>
                <p>家庭成員清單：</p>
                <ul>
                    <li v-for="(item) in familyList">{{ item.name }} - {{ item.willing }}</li>
                </ul>
            </div>
            <p>{{ result }}</p>
        </div>
            
    </div>
    

</template>

<style scoped>

    .me-3 {
        margin-right: 1rem;
    }

</style>