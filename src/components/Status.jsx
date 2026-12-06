export default function Status({ loading, error, empty, emptyText = 'Нічого не знайдено', onRetry }) {
    if (loading)
        return (
            <div className="status">
                <span className="spinner" /> Завантаження…
            </div>
        );
    if (error)
        return (
            <div className="status error">
                {error}
                {onRetry && (
                    <button className="btn" onClick={onRetry}>
                        Спробувати знову
                    </button>
                )}
            </div>
        );
    if (empty) return <div className="status">{emptyText}</div>;
    return null;
}
