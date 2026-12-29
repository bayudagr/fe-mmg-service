import { useContext, useEffect } from "react"
import { Layout } from "antd"
import Overview from "component/main/transactions/Overview"
import PeriodBoard from "component/main/transactions/PeriodBoard"
import { TransactionContext } from "context/main/transactions/index"
import styled from "styled-components"
import PeriodList from "../../../component/main/transactions/PeriodList"
import { PeriodContextProvider } from "../../../context/main/transactions/period/index"

const { Content } = Layout

const ContentWrapper = styled(Content)`
    display: flex;
    flex-direction: row;
`

const TransactionsPeriodList = () => {
    const { fetchPeriod } = useContext(TransactionContext)

    useEffect(() => {
        fetchPeriod()
    }, [])

    return (
        <Layout style={{ marginTop: 16 }}>
            <Overview />
            <PeriodContextProvider>
                <PeriodList />
            </PeriodContextProvider>
        </Layout>
    )
}

export default TransactionsPeriodList
