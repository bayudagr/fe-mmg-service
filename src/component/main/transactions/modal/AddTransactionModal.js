import { Modal, Divider, Typography, Form } from "antd"
import Control from "lib/component/form/control"
import { useContext, useEffect, useState } from "react"
import styled from "styled-components"
import { ShowNotif, ShowConfirm } from "helper/utilities"
import { TransactionContext } from "context/main/transactions"
import { useTranslation } from "lib/hook/useTranslation"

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
            Add Transaction
        </Typography.Text>
    )
}

const AddTransactionModal = () => {
    const {
        formTransaction,
        listBudget,
        openModalAdd,
        selectedPeriod,
        handleCloseModalAdd,
        handleSaveTransaction,
    } = useContext(TransactionContext)

    const initialData = {
        budget_code: undefined,
        transact_amount: 0,
        transact_date: undefined,
        type: undefined,
        remark: undefined,
    }

    const label = {
        requiredField: useTranslation("FieldIsRequired", "Field is Required"),
    }

    const validateOther = () => {
        const formData = formTransaction.getFieldsValue()

        var isValid = true

        formTransaction.validateFields()
        const errors = formTransaction.getFieldsError()
        const hasError = errors.some((field) => field.errors.length > 0)

        isValid = !hasError

        // if (
        //     typeof formData.budget_code == "undefined" ||
        //     formData.budget_code == ""
        // ) {
        //     isValid = false
        // }
        // if (
        //     typeof formData.transact_amount == "undefined" ||
        //     formData.transact_amount == ""
        // ) {
        //     isValid = false
        // }
        // if (
        //     typeof formData.transact_date == "undefined" ||
        //     formData.transact_date == ""
        // ) {
        //     isValid = false
        // }

        return isValid
    }

    const handleSubmitForm = () => {
        const formData = { ...formTransaction.getFieldsValue() }
        const newData = {
            ...formData,
            period_code: selectedPeriod,
        }
        handleSaveTransaction(newData)
    }

    const resetForm = () => {
        handleCloseModalAdd()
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

    const rules = [
        {
            required: true,
            message: label.requiredField,
        },
    ]

    return (
        <>
            <Modal
                title={<ModalTitle />}
                open={openModalAdd}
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
                    if (formTransaction.isFieldsTouched()) {
                        ShowConfirm({
                            message:
                                "Leaving this page will delete all your changes. Leave this page?",
                            onOk: resetForm,
                        })
                    } else {
                        handleCloseModalAdd()
                    }
                }}
                afterClose={() => handleCloseModalAdd()}
                okText="Submit"
                cancelText="Cancel"
                width={600}
                maskClosable={false}
            >
                <Form form={formTransaction} initialValues={initialData}>
                    <Control
                        type="select"
                        name="budget_code"
                        label="Budget Code"
                        optionList={listBudget}
                        formItemObj={formItemObj}
                        rules={rules}
                    />
                    <Control
                        type="currency"
                        currencyCode="IDR"
                        name="transact_amount"
                        label="Amount"
                        formItemObj={formItemObj}
                        rules={rules}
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
                        rules={rules}
                    />
                    <Control
                        type="date"
                        name="transact_date"
                        label="Transaction Date"
                        formItemObj={formItemObj}
                        rules={rules}
                    />
                    <Control
                        type="textarea"
                        name="remark"
                        label="Remark"
                        rows={4}
                        formItemObj={formItemObj}
                        rules={rules}
                    />
                </Form>
            </Modal>
        </>
    )
}

export default AddTransactionModal
