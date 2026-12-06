const BASE = import.meta.env.VITE_API_URL || 'https://dummyjson.com';

async function request(path, options) {
    const res = await fetch(BASE + path, options);
    if (!res.ok) throw new Error(`Не вдалося завантажити дані (помилка ${res.status})`);
    return res.json();
}

const withBody = (method, body) => ({
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
});

export const getUsers = () =>
    request('/users?limit=5&select=firstName,lastName,email,image').then((d) => d.users);
export const getTodos = () => request('/todos?limit=30').then((d) => d.todos);

export const addTodo = (todo) => request('/todos/add', withBody('POST', todo));
export const updateTodo = (id, todo) => request(`/todos/${id}`, withBody('PUT', todo));
export const deleteTodo = (id) => request(`/todos/${id}`, { method: 'DELETE' });
