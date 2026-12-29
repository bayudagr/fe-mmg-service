import { lazy } from "react"
import ApplicationPath from "../constant/ApplicationPath"

const { PATH_TO_HOME, PATH_TO_TRANSACTIONS, PATH_TO_BUDGET } = ApplicationPath

const AppRoutes = [
    {
        exact: true,
        path: "/mmg",
        component: lazy(() => import("pages/main/home")),
        state: PATH_TO_HOME,
    },
    {
        exact: true,
        path: "/mmg/home",
        component: lazy(() => import("pages/main/home")),
        state: PATH_TO_HOME,
    },
    {
        path: PATH_TO_TRANSACTIONS,
        component: lazy(() => import("pages/main/transactions")),
        state: PATH_TO_TRANSACTIONS,
        context: lazy(() => import("context/main/transactions")),
    },
    {
        path: PATH_TO_BUDGET,
        component: lazy(() => import("pages/main/budget")),
        state: PATH_TO_BUDGET,
        context: lazy(() => import("context/main/budget")),
    },
]

export default AppRoutes
