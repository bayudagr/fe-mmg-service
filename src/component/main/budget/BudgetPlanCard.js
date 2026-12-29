import styled from "styled-components"
import { Row, Col, Typography, Space, Tag, Button } from "antd"

const WrapperCard = styled.div`
    border-radius: 8px;
    box-shadow: var(--card-big-box-shadow);
    padding: 12px;
    border: 1px solid #ddd;
`

const BudgetPlanCard = ({ item }) => {
    return (
        <WrapperCard>
            <Row>
                <Col span={8}>
                    <Space direction="vertical">
                        <Typography.Text style={{ color: "var(--grey)" }}>
                            {item?.code}
                        </Typography.Text>
                        <Typography.Text
                            style={{
                                color: "var(--primary-color)",
                                fontWeight: 600,
                                fontSize: 16,
                            }}
                        >
                            {item?.title}
                        </Typography.Text>
                        <Typography.Text>{item?.description}</Typography.Text>
                    </Space>
                </Col>
                <Col span={6}>
                    <Space direction="vertical">
                        <Typography.Text style={{ color: "var(--grey)" }}>
                            Estimated Expenses
                        </Typography.Text>
                        <Typography.Text>IDR 8.000.000,00</Typography.Text>
                    </Space>
                </Col>
                <Col span={6}>
                    <Space direction="vertical">
                        <Typography.Text style={{ color: "var(--grey)" }}>
                            Used Budget
                        </Typography.Text>
                        <Tag>{`${item.plan.length} Budget(s) set`}</Tag>
                    </Space>
                </Col>
                <Col span={4}>
                    <Button type="primary">Edit Budget Plan</Button>
                </Col>
            </Row>
        </WrapperCard>
    )
}

export default BudgetPlanCard
