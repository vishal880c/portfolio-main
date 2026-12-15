import React, { useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Reveal from "../Reveal";
import { FiSend } from "react-icons/fi";

const Contact = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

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

    // Optimistic UI: show instant feedback and reset form immediately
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
      className="flex flex-col items-center justify-center py-24 px-[7vw] lg:px-[16vw]"
    >
      <ToastContainer />

      {/* Section Title */}
      <Reveal direction="up" className="text-center mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-purple-400 font-semibold">
          Get In Touch
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          CONTACT
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#8245ec] to-pink-500 mx-auto mt-3 rounded-full" />
        <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          I&apos;d love to hear from you—reach out for any opportunities or
          questions!
        </p>
      </Reveal>

      {/* Contact Form */}
      <Reveal direction="up" delay={120} className="w-full max-w-lg">
        <div className="glass-card p-6 sm:p-8 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/10">
          <h3 className="text-xl font-semibold text-white text-center mb-6">
            Connect With Me <span className="ml-1">🚀</span>
          </h3>

          <form
            ref={form}
            onSubmit={sendEmail}
            className="flex flex-col space-y-4"
          >
            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full p-3.5 rounded-xl bg-white/[0.04] text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:border-[#8245ec] focus:bg-white/[0.07] transition-all"
            />
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full p-3.5 rounded-xl bg-white/[0.04] text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:border-[#8245ec] focus:bg-white/[0.07] transition-all"
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full p-3.5 rounded-xl bg-white/[0.04] text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:border-[#8245ec] focus:bg-white/[0.07] transition-all"
            />
            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              required
              className="w-full p-3.5 rounded-xl bg-white/[0.04] text-white placeholder-gray-400 border border-white/10 focus:outline-none focus:border-[#8245ec] focus:bg-white/[0.07] transition-all resize-none"
            />

            <button
              type="submit"
              disabled={isSending}
              className="group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#8245ec] via-fuchsia-600 to-pink-600 animate-gradient-x py-3.5 text-white font-semibold rounded-xl shadow-[0_0_20px_rgba(130,69,236,0.4)] hover:shadow-[0_0_30px_rgba(130,69,236,0.7)] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span>
                {isSending
                  ? "Sending..."
                  : isSent
                  ? "Message Sent!"
                  : "Send Message"}
              </span>
              <FiSend className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
