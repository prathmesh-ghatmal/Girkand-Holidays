import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { footerSections, contactInfo, socialLinks } from '@/lib/data';

const iconMap: Record<string, React.ReactNode> = {
  Facebook: <Facebook className="h-5 w-5" />,
  Instagram: <Instagram className="h-5 w-5" />,
  Twitter: <Twitter className="h-5 w-5" />,
  Youtube: <Youtube className="h-5 w-5" />,
  Linkedin: <Linkedin className="h-5 w-5" />,
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-primary-foreground">G</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-background">Girikand</span>
                <span className="text-xs text-background/70">Travels & Holidays</span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/80">
              Creating unforgettable travel experiences since 2008. We specialize in curated tours that combine comfort, adventure, and authentic local experiences.
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 text-background transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label={social.platform}
                >
                  {iconMap[social.icon]}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-background">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-background/70 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-12 grid gap-8 border-t border-background/10 pt-12 md:grid-cols-3">
          {contactInfo.map((info) => (
            <div key={info.city} className="flex flex-col gap-2">
              <h4 className="font-semibold text-background">{info.city}</h4>
              <div className="flex items-start gap-2 text-sm text-background/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{info.address}</span>
              </div>
              <a
                href={`tel:${info.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-2 text-sm text-background/70 transition-colors hover:text-primary"
              >
                <Phone className="h-4 w-4" />
                <span>{info.phone}</span>
              </a>
              <a
                href={`mailto:${info.email}`}
                className="flex items-center gap-2 text-sm text-background/70 transition-colors hover:text-primary"
              >
                <Mail className="h-4 w-4" />
                <span>{info.email}</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10 bg-background/5">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row">
          <p className="text-sm text-background/60">
            © {currentYear} Girikand Travels & Holidays. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Visa.svg/200px-Visa.svg.png" alt="Visa" className="h-6 opacity-60" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png" alt="Mastercard" className="h-6 opacity-60" />
            <span className="text-xs text-background/50">IATA Certified | TAAI Member</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
