import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  FacebookIcon,
  FileTextIcon,
  HeartIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  MessageSquareIcon,
  PhoneIcon,
  StarIcon,
  TwitterIcon,
  XIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: BriefcaseIcon,
    number: "01",
    title: "Career Counseling",
    description:
      "One-on-one sessions with certified career coaches to help you identify your strengths, set goals, and map the ideal career path aligned with your skills and aspirations.",
  },
  {
    icon: FileTextIcon,
    number: "02",
    title: "Resume Building",
    description:
      "ATS-optimized resumes crafted by industry experts. We highlight your achievements, tailor your profile for target roles, and help you stand out from thousands of applicants.",
  },
  {
    icon: MessageSquareIcon,
    number: "03",
    title: "Interview Preparation",
    description:
      "Mock interviews, STAR-method coaching, and behavioral question mastery. Walk into every interview with confidence, clarity, and a winning strategy tailored to your industry.",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Software Engineer at TCS",
    initial: "P",
    stars: 5,
    quote:
      "Carrier Vidya completely transformed my job search. Within 3 months of their career counseling and resume overhaul, I landed my dream role with a 40% salary hike!",
  },
  {
    name: "Arjun Mehta",
    role: "Product Manager at Infosys",
    initial: "A",
    stars: 5,
    quote:
      "The mock interview sessions were a game-changer. The coaches gave me brutally honest feedback that helped me ace 5 back-to-back interviews. Highly recommended!",
  },
  {
    name: "Sneha Kulkarni",
    role: "Data Analyst at Wipro",
    initial: "S",
    stars: 5,
    quote:
      "I was stuck in the same role for 4 years. Carrier Vidya helped me pivot to data analytics — a field I truly love. Their guidance is practical, personal, and powerful.",
  },
];

const STATS = [
  { value: "10,000+", label: "Careers Transformed" },
  { value: "95%", label: "Placement Success Rate" },
  { value: "500+", label: "Partner Companies" },
  { value: "15+", label: "Years of Expertise" },
];

const FOOTER_COMPANY_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Our Team", href: "#about" },
  { label: "Careers", href: "#contact" },
  { label: "Blog", href: "#resources" },
  { label: "Press", href: "#contact" },
];

const FOOTER_SERVICE_LINKS = [
  { label: "Career Counseling", href: "#services" },
  { label: "Resume Building", href: "#services" },
  { label: "Interview Prep", href: "#services" },
  { label: "LinkedIn Optimization", href: "#services" },
  { label: "Salary Negotiation", href: "#services" },
];

const SOCIAL_LINKS = [
  { icon: LinkedinIcon, label: "LinkedIn" },
  { icon: TwitterIcon, label: "Twitter" },
  { icon: FacebookIcon, label: "Facebook" },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }, (_, i) => `star-${i}`).map((key) => (
        <StarIcon
          key={key}
          className="w-4 h-4 fill-yellow-400 text-yellow-400"
        />
      ))}
    </div>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const currentYear = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`;

  return (
    <div className="min-h-screen font-sans">
      {/* Top Accent Strip */}
      <div
        className="h-1.5 w-full"
        style={{ background: "linear-gradient(to right, #0F2E57, #26BFAE)" }}
      />

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-xs border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-3"
              data-ocid="nav.link"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-display font-bold text-lg"
                style={{
                  background: "linear-gradient(135deg, #0F2E57, #26BFAE)",
                }}
              >
                CV
              </div>
              <div>
                <div className="font-display font-bold text-navy tracking-wide text-base leading-tight">
                  CARRIER VIDYA
                </div>
                <div className="text-xs text-muted-foreground leading-tight">
                  Empowering Career Journeys
                </div>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid="nav.link"
                  className="text-sm font-medium text-foreground hover:text-teal transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden lg:flex">
              <Button
                data-ocid="nav.primary_button"
                className="bg-navy hover:bg-navy-deep text-white font-semibold px-6 transition-all duration-200 hover:shadow-md"
                onClick={() => scrollTo("contact")}
              >
                Book Consultation
              </Button>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-md text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <XIcon className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileOpen && (
            <div className="lg:hidden pb-4 border-t border-border mt-2 pt-4">
              <nav className="flex flex-col gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    data-ocid="nav.link"
                    className="text-sm font-medium text-foreground hover:text-teal transition-colors py-1"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  data-ocid="nav.primary_button"
                  className="bg-navy hover:bg-navy-deep text-white font-semibold mt-2 w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    scrollTo("contact");
                  }}
                >
                  Book Consultation
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        style={{
          backgroundImage: `url('/assets/generated/hero-career-consulting.dim_1600x900.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(15,46,87,0.92) 0%, rgba(15,46,87,0.85) 40%, rgba(15,46,87,0.3) 70%, transparent 100%)",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span
                className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6"
                style={{
                  background: "rgba(38,191,174,0.25)",
                  color: "#26BFAE",
                  border: "1px solid rgba(38,191,174,0.4)",
                }}
              >
                India's #1 Career Consulting Platform
              </span>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight mb-6">
                UNLOCK YOUR
                <span style={{ color: "#26BFAE" }}> CAREER</span>
                <br />
                POTENTIAL
              </h1>

              <p className="text-base sm:text-lg text-slate-200 mb-8 leading-relaxed">
                Expert career guidance, ATS-optimized resumes, and interview
                mastery — everything you need to land your dream job and build a
                thriving career.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  data-ocid="hero.primary_button"
                  size="lg"
                  className="font-semibold text-base px-8 py-3 text-white hover:opacity-90 transition-all"
                  style={{ background: "#26BFAE" }}
                  onClick={() => scrollTo("contact")}
                >
                  Get Your Career Analysis
                  <ArrowRightIcon className="ml-2 w-4 h-4" />
                </Button>
                <Button
                  data-ocid="hero.secondary_button"
                  size="lg"
                  variant="outline"
                  className="font-semibold text-base px-8 py-3 bg-transparent text-white border-white hover:bg-white/10 transition-all"
                  onClick={() => scrollTo("services")}
                >
                  Explore Services
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="absolute bottom-0 left-0 right-0 py-5 px-4"
          style={{
            background: "rgba(15,46,87,0.85)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="font-display font-bold text-2xl sm:text-3xl"
                  style={{ color: "#26BFAE" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4"
              style={{ background: "rgba(38,191,174,0.12)", color: "#26BFAE" }}
            >
              What We Offer
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy mb-4">
              Our Services
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Comprehensive career solutions tailored to every stage of your
              professional journey.
            </p>
          </motion.div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            data-ocid="services.list"
          >
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-ocid={`services.item.${i + 1}`}
                className="bg-white rounded-2xl p-8 shadow-card hover:shadow-card-lg transition-shadow duration-300 group border border-border"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(38,191,174,0.12)" }}
                >
                  <svc.icon className="w-7 h-7" style={{ color: "#26BFAE" }} />
                </div>
                <div
                  className="font-display font-bold text-4xl mb-2"
                  style={{ color: "rgba(15,46,87,0.15)" }}
                >
                  {svc.number}
                </div>
                <h3 className="font-display font-semibold text-xl text-navy mb-3">
                  {svc.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {svc.description}
                </p>
                <button
                  type="button"
                  data-ocid={`services.secondary_button.${i + 1}`}
                  className="flex items-center gap-1.5 text-sm font-semibold transition-all group-hover:gap-3"
                  style={{ color: "#26BFAE" }}
                >
                  Learn More <ArrowRightIcon className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 lg:py-28"
        style={{ background: "#1B2430" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-5"
                style={{ background: "rgba(38,191,174,0.2)", color: "#26BFAE" }}
              >
                Our Story
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-6 leading-tight">
                Shaping Careers,
                <br />
                <span style={{ color: "#26BFAE" }}>Changing Lives</span>
              </h2>
              <p className="text-slate-300 text-base leading-relaxed mb-5">
                Founded in 2010, Carrier Vidya was born from a simple belief:
                every professional deserves expert guidance to reach their
                fullest potential. What started as a small career counseling
                center in Pune has grown into India's most trusted job
                consulting platform.
              </p>
              <p className="text-slate-300 text-base leading-relaxed mb-8">
                Our team of 50+ certified career coaches and industry veterans
                has helped over 10,000 professionals across IT, Finance,
                Healthcare, and beyond — from fresh graduates to senior
                executives navigating critical career transitions.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Certified ICF-accredited career coaches",
                  "Partnerships with 500+ top Indian and global companies",
                  "Personalized 1-on-1 mentorship programs",
                  "Post-placement support for 6 months",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircleIcon
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: "#26BFAE" }}
                    />
                    <span className="text-slate-300 text-sm">{point}</span>
                  </li>
                ))}
              </ul>
              <Button
                data-ocid="about.primary_button"
                className="font-semibold px-7 text-white hover:opacity-90"
                style={{ background: "#26BFAE" }}
                onClick={() => scrollTo("contact")}
              >
                Work With Us
                <ArrowRightIcon className="ml-2 w-4 h-4" />
              </Button>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-card-lg">
                <img
                  src="/assets/generated/about-team.dim_600x500.jpg"
                  alt="Carrier Vidya Team"
                  className="w-full object-cover"
                  style={{ maxHeight: "480px" }}
                />
              </div>
              {/* Floating badge */}
              <div
                className="absolute -bottom-5 -left-5 rounded-2xl p-5 shadow-card-lg"
                style={{ background: "#26BFAE" }}
              >
                <div className="font-display font-bold text-3xl text-white">
                  15+
                </div>
                <div className="text-white text-xs font-medium">
                  Years of Excellence
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="resources" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4"
              style={{ background: "rgba(38,191,174,0.12)", color: "#26BFAE" }}
            >
              Success Stories
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-navy mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground text-base max-w-xl mx-auto">
              Real stories from professionals who transformed their careers with
              Carrier Vidya.
            </p>
          </motion.div>

          <div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            data-ocid="testimonials.list"
          >
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-ocid={`testimonials.item.${i + 1}`}
                className="bg-slate-50 rounded-2xl p-8 border border-border shadow-card"
              >
                <StarRating count={t.stars} />
                <p className="text-foreground text-sm leading-relaxed mt-4 mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                    style={{
                      background: "linear-gradient(135deg, #0F2E57, #26BFAE)",
                    }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-navy">
                      {t.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section
        className="py-16"
        style={{
          background: "linear-gradient(to right, #0F2E57, #123A6B, #26BFAE)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4">
              Ready to Advance Your Career? Connect with Us
            </h2>
            <p className="text-slate-200 text-base mb-8 max-w-xl mx-auto">
              Join thousands of professionals who have already unlocked their
              potential with Carrier Vidya.
            </p>
            <Button
              data-ocid="cta.primary_button"
              size="lg"
              className="bg-white font-semibold text-base px-10 hover:bg-slate-100 transition-all"
              style={{ color: "#0F2E57" }}
              onClick={() => scrollTo("contact")}
            >
              Start Your Journey Today
              <ArrowRightIcon className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 lg:py-28"
        style={{ background: "#1B2430" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4"
              style={{ background: "rgba(38,191,174,0.2)", color: "#26BFAE" }}
            >
              Get In Touch
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4">
              Let&rsquo;s Talk About Your Career
            </h2>
            <p className="text-slate-400 text-base max-w-xl mx-auto">
              Fill in the form or reach out directly — our career experts
              respond within 24 hours.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="rounded-2xl p-8"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {submitted ? (
                  <div
                    data-ocid="contact.success_state"
                    className="text-center py-12"
                  >
                    <CheckCircleIcon
                      className="w-16 h-16 mx-auto mb-4"
                      style={{ color: "#26BFAE" }}
                    />
                    <h3 className="font-display font-bold text-xl text-white mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-slate-400">
                      We&rsquo;ll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-slate-300 mb-1.5"
                        >
                          Full Name
                        </label>
                        <Input
                          id="name"
                          data-ocid="contact.input"
                          placeholder="Rahul Sharma"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((p) => ({ ...p, name: e.target.value }))
                          }
                          required
                          autoComplete="name"
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-500"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-slate-300 mb-1.5"
                        >
                          Email Address
                        </label>
                        <Input
                          id="email"
                          type="email"
                          data-ocid="contact.input"
                          placeholder="rahul@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((p) => ({
                              ...p,
                              email: e.target.value,
                            }))
                          }
                          required
                          autoComplete="email"
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-slate-300 mb-1.5"
                      >
                        How Can We Help?
                      </label>
                      <Textarea
                        id="message"
                        data-ocid="contact.textarea"
                        placeholder="Tell us about your career goals and challenges..."
                        rows={5}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            message: e.target.value,
                          }))
                        }
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-slate-500 resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      data-ocid="contact.submit_button"
                      size="lg"
                      className="w-full font-semibold text-white hover:opacity-90 transition-all"
                      style={{ background: "#26BFAE" }}
                    >
                      Send Message
                      <ArrowRightIcon className="ml-2 w-4 h-4" />
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col justify-center"
            >
              <h3 className="font-display font-bold text-2xl text-white mb-8">
                Contact Information
              </h3>
              <div className="space-y-6 mb-10">
                {[
                  {
                    icon: MailIcon,
                    label: "Email Us",
                    value: "hello@carriervidya.com",
                    sub: "We respond within 24 hours",
                  },
                  {
                    icon: PhoneIcon,
                    label: "Call Us",
                    value: "+91 98765 43210",
                    sub: "Mon–Sat, 9 AM – 7 PM IST",
                  },
                  {
                    icon: MapPinIcon,
                    label: "Visit Us",
                    value: "3rd Floor, Raheja Tower, Baner Road, Pune 411045",
                    sub: "Maharashtra, India",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(38,191,174,0.2)" }}
                    >
                      <item.icon
                        className="w-5 h-5"
                        style={{ color: "#26BFAE" }}
                      />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                        {item.label}
                      </div>
                      <div className="text-white font-medium text-sm">
                        {item.value}
                      </div>
                      <div className="text-slate-400 text-xs mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                  Follow Us
                </div>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      aria-label={s.label}
                      data-ocid="contact.secondary_button"
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                      style={{
                        background: "rgba(38,191,174,0.2)",
                        color: "#26BFAE",
                      }}
                    >
                      <s.icon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#0F2E57" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-display font-bold text-lg"
                  style={{
                    background:
                      "linear-gradient(135deg, #26BFAE, rgba(255,255,255,0.2))",
                  }}
                >
                  CV
                </div>
                <div>
                  <div className="font-display font-bold text-white tracking-wide text-base">
                    CARRIER VIDYA
                  </div>
                  <div className="text-xs text-slate-400">
                    Empowering Career Journeys
                  </div>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                India&rsquo;s most trusted career consulting platform. We help
                professionals at every stage unlock their potential and achieve
                their career goals.
              </p>
              <div className="flex gap-3 mt-6">
                {SOCIAL_LINKS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    aria-label={s.label}
                    data-ocid="footer.secondary_button"
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      color: "#26BFAE",
                    }}
                  >
                    <s.icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
              <ul className="space-y-2.5">
                {FOOTER_COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      data-ocid="footer.link"
                      className="text-slate-400 text-sm hover:text-teal transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">
                Services
              </h4>
              <ul className="space-y-2.5">
                {FOOTER_SERVICE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      data-ocid="footer.link"
                      className="text-slate-400 text-sm hover:text-teal transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            <p className="text-slate-400 text-xs">
              &copy; {currentYear} Carrier Vidya. All rights reserved.
            </p>
            <p className="text-slate-500 text-xs flex items-center gap-1">
              Built with{" "}
              <HeartIcon className="w-3 h-3 text-red-400 fill-red-400" /> using{" "}
              <a
                href={caffeineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-teal transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
