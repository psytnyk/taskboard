import { useState } from 'react';
import { useBoard } from '../context/BoardContext';

export default function TaskForm({ task, defaultStatus, onClose }) {
    const { users, columns, saveTask, removeTask } = useBoard();
    const [values, setValues] = useState({
        title: task?.title || '',
        description: task?.description || '',
        assigneeId: task?.assigneeId || users[0].id,
        status: task?.status || defaultStatus || columns[0].id,
    });
    const [errors, setErrors] = useState({});

    const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

    const validate = () => {
        const er = {};
        const title = values.title.trim();
        if (!title) er.title = 'Введіть назву задачі';
        else if (title.length < 3) er.title = 'Назва має містити щонайменше 3 символи';
        else if (title.length > 100) er.title = 'Назва занадто довга (максимум 100 символів)';
        if (values.description.length > 500) er.description = 'Опис занадто довгий (максимум 500 символів)';
        return er;
    };

    const submit = (e) => {
        e.preventDefault();
        const er = validate();
        setErrors(er);
        if (Object.keys(er).length) return;
        saveTask({ ...task, ...values, title: values.title.trim() });
        onClose();
    };

    const remove = () => {
        if (window.confirm('Видалити цю задачу?')) {
            removeTask(task.id);
            onClose();
        }
    };

    return (
        <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
            <form className="modal" onSubmit={submit} noValidate>
                <h2>{task ? 'Редагування задачі' : 'Нова задача'}</h2>

                <label>
                    Назва
                    <input name="title" value={values.title} onChange={change} autoFocus />
                    {errors.title && <span className="field-error">{errors.title}</span>}
                </label>

                <label>
                    Опис
                    <textarea name="description" rows="3" value={values.description} onChange={change} />
                    {errors.description && <span className="field-error">{errors.description}</span>}
                </label>

                <div className="row">
                    <label>
                        Виконавець
                        <select name="assigneeId" value={values.assigneeId} onChange={change}>
                            {users.map((m) => (
                                <option key={m.id} value={m.id}>{m.name}</option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Колонка
                        <select name="status" value={values.status} onChange={change}>
                            {columns.map((c) => (
                                <option key={c.id} value={c.id}>{c.title}</option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="actions">
                    {task && (
                        <button type="button" className="btn danger" onClick={remove}>Видалити</button>
                    )}
                    <span className="spacer" />
                    <button type="button" className="btn" onClick={onClose}>Скасувати</button>
                    <button type="submit" className="btn primary">Зберегти</button>
                </div>
            </form>
        </div>
    );
}
