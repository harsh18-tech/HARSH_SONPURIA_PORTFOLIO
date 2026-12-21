import Background from "./components/Background";
import Cursor from "./components/Cursor";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import GitHubSection from "./components/GitHubSection";
import Contact from "./components/Contact";
import BackToTop from "./components/BackToTop";
import NotFound from "./components/NotFound";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  // Home is the configured base path (default "/"). Anything else gets the 404 page.
  const strip = (s) => s.replace(/\/+$/, "").replace(/\/index\.html$/, "");
  const base = strip(new URL(import.meta.env.BASE_URL, "http://x").pathname);
  const isHome = typeof location === "undefined" || strip(location.pathname) === base;

  if (!isHome) {
    return (
      <>
        <Background />
        <NotFound />
      </>
    );
  }

  return (
    <>
      <a className="skip" href="#work">Skip to my work</a>
      <Loader />
      <Background />
      <Cursor />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <Ticker />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Education />
        <GitHubSection />
      </main>
      <Contact />
      <BackToTop />
    </>
  );
}
