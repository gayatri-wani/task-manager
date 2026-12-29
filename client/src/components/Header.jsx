export default function Header({ user, theme, onToggleTheme, onLogout }) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="logo" />
        <span className="wordmark">
          {'TaskPilot'.split('').map((letter, i) => (
            <b key={i} style={{ animationDelay: `${i * 0.07}s` }}>{letter}</b>
          ))}
        </span>
      </div>
      <nav>
        <span className="who">{user.name}</span>
        <button className="ghost" onClick={onToggleTheme}>
          {theme === 'light' ? '☾ Dark mode' : '☀ Light mode'}
        </button>
        <button className="pink" onClick={onLogout}>Log out</button>
      </nav>
    </header>
  );
}