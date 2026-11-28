import { createRouter, createWebHistory } from 'vue-router'
import ProjectPlanning from '../views/ProjectPlanning.vue'
import TaskBoard from '../views/TaskBoard.vue'
import Revenue from '../views/Revenue.vue'
import Reports from '../views/Reports.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            redirect: '/planning'
        },
        {
            path: '/planning',
            name: 'planning',
            component: ProjectPlanning
        },
        {
            path: '/revenue',
            name: 'revenue',
            component: Revenue
        },
        {
            path: '/reports',
            name: 'reports',
            component: Reports
        },
        {
            path: '/schedule',
            name: 'schedule',
            component: TaskBoard
        },
        {
            path: '/tasks',
            name: 'tasks',
            component: TaskBoard
        }
    ]
})

export default router
