import { Button, Space, Card, Typography } from "antd"
import { useTranslation } from "lib/hook/useTranslation"
import { EditOutlined } from "@ant-design/icons"
import { useContext } from "react"
import { TransactionContext } from "context/main/transactions/index"

const FieldItem = ({ styleItem, item, visible } = props) => {
    const { handleOpenModalEdit } = useContext(TransactionContext)
    const label = {
        txtAmount: useTranslation("Amount", "Amount"),
    }

    return (
        <div className="kanban-field-item" style={styleItem}>
            <Card
                title={item?.budget_name}
                size="small"
                extra={
                    <Button
                        {...(!visible && { disabled: true })}
                        icon={<EditOutlined />}
                        onClick={() => handleOpenModalEdit(item)}
                    />
                }
                style={{ ...(!visible && { filter: "blur(3px)" }) }}
            >
                <Space direction="vertical">
                    <Typography.Text>{label.txtAmount}</Typography.Text>
                    <Typography.Text
                        style={{
                            fontSize: 16,
                            color:
                                item?.type === "D"
                                    ? "#FF4D4F"
                                    : item?.type === "A"
                                    ? "#52C41A"
                                    : "#000",
                            fontWeight: 700,
                        }}
                    >
                        {`IDR ${item?.transact_amount}`}
                    </Typography.Text>
                    <Typography.Text style={{ color: "var(--grey)" }}>
                        {item?.remark}
                    </Typography.Text>
                </Space>
            </Card>
        </div>
    )
}

export default FieldItem
