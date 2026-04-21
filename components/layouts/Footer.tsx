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
    { label: "Categories", href: "/categories" },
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
    { label: "Facebook", href: "#" },
    { label: "Twitter / X", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ];

  return (
    <footer className="w-full bg-white pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandLogo
              className="mb-6 w-36 sm:w-40 lg:w-44"
              imageClassName="drop-shadow-md"
            />
            <p className="text-sm leading-relaxed text-gray-600">
              Mining Discovery is your trusted source for in-depth mining news, executive
              profiles, company insights, and industry analysis — connecting the global
              mining community with the stories that matter.
            </p>
          </div>

          {/* Content */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="mb-2 h-1 w-8 bg-coral" />
              <h3 className="text-xl font-extrabold capitalize text-navy">Content</h3>
            </div>
            <ul className="space-y-3">
              {contentLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium capitalize text-gray-700 transition-colors hover:text-coral"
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
              <div className="mb-2 h-1 w-8 bg-coral" />
              <h3 className="text-xl font-extrabold capitalize text-navy">Profiles</h3>
            </div>
            <ul className="space-y-3">
              {profileLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium capitalize text-gray-700 transition-colors hover:text-coral"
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
              <div className="mb-2 h-1 w-8 bg-coral" />
              <h3 className="text-xl font-extrabold capitalize text-navy">Company</h3>
            </div>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium capitalize text-gray-700 transition-colors hover:text-coral"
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
              <div className="mb-2 h-1 w-8 bg-coral" />
              <h3 className="text-xl font-extrabold capitalize text-navy">Follow Us</h3>
            </div>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-medium capitalize text-gray-700 transition-colors hover:text-coral"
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
            <Link href="#" className="transition-colors hover:text-coral">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="hidden size-1 rounded-full bg-gray-400 sm:block" />
            <Link href="#" className="transition-colors hover:text-coral">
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
