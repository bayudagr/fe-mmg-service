import { Carousel, Row, Col } from "antd"
import { useContext, useEffect, useState } from "react"
import { TransactionContext } from "context/main/transactions/index"
import moment from "moment"

const contentStyle = {
    margin: 0,
    height: "160px",
    color: "#fff",
    lineHeight: "160px",
    textAlign: "center",
    background: "#364d79",
}

const NavItem = ({ item }) => {
    return (
        <Col span={6}>
            <div style={contentStyle}>
                {`${moment([
                    item?.period_year,
                    item?.period_month - 1,
                    1,
                ]).format("MMM")}`}
            </div>
        </Col>
    )
}

const Navigator = () => {
    const { listPeriod } = useContext(TransactionContext)
    const [arrNavigator, setArrNavigator] = useState([])

    const groupArray = (arr, size) => {
        const result = []
        for (let i = 0; i < arr.length; i += size) {
            const group = arr.slice(i, i + size)
            result.push(group)
        }
        setArrNavigator(result)
    }

    useEffect(() => {
        groupArray(listPeriod, 4)
    }, [listPeriod])

    return (
        <Carousel arrows infinite={false} dots={false}>
            {arrNavigator?.map((group, i) => {
                return (
                    <div key={i}>
                        <Row gutter={[8, 8]}>
                            {group?.map((item) => {
                                return (
                                    <NavItem
                                        key={`${item?.period_year}_${item?.period_month}`}
                                        item={item}
                                    />
                                )
                            })}
                        </Row>
                    </div>
                )
            })}
        </Carousel>
    )
}

export default Navigator
