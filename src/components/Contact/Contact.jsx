import React, { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Reveal from "../Reveal";
import { FiSend, FiMail, FiCopy, FiCheck, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("vishalkr3r@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const formData = new FormData(form.current);
    const payload = {
      name: formData.get("user_name"),
      email: formData.get("user_email"),
      _subject: formData.get("subject"),
      message: formData.get("message"),
      _captcha: "false",
    };

    // Optimistic UI: instant feedback & form reset
    setIsSent(true);
    form.current.reset();
    toast.success("Message sent successfully! ✅", {
      position: "top-right",
      autoClose: 3000,
      theme: "dark",
    });

    fetch("https://formsubmit.co/ajax/6c9e556e9839853bc0bb62ef38209f7f", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to send");
      })
      .catch((error) => {
        console.error("Error sending message:", error);
        toast.error("Failed to send message. Please try again.", {
          position: "top-right",
          autoClose: 3000,
          theme: "dark",
        });
      });
  };

  return (
    <section
      id="contact"
      className="py-24 px-[6vw] lg:px-[10vw]"
    >
      <ToastContainer />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Info Column */}
        <Reveal direction="up" className="lg:col-span-5">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3">
            <span>06</span>
            <span className="h-px w-10 bg-emerald-400/50" />
            <span>Get In Touch</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
            Let&apos;s build something{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
              remarkable.
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed max-w-md">
            Open to internships, freelance builds, and full-stack developer
            roles. Drop a message and it lands straight in my inbox.
          </p>

          {/* Direct Email Copy Card */}
          <div className="mt-8 glass-card rounded-2xl p-4 flex items-center justify-between gap-3 border border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 flex items-center justify-center shrink-0">
                <FiMail size={18} />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Direct Email
                </div>
                <div className="text-sm font-medium text-white truncate">
                  vishalkr3r@gmail.com
                </div>
              </div>
            </div>
            <button
              onClick={handleCopyEmail}
              aria-label="Copy email"
              className="p-2.5 rounded-xl bg-white/[0.05] hover:bg-emerald-500/15 border border-white/10 text-slate-300 hover:text-emerald-300 transition-colors shrink-0"
            >
              {copied ? <FiCheck className="text-emerald-400" /> : <FiCopy />}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] font-mono text-xs text-slate-400">
              <FiMapPin className="text-amber-400" />
              <span>Bhopal, Madhya Pradesh</span>
            </div>
            <a
              href="https://github.com/vishal880c"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-emerald-300 hover:border-emerald-400/40 transition-colors"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/vishal-kumar-948272322/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-amber-300 hover:border-amber-400/40 transition-colors"
            >
              <FaLinkedin size={16} />
            </a>
          </div>
        </Reveal>

        {/* Right Form Column */}
        <Reveal direction="up" delay={120} className="lg:col-span-7">
          <div className="glass-card p-6 sm:p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <h3 className="font-display text-xl font-bold text-white mb-6">
              Send a Message
            </h3>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="flex flex-col space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  required
                  className="w-full p-3.5 rounded-xl bg-white/[0.04] text-white placeholder-slate-500 border border-white/10 focus:outline-none focus:border-emerald-400 focus:bg-white/[0.07] transition-all text-sm"
                />
                <input
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  required
                  className="w-full p-3.5 rounded-xl bg-white/[0.04] text-white placeholder-slate-500 border border-white/10 focus:outline-none focus:border-emerald-400 focus:bg-white/[0.07] transition-all text-sm"
                />
              </div>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
                className="w-full p-3.5 rounded-xl bg-white/[0.04] text-white placeholder-slate-500 border border-white/10 focus:outline-none focus:border-emerald-400 focus:bg-white/[0.07] transition-all text-sm"
              />
              <textarea
                name="message"
                placeholder="Tell me about your project or opportunity..."
                rows="5"
                required
                className="w-full p-3.5 rounded-xl bg-white/[0.04] text-white placeholder-slate-500 border border-white/10 focus:outline-none focus:border-emerald-400 focus:bg-white/[0.07] transition-all resize-none text-sm"
              />

              <button
                type="submit"
                className="btn-shimmer group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 py-3.5 text-[#06080b] font-bold rounded-xl shadow-[0_0_24px_rgba(16,185,129,0.3)] transition-all duration-300 hover:-translate-y-0.5 text-sm"
              >
                <span>{isSent ? "Message Sent!" : "Send Message"}</span>
                <FiSend className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
