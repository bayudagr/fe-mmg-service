import { useState, useEffect } from "react"
import styled, { css } from "styled-components"
import { Layout, Grid, Button, Typography, Space } from "antd"
import { LeftOutlined } from "@ant-design/icons"
import ChartControl from "lib/component/chart"
import moment from "moment"

const { Sider } = Layout

const OverviewWrapper = styled.div`
    position: relative;
    height: inherit;
`

const SiderStyled = styled(Sider)`
    border-radius: var(--border-radius-base);
    background-color: var(--component-background);
    box-shadow: var(--card-box-shadow);
    padding: 12px;
    height: calc(100vh - 130px);
    overflow: hidden auto;
    scrollbar-width: thin;

    .ant-layout-sider-children {
        display: flex;
    }

    ${({ collapsed }) =>
        collapsed
            ? css`
                  margin-right: 0;
                  padding: 0px;
              `
            : css`
                  margin-right: 12px;
              `}
`

const ButtonToggleSider = styled(Button)`
    position: absolute;
    top: 0px;
    z-index: 9;
    transition: all ease-in-out 0.3s;

    ${({ $collapsed }) =>
        $collapsed
            ? css`
                  right: -16px;
                  box-shadow: var(--box-shadow-base);
                  rotate: 180deg;
              `
            : css`
                  right: 0px;
                  rotate: 0deg;
              `}
`

const narrowStyle = {
    position: "absolute",
    zIndex: 999,
    background: "#fff",
}

const Overview = () => {
    const { xs, sm, md, lg, xl } = Grid.useBreakpoint()
    const [collapsed, setCollapsed] = useState(false)
    const [currentData, setCurrentData] = useState({})
    const [transactionChartConfig, setTransactionChartConfig] = useState({})
    const [budgetChartConfig, setBudgetChartConfig] = useState({})

    const fetchOverviewData = () => {
        const res = {
            period: moment(),
            initial_amount: 10000000,
            carry_over: 2000000,
            budget: [
                {
                    code: "INSTALLMENT",
                    name: "Installment",
                    type: "fixed",
                    amount: 2000000,
                },
                {
                    code: "DAILY_NEED",
                    name: "Daily Need",
                    type: "var",
                    amount: 3000000,
                },
                {
                    code: "SAVINGS",
                    name: "Savings",
                    type: "fixed",
                    amount: 2000000,
                },
                {
                    code: "BILLS",
                    name: "Bills",
                    type: "fixed",
                    amount: 1500000,
                },
                {
                    code: "SELF_REWARD",
                    name: "Self Reward",
                    type: "fixed",
                    amount: 1500000,
                },
                {
                    code: "UNEXPECTED",
                    name: "Unexpected Need",
                    type: "var",
                    amount: 1000000,
                },
            ],
            transaction: [
                {
                    code: "INSTALLMENT",
                    total: 2000000,
                },
                {
                    code: "DAILY_NEED",
                    total: 2850000,
                },
                {
                    code: "SAVINGS",
                    total: 2000000,
                },
                {
                    code: "BILLS",
                    total: 1495000,
                },
                {
                    code: "SELF_REWARD",
                    total: 1700000,
                },
                {
                    code: "UNEXPECTED",
                    total: 0,
                },
            ],
        }

        setCurrentData(res)
    }

    const getTransactionData = (res) => {
        const transactionConfig = {
            data: res?.budget?.map((budget) => {
                return {
                    type: budget?.name,
                    spent:
                        res?.transaction?.find(
                            (idx) => idx?.code === budget?.code
                        )?.total || 0,
                }
            }),
            angleField: "spent",
            colorField: "type",
            autoFit: true,
            height: 350,
            innerRadius: 0.6,
            label: {
                text: "spent",
                style: {
                    fontWeight: "bold",
                },
            },
            legend: {
                color: {
                    title: false,
                    position: "bottom",
                    rowPadding: 5,
                },
            },
            tooltip: {
                title: false,
                items: [(item) => ({ name: item.type, value: item.spent })],
            },
        }

        return transactionConfig
    }

    const getBudgetData = (res) => {
        const maxAmount = Math.max(
            ...res?.budget?.map((item) => item?.amount),
            ...res?.transaction?.map((item) => item?.total)
        )

        const budgetConfig = {
            data: res?.budget?.map((budget) => {
                const tmpTotal =
                    res?.transaction?.find((idx) => idx?.code === budget?.code)
                        ?.total || 0
                return {
                    item: budget?.name,
                    section: [maxAmount],
                    transact:
                        tmpTotal >= budget?.amount
                            ? [tmpTotal, tmpTotal - budget?.amount]
                            : [tmpTotal, 0],
                }
            }),
            color: {
                transact: ["#61DDAA", "#FF4D4F"],
            },
            xField: "item",
            measureField: "transact",
            mapField: {
                transact: ["Budgetted", "Over Budgetted"],
            },
            legend: {
                color: {
                    position: "bottom",
                },
            },
        }

        return budgetConfig
    }

    useEffect(() => {
        if ((xs || sm || md) && !lg && !xl)
            setCollapsed((xs || sm || md) && !lg && !xl)
    }, [xs, sm, md, lg, xl])

    useEffect(() => {
        if (currentData?.budget && currentData?.transaction) {
            setBudgetChartConfig(getBudgetData(currentData))
            setTransactionChartConfig(getTransactionData(currentData))
        }
    }, [currentData])

    useEffect(() => {
        fetchOverviewData()
    }, [])

    return (
        <OverviewWrapper
            {...((xs || sm || md) && !lg && !xl
                ? { style: narrowStyle }
                : { style: {} })}
        >
            <SiderStyled
                width={270}
                collapsedWidth="0"
                collapsible
                collapsed={collapsed}
                // breakpoint="sm"
            >
                <div style={{ width: "100%" }}>
                    <Typography.Title level={3}>November 2025</Typography.Title>
                    <ChartControl type="pie" config={transactionChartConfig} />
                    <ChartControl type="bullet" config={budgetChartConfig} />
                </div>
            </SiderStyled>
            <ButtonToggleSider
                size="small"
                $collapsed={collapsed}
                icon={<LeftOutlined />}
                onClick={() => setCollapsed((prevState) => !prevState)}
            />
        </OverviewWrapper>
    )
}

export default Overview
