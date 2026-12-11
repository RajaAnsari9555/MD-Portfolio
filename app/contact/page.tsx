"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  CheckIcon,
  FileTextIcon,
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  TerminalIcon,
} from "../components/Icons";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="page-shell flex items-center">
      <section className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-16"
        >
          <h1 className="section-heading">Let’s Connect</h1>
          <p className="section-subheading">
            Currently seeking Full Stack Developer opportunities in
            product-based companies and MNCs
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 mb-12 items-stretch">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-6 glass-card flex flex-col"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Send a Message
            </h2>

            {submitted ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 mb-4">
                  <CheckIcon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Thanks, {name}!
                </h3>
                <p className="text-white/75 text-sm sm:text-base max-w-sm mb-6">
                  Your message is ready to send directly to{" "}
                  <span className="text-pink-300 font-medium">
                    mdrajaansari9555@gmail.com
                  </span>
                  , or connect via LinkedIn / phone.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`mailto:mdrajaansari9555@gmail.com?subject=${encodeURIComponent(
                      `Portfolio Inquiry from ${name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white text-sm font-semibold hover:brightness-110 transition-all"
                  >
                    <MailIcon className="w-4 h-4" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setName("");
                      setEmail("");
                      setMessage("");
                      setSubmitted(false);
                    }}
                    className="px-6 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 flex-1 flex flex-col">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/45 focus:outline-none focus:border-pink-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/45 focus:outline-none focus:border-pink-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="flex-1 flex flex-col">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-white/80 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/45 focus:outline-none focus:border-pink-500 transition-colors resize-none"
                    placeholder="Tell me about the role or project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white font-bold rounded-2xl shadow-lg shadow-pink-500/25 hover:brightness-110 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="glass-card">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
                Contact Information
              </h2>
              <div className="space-y-3">
                <ContactInfoItem
                  icon={<MailIcon className="w-5 h-5 text-pink-400" />}
                  title="Email"
                  value="mdrajaansari9555@gmail.com"
                  link="mailto:mdrajaansari9555@gmail.com"
                />
                <ContactInfoItem
                  icon={<PhoneIcon className="w-5 h-5 text-pink-400" />}
                  title="Phone"
                  value="+91 95559 64719"
                  link="tel:+919555964719"
                />
                <ContactInfoItem
                  icon={<MapPinIcon className="w-5 h-5 text-pink-400" />}
                  title="Location"
                  value="Bengaluru, Karnataka, India"
                />
              </div>
            </div>

            <div className="glass-card flex-1 flex flex-col justify-between">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-5">
                Social Links
              </h2>
              <div className="flex flex-col gap-3.5">
                <a
                  href="https://www.linkedin.com/in/md-raja-ansari-b9292b299/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 px-5 py-4 bg-blue-600/20 border border-blue-400/30 text-white rounded-2xl hover:bg-blue-600/35 transition-all group"
                >
                  <span className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0">
                    <LinkedinIcon className="w-5 h-5" />
                  </span>
                  <div className="flex-1">
                    <div className="font-semibold">LinkedIn</div>
                    <div className="text-xs sm:text-sm text-white/70">
                      md-raja-ansari-b9292b299
                    </div>
                  </div>
                  <ArrowUpRightIcon className="w-5 h-5 text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href="https://github.com/RajaAnsari9555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 px-5 py-4 bg-white/10 border border-white/20 text-white rounded-2xl hover:bg-white/15 transition-all group"
                >
                  <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0">
                    <GithubIcon className="w-5 h-5" />
                  </span>
                  <div className="flex-1">
                    <div className="font-semibold">GitHub</div>
                    <div className="text-xs sm:text-sm text-white/70">
                      github.com/RajaAnsari9555
                    </div>
                  </div>
                  <ArrowUpRightIcon className="w-5 h-5 text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <div className="flex items-center gap-4 px-5 py-4 bg-gradient-to-r from-pink-500/20 to-red-500/20 border border-pink-500/35 text-white rounded-2xl">
                  <span className="w-10 h-10 rounded-xl bg-pink-500/20 border border-pink-400/35 flex items-center justify-center text-pink-300 shrink-0">
                    <FileTextIcon className="w-5 h-5" />
                  </span>
                  <div className="flex-1">
                    <div className="font-semibold">Resume / CV</div>
                    <div className="text-xs sm:text-sm text-white/70">
                      Available upon request — share or link PDF here
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Availability Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="section-gradient p-8 sm:p-10 text-center"
        >
          <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-pink-500/25 to-red-500/25 border border-pink-400/35 flex items-center justify-center text-pink-300">
            <TerminalIcon className="w-7 h-7" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Available for Opportunities
          </h3>
          <p className="text-base sm:text-xl text-white/85 mb-6 max-w-2xl mx-auto">
            I’m currently open to Full Stack Developer positions at
            product-based companies and MNCs. Target salary: ₹5–10 LPA
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/25 rounded-full text-white text-sm font-medium">
              <BriefcaseIcon className="w-4 h-4 text-pink-400" />
              <span>Full-time</span>
            </span>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/25 rounded-full text-white text-sm font-medium">
              <GlobeIcon className="w-4 h-4 text-pink-400" />
              <span>Remote / Hybrid</span>
            </span>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/25 rounded-full text-white text-sm font-medium">
              <MapPinIcon className="w-4 h-4 text-pink-400" />
              <span>Bengaluru</span>
            </span>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

function ContactInfoItem({
  icon,
  title,
  value,
  link,
}: {
  icon: ReactNode;
  title: string;
  value: string;
  link?: string;
}) {
  const content = (
    <div className="flex items-center gap-4 p-3.5 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-red-500/20 border border-pink-500/30 flex items-center justify-center shrink-0">
        {icon}
      </span>
      <div>
        <div className="text-white/60 text-xs uppercase tracking-wider mb-0.5">
          {title}
        </div>
        <div className="text-white text-base sm:text-lg font-medium group-hover:text-pink-400 transition-colors">
          {value}
        </div>
      </div>
    </div>
  );

  if (!link) return content;

  return (
    <a href={link} className="block">
      {content}
    </a>
  );
}
