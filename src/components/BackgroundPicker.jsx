import { useBoard } from '../context/BoardContext';
import { BACKGROUNDS } from '../constants';

export default function BackgroundPicker({ onClose }) {
    const { background, setBackground } = useBoard();
    const solid = (c) => `linear-gradient(${c}, ${c})`;

    return (
        <div className="popover">
            <div className="popover-title">
                Фон дошки <button className="icon-btn" onClick={onClose} aria-label="Закрити">✕</button>
            </div>
            <div className="swatches">
                {BACKGROUNDS.map((bg) => (
                    <button
                        key={bg}
                        className={'swatch' + (bg === background ? ' active' : '')}
                        style={{ backgroundImage: bg }}
                        onClick={() => setBackground(bg)}
                        aria-label="Обрати фон"
                    />
                ))}
            </div>
            <label className="color-row">
                Свій колір
                <input type="color" defaultValue="#0079bf" onChange={(e) => setBackground(solid(e.target.value))} />
            </label>
        </div>
    );
}
