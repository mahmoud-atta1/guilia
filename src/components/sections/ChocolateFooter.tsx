import footerBg from "@/assets/footer-bg.jpg";

const footerLinks = {
  explore: [
    { label: "Home", href: "#" },
    { label: "Positioning", href: "#positioning" },
    { label: "Profile", href: "#profile" },
    { label: "Story", href: "#story" },
    { label: "Visuals", href: "#brand" },
    { label: "Contact", href: "#contact" },
  ],
};

const ChocolateFooter = () => (
  <footer className="relative">
    <div className="absolute inset-0">
      <img src={footerBg} alt="" className="w-full h-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-chocolate-dark/85" />
    </div>

    <div className="relative z-10 container mx-auto px-6 md:px-12 max-w-6xl py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="font-display text-2xl tracking-[0.15em] text-chocolate-cream uppercase">Guilia</span>
          </div>
          <p className="text-chocolate-cream/50 font-body text-sm leading-relaxed mb-6">
            A contemporary dessert brand for everyday comfort — fresh, warm, and thoughtfully crafted.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="font-display text-lg text-chocolate-cream mb-5">Explore</h4>
          <ul className="space-y-3">
            {footerLinks.explore.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-chocolate-cream/50 hover:text-chocolate-accent font-body text-sm transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-chocolate-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-chocolate-cream/40 font-body text-xs">
          © 2026 Guilia. All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default ChocolateFooter;
