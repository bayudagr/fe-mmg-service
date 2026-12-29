import { Layout } from "antd"
import BudgetPlanList from "component/main/budget/BudgetPlanList"
import styled from "styled-components"
import HeaderFilter from "component/global/layout/HeaderFilter"

const Wrapper = styled.div`
    box-shadow: var(--card-big-box-shadow);
    padding: 24px;
    border-radius: 8px;
    height: calc(100vh - 190px);
`

const BudgetPlan = () => {
    return (
        <Layout style={{ marginTop: 16 }}>
            <HeaderFilter />
            <Wrapper>
                <BudgetPlanList />
            </Wrapper>
        </Layout>
    )
}

export default BudgetPlan
