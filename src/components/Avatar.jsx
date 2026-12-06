export default function Avatar({ member, size = 22 }) {
    if (member.image)
        return <img className="avatar" src={member.image} alt="" style={{ width: size, height: size }} />;
    const hue = ([...String(member.id)].reduce((a, c) => a + c.charCodeAt(0), 0) * 47) % 360;
    return (
        <span
            className="avatar"
            style={{ width: size, height: size, fontSize: size * 0.5, background: `hsl(${hue} 55% 45%)` }}
        >
            {(member.name || '?')[0].toUpperCase()}
        </span>
    );
}
