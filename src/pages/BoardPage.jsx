import { useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import { useBoard } from '../context/BoardContext';
import Column from '../components/Column';
import TaskForm from '../components/TaskForm';
import ColumnForm from '../components/ColumnForm';
import Status from '../components/Status';

export default function BoardPage() {
    const { tasks, columns, users, loading, error, reload, moveTask, removeColumn, isDone } = useBoard();
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [userFilter, setUserFilter] = useState('all');
    const [form, setForm] = useState(null);
    const [columnForm, setColumnForm] = useState(false);

    const visible = tasks.filter(
        (t) =>
            t.title.toLowerCase().includes(search.trim().toLowerCase()) &&
            (filter === 'all' || (filter === 'done') === isDone(t.status)) &&
            (userFilter === 'all' || t.assigneeId === userFilter)
    );

    const onDragEnd = ({ draggableId, destination }) => {
        if (!destination) return;
        const target = visible.filter(
            (t) => t.status === destination.droppableId && String(t.id) !== draggableId
        )[destination.index];
        moveTask(Number(draggableId), destination.droppableId, target?.id);
    };

    const deleteColumn = (c) => {
        const count = tasks.filter((t) => t.status === c.id).length;
        if (window.confirm(`Видалити колонку «${c.title}» разом із задачами (${count})?`)) removeColumn(c.id);
    };

    if (loading || error) return <Status loading={loading} error={error} onRetry={reload} />;

    return (
        <>
            <div className="toolbar">
                <h1>Моя дошка</h1>
                <input
                    type="search"
                    placeholder="Пошук задач…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="all">Усі</option>
                    <option value="done">Виконані</option>
                    <option value="active">Невиконані</option>
                </select>
                <select value={userFilter} onChange={(e) => setUserFilter(e.target.value)}>
                    <option value="all">Усі виконавці</option>
                    {users.map((m) => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                </select>
            </div>

            <Status
                empty={visible.length === 0}
                emptyText="Задач за цими умовами немає. Змініть фільтр або додайте нову картку."
            />

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="board">
                    {columns.map((c) => (
                        <Column
                            key={c.id}
                            column={c}
                            tasks={visible.filter((t) => t.status === c.id)}
                            canDelete={columns.length > 1}
                            onOpen={(task) => setForm({ task })}
                            onAdd={(status) => setForm({ status })}
                            onDelete={deleteColumn}
                        />
                    ))}
                </div>
            </DragDropContext>

            <button className="fab" onClick={() => setColumnForm(true)} aria-label="Додати колонку" title="Додати колонку">
                +
            </button>

            {form && <TaskForm task={form.task} defaultStatus={form.status} onClose={() => setForm(null)} />}
            {columnForm && <ColumnForm onClose={() => setColumnForm(false)} />}
        </>
    );
}
