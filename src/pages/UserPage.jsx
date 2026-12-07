import { Link, useParams } from 'react-router-dom';
import { useBoard } from '../context/BoardContext';
import Avatar from '../components/Avatar';
import Progress from '../components/Progress';
import Status from '../components/Status';

export default function UserPage() {
    const { id } = useParams();
    const { users, tasks, columns, isDone, loading, error, reload } = useBoard();
    const user = users.find((u) => u.id === id);
    const mine = tasks.filter((t) => t.assigneeId === id);

    if (loading || error || !user)
        return (
            <div className="page">
                <Status
                    loading={loading}
                    error={error}
                    empty={!loading && !error && !user}
                    emptyText="Користувача не знайдено"
                    onRetry={reload}
                />
                <Link to="/users">← До списку користувачів</Link>
            </div>
        );

    return (
        <div className="page">
            <Link to="/users">← До списку користувачів</Link>
            <div className="panel profile">
                <Avatar member={user} size={56} />
                <div>
                    <h1>{user.name}</h1>
                    <p className="muted">{user.email}</p>
                </div>
            </div>
            <div className="panel">
                <Progress tasks={mine} />
            </div>
            <div className="panel">
                <h2>Задачі ({mine.length})</h2>
                <Status empty={mine.length === 0} emptyText="У цього користувача поки немає задач" />
                <ul className="task-list">
                    {mine.map((t) => (
                        <li key={t.id}>
                            <span className={isDone(t.status) ? 'done' : ''}>{t.title}</span>
                            <span className="tag">{columns.find((c) => c.id === t.status)?.title}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
