import { useBoard } from '../context/BoardContext';

export default function Progress({ tasks, label = 'Виконано' }) {
    const { isDone } = useBoard();
    const done = tasks.filter((t) => isDone(t.status)).length;
    const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

    return (
        <div className="progress">
            <div className="progress-text">
                <span>{label}</span>
                <b>{percent}%</b>
                <span className="muted">({done} з {tasks.length})</span>
            </div>
            <div className="bar">
                <div style={{ width: `${percent}%` }} />
            </div>
        </div>
    );
}
