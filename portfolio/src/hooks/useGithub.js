import { useEffect, useState } from "react";

// Public GitHub API (no token, 60 requests/hour per IP). Fails gracefully.
export function useGithub(user) {
  const [state, setState] = useState({ status: "loading", repos: [], activity: null, error: "" });

  useEffect(() => {
    const ctrl = new AbortController();
    const get = (path) =>
      fetch(`https://api.github.com/${path}`, {
        signal: ctrl.signal,
        headers: { Accept: "application/vnd.github+json" },
      }).then((r) => {
        if (!r.ok) throw new Error(r.status === 403 ? "GitHub rate limit reached. Try again later." : `GitHub returned ${r.status}`);
        return r.json();
      });

    Promise.all([
      get(`users/${user}/repos?per_page=100&sort=pushed`),
      get(`users/${user}/events/public?per_page=100`).catch(() => null),
    ])
      .then(([repos, events]) => {
        const own = repos.filter((r) => !r.fork).slice(0, 6);
        const pushes = Array.isArray(events)
          ? events.filter((e) => e.type === "PushEvent").reduce((n, e) => n + (e.payload?.commits?.length || 0), 0)
          : null;
        setState({ status: "ready", repos: own, activity: pushes, error: "" });
      })
      .catch((err) => {
        if (err.name !== "AbortError") setState({ status: "error", repos: [], activity: null, error: err.message });
      });

    return () => ctrl.abort();
  }, [user]);

  return state;
}
