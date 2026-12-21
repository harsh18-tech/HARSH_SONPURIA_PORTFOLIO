import { useState } from "react";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { personal } from "../data/personal";

const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;
const empty = { name: "", email: "", subject: "", message: "", company: "" }; // `company` is a honeypot

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (v.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (values.company) return; // bots fill the honeypot
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (!FORM_ID) {
      setStatus("error");
      setServerError("The form isn't connected yet (VITE_FORMSPREE_ID is missing). Please email me directly instead.");
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: values.name, email: values.email, subject: values.subject, message: values.message }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.errors?.[0]?.message || `Request failed (${res.status})`);
      }
      setStatus("success");
      setValues(empty);
    } catch (err) {
      setStatus("error");
      setServerError(`${err.message}. You can also email me at ${personal.email}.`);
    }
  }

  const field = (id, label, props = {}) => (
    <div className="field">
      <label htmlFor={`f-${id}`}>{label}</label>
      {props.rows ? (
        <textarea id={`f-${id}`} value={values[id]} onChange={set(id)} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `e-${id}` : undefined} {...props} />
      ) : (
        <input id={`f-${id}`} value={values[id]} onChange={set(id)} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `e-${id}` : undefined} {...props} />
      )}
      {errors[id] && <p className="field-error" id={`e-${id}`}>{errors[id]}</p>}
    </div>
  );

  return (
    <footer className="footer" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <p className="eyebrow">07 / HAVE AN IDEA?</p>
          <h2 id="contact-title">Let's<br /><span className="gradient-text">talk.</span></h2>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-side">
            <a className="email-link" href={`mailto:${personal.email}`}>{personal.email} ↗</a>
            <ul className="contact-links">
              <li><a href={personal.linkedin} target="_blank" rel="noreferrer noopener"><Icon name="linkedin" /> LinkedIn</a></li>
              <li><a href={personal.github} target="_blank" rel="noreferrer noopener"><Icon name="github" /> GitHub</a></li>
              <li><a href={`mailto:${personal.email}`}><Icon name="mail" /> Email</a></li>
            </ul>
          </Reveal>

          <Reveal delay={100}>
            {status === "success" ? (
              <div className="form-msg success" role="status">
                <strong>Message sent.</strong> Thanks for reaching out. I'll reply as soon as I can.
                <button type="button" className="link-btn" onClick={() => setStatus("idle")}>Send another</button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit} noValidate>
                <div className="field-row">
                  {field("name", "Name", { type: "text", autoComplete: "name" })}
                  {field("email", "Email", { type: "email", autoComplete: "email" })}
                </div>
                {field("subject", "Subject", { type: "text" })}
                {field("message", "Message", { rows: 5 })}
                <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="company" value={values.company} onChange={set("company")} />
                <button className="button button-primary" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send message"} <Icon name="arrowUpRight" size={16} />
                </button>
                {status === "error" && <p className="form-msg error" role="alert">{serverError}</p>}
              </form>
            )}
          </Reveal>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} HARSH SONPURIA</span>
          <span>BHOPAL, INDIA</span>
          <span><a href={personal.resume} download>RESUME ↓</a></span>
        </div>
      </div>
    </footer>
  );
}
