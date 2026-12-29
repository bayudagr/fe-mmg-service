import { useCallback, useEffect, useRef } from "react"
// import useInterceptReauth from 'lib/helpers/hooks/useInterceptReauth';
// import { getErrMessageResponseLC } from '../../components/wp-form/wp-helpers/utilities';
import axiosFetch from "../http/axiosFetch"
import { useTranslation } from "./useTranslation"
// import useShowMessage, { getTemplateMessage, parseMessageTemplateType } from './useShowMessage';

/**
 * @typedef {Object} WPFetchConfigExtended
 * @property {boolean} [showErrorResult]
 * @property {WPFetchConfig} [errorResultConfig]
 * @property {(response: Error) => boolean} [showErrorResultWhen]
 * @property {boolean} [showSuccessResult]
 * @property {boolean} [isDisableAbort]
 * @property {(response: import('axios').AxiosResponse) => boolean} [showSuccessResultWhen]
 * @property {WPFetchConfig} [successResultConfig]
 * @property {string} [messageObjectName]
 */

/**
 * @typedef {import('../http/axiosInstance').WPAxiosConfig & WPFetchConfigExtended} WPFetchConfig
 */

/**
 * @typedef {import('lib/components/wp-form/WPFormHelper').WPFormShowModalResultParams_V2 & {objectName?: string}} WPShowResultConfig
 */

/**
 * @typedef {(config: WPShowResultConfig) => void} WPShowResult
 */

/**
 * @typedef {import('axios').AxiosResponse & { showSuccessResult: WPShowResult }} WPFetchResponse
 */

/**
 * @typedef {import('axios').AxiosError & { showErrorResult?: WPShowResult, errMessage?: string }} WPFetchError
 */

/**
 * @param {WPFetchConfig} [defaultConfig]
 */
function useFetch(defaultConfig) {
    const textError = useTranslation("Error", "Error")
    const textSuccess = useTranslation("Success", "Success")
    const textWarning = useTranslation("Warning", "Warning")
    const textOk = useTranslation("Ok", "Ok")
    const textSorryAnUnexpectedErrorOccurred = useTranslation(
        "SorryAnUnexpectedErrorOccurred",
        "Sorry, an unexpected error occurred"
    )
    const textPleaseContactSystemAdministrator = useTranslation(
        "PleaseContactSystemAdministrator",
        "please contact system administrator"
    )
    // const interceptReauth = useInterceptReauth();

    // const showMessage = useShowMessage();

    /** @type {React.MutableRefObject<AbortController>} */
    const abortRef = useRef(new AbortController())

    /**
     * @param {WPFetchConfig} config
     * @returns {Promise<WPFetchResponse>}
     */
    function fetch({
        showSuccessResultWhen,
        showErrorResultWhen,
        showSuccessResult = false,
        successResultConfig = {},
        showErrorResult = false,
        errorResultConfig = {},
        method = "post",
        ...config
    }) {
        return new Promise((resolve, reject) => {
            axiosFetch({
                ...(abortRef.current && { signal: abortRef.current.signal }),
                ...(config.isDisableAbort && { signal: undefined }),
                ...defaultConfig,
                ...config,
                method,
                onSuccess(res) {
                    // interceptReauth.success(res);

                    // /** @param {WPShowResultConfig} showResultConfig */
                    // const successNotif = (showResultConfig = {}) =>
                    //     handleShowSuccessNotif(res, {
                    //         ...(config.messageObjectName && {
                    //             objectName: config.messageObjectName,
                    //         }),
                    //         ...successResultConfig,
                    //         ...showResultConfig,
                    //     });

                    // if (res) {
                    //     res.showSuccessResult = successNotif;
                    // }

                    // const isShowSuccess = showSuccessResult || showSuccessResultWhen?.(res);
                    // if (isShowSuccess) successNotif();

                    resolve(res)
                },
                onError(err) {
                    if (err?.code !== "ERR_CANCELED") console.error(err)

                    // interceptReauth.error(err);

                    /** @param {WPShowResult} showResultConfig */
                    // const errorNotif = (showResultConfig = {}) =>
                    //     handleShowErrorNotif(err, {
                    //         ...(config.messageObjectName && {
                    //             objectName: config.messageObjectName,
                    //         }),
                    //         ...errorResultConfig,
                    //         ...showResultConfig,
                    //     });

                    if ("response" in err) {
                        err["errMessage"] = getErrMessage(err)
                        // err['showErrorResult'] = errorNotif;
                    }

                    // const isShowError = (showErrorResult || showErrorResultWhen?.(err)) && err?.code !== 'ERR_CANCELED';

                    // if (isShowError) errorNotif();

                    reject(err)
                },
            })
        })
    }

    fetch.abort = () => {
        if (!abortRef.current) return

        abortRef.current.abort()
        abortRef.current = new AbortController()
    }

    // fetch.showError = showMessage.error;
    // fetch.showSuccess = showMessage.success;
    // fetch.showWarning = showMessage.warning;

    // const handleShowSuccessNotif = useCallback(
    //     /**
    //      * @param {import('axios').AxiosResponse} res
    //      * @param {WPShowResultConfig} successResultConfig
    //      */
    //     (res, successResultConfig) => {
    //         const type = res.data?.WARNINGS || res.data?.DATA?.LOG ? 'warning' : 'success';
    //         const title = res.data?.WARNINGS || res.data?.DATA?.LOG ? textWarning : successResultConfig?.title || textSuccess;
    //         let subtitle = res.data?.MESSAGE || successResultConfig?.subtitle || textOk;

    //         if (res?.config?.apiType === 'hrm-go') {
    //             const templType = parseMessageTemplateType(res);
    //             const templateMessage = getTemplateMessage(templType, successResultConfig?.objectName);

    //             if (templateMessage) {
    //                 subtitle = templateMessage;
    //             }
    //         }

    //         showMessage.success({
    //             ...successResultConfig,
    //             type,
    //             title,
    //             subtitle,
    //             resultData: {
    //                 ...(res.data?.WARNINGS && { WARNINGS: res.data?.WARNINGS }),
    //                 ...(res.data?.DATA?.LOG && { LOGS: res.data?.DATA?.LOG }),
    //             },
    //         });
    //     },
    //     [fetch.showSuccess, textOk, textSuccess, textWarning]
    // );

    const getErrMessage = useCallback(
        /** @param {Error | AxiosError} err */
        (err) => {
            let errMessage = "sorry an unknown error occurred"

            if (errMessage.toLowerCase().includes("_objchange")) {
                errMessage = textPleaseContactSystemAdministrator
            }

            return errMessage
        },
        [textPleaseContactSystemAdministrator]
    )

    // const handleShowErrorNotif = useCallback(
    //     /**
    //      * @param {Error | AxiosError} err
    //      * @param {WPShowResultConfig} errorResultConfig
    //      */
    //     (err, errorResultConfig) => {
    //         let subtitle = getErrMessage(err);
    //         if (subtitle === 'sorry an unknown error occurred') {
    //             subtitle = errorResultConfig.subtitle || textSorryAnUnexpectedErrorOccurred;
    //         }
    //         const title = errorResultConfig.title || textError;
    //         const traceId = err?.response?.data?.TRACE_ID || '';

    //         showMessage.error({
    //             ...(traceId && { traceId }),
    //             ...errorResultConfig,
    //             type: 'error',
    //             title,
    //             subtitle,
    //         });
    //     },
    //     [fetch.showError, getErrMessage, textError, textSorryAnUnexpectedErrorOccurred]
    // );

    useEffect(() => {
        return () => fetch.abort()
    }, [])

    return fetch
}

export default useFetch
