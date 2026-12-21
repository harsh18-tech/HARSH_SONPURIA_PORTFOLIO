export default function NotFound() {
  return (
    <main className="notfound" id="main">
      <p className="eyebrow">ERROR / 404</p>
      <h1>Page not<br /><span className="gradient-text">found.</span></h1>
      <p className="hero-sub">That page doesn't exist, or it moved. The good stuff is on the home page.</p>
      <a className="button button-primary" href={import.meta.env.BASE_URL}>Back to home</a>
    </main>
  );
}
