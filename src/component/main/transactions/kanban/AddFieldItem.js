import { Button, Space, Card, Typography } from "antd"
import { PlusOutlined } from "@ant-design/icons"
import { useContext } from "react"
import { TransactionContext } from "context/main/transactions"

const AddFieldItem = ({ periodCode } = props) => {
    const { handleOpenModalAdd } = useContext(TransactionContext)

    return (
        <Button
            icon={<PlusOutlined style={{ padding: 8 }} />}
            color="default"
            variant="dashed"
            style={{ width: "100%" }}
            onClick={() => handleOpenModalAdd(periodCode)}
        />
    )
}

export default AddFieldItem
