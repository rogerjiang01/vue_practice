import { createRouter, createWebHistory } from 'vue-router';
import Quest1 from './components/quest1.vue';
import Quest2 from './components/quest2.vue';
import Quest3 from './components/quest3.vue';
import Quest4 from './components/quest4.vue';
import Quest5 from './components/quest5.vue';

const routes = [
    { path: '/quest1', component: Quest1 },
    { path: '/quest2', component: Quest2 },
    { path: '/quest3', component: Quest3 },
    { path: '/quest4', component: Quest4 },
    { path: '/quest5', component: Quest5 },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
