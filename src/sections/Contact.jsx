import { useState } from "react";
import { HiEnvelope, HiMapPin, HiPhone } from "react-icons/hi2";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppRedirect = (e) => {
    e.preventDefault();

    const phoneNumber = "919137797257"; 

    // Professional, clean WhatsApp message formatting
    const rawMessage = `Hello Ankita,

I saw your portfolio and would like to connect!

📌 *Sender Details:*
• *Name:* ${formData.name.trim()}
• *Email:* ${formData.email.trim()}

💬 *Message:*
${formData.message.trim()}

---
_Sent via Portfolio Contact Form_`;

    // Correctly encodes spaces, newlines, and emojis for the URL
    const encodedMessage = encodeURIComponent(rawMessage);
    const whatsAppUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
    
    window.open(whatsAppUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="relative py-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="inline-block mb-3 px-4 py-1.5 rounded-full
            border border-border bg-bg-card
            text-xs tracking-wide text-text-secondary"
          >
            Contact
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Let’s connect and
            <span className="text-accent"> work together</span>
          </h2>

          <p className="mt-4 text-text-secondary">
            I’m open to internships, projects, and learning opportunities.
            Feel free to reach out if you’d like to collaborate or discuss ideas.
          </p>
        </div>

        {/* Content */}
        <div className="grid gap-12 md:grid-cols-2 items-start">

          {/* LEFT — Contact Info */}
          <div className="space-y-8">

            {/* Email */}
            <div className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-xl
                bg-bg-card border border-border
                flex items-center justify-center text-accent"
              >
                <HiEnvelope className="text-xl" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">Email</p>
                <p className="text-sm text-text-secondary">
                  ankiita.tiwaari@email.com
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-xl
                bg-bg-card border border-border
                flex items-center justify-center text-accent"
              >
                <HiMapPin className="text-xl" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">Location</p>
                <p className="text-sm text-text-secondary">India</p>
              </div>
            </div>

            {/* Availability */}
            <div className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-xl
                bg-bg-card border border-border
                flex items-center justify-center text-accent"
              >
                <HiPhone className="text-xl" />
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">
                  Availability
                </p>
                <p className="text-sm text-text-secondary">
                  Open to opportunities
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT — Contact Form */}
          <form
            onSubmit={handleWhatsAppRedirect}
            className="bg-bg-card border border-border rounded-2xl p-8 space-y-6"
          >
            {/* Name */}
            <div>
              <label className="block mb-1 text-sm text-text-secondary">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full rounded-lg bg-bg-primary
                border border-border px-4 py-2.5
                text-sm text-text-primary
                placeholder:text-text-muted
                focus:outline-none focus:border-accent"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 text-sm text-text-secondary">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full rounded-lg bg-bg-primary
                border border-border px-4 py-2.5
                text-sm text-text-primary
                placeholder:text-text-muted
                focus:outline-none focus:border-accent"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block mb-1 text-sm text-text-secondary">
                Message
              </label>
              <textarea
                rows="4"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                required
                className="w-full rounded-lg bg-bg-primary
                border border-border px-4 py-3
                text-sm text-text-primary
                placeholder:text-text-muted
                focus:outline-none focus:border-accent
                resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="inline-flex items-center justify-center
              rounded-full bg-accent px-6 py-3
              text-sm font-medium text-white cursor-pointer
              transition hover:bg-accent-soft w-full sm:w-auto"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};