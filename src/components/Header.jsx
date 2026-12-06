import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useBoard } from '../context/BoardContext';
import BackgroundPicker from './BackgroundPicker';

export default function Header() {
    const { theme, toggleTheme } = useBoard();
    const [pickerOpen, setPickerOpen] = useState(false);

    return (
        <header className="header">
            <Link to="/" className="logo">TaskBoard</Link>
            <nav>
                <NavLink to="/" end>Дошка</NavLink>
                <NavLink to="/users">Користувачі</NavLink>
            </nav>
            <div className="header-actions">
                <div className="picker-wrap">
                    <button className="btn" onClick={() => setPickerOpen(!pickerOpen)}>🎨 Фон</button>
                    {pickerOpen && <BackgroundPicker onClose={() => setPickerOpen(false)} />}
                </div>
                <button className="btn" onClick={toggleTheme} aria-label="Змінити тему">
                    {theme === 'light' ? '🌙 Темна' : '☀️ Світла'}
                </button>
            </div>
        </header>
    );
}
