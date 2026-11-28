
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon">R</div>

        <div>
          <h2>ResolveIT</h2>
          <span>IT Support Management</span>
        </div>
      </div>

      <div className="navbar-right">
        <span className="system-status">
          <span className="status-dot"></span>
          System Online
        </span>
      </div>
    </header>
  );
}

export default Navbar;
