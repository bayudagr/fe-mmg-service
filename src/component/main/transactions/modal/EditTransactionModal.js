import { Modal, Divider, Typography, Form } from "antd"
import Control from "lib/component/form/control/index"
import { useContext, useEffect, useState } from "react"
import styled from "styled-components"
import { ShowNotif, ShowConfirm } from "helper/utilities"
import { TransactionContext } from "context/main/transactions/index"
import moment from "moment"
import { isEqual } from "lodash"
import useFetch from "lib/hook/useFetch"

const DivOutline = styled.div`
    border: 2px solid #d3d3d3;
    color: #808080;
    border-radius: 15px;
    border-style: dashed;
    width: 100%;
    display: flex;
    justify-content: center;
    padding: 30px 0;
    cursor: pointer;
`

const ModalTitle = () => {
    return (
        <Typography.Text
            style={{ fontSize: "18px", fontWeight: "bold" }}
            className="info-color"
        >
            Add Event
        </Typography.Text>
    )
}

const EditTransactionModal = () => {
    const fetch = useFetch()
    const {
        formTransaction,
        openModalEdit,
        handleCloseModalEdit,
        selectedTransaction,
    } = useContext(TransactionContext)

    const [transaction, setTransaction] = useState({})

    const validateOther = () => {
        const formData = formTransaction.getFieldsValue()

        var isValid = true

        if (
            typeof formData.budget_code == "undefined" ||
            formData.budget_code == ""
        ) {
            isValid = false
        }
        if (
            typeof formData.transact_amount == "undefined" ||
            formData.transact_amount == ""
        ) {
            isValid = false
        }
        if (
            typeof formData.transact_date == "undefined" ||
            formData.transact_date == ""
        ) {
            isValid = false
        }

        return isValid
    }

    const handleSubmitForm = () => {
        const formData = { ...formTransaction.getFieldsValue() }
        const newData = {
            ...formData,
        }

        console.log(newData)
    }

    const handleActionSubmit = async () => {
        try {
            const response = await fetch({
                method: "POST",
                url: `${process.env.REACT_APP_ENDPOINT_BE}v1/api/transaction/edit`,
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

    const resetForm = () => {
        handleCloseModalEdit()
        formTransaction.resetFields()
    }

    const formItemObj = {
        labelCol: {
            span: 6,
        },
        wrapperCol: {
            span: 18,
        },
    }

    useEffect(() => {
        const newData = {
            budget_code: selectedTransaction?.budget_code,
            transact_amount: selectedTransaction?.transact_amount,
            transact_date: moment(selectedTransaction?.transact_date),
            type: selectedTransaction?.type,
            remark: selectedTransaction?.remark,
        }
        setTransaction(newData)
        formTransaction.setFieldsValue(newData)
    }, [selectedTransaction])

    return (
        <>
            <Modal
                title={<ModalTitle />}
                open={openModalEdit}
                onOk={() => {
                    if (validateOther()) {
                        handleSubmitForm()
                        resetForm()
                    } else {
                        ShowNotif({
                            visible: true,
                            type: "error",
                            title: "Failed",
                            subtitle: "Please input all fields",
                        })
                    }
                }}
                onCancel={() => {
                    if (
                        !isEqual(transaction, {
                            ...formTransaction.getFieldsValue(),
                        })
                    ) {
                        ShowConfirm({
                            message:
                                "Leaving this page will delete all your changes. Leave this page?",
                            onOk: resetForm,
                        })
                    } else {
                        handleCloseModalEdit()
                    }
                }}
                afterClose={handleCloseModalEdit}
                okText="Submit"
                cancelText="Cancel"
                width={600}
                maskClosable={false}
            >
                <Form form={formTransaction} initialValues={transaction}>
                    <Control
                        type="label"
                        name="budget_code"
                        label="Budget Code"
                        labelType="input"
                        formItemObj={formItemObj}
                    />
                    <Control
                        type="currency"
                        currencyCode="IDR"
                        name="transact_amount"
                        label="Amount"
                        formItemObj={formItemObj}
                    />
                    <Control
                        type="radio"
                        name="type"
                        label="Type"
                        optionList={[
                            {
                                value: "D",
                                label: "Deduction",
                            },
                            {
                                value: "A",
                                label: "Addition",
                            },
                        ]}
                        formItemObj={formItemObj}
                    />
                    <Control
                        type="date"
                        name="transact_date"
                        label="Transaction Date"
                        formItemObj={formItemObj}
                    />
                    <Control
                        type="textarea"
                        name="remark"
                        label="Remark"
                        rows={4}
                        formItemObj={formItemObj}
                    />
                </Form>
            </Modal>
        </>
    )
}

export default EditTransactionModal
