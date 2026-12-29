import { useState } from "react"
import useFetch from "../../../../lib/hook/useFetch"
import { ShowErrCatch } from "../../../../helper/utilities"
import { Form } from "antd"

export const PeriodContext = React.createContext({})

export const PeriodContextProvider = ({ children }) => {
    const fetch = useFetch()

    const [openModalAddPeriod, setOpenModalAddPeriod] = useState(false)
    const [listMonth, setListMonth] = useState([])

    const [formPeriod] = Form.useForm()

    const fetchMonthPeriod = async () => {
        try {
            const response = await fetch({
                method: "POST",
                url: `${process.env.REACT_APP_ENDPOINT_BE}v1/api/transaction/getAvailMonth`,
                data: {},
            })
            if (!response.status || response.code !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const result = response?.data?.DATA
            setListMonth(result)
        } catch (err) {
            console.log(err)
            // ShowErrCatch(err?.message || "Something went wrong")
        }
    }

    const handleOpenModalAddPeriod = () => {
        setOpenModalAddPeriod(true)
    }

    const handleCloseModalAddPeriod = (callback) => {
        setOpenModalAddPeriod(false)
        if (callback) {
            callback()
        }
    }

    /* -------------------------------------- END SECTION --------------------------------------- */

    const all_state = {
        openModalAddPeriod,
        setOpenModalAddPeriod,
        listMonth,
    }

    const all_form = {
        formPeriod,
    }

    const all_handler = {
        handleOpenModalAddPeriod,
        handleCloseModalAddPeriod,
        fetchMonthPeriod,
    }

    const provider = {
        ...all_state,
        ...all_form,
        ...all_handler,
    }

    return (
        <PeriodContext.Provider value={provider}>
            {children}
        </PeriodContext.Provider>
    )
}
