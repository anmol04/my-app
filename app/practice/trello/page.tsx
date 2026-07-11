"use client"

import { Fragment, useState } from "react";

type Status = "todo" | "inprogress" | "done";

interface Task {
    id: string;
    title: string;
}

type BoardState = Record<Status, Task[]>;

const initialBoard: BoardState = {
    todo: [
        { id: "1", title: "Setup project" },
        { id: "2", title: "Design UI" }
    ],
    inprogress: [
        { id: "3", title: "API integration" },
        { id: "4", title: "Testing" }
    ],
    done: [
        { id: "5", title: "Deployment" }
    ]
};

interface DraggedTask {
    column: Status,
    index: number
}

const columns: Status[] = ["todo", "inprogress", "done"];

const Trello = () => {
    const [board, setBoard] = useState<BoardState>(initialBoard);
    const [draggedTask, setDraggedTask] = useState<DraggedTask | null>(null);
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);

    const handleDragStart = (column: Status, index: number) => {
        setDraggedTask({ column, index });
    }

    const handleDrop = (targetColumn: Status, targetIndex: number) => {
        if (!draggedTask) {
            return;
        }

        setBoard(prev => {
            const copy = structuredClone(prev);

            const { column: sourceColumn, index: sourceIndex } = draggedTask || {};

            const sourceList = [...copy[sourceColumn]];
            const targetList = sourceColumn === targetColumn ? sourceList : [...copy[targetColumn]];

            const [item] = sourceList.splice(sourceIndex, 1);
            targetList.splice(targetIndex, 0, item);

            copy[sourceColumn] = sourceList;
            copy[targetColumn] = targetList;

            return copy;
        });

        setDraggedTask(null);
        setHoverIndex(null);
    }

    return <div
        className="grid grid-cols-3 gap-6 p-6"
    >
        {columns.map(column => <div
            key={column}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(column, board[column].length)}
            className="bg-gray-200 rounded-xl p-4 min-h-100 text-black"
        >
            <h2 className="font-bold capitalize mb-4">{column}</h2>
            {board[column].map((task, index) => <Fragment key={task.id}>
                {/* {hoverIndex === index && <div className="text-blue mb-2">----- Drop Here -----</div>} */}
                <div
                    className="p-3 mb-2 rounded cursor-grab shadow bg-white"
                    draggable
                    onDragStart={() => handleDragStart(column, index)}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setHoverIndex(index);
                    }}
                    onDrop={() => handleDrop(column, index)}
                >
                    {task.title}
                </div>
            </Fragment>)}
        </div>)}
    </div>
}

export default Trello;