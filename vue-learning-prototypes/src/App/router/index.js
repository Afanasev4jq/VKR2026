import { createRouter, createWebHistory } from "vue-router"
import HomePage from "@/pages/HomePage.vue"
import PrototypePage from "@/pages/PrototypePage.vue"
import LabPage from "@/pages/LabPage.vue"

import { prototypes } from "@/prototypes/prototypesList"
import { labs } from "@/labs/labsList"

const routes = [
    {
        path: "/",
        component: HomePage
    }
]

prototypes.forEach((proto) => {

    routes.push({
        path: `/prototype-${proto.id}`,
        component: PrototypePage,
        props: {
            prototypeId: proto.id,
            mode: "task"
        }
    })

    routes.push({
        path: `/prototype-${proto.id}/solution`,
        component: PrototypePage,
        props: {
            prototypeId: proto.id,
            mode: "solution"
        }
    })

})

labs.forEach((lab) => {

    routes.push({
        path: `/lab-${lab.id}`,
        component: LabPage,
        props: {
            labId: lab.id,
            mode: "task"
        }
    })

    routes.push({
        path: `/lab-${lab.id}/solution`,
        component: LabPage,
        props: {
            labId: lab.id,
            mode: "solution"
        }
    })

})

export const router = createRouter({
    history: createWebHistory(),
    routes
})
