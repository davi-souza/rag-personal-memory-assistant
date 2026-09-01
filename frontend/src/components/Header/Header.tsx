import './Header.css';

export const Header = () => (
  <header className="header-container">
    <div className="header-inner width-container">
      <a className="brand" href="#" aria-label="Recall home">
        <span className="brand-mark" aria-hidden="true">R</span>
        <span>Recall</span>
      </a>
      <div className="privacy-status"><span aria-hidden="true" /> Private workspace</div>
    </div>
  </header>
);
