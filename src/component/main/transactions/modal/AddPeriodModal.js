import { Modal, Divider, Typography, Form } from "antd"
import Control from "lib/component/form/control"
import { useContext, useEffect, useState } from "react"
import styled from "styled-components"
import { ShowNotif, ShowConfirm } from "helper/utilities"
import { useTranslation } from "lib/hook/useTranslation"
import { PeriodContext } from "context/main/transactions/period/index"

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
            Add Period
        </Typography.Text>
    )
}

const AddPeriodModal = () => {
    const {
        formPeriod,
        openModalAddPeriod,
        handleCloseModalAddPeriod,
        handleSavePeriod,
        listMonth,
    } = useContext(PeriodContext)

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
        const formData = formPeriod.getFieldsValue()

        var isValid = true

        formPeriod.validateFields()
        const errors = formPeriod.getFieldsError()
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
        const formData = { ...formPeriod.getFieldsValue() }
        const newData = {
            ...formData,
        }
        handleSavePeriod(newData)
    }

    const resetForm = () => {
        handleCloseModalAddPeriod()
        formPeriod.resetFields()
    }

    return (
        <>
            <Modal
                title={<ModalTitle />}
                open={openModalAddPeriod}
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
                    if (formPeriod.isFieldsTouched()) {
                        ShowConfirm({
                            message:
                                "Leaving this page will delete all your changes. Leave this page?",
                            onOk: resetForm,
                        })
                    } else {
                        handleCloseModalAddPeriod()
                    }
                }}
                afterClose={() => handleCloseModalAddPeriod()}
                okText="Submit"
                cancelText="Cancel"
                width={600}
                maskClosable={false}
            >
                <Form form={formPeriod} initialValues={initialData}>
                    <Control
                        type="label"
                        label="Period Code"
                        labelType="code"
                        formItemObj={{
                            labelCol: {
                                span: 6,
                            },
                            wrapperCol: {
                                span: 18,
                            },
                        }}
                    />
                    <Control
                        type="select"
                        name={"period"}
                        label="Period"
                        optionList={listMonth}
                        formItemObj={{
                            labelCol: {
                                span: 6,
                            },
                            wrapperCol: {
                                span: 18,
                            },
                        }}
                        rules={[
                            {
                                required: true,
                                message: label.requiredField,
                            },
                        ]}
                    />
                    <Control
                        type="textarea"
                        name={"remark"}
                        label="Remark"
                        rows={4}
                        formItemObj={{
                            labelCol: {
                                span: 6,
                            },
                            wrapperCol: {
                                span: 18,
                            },
                        }}
                        rules={[
                            {
                                required: true,
                                message: label.requiredField,
                            },
                        ]}
                    />
                </Form>
            </Modal>
        </>
    )
}

export default AddPeriodModal
