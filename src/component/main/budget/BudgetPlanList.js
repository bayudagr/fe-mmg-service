import { Layout, Row, Col } from "antd"
import { useContext, useEffect } from "react"
import styled from "styled-components"
import { BudgetPlanContext } from "context/main/budget"
import BudgetPlanCard from "./BudgetPlanCard"

const { Content } = Layout

const ContentWrapper = styled(Content)`
    overflow: hidden;
`

const ContentStyled = styled.div`
    display: flex;
    flex-direction: row;
`

const BudgetPlanList = () => {
    const { budgetPlan, fetchBudgetPlan } = useContext(BudgetPlanContext)

    useEffect(() => {
        fetchBudgetPlan()
    }, [])

    return (
        <ContentWrapper>
            <ContentStyled>
                <Row gutter={[8, 8]} style={{ width: "100%" }}>
                    {budgetPlan?.map((item) => (
                        <Col span={24}>
                            <BudgetPlanCard item={item} />
                        </Col>
                    ))}
                </Row>
            </ContentStyled>
        </ContentWrapper>
    )
}

export default BudgetPlanList
