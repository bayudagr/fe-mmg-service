import { Button, Typography } from "antd"
import {
    SettingOutlined,
    EyeOutlined,
    EyeInvisibleOutlined,
} from "@ant-design/icons"
import { useEffect, useRef } from "react"

const KanbanBoard = ({
    children,
    title,
    styleContainer,
    styleColumn,
    styleHeader,
    styleColumnList,
    styleFooter,
    visible,
    setVisible,
    addButton,
    ...rest
} = props) => {
    const boardRef = useRef(null)
    const handleSetVisible = () => {
        setVisible((prevState) => !prevState)
    }
    useEffect(() => {
        const el = boardRef.current
        if (el) {
            el.scrollTop = el.scrollHeight
        }
    }, [])

    return (
        <div className="kanban-container" style={styleContainer}>
            <div className="kanban-column" style={styleColumn}>
                <div className="kanban-column-header" style={styleHeader}>
                    <Typography.Text>{title}</Typography.Text>
                    <div style={{ display: "flex", columnGap: 6 }}>
                        <Button icon={<SettingOutlined />} />
                        <Button
                            icon={
                                !visible ? (
                                    <EyeInvisibleOutlined />
                                ) : (
                                    <EyeOutlined />
                                )
                            }
                            onClick={() => handleSetVisible()}
                        />
                    </div>
                </div>
                <div
                    className="kanban-column-list"
                    style={styleColumnList}
                    ref={boardRef}
                >
                    {children}
                </div>
                <div className="kanban-column-footer" style={styleFooter}>
                    {addButton}
                </div>
            </div>
        </div>
    )
}

export default KanbanBoard
