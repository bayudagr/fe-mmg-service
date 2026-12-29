import { useState } from "react"
import FieldItem from "./kanban/FieldItem"
import KanbanBoard from "./kanban/KanbanBoard"
import AddFieldItem from "./kanban/AddFieldItem"
import moment from "moment"

const PeriodBoard = ({ data }) => {
    const [visible, setVisible] = useState(false)
    const periodTitle = moment([
        data?.period_year,
        data?.period_month - 1,
        1,
    ]).format("MMMM YYYY")
    return (
        <KanbanBoard
            title={periodTitle}
            styleContainer={{ height: "calc(100vh - 180px)" }}
            styleFooter={{ padding: 12 }}
            visible={visible}
            setVisible={setVisible}
            addButton={<AddFieldItem periodCode={data?.period_code} />}
        >
            {data?.transactions?.map((item, i) => (
                <FieldItem key={i} item={item} visible={visible} />
            ))}
        </KanbanBoard>
    )
}

export default PeriodBoard
