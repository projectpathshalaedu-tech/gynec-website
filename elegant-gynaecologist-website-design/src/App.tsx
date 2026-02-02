import { useState, useEffect, useRef } from "react";
import { cn } from "./utils/cn";

// Icons as simple SVG components
const Icons = {
  Menu: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  ),
  Close: () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  Heart: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Phone: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  Location: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-0l-4.244-42.827 .243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Star: () => (
    <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  ),
};

// Animation hook
const useAnimation = (delay: number) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return { ref, isVisible };
};

// Animated section component
const AnimatedSection = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const { ref, isVisible } = useAnimation(delay);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-1000 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16",
        className
      )}
    >
      {children}
    </div>
  );
};

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 via-pink-500 to-purple-500 flex items-center justify-center shadow-lg shadow-pink-200">
              <Icons.Heart />
            </div>
            <div>
              <p className="text-xs text-rose-500 font-medium tracking-wider uppercase">Dr. Sarah Mitchell</p>
              <p className="text-sm text-gray-700 font-semibold">Gynecologist</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-rose-500 transition-all duration-300 font-medium relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <a
              href="#appointment"
              className="px-6 py-2.5 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-medium shadow-lg shadow-pink-300 hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <Icons.Close /> : <Icons.Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 bg-white rounded-2xl shadow-lg p-4 animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-3 text-gray-600 hover:text-rose-500 transition-colors font-medium border-b border-gray-100 last:border-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#appointment"
              className="block mt-4 text-center px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Book Appointment
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-purple-50 to-pink-100" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <AnimatedSection>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-gray-600 font-medium">Accepting New Patients</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                Compassionate Care for{" "}
                <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                  Every Stage
                </span>{" "}
                of Life
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                Providing personalized, evidence-based gynecological care with warmth and expertise.
                Your health and comfort are my top priorities.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="#appointment"
                  className="px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-full font-medium shadow-lg shadow-pink-300 hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
                >
                  <Icons.Calendar />
                  Schedule Visit
                </a>
                <a
                  href="#services"
                  className="px-8 py-4 bg-white text-gray-700 rounded-full font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-200 flex items-center gap-2"
                >
                  Explore Services
                  <Icons.ArrowRight />
                </a>
              </div>

              {/* Stats */}
              <div className="flex gap-8 pt-8 border-t border-gray-200/50">
                <div>
                  <p className="text-3xl font-bold text-rose-500">15+</p>
                  <p className="text-sm text-gray-500">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-rose-500">5,000+</p>
                  <p className="text-sm text-gray-500">Happy Patients</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-rose-500">4.9★</p>
                  <p className="text-sm text-gray-500">Rating</p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Image */}
          <AnimatedSection delay={200}>
            <div className="relative">
              <div className="w-full h-[500px] bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 rounded-[2rem] overflow-hidden shadow-2xl shadow-pink-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="w-40 h-40 mx-auto bg-gradient-to-br from-rose-400 via-pink-500 to-purple-500 rounded-full shadow-xl flex items-center justify-center">
                      <svg className="w-20 h-20 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-700">Dr. Sarah Mitchell</p>
                      <p className="text-rose-500 font-medium">MD, FACOG</p>
                      <p className="text-sm text-gray-500 mt-1">Board Certified Gynecologist</p>
                    </div>
                  </div>
                </div>
                {/* Floating cards */}
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Icons.Check />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Insurance</p>
                      <p className="text-sm font-semibold text-gray-700">Accepted</p>
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg animate-float animation-delay-2000">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Icons.Clock />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Hours</p>
                      <p className="text-sm font-semibold text-gray-700">Mon-Fri: 9AM-6PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

// About Section
const About = () => {
  const features = [
    { title: "Board Certified", desc: "FACOG certified with extensive training", icon: "🎓" },
    { title: "Personalized Care", desc: "Treatment plans tailored to your needs", icon: "💝" },
    { title: "Modern Technology", desc: "Latest diagnostic and treatment options", icon: "🔬" },
    { title: "Comfortable Setting", desc: "Warm, welcoming environment", icon: "🌸" },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div className="relative">
              <div className="w-full h-[450px] bg-gradient-to-br from-rose-50 via-purple-50 to-pink-100 rounded-[2rem] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-rose-400 to-purple-500 rounded-full shadow-xl mb-6 flex items-center justify-center">
                      <span className="text-5xl">👩‍⚕️</span>
                    </div>
                    <p className="text-gray-600 italic max-w-sm">
                      "My mission is to empower women with knowledge and provide exceptional care that makes a real difference in their lives."
                    </p>
                    <p className="text-rose-500 font-semibold mt-4">— Dr. Sarah Mitchell</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-white text-4xl font-bold">15+</span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100 rounded-full">
                <span className="text-rose-500 text-sm font-medium">About Dr. Mitchell</span>
              </div>

              <h2 className="text-4xl font-bold text-gray-800">
                Dedicated to Women&apos;s{" "}
                <span className="text-rose-500">Health & Wellness</span>
              </h2>

              <p className="text-gray-600 leading-relaxed">
                With over 15 years of experience in obstetrics and gynecology, I&apos;ve had the privilege of
                helping thousands of women navigate their health journeys. From routine checkups to complex
                conditions, I believe every woman deserves compassionate, evidence-based care.
              </p>

              <p className="text-gray-600 leading-relaxed">
                My approach combines cutting-edge medical expertise with a warm, understanding presence.
                I take time to listen, explain, and work together with my patients to make the best decisions
                for their health.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="p-4 bg-gradient-to-br from-rose-50 to-purple-50 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    <span className="text-2xl">{feature.icon}</span>
                    <p className="font-semibold text-gray-700 mt-2">{feature.title}</p>
                    <p className="text-sm text-gray-500">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  const services = [
    {
      title: "Annual Well-Woman Exams",
      desc: "Comprehensive health screenings and preventive care tailored to your needs.",
      icon: "🩺",
      color: "from-rose-400 to-pink-500",
    },
    {
      title: "Prenatal Care",
      desc: "Complete pregnancy support from conception to delivery with personalized attention.",
      icon: "🤰",
      color: "from-purple-400 to-indigo-500",
    },
    {
      title: "Gynecologic Surgery",
      desc: " minimally invasive procedures including laparoscopic and robotic surgery.",
      icon: "🏥",
      color: "from-blue-400 to-cyan-500",
    },
    {
      title: "Fertility Consultation",
      desc: "Comprehensive evaluation and treatment options for couples trying to conceive.",
      icon: "👶",
      color: "from-green-400 to-emerald-500",
    },
    {
      title: "Menopause Management",
      desc: "Hormone therapy and natural solutions for menopausal symptoms.",
      icon: "🌺",
      color: "from-orange-400 to-amber-500",
    },
    {
      title: "Adolescent Gynecology",
      desc: "Gentle, confidential care for young women beginning their health journey.",
      icon: "🌸",
      color: "from-pink-400 to-rose-500",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-rose-50 via-purple-50 to-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-4">
              <span className="text-purple-500 text-sm font-medium">Our Services</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Comprehensive{" "}
              <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Women&apos;s Care
              </span>
            </h2>
            <p className="text-gray-600">
              From routine checkups to specialized treatments, we offer a full spectrum of
              gynecological services designed to support your health at every stage.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 100}>
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden relative">
                <div className={cn("absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-20 rounded-bl-full transition-transform duration-500 group-hover:scale-150", service.color)} />
                
                <div className={cn("w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center text-3xl mb-6 shadow-lg", service.color)}>
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-rose-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                
                <div className="mt-6 flex items-center text-rose-500 font-medium group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <Icons.ArrowRight />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    {
      name: "Jennifer Martinez",
      role: "Patient since 2020",
      content: "Dr. Mitchell made my first gynecologist visit so comfortable. She explained everything and answered all my questions patiently. Highly recommend!",
      rating: 5,
      color: "from-rose-400 to-pink-500",
    },
    {
      name: "Amanda Chen",
      role: "New Mom",
      content: "The prenatal care I received was exceptional. Dr. Mitchell was there for me every step of the way. My delivery went smoothly thanks to her guidance.",
      rating: 5,
      color: "from-purple-400 to-indigo-500",
    },
    {
      name: "Rachel Thompson",
      role: "Long-term Patient",
      content: "After years of dealing with PCOS, I finally found a doctor who truly understands. Dr. Mitchell's treatment plan changed my life.",
      rating: 5,
      color: "from-blue-400 to-cyan-500",
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 rounded-full mb-4">
              <span className="text-pink-500 text-sm font-medium">Testimonials</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              What Our{" "}
              <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Patients Say
              </span>
            </h2>
            <p className="text-gray-600">
              Don&apos;t just take our word for it. Here&apos;s what some of our patients have to say
              about their experience with us.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.name} delay={index * 150}>
              <div className="bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Icons.Star key={i} />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed italic mb-6">&quot;{testimonial.content}&quot;</p>
                <div className="flex items-center gap-4">
                  <div className={cn("w-12 h-12 rounded-full bg-gradient-to-br flex items-center justify-center text-white font-bold", testimonial.color)}>
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// Appointment Form Section
const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    "Annual Well-Woman Exam",
    "Prenatal Care Consultation",
    "Fertility Consultation",
    "Menopause Management",
    "Gynecologic Surgery Consultation",
    "Adolescent Gynecology",
    "Other",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", phone: "", date: "", service: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="appointment" className="py-24 bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full mb-4">
                <span className="text-sm font-medium">Book Your Visit</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Ready to Schedule Your Appointment?
              </h2>
              <p className="text-white/90 text-lg leading-relaxed mb-8">
                Taking the first step towards better health is easy. Fill out our form and we&apos;ll
                get back to you within 24 hours to confirm your appointment.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Icons.Phone />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Call Us</p>
                    <p className="font-semibold">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Icons.Location />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Visit Us</p>
                    <p className="font-semibold">123 Medical Center Drive, Suite 200</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Icons.Clock />
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Office Hours</p>
                    <p className="font-semibold">Mon-Fri: 9AM-6PM | Sat: 9AM-1PM</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <Icons.Check />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Appointment Requested!</h3>
                  <p className="text-gray-600">
                    Thank you for booking with us. We&apos;ll contact you within 24 hours to confirm your appointment.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-rose-500 font-medium hover:text-rose-600"
                  >
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Request an Appointment</h3>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Preferred Date</label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Service Type</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Additional Notes (Optional)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all resize-none"
                      placeholder="Any specific concerns or information we should know..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Icons.Calendar />
                        Request Appointment
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

// Contact/Footer Section
const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 via-pink-500 to-purple-500 flex items-center justify-center">
                <Icons.Heart />
              </div>
              <div>
                <p className="text-xs text-rose-400 font-medium tracking-wider uppercase">Dr. Sarah Mitchell</p>
                <p className="text-sm font-semibold">Gynecologist</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing compassionate, expert gynecological care for women of all ages.
              Your health and comfort are our top priorities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Testimonials", "Appointment"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-rose-400 transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              {["Well-Woman Exams", "Prenatal Care", "Fertility Consultation", "Menopause Management", "Gynecologic Surgery"].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 hover:text-rose-400 transition-colors text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icons.Location />
                </div>
                <span className="text-gray-400 text-sm">123 Medical Center Drive<br />Suite 200, City, State 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icons.Phone />
                </div>
                <span className="text-gray-400 text-sm">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icons.Calendar />
                </div>
                <span className="text-gray-400 text-sm">Mon-Fri: 9AM-6PM<br />Sat: 9AM-1PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 Dr. Sarah Mitchell. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-rose-400 transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-rose-400 transition-colors text-sm">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-rose-400 transition-colors text-sm">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export function App() {
  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
      
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <AppointmentForm />
      <Footer />
    </div>
  );
}
