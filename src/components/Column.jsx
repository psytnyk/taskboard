import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';

export default function Column({ column, tasks, canDelete, onOpen, onAdd, onDelete }) {
    return (
        <section className="column">
            <h3>
                <span>{column.title}</span>
                <span className="count">{tasks.length}</span>
                {canDelete && (
                    <button className="icon-btn" onClick={() => onDelete(column)} aria-label="Видалити колонку">🗑</button>
                )}
            </h3>
            <Droppable droppableId={column.id}>
                {(p, snap) => (
                    <div
                        ref={p.innerRef}
                        {...p.droppableProps}
                        className={'cards' + (snap.isDraggingOver ? ' over' : '')}
                    >
                        {tasks.map((t, i) => (
                            <TaskCard key={t.id} task={t} index={i} onOpen={onOpen} />
                        ))}
                        {p.placeholder}
                    </div>
                )}
            </Droppable>
            <button className="add" onClick={() => onAdd(column.id)}>
                + Додати картку
            </button>
        </section>
    );
}
