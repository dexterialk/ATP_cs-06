import Nav from "../sections/00-nav/Nav.jsx";
import Footer from "../sections/13-footer/Footer.jsx";

// Shared page shell: skip link, nav, main, footer.
export default function Layout({ children }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Nav />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <Footer />
      </footer>
    </>
  );
}
