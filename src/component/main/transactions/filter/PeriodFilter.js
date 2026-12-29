import styled from "styled-components"
import { useContext, useEffect, useWatch } from "react"
import { Form, Row, Col } from "antd"
import Control from "lib/component/form/control"
// import { debounce } from "lib/helper/debounce"
import { TransactionContext } from "context/main/transactions/index"
import Navigator from "./Navigator"

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
`

const MySpecimenFormFilter = () => {
    const { formFilter, stateFilter, setIsRefetch } =
        useContext(TransactionContext)

    // const handleDebounceEffect = debounce(() => {
    //     setIsRefetch(true)
    // }, 300)

    useEffect(() => {
        formFilter.setFieldsValue(stateFilter)
    }, [])

    return (
        <Wrapper>
            {/* <Form form={formFilter} layout="vertical">
                <Row gutter={16}>
                    <Col xl={5} lg={8} md={8} sm={24} xs={24}>
                        <Control
                            type="daterange"
                            label="Period Month"
                            name="PERIOD_DATE"
                        />
                    </Col> */}
            {/* <Col> */}
            <Navigator />
            {/* </Col>
                </Row>
            </Form> */}
        </Wrapper>
    )
}

export default MySpecimenFormFilter
