import { useState } from "react";
import axios from "axios";

const emptyForm = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("Sending...");
    try {
      const res = await axios.post("/api/send-email", form);
      setStatus(res.data.message);
      setForm(emptyForm);
    } catch (err) {
      setStatus(err.response?.data?.message || "Something went wrong. Please try again.");
    }
    setSending(false);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        aria-label="Name"
        autoComplete="name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        aria-label="Email"
        autoComplete="email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <textarea
        name="message"
        placeholder="Message"
        aria-label="Message"
        rows="4"
        value={form.message}
        onChange={handleChange}
        required
      />
      <div className="contact-actions">
        <button type="submit" disabled={sending}>Send</button>
        <span role="status">{status}</span>
      </div>
    </form>
  );
}
