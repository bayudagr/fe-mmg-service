import axios from "axios"

const defaultAxiosConfig = {
    method: "post",
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: false,
}
const axiosInstance = axios.create(defaultAxiosConfig)
// axiosInstance.interceptors.request.use(requestInterceptorOnFulfilled, (error) =>
//     Promise.reject(error)
// )

export default (config) => axiosInstance(config)
