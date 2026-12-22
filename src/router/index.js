import { createRouter, createWebHistory } from "vue-router";
import { useTitle } from "@vueuse/core";
import NProgress from "nprogress";

const routes = [
  {
    path: "/",
    component: () => import("@/layouts/HomeLayout.vue"),
    children: [
      {
        path: "",
        name: "Beranda",
        component: () => import("@/views/Beranda.vue"),
      },
      {
        path: "film",
        name: "Daftar Film",
        component: () => import("@/views/Film.vue"),
      },
      {
        path: "film/:id",
        name: "Detail Film",
        component: () => import("@/views/FilmDetail.vue"),
      },
      {
        path: "tentang",
        name: "Tentang",
        component: () => import("@/views/Tentang.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/views/NotFound.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Configure NProgress
NProgress.configure({ showSpinner: false });

router.beforeEach((to, from, next) => {
  NProgress.start();
  next();
});

router.afterEach((to) => {
  // Dynamic Title
  const title = useTitle();
  const baseTitle = "Web FILM";
  title.value = to.name ? `${to.name} | ${baseTitle}` : baseTitle;

  NProgress.done();
});

export default router;
