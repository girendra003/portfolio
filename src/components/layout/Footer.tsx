export function Footer() {
  return (
    <footer className="section-shell footer">
      <a href="#home" className="footer-brand">
        g<span>.</span>
      </a>
      <p>© {new Date().getFullYear()} Girendra Sinsinwar</p>
      <span>Engineered with intention.</span>
      <a href="#home">
        Back to top <span>↑</span>
      </a>
    </footer>
  );
}
