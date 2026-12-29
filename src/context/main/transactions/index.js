import { useEffect, useState } from "react"
import moment from "moment"
import { Form, Grid } from "antd"
import axios from "axios"
import useFetch from "../../../lib/hook/useFetch"
import { ShowNotif } from "../../../helper/utilities"

export const TransactionContext = React.createContext({})

export const TransactionProvider = ({ children }) => {
    const fetch = useFetch()
    const breakpoints = Grid.useBreakpoint()
    const [listPeriod, setListPeriod] = useState([])
    const [listPeriodPage, setListPeriodPage] = useState(1)
    const [listBudget, setListBudget] = useState([])
    const [isRefetch, setIsRefetch] = useState(false)
    const [openModalAdd, setOpenModalAdd] = useState(false)
    const [openModalEdit, setOpenModalEdit] = useState(false)
    const [selectedTransaction, setSelectedTransaction] = useState({})
    const [selectedPeriod, setSelectedPeriod] = useState("")

    const [formTransaction] = Form.useForm()

    const fetchPeriod = async () => {
        try {
            const response = await fetch({
                method: "POST",
                url: `${process.env.REACT_APP_ENDPOINT_BE}v1/api/transaction/getList`,
                data: {},
            })
            if (response.status !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const result = response.data.data.DATA || []
            setListPeriod(result)
        } catch (err) {
            console.log(err)
        }
    }

    const handleFetchBudget = async () => {
        try {
            const { data: response } = await fetch({
                method: "POST",
                url: `${process.env.REACT_APP_ENDPOINT_BE}v1/api/budget/get`,
                data: {},
            })
            if (!response.status || response.code !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const result = response.data.DATA || []
            const data = result?.map((item) => {
                return {
                    VALUE: item?.BudgetCode,
                    LABEL: item?.BudgetName,
                }
            })
            console.log(response)
            setListBudget(data)
        } catch (err) {
            console.log(err)
        }
    }

    const handleSaveTransaction = async (payload) => {
        try {
            const { data: response } = await fetch({
                method: "POST",
                url: `${process.env.REACT_APP_ENDPOINT_BE}v1/api/transaction/add`,
                data: { ...payload },
            })
            if (!response.status || response.code !== 200) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            ShowNotif({
                visible: true,
                type: "success",
                title: "Success",
                subtitle: "Transaction saved",
            })
            handleFetchBudget()
        } catch (err) {
            console.log(err)
            ShowNotif({
                visible: true,
                type: "error",
                title: "Failed",
                subtitle: "Failed submitting data",
            })
        }
    }

    const handleOpenModalAdd = (periodCode) => {
        setSelectedPeriod(periodCode)
        setOpenModalAdd(true)
    }

    const handleCloseModalAdd = (callback) => {
        setSelectedPeriod("")
        setOpenModalAdd(false)
        if (callback) {
            callback()
        }
    }

    const handleOpenModalEdit = (data) => {
        setOpenModalEdit(true)
        setSelectedTransaction(data)
    }

    const handleCloseModalEdit = () => {
        setOpenModalEdit(false)
        setSelectedTransaction({})
    }

    useEffect(() => {
        handleFetchBudget()
    }, [])

    const all_state = {
        breakpoints,
        listPeriod,
        setListPeriod,
        listPeriodPage,
        setListPeriodPage,
        isRefetch,
        setIsRefetch,
        listBudget,
        openModalAdd,
        setOpenModalAdd,
        openModalEdit,
        setOpenModalEdit,
        selectedTransaction,
        setSelectedTransaction,
        selectedPeriod,
    }

    const all_method = {
        fetchPeriod,
        handleSaveTransaction,
    }

    const all_form = {
        formTransaction,
    }

    const all_handler = {
        handleOpenModalAdd,
        handleCloseModalAdd,
        handleOpenModalEdit,
        handleCloseModalEdit,
    }

    const provider = {
        ...all_state,
        ...all_method,
        ...all_form,
        ...all_handler,
    }

    return (
        <TransactionContext.Provider value={provider}>
            {children}
        </TransactionContext.Provider>
    )
}

export default TransactionProvider
