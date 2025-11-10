import { lazy } from "react"
import ApplicationPath from "../constant/ApplicationPath"

const {
    PATH_TO_HOME,
    PATH_TO_MYSPECIMEN,
    PATH_TO_MYSPECIMEN_ADD,
    PATH_TO_MYSPECIMEN_EDIT,
    PATH_TO_CARESHEET,
    PATH_TO_SETTING,
} = ApplicationPath

const AppRoutes = [
    // {
    //     exact: true,
    //     path: "/ofs",
    //     component: lazy(() => import("pages/main/home")),
    //     state: PATH_TO_HOME,
    // },
]

export default AppRoutes
