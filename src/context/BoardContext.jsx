import { createContext, useContext, useEffect, useState } from 'react';
import { getTodos, getUsers, addTodo, updateTodo, deleteTodo } from '../services/api';
import useLocalStorage from '../hooks/useLocalStorage';
import { BACKGROUNDS, DEFAULT_COLUMNS } from '../constants';

const BoardContext = createContext();
export const useBoard = () => useContext(BoardContext);

export function BoardProvider({ children }) {
    const [saved, setTasks] = useLocalStorage('tb-tasks', null);
    const [savedUsers, setUsers] = useLocalStorage('tb-users', null);
    const [columns, setColumns] = useLocalStorage('tb-columns', DEFAULT_COLUMNS);
    const [theme, setTheme] = useLocalStorage('theme', 'light');
    const [background, setBackground] = useLocalStorage('background', BACKGROUNDS[0]);
    const [loading, setLoading] = useState(!saved || !savedUsers);
    const [error, setError] = useState('');
    const tasks = saved || [];
    const users = savedUsers || [];

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const load = async () => {
        setLoading(true);
        setError('');
        try {
            let list = savedUsers;
            if (!list) {
                const data = await getUsers();
                list = data.map((u) => ({
                    id: 'u-' + u.id,
                    name: `${u.firstName} ${u.lastName}`,
                    email: u.email,
                    image: u.image,
                }));
                setUsers(list);
            }
            if (!saved) {
                const todos = await getTodos();
                setTasks(
                    todos.map((t, i) => ({
                        id: t.id,
                        title: t.todo,
                        description: '',
                        assigneeId: list[i % list.length].id,
                        status: t.completed ? 'done' : i % 3 === 0 ? 'progress' : 'todo',
                    }))
                );
            }
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!saved || !savedUsers) load();
    }, []);

    const isDone = (status) => columns.some((c) => c.id === status && c.done);

    const saveTask = (data) => {
        if (data.id) {
            setTasks((ts) => ts.map((t) => (t.id === data.id ? { ...t, ...data } : t)));
            updateTodo(data.id, { todo: data.title }).catch(() => { });
        } else {
            setTasks((ts) => [...(ts || []), { ...data, id: Date.now() }]);
            addTodo({ todo: data.title, completed: isDone(data.status), userId: 1 }).catch(() => { });
        }
    };

    const removeTask = (id) => {
        setTasks((ts) => ts.filter((t) => t.id !== id));
        deleteTodo(id).catch(() => { });
    };

    const moveTask = (id, status, beforeId) =>
        setTasks((ts) => {
            const task = ts.find((t) => t.id === id);
            const rest = ts.filter((t) => t.id !== id);
            let i = beforeId ? rest.findIndex((t) => t.id === beforeId) : -1;
            if (i < 0) {
                const last = rest.map((t) => t.status).lastIndexOf(status);
                i = last < 0 ? rest.length : last + 1;
            }
            return [...rest.slice(0, i), { ...task, status }, ...rest.slice(i)];
        });

    const addColumn = (title, done) =>
        setColumns((cs) => [...cs, { id: 'col-' + Date.now(), title, done }]);

    const removeColumn = (id) => {
        setColumns((cs) => cs.filter((c) => c.id !== id));
        setTasks((ts) => ts.filter((t) => t.status !== id));
    };

    const value = {
        tasks, columns, users, loading, error, reload: load, isDone,
        saveTask, removeTask, moveTask, addColumn, removeColumn,
        theme, toggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light'),
        background, setBackground,
    };
    return <BoardContext.Provider value={value}>{children}</BoardContext.Provider>;
}
