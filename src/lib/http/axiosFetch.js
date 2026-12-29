import axiosInstance from "./axiosInstance"
// import refreshToken, { execWithCheckingNewToken, isRefreshTokenLoading } from './refreshToken';
// import constant from '../constant';
// import HiddenInputBridge from '../../components/other/HiddenInputBridge';
// import { getErrMessageResponseLC } from '../../components/wp-form/wp-helpers/utilities';
// import setReferURL from './setReferURL';

// const isShowModalRelogin = () => HiddenInputBridge.get(constant.SHOW_MODAL_RELOGIN) === '1';

// let timeoutModalRelogin = null;
// function handleShowModalRelogin() {
//     clearTimeout(timeoutModalRelogin);
//     timeoutModalRelogin = setTimeout(
//         () =>
//             setTimeout(() => {
//                 const setModalRelogin = HiddenInputBridge.dispatch(constant.SHOW_MODAL_RELOGIN);
//                 setModalRelogin('1');
//             }, 450),
//         350
//     );
// }

function getRetryAfterDelay(retryAfter) {
    if (!retryAfter) return 0

    const seconds = parseInt(retryAfter, 10)
    if (!Number.isNaN(seconds) && seconds > 0) {
        return seconds * 1000
    }

    const retryDate = new Date(retryAfter).getTime()
    const now = Date.now()
    return retryDate > now ? retryDate - now : 0
}
// handle string code
const MAX_RETRIES = parseInt(process.env.REACT_APP_MAX_RETRIES ?? "3", 10)

// return not promise reject cause will be continue to next handling
// eslint-disable-next-line consistent-return

/**
 * @typedef {Object} WPAxiosFetchParam
 * @property {(response: import('axios').AxiosResponse) => void} [onSuccess]
 * @property {(error: Error | import('axios').AxiosError) => void} [onError]
 */

/** @param {import('./axiosInstance').WPAxiosConfig & WPAxiosFetchParam} param */

function axiosFetch(param) {
    const { onSuccess, onError, ...config } = param

    const referrerUrl = setReferURL()

    // const redirectLogout = () => {
    //     if (window?.location?.pathname !== '/auth') window.location.href = `/logout?referrer=${referrerUrl}`;
    // };

    axiosInstance(config)
        .then((res) => onSuccess?.(res))
        .catch((err) => {
            /** @type {import('axios').AxiosResponse} */
            const response = err.response || {}
            if (response.status === 429) {
                const retryAfter = response.headers?.["retry-after"]

                if ((param._retryCount || 0) < MAX_RETRIES && retryAfter) {
                    const delay = getRetryAfterDelay(retryAfter)
                    const newParam = {
                        ...param,
                        _retryCount: (param._retryCount || 0) + 1,
                    }
                    setTimeout(() => axiosFetch(newParam), delay)
                } else {
                    onError?.(err)
                    console.error(`Max retries (${MAX_RETRIES}) reached.`)
                }
                return
            }

            if (response.status === 401) {
                const errors = response?.data?.ERRORS
                const isAccTokenExpired = errors?.includes(
                    "ACCESS_TOKEN_EXPIRED"
                )
                const isInvalidServiceSession = errors?.includes(
                    "Invalid Service Sessions"
                )
                // const message = getErrMessageResponseLC(err);
                const message = "sorry an unknown error occurred"
                const isObsoleteSession =
                    message
                        ?.toString()
                        ?.toUpperCase()
                        .includes("EXPIRED OR OBSOLETE SESSION") ||
                    message
                        ?.toString()
                        ?.toUpperCase()
                        .includes("SESI KEDALUWARSA")
                const isSurveyPath =
                    window.location.pathname.includes("/survey/")

                // if (isAccTokenExpired) {
                //     if (isRefreshTokenLoading() === false) {
                //         refreshToken(() => {
                //             axiosFetch(param);
                //         });
                //     } else {
                //         execWithCheckingNewToken(() => {
                //             axiosFetch(param);
                //         }, 3000);
                //     }
                // } else if (isInvalidServiceSession) {
                //     const isShowModal = isShowModalRelogin();
                //     if (!isShowModal) {
                //         handleShowModalRelogin();
                //     }
                // } else if (isObsoleteSession) {
                //     redirectLogout();
                // } else {
                //     onError?.(err);
                // }
                onError?.(err)

                return
            }

            // if (response?.status === 403 && response?.data?.ERRORS[0]?.includes('REFRESH_SECURITY_ACCESS')) {
            //     window.location.href = `/resetmenu?referrer=${referrerUrl}`;
            // }

            onError?.(err)
        })
}

const setReferURL = () => {
    const {
        //  search,
        href,
        origin,
    } = window.location

    // const params = new URLSearchParams(search);

    const domainLength = origin?.length

    return href?.substring(domainLength)

    // const objParams = Object.fromEntries(params.entries());

    // const paramReferrer = objKeys(objParams)?.reduce((acc, curr, idx, arr) => {
    //     const isLast = idx + 1 === arr.length;

    //     return `${acc}${curr}=${objParams[curr]}${isLast ? '' : '&'}`;
    // }, '');

    // return `${pathname}${paramReferrer === '' ? '' : `?${paramReferrer}`}`;
}

export default axiosFetch
