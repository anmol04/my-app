import { Task } from "../types";
import TaskCard from "./TaskCard";

interface Props {
    title: string;
    tasks: Task[];
    onMove: (id: string) => void;
}

const Column: React.FC<Props> = ({title, tasks, onMove}) => {

    return <div className="column">
        <h3>{title}</h3>

        <div className="tasks">
            {tasks.map(task => <TaskCard key={task.id} task={task} onMove={onMove} />)}
        </div>
    </div>
};

export default Column;