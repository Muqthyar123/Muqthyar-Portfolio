import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";
import { PROFILE } from "@/data/profile";
import Footer from "@/components/Footer";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactSection() {
  const { isLight } = useTheme();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const endpoint =
    (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ||
    `https://formsubmit.co/ajax/${PROFILE.email}`;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) next.subject = "Please enter a subject.";
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const payload = endpoint.includes("formsubmit.co")
        ? {
            name: form.name,
            email: form.email,
            subject: form.subject,
            message: form.message,
            _subject: `Portfolio Contact: ${form.subject}`,
            _captcha: "false",
          }
        : form;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      setFeedback("Message sent successfully! I will get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to send right now. Please reach out directly via the Email or WhatsApp icons on the left."
      );
    }
  };

  return (
    <section
      className={`relative w-full min-h-screen overflow-hidden px-4 sm:px-8 md:px-16 lg:px-24 py-24 transition-colors duration-500 ${
        isLight ? "bg-white text-[#1E293B]" : "bg-black text-[#CBD5E1]"
      }`}
    >
      {/* Grid background */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isLight ? "opacity-[0.06]" : "opacity-[0.05]"
        }`}
        style={{
          backgroundImage: isLight
            ? "linear-gradient(rgba(30,41,59,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(30,41,59,0.08) 1px, transparent 1px)"
            : "linear-gradient(rgba(203,213,225,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(203,213,225,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute top-[-180px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full blur-[140px] opacity-25 ${
            isLight ? "bg-[#3898FF]/20" : "bg-[#3898FF]/15"
          }`}
        />
        <div
          className={`absolute bottom-[-220px] right-[-120px] w-[350px] h-[350px] rounded-full blur-[120px] ${
            isLight ? "bg-[#CCD6E2]/40" : "bg-[#1E293B]/60"
          }`}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center space-y-5 mb-16">
          <div className="relative flex items-center justify-center gap-4 opacity-0 animate-[fadeSlideDown_0.8s_ease_forwards]">
            <div className="relative overflow-hidden">
              <div className={`w-10 h-px ${isLight ? "bg-[#334155]/30" : "bg-[#CBD5E1]/20"}`} />
              <div
                className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent animate-[lineMove_2s_linear_infinite] ${
                  isLight ? "via-[#1E293B]" : "via-[#3898FF]"
                }`}
              />
            </div>

            <span
              className={`text-[10px] uppercase tracking-[0.45em] font-mono ${
                isLight ? "text-[#334155]" : "text-[#CCD6E2]/50"
              }`}
            >
              Contact
            </span>

            <div className="relative overflow-hidden">
              <div className={`w-10 h-px ${isLight ? "bg-[#334155]/30" : "bg-[#CBD5E1]/20"}`} />
              <div
                className={`absolute inset-0 bg-gradient-to-r from-transparent to-transparent animate-[lineMove_2s_linear_infinite] ${
                  isLight ? "via-[#1E293B]" : "via-[#3898FF]"
                }`}
              />
            </div>
          </div>

          <div className="relative overflow-hidden">
            <h2
              className={`font-black tracking-tight leading-none opacity-0 animate-[headingReveal_1s_cubic-bezier(0.22,1,0.36,1)_0.15s_forwards] ${
                isLight
                  ? "text-[#1E293B] drop-shadow-[0_0_20px_rgba(30,41,59,0.08)]"
                  : "text-white drop-shadow-[0_0_25px_rgba(56,152,255,0.18)]"
              }`}
              style={{ fontSize: "clamp(42px,7vw,92px)" }}
            >
              <span
                className={`inline-block bg-gradient-to-b bg-clip-text text-transparent ${
                  isLight
                    ? "from-[#1E293B] via-[#334155] to-[#3898FF]"
                    : "from-white via-[#CBD5E1] to-[#CCD6E2]/55"
                }`}
              >
                Let&apos;s Connect
              </span>
            </h2>
          </div>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left justify-center gap-8 opacity-0 animate-[fadeSlideUp_0.8s_ease_0.35s_forwards]">
            <div className="space-y-4">
              <p
                className={`relative text-sm sm:text-base lg:text-xl leading-relaxed max-w-md font-[Poppins] font-medium tracking-wide text-transparent bg-clip-text bg-[length:200%_auto] bg-gradient-to-r animate-[shine_4s_linear_infinite] ${
                  isLight
                    ? "from-[#1E293B] via-[#3898FF] to-[#1E293B]"
                    : "from-[#CBD5E1] via-[#3898FF] to-[#CCD6E2]"
                }`}
              >
                Have an idea, research collaboration, or software engineering opportunity in mind?
                Let&apos;s build something impactful together.
              </p>
            </div>

            {/* Social icon cards */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group relative flex flex-col items-center gap-2"
              >
                <div
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-[#FFA116]/60 group-hover:bg-[#FFA116]/10 ${
                    isLight
                      ? "border-[#334155]/20 bg-[#CCD6E2]/30"
                      : "border-[#CBD5E1]/15 bg-[#1E293B]/65"
                  }`}
                >
                  <FaEnvelope
                    className={`group-hover:text-[#FFA116] text-[18px] sm:text-[20px] transition-all duration-300 ${
                      isLight ? "text-[#1E293B]" : "text-[#CBD5E1]"
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] font-mono uppercase tracking-[0.2em] group-hover:text-[#FFA116] transition-colors ${
                    isLight ? "text-[#334155]" : "text-[#CCD6E2]/55"
                  }`}
                >
                  Email
                </span>
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center gap-2"
              >
                <div
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-green-500/50 group-hover:bg-green-500/15 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.28)] group-active:border-green-500 group-active:bg-green-500/20 group-focus-visible:border-green-500 group-focus-visible:bg-green-500/15 ${
                    isLight
                      ? "border-[#334155]/20 bg-[#CCD6E2]/30"
                      : "border-[#CBD5E1]/15 bg-[#1E293B]/65"
                  }`}
                >
                  <FaWhatsapp
                    className={`group-hover:text-green-500 group-active:text-green-500 group-focus-visible:text-green-500 text-[20px] sm:text-[24px] transition-all duration-300 ${
                      isLight ? "text-[#1E293B]" : "text-[#CBD5E1]"
                    }`}
                  />
                  <div className="absolute inset-0 rounded-2xl border border-green-400/30 animate-ping" />
                </div>
                <span
                  className={`text-[10px] font-mono uppercase tracking-[0.2em] group-hover:text-green-500 group-active:text-green-500 transition-colors ${
                    isLight ? "text-[#334155]" : "text-[#CCD6E2]/55"
                  }`}
                >
                  WhatsApp
                </span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center gap-2"
              >
                <div
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-[#CBD5E1]/60 ${
                    isLight
                      ? "border-[#334155]/20 bg-[#CCD6E2]/30"
                      : "border-[#CBD5E1]/15 bg-[#1E293B]/65"
                  }`}
                >
                  <FaGithub
                    className={`text-[20px] sm:text-[22px] transition-all duration-300 ${
                      isLight ? "text-[#1E293B]" : "text-[#CBD5E1]"
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] font-mono uppercase tracking-[0.2em] transition-colors ${
                    isLight ? "text-[#334155]" : "text-[#CCD6E2]/55"
                  }`}
                >
                  GitHub
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col items-center gap-2"
              >
                <div
                  className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-[#3898FF]/60 group-hover:bg-[#3898FF]/10 ${
                    isLight
                      ? "border-[#334155]/20 bg-[#CCD6E2]/30"
                      : "border-[#CBD5E1]/15 bg-[#1E293B]/65"
                  }`}
                >
                  <FaLinkedin
                    className={`group-hover:text-[#3898FF] text-[20px] sm:text-[22px] transition-all duration-300 ${
                      isLight ? "text-[#1E293B]" : "text-[#CBD5E1]"
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] font-mono uppercase tracking-[0.2em] group-hover:text-[#3898FF] transition-colors ${
                    isLight ? "text-[#334155]" : "text-[#CCD6E2]/55"
                  }`}
                >
                  LinkedIn
                </span>
              </a>
            </div>
          </div>

          {/* Contact Card */}
          <div className="relative rounded-[32px] overflow-hidden opacity-0 animate-[cardReveal_1s_ease_0.4s_forwards,floatCard_6s_ease-in-out_infinite]">
            <motion.div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setPosition({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                });
              }}
              whileHover={{ rotateX: 3, rotateY: -3, scale: 1.01 }}
              transition={{ duration: 0.4 }}
              className={`relative border rounded-[32px] backdrop-blur-xl overflow-hidden group transition-colors duration-500 ${
                isLight
                  ? "bg-white border-[#334155]/20 shadow-[0_20px_70px_rgba(30,41,59,0.08)]"
                  : "bg-[#1E293B]/75 border-[#CBD5E1]/15 shadow-[0_20px_80px_rgba(56,152,255,0.08)]"
              }`}
            >
              {/* Animated conic border */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none">
                <div
                  className="absolute inset-[-200%] animate-[spinGlow_10s_linear_infinite]"
                  style={{
                    background: isLight
                      ? "conic-gradient(from 0deg, transparent, rgba(56,152,255,0.22), transparent 30%)"
                      : "conic-gradient(from 0deg, transparent, rgba(56,152,255,0.28), transparent 30%)",
                  }}
                />
              </div>

              {/* Cursor spotlight */}
              <div
                className="absolute w-72 h-72 rounded-full pointer-events-none blur-[90px] opacity-25 transition-all duration-200"
                style={{
                  left: position.x - 140,
                  top: position.y - 140,
                  background: isLight
                    ? "radial-gradient(circle, rgba(56,152,255,0.2), transparent 70%)"
                    : "radial-gradient(circle, rgba(56,152,255,0.28), transparent 70%)",
                }}
              />

              <form onSubmit={handleSubmit} noValidate className="relative z-10 p-6 sm:p-7 space-y-5">
                <div className="space-y-2">
                  <div className="flex items-baseline gap-3">
                    <h3
                      className={`text-2xl font-black tracking-tight bg-gradient-to-r bg-clip-text text-transparent ${
                        isLight
                          ? "from-[#1E293B] via-[#334155] to-[#3898FF]"
                          : "from-white via-[#CBD5E1] to-[#3898FF]"
                      }`}
                    >
                      Send Message
                    </h3>
                    <span
                      className={`text-xs uppercase tracking-widest font-mono ${
                        isLight ? "text-[#334155]/60" : "text-[#CCD6E2]/45"
                      }`}
                    >
                      Direct
                    </span>
                  </div>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isLight ? "text-[#334155]" : "text-[#CCD6E2]/65"
                    }`}
                  >
                    Fill out the form to send via email service, or message directly on WhatsApp.
                  </p>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <input
                      type="text"
                      name="name"
                      aria-label="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className={`w-full h-12 px-5 rounded-[14px] border outline-none transition-all duration-300 text-sm font-medium ${
                        isLight
                          ? "bg-[#CCD6E2]/20 border-[#334155]/20 text-[#1E293B] placeholder:text-[#334155]/50 focus:border-[#3898FF]"
                          : "bg-black/40 border-[#CBD5E1]/15 text-[#CBD5E1] placeholder:text-[#CCD6E2]/35 focus:border-[#3898FF]"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#FFA116]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      aria-label="Your Email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className={`w-full h-12 px-5 rounded-[14px] border outline-none transition-all duration-300 text-sm font-medium ${
                        isLight
                          ? "bg-[#CCD6E2]/20 border-[#334155]/20 text-[#1E293B] placeholder:text-[#334155]/50 focus:border-[#3898FF]"
                          : "bg-black/40 border-[#CBD5E1]/15 text-[#CBD5E1] placeholder:text-[#CCD6E2]/35 focus:border-[#3898FF]"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#FFA116]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      name="subject"
                      aria-label="Subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Subject"
                      className={`w-full h-12 px-5 rounded-[14px] border outline-none transition-all duration-300 text-sm font-medium ${
                        isLight
                          ? "bg-[#CCD6E2]/20 border-[#334155]/20 text-[#1E293B] placeholder:text-[#334155]/50 focus:border-[#3898FF]"
                          : "bg-black/40 border-[#CBD5E1]/15 text-[#CBD5E1] placeholder:text-[#CCD6E2]/35 focus:border-[#3898FF]"
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-[#FFA116]">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <textarea
                      rows={4}
                      name="message"
                      aria-label="Message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      className={`w-full p-4 rounded-[14px] resize-none border outline-none transition-all duration-300 text-sm font-medium leading-relaxed ${
                        isLight
                          ? "bg-[#CCD6E2]/20 border-[#334155]/20 text-[#1E293B] placeholder:text-[#334155]/50 focus:border-[#3898FF]"
                          : "bg-black/40 border-[#CBD5E1]/15 text-[#CBD5E1] placeholder:text-[#CCD6E2]/35 focus:border-[#3898FF]"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-[#FFA116]">{errors.message}</p>
                    )}
                  </div>

                  {status !== "idle" && feedback && (
                    <div
                      role="status"
                      className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs ${
                        status === "success"
                          ? "bg-[#3898FF]/10 border-[#3898FF]/40 text-[#3898FF]"
                          : "bg-[#FFA116]/10 border-[#FFA116]/40 text-[#FFA116]"
                      }`}
                    >
                      {status === "success" ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <span>{feedback}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className={`w-full h-12 rounded-[14px] font-bold tracking-wide text-xs sm:text-sm uppercase transition-all duration-300 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2 ${
                        isLight
                          ? "bg-[#1E293B] text-white hover:bg-[#334155]"
                          : "bg-[#3898FF] text-[#1E293B] hover:bg-white"
                      }`}
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes headingReveal {
          from { opacity: 0; transform: translateY(80px) scale(0.92); filter: blur(12px); }
          to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0px); }
        }
        @keyframes lineMove {
          from { transform: translateX(-120%); }
          to { transform: translateX(120%); }
        }
        @keyframes cardReveal {
          from { opacity: 0; transform: translateY(50px) scale(0.96); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0px); }
        }
        @keyframes spinGlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes floatCard {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>

      <Footer />
    </section>
  );
}
