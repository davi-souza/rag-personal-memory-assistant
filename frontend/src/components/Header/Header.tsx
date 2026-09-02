import './Header.css';

export const Header = () => {
  return (
    <header className="header-container">
      <div className="header-inner width-container">
        <a className="brand" href="/" aria-label="Recall home">
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>Recall</span>
        </a>
        <div className="header-status">
          <span className="status-dot" aria-hidden="true" />
          Private workspace
        </div>
      </div>
    </header>
  );
};
