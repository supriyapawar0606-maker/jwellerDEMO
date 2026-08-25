import { useState } from "react";
import "./EnquiryForm.css";

// Demo persistence via localStorage.
// Later: replace handleSubmit's storage write with POST /api/enquiries
export default function EnquiryForm() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem("bj_enquiries") || "[]");
      existing.push({ ...form, submittedAt: new Date().toISOString() });
      localStorage.setItem("bj_enquiries", JSON.stringify(existing));
    } catch {
      /* localStorage unavailable — ignore for demo */
    }
    setSent(true);
    setForm({ name: "", phone: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="enquiry-form__row">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name *" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *" required />
      </div>
      <div className="enquiry-form__row">
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email Address *" required />
        <input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject *" required />
      </div>
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message *" rows={5} required />
      <button type="submit" className="btn btn-dark btn-block">SEND ENQUIRY</button>
      {sent && <p className="enquiry-form__success">Thank you! Your enquiry has been received — we'll get back to you shortly.</p>}
    </form>
  );
}
