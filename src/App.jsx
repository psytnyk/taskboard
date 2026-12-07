import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import BoardPage from './pages/BoardPage';
import UsersPage from './pages/UsersPage';
import UserPage from './pages/UserPage';
import { useBoard } from './context/BoardContext';

export default function App() {
    const { background } = useBoard();
    return (
        <div className="app" style={{ backgroundImage: background }}>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<BoardPage />} />
                    <Route path="/users" element={<UsersPage />} />
                    <Route path="/users/:id" element={<UserPage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>
        </div>
    );
}
