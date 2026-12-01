import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-[#F8F5F0]/10 bg-[#28201F] text-[#F8F5F0]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F8F5F0]/12 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rotate-45 bg-[#B89A69]" aria-hidden="true" />
              <span className="font-serif text-xl tracking-[0.24em] uppercase">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="mt-3 font-serif text-lg italic text-[#F1E4E2]/90">
              {siteConfig.tagline}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#F8F5F0]/65">
              An independent luxury nail artistry brand demonstration focused on
              quiet editorial composition, bespoke nail care, and seamless
              appointment requests.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B89A69]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5F0]/80">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#F1E4E2]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="transition-colors hover:text-[#F1E4E2]"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B89A69]">
              Studio Contact (Demo)
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#F8F5F0]/75">
              <li>{siteConfig.location}</li>
              <li>Phone: {siteConfig.phone}</li>
              <li>Email: {siteConfig.email}</li>
              <li>
                Instagram:{" "}
                {siteConfig.instagramUrl ? (
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#B89A69]/60 underline-offset-4 hover:text-[#F1E4E2]"
                  >
                    {siteConfig.instagramHandle}
                  </a>
                ) : (
                  <span>{siteConfig.instagramHandle}</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#F8F5F0]/55 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {siteConfig.brandName}. Fictional demonstration website.
          </p>
          <p>{siteConfig.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}
