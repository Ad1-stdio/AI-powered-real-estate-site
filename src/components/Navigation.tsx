import { ChevronDown } from './Icons';

export const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        EstateAI
      </div>
      
      <div className="nav-links">
        <a href="#" className="nav-link">Buy</a>
        <a href="#" className="nav-link">
          Rent
          <ChevronDown style={{ marginLeft: '2px', color: '#000000' }} />
        </a>
        <a href="#" className="nav-link">Sell</a>
        <a href="#" className="nav-link">Agents</a>
        <a href="#" className="nav-link">Resources</a>
      </div>

      <div className="nav-actions">
        <button className="btn-signup">Sign Up</button>
        <button className="btn-login">Log In</button>
      </div>
    </nav>
  );
};
