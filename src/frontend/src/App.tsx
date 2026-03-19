import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplets,
  Eye,
  Facebook,
  Globe,
  HardHat,
  Instagram,
  Layers,
  Loader2,
  MapPin,
  Menu,
  Phone,
  Star,
  Twitter,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

interface FormData {
  name: string;
  phone: string;
  service: string;
  message: string;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: HardHat,
    title: "New Roof Installation",
    desc: "Complete new roof installations using premium materials, built to last for decades.",
  },
  {
    icon: Wrench,
    title: "Roof Repairs",
    desc: "Fast, reliable repairs for leaks, broken tiles, and storm damage — any roof type.",
  },
  {
    icon: Layers,
    title: "Flat Roofing",
    desc: "Expert flat roof solutions including EPDM, GRP fibreglass, and felt systems.",
  },
  {
    icon: Droplets,
    title: "Guttering & Fascias",
    desc: "Full guttering, fascia, and soffit replacement to protect your property from water damage.",
  },
  {
    icon: Zap,
    title: "Emergency Roofing",
    desc: "24/7 emergency response for urgent roof issues — we'll be there when you need us most.",
  },
  {
    icon: Eye,
    title: "Roof Inspections",
    desc: "Detailed roof health assessments with written reports and honest recommendations.",
  },
];

const WHY_US = [
  { icon: "⭐", title: "5-Star Rated", sub: "84 reviews" },
  { icon: "🔧", title: "Experienced Experts", sub: "20+ years" },
  { icon: "💷", title: "Affordable Pricing", sub: "No hidden fees" },
  { icon: "⚡", title: "Fast Response", sub: "Same day available" },
  { icon: "🛡️", title: "Fully Insured", sub: "Public liability" },
  { icon: "📍", title: "London-Based", sub: "Local team" },
];

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/hero-roof.dim_1600x900.jpg",
    alt: "Roof installation London",
    badge: null,
  },
  {
    src: "/assets/generated/gallery-roofing.dim_1200x800.jpg",
    alt: "Roofing projects gallery",
    badge: null,
  },
  {
    src: "/assets/generated/before-after-roof.dim_800x500.jpg",
    alt: "Before and after roof repair",
    badge: "Before & After",
  },
  {
    src: "/assets/generated/flat-roof.dim_800x500.jpg",
    alt: "Flat roof installation",
    badge: null,
  },
  {
    src: "/assets/generated/guttering.dim_800x500.jpg",
    alt: "Guttering and fascias",
    badge: null,
  },
];

const TESTIMONIALS = [
  {
    name: "Sarah T.",
    location: "Northolt",
    quote:
      "Amazing service, fast and professional. Highly recommend! They fixed our roof in one day and left everything spotless.",
    initials: "ST",
  },
  {
    name: "James M.",
    location: "Ealing",
    quote:
      "Fixed our leaking roof same day. Brilliant team! Couldn't believe how quickly they responded and sorted everything.",
    initials: "JM",
  },
  {
    name: "Priya K.",
    location: "Harrow",
    quote:
      "Very professional, great price, clean work. Would use again. They explained everything clearly before starting.",
    initials: "PK",
  },
  {
    name: "David R.",
    location: "Wembley",
    quote:
      "Quick response to our emergency. Saved our ceiling! Arrived within 2 hours and had it watertight the same evening.",
    initials: "DR",
  },
  {
    name: "Maria S.",
    location: "Southall",
    quote:
      "Best roofers in London, hands down. Top quality finish. The new roof looks incredible and the price was very fair.",
    initials: "MS",
  },
];

const STARS = [1, 2, 3, 4, 5];

function useFadeInUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function FadeSection({
  children,
  className = "",
}: { children: React.ReactNode; className?: string }) {
  const ref = useFadeInUp();
  return (
    <div ref={ref} className={`fade-in-up ${className}`}>
      {children}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div
          className={`glass rounded-full px-6 py-3 flex items-center justify-between transition-all duration-300 ${scrolled ? "shadow-lg" : ""}`}
        >
          <a
            href="#home"
            className="flex items-center gap-3 no-underline"
            data-ocid="nav.link"
          >
            <div className="w-9 h-9 rounded-lg btn-red flex items-center justify-center flex-shrink-0">
              <span className="text-white font-black text-sm">RSL</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-sm leading-tight">
                ROOFING SPECIALIST
              </div>
              <div className="text-muted-foreground text-xs leading-tight">
                LONDON LTD
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className={`text-sm font-medium transition-colors duration-200 no-underline ${activeSection === link.href.replace("#", "") ? "text-[#D08A2B]" : "text-muted-foreground hover:text-white"}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden md:block">
              <button
                type="button"
                className="btn-red text-white font-semibold text-sm px-5 py-2 rounded-full"
                data-ocid="nav.primary_button"
              >
                GET FREE QUOTE
              </button>
            </a>
            <button
              type="button"
              className="lg:hidden text-white p-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass rounded-2xl mt-2 p-4 lg:hidden"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  className="block py-2 text-sm font-medium text-muted-foreground hover:text-white transition-colors no-underline"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href="#contact" className="block mt-3">
                <button
                  type="button"
                  className="btn-red text-white font-semibold text-sm px-5 py-2 rounded-full w-full"
                  data-ocid="nav.primary_button"
                  onClick={() => setMenuOpen(false)}
                >
                  GET FREE QUOTE
                </button>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-roof.dim_1600x900.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

      <div className="relative z-10 container mx-auto px-4 max-w-7xl pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6"
          >
            {STARS.map((n) => (
              <Star
                key={n}
                size={14}
                className="text-[#D08A2B] fill-[#D08A2B]"
              />
            ))}
            <span className="text-white font-semibold text-sm">5.0 Rating</span>
            <span className="text-muted-foreground text-sm">· 84 Reviews</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
          >
            Expert Roofing
            <br />
            <span className="text-gradient-red">Services in London</span>
            <br />
            You Can Trust
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-lg text-muted-foreground mb-8 max-w-xl"
          >
            Reliable, affordable &amp; 5-star rated roofing specialists serving
            London and surrounding areas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#contact">
              <button
                type="button"
                className="btn-red text-white font-bold px-8 py-4 rounded-full text-base"
                data-ocid="hero.primary_button"
              >
                Get Free Quote
              </button>
            </a>
            <a href="tel:+442036332135">
              <button
                type="button"
                className="flex items-center gap-2 border-2 border-[#D08A2B] text-[#D08A2B] hover:bg-[#D08A2B] hover:text-black font-bold px-8 py-4 rounded-full text-base transition-all duration-300"
                data-ocid="hero.secondary_button"
              >
                <Phone size={18} />
                Call Now
              </button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <FadeSection>
          <div className="text-center mb-16">
            <p className="text-[#D08A2B] font-semibold uppercase tracking-widest text-sm mb-3">
              What We Do
            </p>
            <h2 className="section-heading">Our Roofing Services</h2>
            <div className="w-16 h-1 btn-red mx-auto mt-4 rounded-full" />
          </div>
        </FadeSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <FadeSection key={service.title}>
              <div
                className="card-glow bg-card border border-border rounded-2xl p-8 transition-all duration-300 group cursor-default"
                data-ocid={`services.item.${i + 1}`}
              >
                <div className="w-14 h-14 rounded-xl bg-[#D08A2B]/10 border border-[#D08A2B]/30 flex items-center justify-center mb-5 group-hover:bg-[#D08A2B]/20 transition-colors duration-300">
                  <service.icon size={26} className="text-[#D08A2B]" />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.desc}
                </p>
                <a
                  href="#contact"
                  className="text-[#D08A2B] text-sm font-semibold hover:text-white transition-colors no-underline"
                  data-ocid={`services.link.${i + 1}`}
                >
                  Learn More →
                </a>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section
      id="why-us"
      className="py-24"
      style={{
        background:
          "linear-gradient(135deg, #0B0C0E 0%, #14161A 50%, #0B0C0E 100%)",
      }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <FadeSection>
          <div className="text-center mb-16">
            <p className="text-[#D08A2B] font-semibold uppercase tracking-widest text-sm mb-3">
              Our Promise
            </p>
            <h2 className="section-heading">Why Choose Us</h2>
            <div className="w-16 h-1 btn-red mx-auto mt-4 rounded-full" />
          </div>
        </FadeSection>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {WHY_US.map((item, i) => (
            <FadeSection key={item.title}>
              <div
                className="glass rounded-2xl p-6 text-center hover:border-[#D08A2B]/30 transition-all duration-300"
                data-ocid={`whyus.item.${i + 1}`}
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-white font-bold text-base mb-1">
                  {item.title}
                </div>
                <div className="text-muted-foreground text-sm">{item.sub}</div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <FadeSection>
          <div className="text-center mb-16">
            <p className="text-[#D08A2B] font-semibold uppercase tracking-widest text-sm mb-3">
              Our Work
            </p>
            <h2 className="section-heading">Work Showcase</h2>
            <div className="w-16 h-1 btn-red mx-auto mt-4 rounded-full" />
          </div>
        </FadeSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <FadeSection key={img.src}>
              <div
                className={`relative overflow-hidden rounded-2xl group cursor-pointer ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                data-ocid={`gallery.item.${i + 1}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300" />
                {img.badge && (
                  <span className="absolute top-3 left-3 btn-red text-white text-xs font-bold px-3 py-1 rounded-full">
                    {img.badge}
                  </span>
                )}
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const prev = () =>
    setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  return (
    <section
      id="testimonials"
      className="py-24"
      style={{
        background: "linear-gradient(180deg, #0B0C0E 0%, #14161A 100%)",
      }}
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <FadeSection>
          <div className="text-center mb-16">
            <p className="text-[#D08A2B] font-semibold uppercase tracking-widest text-sm mb-3">
              Happy Customers
            </p>
            <h2 className="section-heading">What Our Clients Say</h2>
            <div className="w-16 h-1 btn-red mx-auto mt-4 rounded-full" />
          </div>
        </FadeSection>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-3xl p-8 md:p-12 text-center"
              data-ocid="testimonials.card"
            >
              <div className="flex justify-center gap-1 mb-6">
                {STARS.map((n) => (
                  <Star
                    key={n}
                    size={20}
                    className="text-[#D08A2B] fill-[#D08A2B]"
                  />
                ))}
              </div>
              <blockquote className="text-white text-lg md:text-xl font-medium leading-relaxed mb-8 italic">
                &ldquo;{TESTIMONIALS[current].quote}&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full btn-red flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {TESTIMONIALS[current].initials}
                  </span>
                </div>
                <div className="text-left">
                  <div className="text-white font-bold">
                    {TESTIMONIALS[current].name}
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {TESTIMONIALS[current].location}, London
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={prev}
              className="w-10 h-10 glass rounded-full flex items-center justify-center hover:border-[#D08A2B]/50 transition-colors"
              data-ocid="testimonials.pagination_prev"
            >
              <ChevronLeft size={18} className="text-white" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  type="button"
                  key={t.name}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-[#B01818]" : "bg-border"}`}
                  data-ocid="testimonials.toggle"
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="w-10 h-10 glass rounded-full flex items-center justify-center hover:border-[#D08A2B]/50 transition-colors"
              data-ocid="testimonials.pagination_next"
            >
              <ChevronRight size={18} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTABand() {
  return (
    <section
      className="py-20"
      style={{
        background:
          "linear-gradient(135deg, #8B0000 0%, #B01818 50%, #8B0000 100%)",
      }}
    >
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <FadeSection>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            Need Roofing Help?
            <br />
            <span className="text-white/80">We&apos;re Just One Call Away</span>
          </h2>
          <p className="text-white/70 text-lg mb-10">
            Available Mon–Sat, 8am–8pm. Emergency call-outs available.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+442036332135">
              <button
                type="button"
                className="flex items-center gap-3 bg-white text-[#B01818] font-black px-8 py-4 rounded-full text-lg hover:bg-white/90 transition-all duration-300 hover:-translate-y-0.5"
                data-ocid="cta.primary_button"
              >
                <Phone size={20} />
                Call +44 20 3633 2135
              </button>
            </a>
            <a href="#contact">
              <button
                type="button"
                className="border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/10 transition-all duration-300"
                data-ocid="cta.secondary_button"
              >
                Request Free Quote
              </button>
            </a>
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

function Contact() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      if (actor) {
        await actor.submitEnquiry(
          form.name,
          form.phone,
          form.service,
          form.message,
        );
      }
      setSubmitted(true);
      toast.success("Enquiry sent! We'll contact you shortly.");
      setForm({ name: "", phone: "", service: "", message: "" });
    } catch {
      toast.error("Failed to send enquiry. Please try calling us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <FadeSection>
          <div className="text-center mb-16">
            <p className="text-[#D08A2B] font-semibold uppercase tracking-widest text-sm mb-3">
              Get In Touch
            </p>
            <h2 className="section-heading">Contact Us</h2>
            <div className="w-16 h-1 btn-red mx-auto mt-4 rounded-full" />
          </div>
        </FadeSection>

        <div className="grid lg:grid-cols-2 gap-10">
          <FadeSection>
            <div className="bg-card border border-border rounded-3xl p-8">
              <h3 className="text-white font-bold text-xl mb-6">
                Request a Free Quote
              </h3>
              {submitted ? (
                <div
                  className="text-center py-12"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle
                    size={48}
                    className="text-green-500 mx-auto mb-4"
                  />
                  <h4 className="text-white font-bold text-xl mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-muted-foreground">
                    We'll get back to you within 2 hours.
                  </p>
                  <button
                    type="button"
                    className="mt-6 text-[#D08A2B] text-sm font-semibold"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label
                      htmlFor="name"
                      className="text-muted-foreground text-sm mb-1 block"
                    >
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="bg-secondary border-border text-white placeholder:text-muted-foreground"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="phone"
                      className="text-muted-foreground text-sm mb-1 block"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+44 ..."
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      className="bg-secondary border-border text-white placeholder:text-muted-foreground"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="service"
                      className="text-muted-foreground text-sm mb-1 block"
                    >
                      Service Required
                    </Label>
                    <Select
                      value={form.service}
                      onValueChange={(v) =>
                        setForm((f) => ({ ...f, service: v }))
                      }
                    >
                      <SelectTrigger
                        id="service"
                        className="bg-secondary border-border text-white"
                        data-ocid="contact.select"
                      >
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="New Roof Installation">
                          New Roof Installation
                        </SelectItem>
                        <SelectItem value="Roof Repairs">
                          Roof Repairs
                        </SelectItem>
                        <SelectItem value="Flat Roofing">
                          Flat Roofing
                        </SelectItem>
                        <SelectItem value="Guttering & Fascias">
                          Guttering &amp; Fascias
                        </SelectItem>
                        <SelectItem value="Emergency Roofing">
                          Emergency Roofing
                        </SelectItem>
                        <SelectItem value="Roof Inspections">
                          Roof Inspections
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label
                      htmlFor="message"
                      className="text-muted-foreground text-sm mb-1 block"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your roofing needs..."
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      className="bg-secondary border-border text-white placeholder:text-muted-foreground min-h-[120px]"
                      data-ocid="contact.textarea"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-red text-white font-bold w-full py-3 rounded-full text-base border-0 h-auto"
                    data-ocid="contact.submit_button"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Send Enquiry"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </FadeSection>

          <FadeSection>
            <div className="space-y-6">
              <div className="rounded-3xl overflow-hidden border border-border h-64 lg:h-80">
                <iframe
                  title="RSL Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2480.123!2d-0.37!3d51.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760e6a3b1f1111%3A0x1234567890abcdef!2s117%20Hazelmere%20Walk%2C%20Northolt%20UB5%206UR!5e0!3m2!1sen!2suk!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: "invert(90%) hue-rotate(180deg)",
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="bg-card border border-border rounded-3xl p-6 space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin
                    size={20}
                    className="text-[#D08A2B] mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <div className="text-white font-semibold text-sm">
                      Address
                    </div>
                    <div className="text-muted-foreground text-sm">
                      117 Hazelmere Walk, Northolt UB5 6UR, United Kingdom
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone
                    size={20}
                    className="text-[#D08A2B] mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <div className="text-white font-semibold text-sm">
                      Phone
                    </div>
                    <a
                      href="tel:+442036332135"
                      className="text-muted-foreground text-sm hover:text-[#D08A2B] transition-colors no-underline"
                    >
                      +44 20 3633 2135
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock
                    size={20}
                    className="text-[#D08A2B] mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <div className="text-white font-semibold text-sm">
                      Working Hours
                    </div>
                    <div className="text-muted-foreground text-sm">
                      Mon–Sat: 8:00am – 8:00pm
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Globe
                    size={20}
                    className="text-[#D08A2B] mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <div className="text-white font-semibold text-sm">
                      Website
                    </div>
                    <a
                      href="https://roofingspecialistlondon.co.uk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground text-sm hover:text-[#D08A2B] transition-colors no-underline"
                    >
                      roofingspecialistlondon.co.uk
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeSection>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0B0C0E] border-t border-border">
      <div className="container mx-auto px-4 max-w-7xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg btn-red flex items-center justify-center">
                <span className="text-white font-black text-sm">RSL</span>
              </div>
              <div>
                <div className="text-white font-bold">ROOFING SPECIALIST</div>
                <div className="text-muted-foreground text-sm">LONDON LTD</div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed mb-6">
              London&apos;s trusted roofing specialists. Quality workmanship,
              honest pricing, and exceptional service since 2004.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass rounded-full flex items-center justify-center hover:border-[#D08A2B]/50 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} className="text-muted-foreground" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass rounded-full flex items-center justify-center hover:border-[#D08A2B]/50 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} className="text-muted-foreground" />
              </a>
              <a
                href="https://www.twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass rounded-full flex items-center justify-center hover:border-[#D08A2B]/50 transition-colors"
                aria-label="Twitter/X"
              >
                <Twitter size={16} className="text-muted-foreground" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-muted-foreground text-sm hover:text-[#D08A2B] transition-colors no-underline"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin
                  size={14}
                  className="text-[#D08A2B] mt-0.5 flex-shrink-0"
                />
                <span className="text-muted-foreground text-sm">
                  117 Hazelmere Walk, Northolt UB5 6UR
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-[#D08A2B] flex-shrink-0" />
                <a
                  href="tel:+442036332135"
                  className="text-muted-foreground text-sm hover:text-[#D08A2B] transition-colors no-underline"
                >
                  +44 20 3633 2135
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={14} className="text-[#D08A2B] flex-shrink-0" />
                <span className="text-muted-foreground text-sm">
                  Mon–Sat: 8am – 8pm
                </span>
              </li>
            </ul>
            <div className="mt-6 inline-flex items-center gap-2 glass rounded-full px-3 py-1.5">
              <span className="text-lg">🏳️‍🌈</span>
              <span className="text-xs text-muted-foreground font-medium">
                LGBTQ+ Friendly
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {year} Roofing Specialist London Ltd. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D08A2B] hover:text-white transition-colors no-underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
      <div className="sr-only" aria-hidden="true">
        Roofing Services in London | Best Roofing Contractor in Northolt |
        Emergency Roof Repairs London | Affordable Roofing UK | New Roof
        Installation London | Flat Roofing Specialists | Guttering and Fascias
        London
      </div>
    </footer>
  );
}

function FloatingCallButton() {
  return (
    <a
      href="tel:+442036332135"
      className="fixed bottom-6 right-6 z-50 md:hidden w-14 h-14 btn-red rounded-full flex items-center justify-center"
      aria-label="Call us"
      data-ocid="float.primary_button"
    >
      <Phone size={22} className="text-white" />
    </a>
  );
}

export default function App() {
  return (
    <>
      <Toaster position="top-right" theme="dark" />
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Gallery />
        <Testimonials />
        <CTABand />
        <Contact />
      </main>
      <Footer />
      <FloatingCallButton />
    </>
  );
}
