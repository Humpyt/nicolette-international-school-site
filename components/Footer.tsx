import React, { useCallback, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, ArrowRight } from 'lucide-react';

// Define types for social links
interface SocialLink {
  Icon: React.ComponentType<{ size?: number }>;
  url: string;
  label: string;
}

export const Footer: React.FC = React.memo(() => {
  const navigate = useNavigate();

  const handleNav = useCallback((page: string) => {
    navigate(page === 'home' ? '/' : `/${page}`);
    window.scrollTo(0, 0);
  }, [navigate]);

  // Memoized link data
  const academicsLinks = useMemo(() => [
    { label: 'Early Years (Ages 3–5)', key: 'program/early-years' },
    { label: 'Elementary (K5–Grade 5)', key: 'program/elementary' },
    { label: 'Middle School (Grades 6–8)', key: 'program/middle-school' },
    { label: 'High School (Grades 9–12)', key: 'program/high-school' },
    { label: 'Academic Overview', key: 'academics' }
  ], []);

  const schoolLinks = useMemo(() => [
    { label: 'About Acacia', key: 'about' },
    { label: 'Our Team', key: 'team' },
    { label: 'Admissions', key: 'admissions' },
    { label: 'FAQ', key: 'faq' },
    { label: 'Contact Us', key: 'contact' }
  ], []);

  const socialLinks: SocialLink[] = useMemo(() => [
    { Icon: Facebook, url: "https://www.facebook.com/share/1DmAJfgYw6/", label: "Facebook" },
    { Icon: Instagram, url: "https://www.instagram.com/acacia.international.school/", label: "Instagram" }
  ], []);

  return (
    <footer className="bg-educave-950 text-white relative overflow-hidden font-sans border-t border-white/5">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-educave-800/10 blur-[120px]"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-gold/5 blur-[100px]"></div>
      </div>

      {/* Top CTA Section */}
      <div className="relative z-10 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
                Ready to join the <span className="text-gold italic">Nicolette</span> family?
              </h2>
              <p className="text-gray-400 text-lg">
                We would love to meet your family. Book a campus tour and see our community in action.
              </p>
            </div>

            <div className="w-full lg:w-auto flex-shrink-0 flex flex-col sm:flex-row gap-3">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScQnyUCZgZYjwx6Way0OhHietAm731Oofe6q10ycnENYkG6sA/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gold text-educave-950 px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white transition-all flex items-center justify-center gap-2 group whitespace-nowrap"
              >
                Apply Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={() => handleNav('contact')}
                className="border border-white/20 text-white px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-educave-950 transition-all whitespace-nowrap"
              >
                Book a Tour
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Brand Info */}
          <div className="lg:col-span-5 pr-8">
            <Link
              to="/"
              className="flex items-center gap-3 mb-8 inline-flex"
            >
              <img
                src="https://ui-avatars.com/api/?name=N&background=43281C&color=F97316&size=128&bold=true"
                alt="Nicolette International School logo"
                className="w-14 h-14 object-contain bg-white rounded-full p-1"
              />
              <div>
                <h3 className="text-2xl font-serif font-bold tracking-tight leading-none">NICOLETTE</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mt-1">International School · Kampala</p>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md italic font-serif text-lg">
              Compassionate, curious, and well-rounded.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8 max-w-md text-sm">
              A Christian international school in Kampala, Uganda, offering a rigorous and balanced education from Early Years through High School. Accredited by ACSI and the Middle States Association.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-10 h-10 border border-white/10 flex items-center justify-center text-gray-500 hover:bg-white hover:text-black hover:border-white transition-all"
                >
                  <item.Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links 1 */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs border-b border-white/10 pb-4 inline-block">Academics</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {academicsLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNav(item.key)}
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-300 text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs border-b border-white/10 pb-4 inline-block">School</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {schoolLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => handleNav(item.key)}
                    className="hover:text-white transition-colors hover:translate-x-1 inline-block duration-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs border-b border-white/10 pb-4 inline-block">Get In Touch</h4>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-300 text-sm font-medium">Mpererwe, 500m off Namere Road</p>
                  <p className="text-gray-500 text-sm">Kampala, Uganda</p>
                </div>
              </div>
              <a href="tel:+256 393 248 905" className="flex items-center gap-4 group">
                <Phone className="text-gold shrink-0 group-hover:scale-110 transition-transform" size={20} />
                <p className="text-gray-300 text-sm group-hover:text-white transition-colors">+256 393 248 905</p>
              </a>
              <a href="mailto:info@nicoletteinternationalschool.com" className="flex items-center gap-4 group">
                <Mail className="text-gold shrink-0 group-hover:scale-110 transition-transform" size={20} />
                <p className="text-gray-300 text-sm group-hover:text-white transition-colors">info@acaciaschool.org</p>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/5 bg-educave-975 py-8 relative z-10">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Nicolette International School. All Rights Reserved.</p>
          <div className="flex gap-6 font-medium uppercase tracking-wider">
            <button onClick={() => handleNav('faq')} className="hover:text-white transition-colors">Privacy</button>
            <button onClick={() => handleNav('faq')} className="hover:text-white transition-colors">Terms</button>
            <button onClick={() => handleNav('faq')} className="hover:text-white transition-colors">Cookies</button>
          </div>
        </div>
      </div>

      {/* Giant Typography at Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03]">
        <h1 className="text-[15vw] font-black text-center whitespace-nowrap leading-[0.75] text-white">
          NICOLETTE INT'L.
        </h1>
      </div>
    </footer>
  );
});
