import { useState } from 'react';
import { useBoard } from '../context/BoardContext';

export default function ColumnForm({ onClose }) {
    const { columns, addColumn } = useBoard();
    const [title, setTitle] = useState('');
    const [done, setDone] = useState(false);
    const [error, setError] = useState('');

    const submit = (e) => {
        e.preventDefault();
        const name = title.trim();
        let err = '';
        if (!name) err = 'Введіть назву колонки';
        else if (name.length < 2) err = 'Назва має містити щонайменше 2 символи';
        else if (name.length > 30) err = 'Назва занадто довга (максимум 30 символів)';
        else if (columns.some((c) => c.title.toLowerCase() === name.toLowerCase()))
            err = 'Колонка з такою назвою вже є';
        setError(err);
        if (err) return;
        addColumn(name, done);
        onClose();
    };

    return (
        <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
            <form className="modal" onSubmit={submit} noValidate>
                <h2>Нова колонка</h2>
                <label>
                    Назва
                    <input value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
                    {error && <span className="field-error">{error}</span>}
                </label>
                <label className="check">
                    <input type="checkbox" checked={done} onChange={(e) => setDone(e.target.checked)} />
                    Картки в цій колонці вважаються виконаними
                </label>
                <div className="actions">
                    <span className="spacer" />
                    <button type="button" className="btn" onClick={onClose}>Скасувати</button>
                    <button type="submit" className="btn primary">Додати колонку</button>
                </div>
            </form>
        </div>
    );
}
