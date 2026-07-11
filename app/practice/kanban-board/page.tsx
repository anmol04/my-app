"use client"

import { useState } from "react";

type Status = "todo" | "inprogress" | "done";

interface Task {
    id: string;
    title: string;
    status: Status;
}

const initialTasks: Task[] = [
    { id: "1", title: "Setup project", status: "todo" },
    { id: "2", title: "Design UI", status: "todo" },
    { id: "3", title: "API integration", status: "inprogress" },
    { id: "4", title: "Testing", status: "inprogress" },
    { id: "5", title: "Deployment", status: "done" },
];

const columns: Status[] = ["todo", "inprogress", "done"];

const KanbanBoard = () => {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);
    const [draggedTaskId, setDraggedTaskId] = useState<string>('');

    const handleDrop = (status: Status) => {
        if (!draggedTaskId) {
            return;
        }

        setTasks(prev =>
            prev.map(task =>
                task.id === draggedTaskId ? { ...task, status } : task)
        )

        setDraggedTaskId('');
    }

    const handleDragStart = (id: string) => {
        setDraggedTaskId(id);
    }

    const handleDragOverTask = (targetTaskId: string) => {
        if (!draggedTaskId || draggedTaskId === targetTaskId) {
            return;
        }

        setTasks(prev => {
            const copy = [...prev];

            const draggedTaskIndex = copy.findIndex(task => task.id === draggedTaskId);
            const targetTaskIndex = copy.findIndex(task => task.id === targetTaskId);

            const [draggedTask] = copy.splice(draggedTaskIndex, 1);
            copy.splice(targetTaskIndex, 0, draggedTask);

            return copy;
        })
    };

    return <div className="grid grid-cols-3 gap-6 p-6 text-black">
        {columns.map(status => <div
            key={status}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => handleDrop(status)}
            className="bg-gray-100 rounded-2xl p-4 min-h-100"
        >
            <h2 className="font-bold text-lg mb-4 capitalize">{status}</h2>
            {tasks
                .filter(task => task.status === status)
                .map(task => <div
                    key={task.id}
                    draggable
                    onDragStart={() => handleDragStart(task.id)}
                    onDragOver={(e) => {
                        e.preventDefault();
                        handleDragOverTask(task.id);
                    }}
                    className="cursor-grab active:cursor-grabbing bg-white p-3 mb-3 shadow-md rounded-lg"
                >
                    {task.title}
                </div>)}
        </div>)}
    </div>

};

export default KanbanBoard;