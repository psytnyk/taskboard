import { Link } from 'react-router-dom';
import { useBoard } from '../context/BoardContext';
import Avatar from '../components/Avatar';
import Progress from '../components/Progress';
import Status from '../components/Status';

export default function UsersPage() {
    const { users, tasks, loading, error, reload } = useBoard();
    const ready = !loading && !error;

    return (
        <div className="page">
            <h1>Користувачі та статистика</h1>
            <Status loading={loading} error={error} empty={ready && users.length === 0} onRetry={reload} />
            {ready && users.length > 0 && (
                <>
                    <div className="panel">
                        <Progress tasks={tasks} label="Усі задачі" />
                    </div>
                    <div className="grid">
                        {users.map((u) => (
                            <Link key={u.id} to={`/users/${u.id}`} className="panel user-card">
                                <Avatar member={u} size={56} />
                                <b>{u.name}</b>
                                <Progress tasks={tasks.filter((t) => t.assigneeId === u.id)} />
                            </Link>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
