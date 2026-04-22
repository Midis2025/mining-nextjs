import Link from "next/link";
import BrandLogo from "./BrandLogo";
import Container from "../ui/Container";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const contentLinks = [
    { label: "Services", href: "/services" },
    { label: "Submit News", href: "/submit-news" },
    { label: "Newsletter", href: "/newsletter" },
    { label: "Magazine", href: "/magazine" },
    { label: "News", href: "/news" },
  ];

  const profileLinks = [
    { label: "CEO Profiles", href: "/ceo-profiles" },
    { label: "Company Profiles", href: "/company-profiles" },
  ];

  const companyLinks = [
    { label: "About Us", href: "/about-us" },
    { label: "Management", href: "/management" },
    { label: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { label: "Facebook", href: "https://www.facebook.com/share/17woBUaJqG/?mibextid=wwXIfr" },
    { label: "Twitter / X", href: "https://x.com/MiningDiscovery?s=20" },
    { label: "Instagram", href: "https://www.instagram.com/miningdiscovery?igsh=cGp6ZzdtNWJlbHUw" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/miningdiscovery/" },
    { label: "YouTube", href: "https://www.youtube.com/@miningdiscovery" },
    { label: "Substack", href: "https://miningdiscovery.substack.com/?utm_source=global-search" },
  ];

  return (
    <footer className="w-full bg-white pt-16 pb-8">
      <Container>
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandLogo className="mb-6 w-36 sm:w-40 lg:w-44" imageClassName="drop-shadow-md" />
            <p className="text-sm leading-relaxed text-gray-600">
              Mining Discovery is your trusted source for in-depth mining news, executive profiles,
              company insights, and industry analysis — connecting the global mining community with
              the stories that matter.
            </p>
          </div>

          {/* Content */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="bg-coral mb-2 h-1 w-8" />
              <h3 className="text-navy text-xl font-extrabold capitalize">Content</h3>
            </div>
            <ul className="space-y-3">
              {contentLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-coral text-sm font-medium text-gray-700 capitalize transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="bg-coral mb-2 h-1 w-8" />
              <h3 className="text-navy text-xl font-extrabold capitalize">Profiles</h3>
            </div>
            <ul className="space-y-3">
              {profileLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-coral text-sm font-medium text-gray-700 capitalize transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div id="contact" className="lg:col-span-2">
            <div className="mb-6">
              <div className="bg-coral mb-2 h-1 w-8" />
              <h3 className="text-navy text-xl font-extrabold capitalize">Company</h3>
            </div>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-coral text-sm font-medium text-gray-700 capitalize transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="bg-coral mb-2 h-1 w-8" />
              <h3 className="text-navy text-xl font-extrabold capitalize">Follow Us</h3>
            </div>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-coral text-sm font-medium text-gray-700 capitalize transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 sm:flex-row">
          <div className="flex items-center gap-3 text-sm text-gray-700">
            <Link href="#" className="hover:text-coral transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="hidden size-1 rounded-full bg-gray-400 sm:block" />
            <Link href="#" className="hover:text-coral transition-colors">
              Terms of Use
            </Link>
          </div>
          <p className="text-sm text-gray-700">
            © {currentYear} Mining Discovery. All Rights Reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
