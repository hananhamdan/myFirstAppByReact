import { useState } from "react";
import Divliner from "../hero/Divliner";
import styles from "./Contact.module.css";

const empty = { name: "", email: "", phone: "", message: "" };

function Contact() {
  const [form, setForm] = useState(empty);
  const isComplete = Object.values(form).every((value) => value.trim() !== "");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(form);
    setForm(empty);
  }

  return (
    <section className={styles.contact}>
      <h2 className={styles.title}>Contact Me</h2>
      <Divliner />

      <form className={styles.form} onSubmit={handleSubmit}>
        <input name="name" type="text" placeholder="Full name" aria-label="Full name"
          value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email address" aria-label="Email address"
          value={form.email} onChange={handleChange} required />
        <input name="phone" type="tel" placeholder="Phone number" aria-label="Phone number"
          value={form.phone} onChange={handleChange} required />
        <textarea name="message" rows="5" placeholder="Message" aria-label="Message"
          value={form.message} onChange={handleChange} required />

        <button type="submit" disabled={!isComplete}>Send</button>
      </form>
    </section>
  );
}

export default Contact;