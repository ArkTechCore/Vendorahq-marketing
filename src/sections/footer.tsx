
"use client";

import Link from "next/link";
import Logo from "@/components/logo";
import { socialLinks } from "@/lib/social-links";

import {
  Monitor,
  Touchpad,
  Gift,
  ArrowUpRight,
  Instagram,
  Linkedin,
  MessageCircle,
} from "lucide-react";

const productLinks = [
  {
    label: "SyncoraPOS",
    href: "/products/pos",
    icon: Monitor,
  },
  {
    label: "SyncoraKiosk",
    href: "/products/kiosk",
    icon: Touchpad,
  },
  {
    label: "SyncoraLoyalty",
    href: "/products/loyalty",
    icon: Gift,
  },
];

const companyLinks = [
  {
    label: "Why Syncora",
    href: "/#why-syncora",
  },
  {
    label: "Pricing",
    href: "/#pricing",
  },
  {
    label: "FAQ",
    href: "/#faq",
  },
  {
    label: "Contact",
    href: "/#contact",
  },
];

const socialItems = [
  {
    label: "Instagram",
    href: socialLinks.instagram,
    icon: Instagram,
    hoverClass:
      "hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white",
  },
  {
    label: "LinkedIn",
    href: socialLinks.linkedin,
    icon: Linkedin,
    hoverClass:
      "hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white",
  },
  {
    label: "WhatsApp",
    href: socialLinks.whatsapp,
    icon: MessageCircle,
    hoverClass:
      "hover:border-[#128C7E] hover:bg-[#128C7E] hover:text-white",
  },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-border py-10 text-sm md:py-16">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        <div className="space-y-4">
          <Logo />

          <p className="max-w-xs leading-relaxed text-[#707070]">
            Building modern retail technology through
            point-of-sale, self-service, and customer
            engagement solutions.
          </p>

          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#707070]">
              Connect with Syncora
            </h3>

            <div className="flex items-center gap-3">
              {socialItems.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Syncora on ${social.label}`}
                    title={social.label}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white text-[#707070] transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 ${social.hoverClass}`}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="font-semibold text-black">
            Products
          </h3>

          <div className="flex flex-col gap-4">
            {productLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-2 text-[#707070] transition-colors hover:text-black"
                >
                  <Icon size={17} />
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="font-semibold text-black">
            Company
          </h3>

          <div className="flex flex-col gap-4">
            {companyLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-1 text-[#707070] transition-colors hover:text-black"
              >
                {link.label}
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col justify-between gap-4 border-t border-border pt-6 text-xs text-[#707070] sm:flex-row">
        <p>
          {"\u00A9"} {new Date().getFullYear()} Syncora.
          All rights reserved.
        </p>

        <p>
          SyncoraPOS {"\u00B7"} SyncoraKiosk {"\u00B7"} SyncoraLoyalty
        </p>
      </div>
    </footer>
  );
}
