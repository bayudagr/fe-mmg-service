import { Layout, Carousel, Row, Col, Button } from "antd"
import styled from "styled-components"
import PeriodBoard from "./PeriodBoard"
import { useContext, useEffect, useRef, useState } from "react"
import { TransactionContext } from "context/main/transactions/index"
import PeriodFilter from "./filter/PeriodFilter"
import HeaderFilter from "../../global/layout/HeaderFilter"
import { LeftOutlined, RightOutlined } from "@ant-design/icons"
import AddTransactionModal from "./modal/AddTransactionModal"
import EditTransactionModal from "./modal/EditTransactionModal"
import AddPeriodModal from "./modal/AddPeriodModal"
import { PeriodContext } from "../../../context/main/transactions/period/index"

const { Content } = Layout

const ContentWrapper = styled(Content)`
    overflow: hidden;
`

const ContentStyled = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
`

const CarouselStyled = styled.div`
    display: flex;
    flex-direction: column;
    width: ${({ xs }) => (xs ? "100%" : "calc(100% - 80px)")};
`

const PeriodList = () => {
    const { listPeriod, breakpoints } = useContext(TransactionContext)
    const { setOpenModalAddPeriod } = useContext(PeriodContext)
    const [arrNavigator, setArrNavigator] = useState([])
    const [currentSlide, setCurrentSlide] = useState(0)
    const carouselRef = useRef(null)

    const { xs, sm, md, lg, xl, xxl } = breakpoints

    const groupArray = (arr, size) => {
        const result = []
        for (let i = 0; i < arr.length; i += size) {
            const group = arr.slice(i, i + size)
            result.push(group)
        }
        setArrNavigator(result)
    }

    const handleChangeSlide = (slideTo) => {
        if (slideTo === "LEFT") {
            carouselRef.current.prev()
        } else if (slideTo === "RIGHT") {
            carouselRef.current.next()
        }
    }

    const handleAfterChange = (idx) => {
        setCurrentSlide(idx)
    }

    useEffect(() => {
        var groupSize = xxl ? 4 : xl ? 3 : lg ? 3 : md ? 3 : sm ? 2 : xs ? 1 : 4
        groupArray(listPeriod, groupSize)
    }, [listPeriod, breakpoints])

    return (
        <ContentWrapper>
            <HeaderFilter
                addButton
                addButtonText="Add Period"
                onClickAdd={() => setOpenModalAddPeriod(true)}
            />
            <ContentStyled>
                {!xs && (
                    <Button
                        icon={<LeftOutlined />}
                        onClick={() => handleChangeSlide("LEFT")}
                        disabled={currentSlide === 0}
                    />
                )}
                <CarouselStyled xs={xs}>
                    <Carousel
                        infinite={false}
                        dots={false}
                        ref={carouselRef}
                        afterChange={(idx) => handleAfterChange(idx)}
                    >
                        {arrNavigator?.map((group, g) => {
                            return (
                                <div className="carousel-period-group" key={g}>
                                    <Row>
                                        {group?.map((item, i) => {
                                            return (
                                                <Col
                                                    key={`${item?.period_year}_${item?.period_month}`}
                                                    xxl={6}
                                                    xl={8}
                                                    lg={8}
                                                    md={8}
                                                    sm={12}
                                                    xs={24}
                                                >
                                                    <PeriodBoard data={item} />
                                                </Col>
                                            )
                                        })}
                                    </Row>
                                </div>
                            )
                        })}
                    </Carousel>
                    <AddTransactionModal />
                    <EditTransactionModal />
                </CarouselStyled>
                {!xs && (
                    <Button
                        icon={<RightOutlined />}
                        onClick={() => handleChangeSlide("RIGHT")}
                        disabled={currentSlide === arrNavigator?.length - 1}
                    />
                )}
            </ContentStyled>
            <AddPeriodModal />
        </ContentWrapper>
    )
}

export default PeriodList
