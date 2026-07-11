import { Task } from "../types";

interface Props {
    task: Task;
    onMove: (id: string) => void;
}

const TaskCard: React.FC<Props> = ({task, onMove}) => {

    const showBtn = task.status !== 'done';

    return <div className="task">
        <h4>{task.title}</h4>
        <p>{task.note}</p>

        {showBtn && <button className="button" type="button" onClick={() => onMove(task.id)}>Move</button>}
    </div>
};

export default TaskCard;