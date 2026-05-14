const Navbar = ({ user, onLogout, theme, onToggleTheme }) => {
  const nextTheme = theme === "light" ? "dark" : "light";

  return (
    <header className="top-nav">
      <div className="top-nav__brand">
        <h1>Global Crisis Simulation Platform</h1>
      </div>
      <div className="top-nav__actions">
        <button className="btn btn-secondary" onClick={() => onToggleTheme(nextTheme)}>
          {theme === "light" ? "Dark" : "Light"} Mode
        </button>
        <span className="badge">{user.role}</span>
        <button className="btn btn-primary" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
