import { Draggable } from '@hello-pangea/dnd';
import { Link } from 'react-router-dom';
import { useBoard } from '../context/BoardContext';
import Avatar from './Avatar';

export default function TaskCard({ task, index, onOpen }) {
    const { users, isDone } = useBoard();
    const member = users.find((m) => m.id === task.assigneeId);
    const done = isDone(task.status);

    return (
        <Draggable draggableId={String(task.id)} index={index}>
            {(p, snap) => (
                <div
                    ref={p.innerRef}
                    {...p.draggableProps}
                    {...p.dragHandleProps}
                    className={'card' + (snap.isDragging ? ' dragging' : '')}
                    onClick={() => onOpen(task)}
                >
                    <p className={done ? 'done' : ''}>
                        {done && '✓ '}
                        {task.title}
                    </p>
                    {member && (
                        <Link to={`/users/${member.id}`} className="assignee" onClick={(e) => e.stopPropagation()}>
                            <Avatar member={member} />
                            {member.name}
                        </Link>
                    )}
                </div>
            )}
        </Draggable>
    );
}
