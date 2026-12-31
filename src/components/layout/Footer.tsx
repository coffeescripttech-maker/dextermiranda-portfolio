import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { footerNavigation } from "@/data/navigation";
import { site } from "@/data/site";
import { BackToTop } from "./BackToTop";

const icons = { github: GithubIcon, linkedin: LinkedinIcon, mail: Mail, twitter: Mail } as const;

export function Footer() {
  const verifiedSocials = site.socials.filter(
    (social): social is typeof social & { href: string } => Boolean(social.href),
  );

  return (
    <footer className="bg-surface-dark text-on-dark">
      <div className="container-ed py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-3xl leading-none tracking-tight">{site.name}</p>
            <p className="mt-4 max-w-[28ch] text-sm text-on-dark-muted">{site.roleLabel}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <ul className="flex flex-col gap-2.5">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            {verifiedSocials.length > 0 ? (
              <ul className="flex flex-col gap-2.5">
                {verifiedSocials.map((social) => {
                  const Icon = icons[social.icon];
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-on-dark-muted transition-colors hover:text-on-dark"
                      >
                        <Icon size={16} />
                        {social.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-label text-on-dark-muted">Social links pending</p>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-rule-dark pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-label text-on-dark-muted">
            © {site.copyrightYear} {site.name}
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
