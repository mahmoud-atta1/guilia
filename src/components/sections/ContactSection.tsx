import { ScrollReveal } from "@/components/motion/animations";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast({ title: "Message sent!", description: "We'll get back to you shortly." });
    setFormData({ name: "", email: "", message: "" });
    setSending(false);
  };

  return (
    <section id="contact" className="bg-background py-16 md:py-20 scroll-mt-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-chocolate-accent" />
            <span className="font-body text-[11px] uppercase tracking-[0.35em] text-muted-foreground">Contact</span>
          </div>
          <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight">
            Contact Us
          </h2>
          <p className="mt-4 text-muted-foreground font-body text-sm md:text-base leading-relaxed">
            Tell us what you need and we’ll get back to you shortly.
          </p>
        </ScrollReveal>

        <div className="mt-11 grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-6 lg:gap-8 items-stretch">
          <ScrollReveal direction="left" className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
            <h3 className="font-display text-2xl text-foreground mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                placeholder="Name"
                required
                maxLength={100}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-4 rounded-xl bg-card border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-chocolate-accent/25 focus:border-chocolate-accent/50 transition-colors"
              />
              <input
                type="email"
                placeholder="Email*"
                required
                maxLength={255}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-4 rounded-xl bg-card border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-chocolate-accent/25 focus:border-chocolate-accent/50 transition-colors"
              />
              <textarea
                placeholder="Message"
                required
                maxLength={1000}
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-4 rounded-xl bg-card border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-chocolate-accent/25 focus:border-chocolate-accent/50 transition-colors resize-y"
              />
              <button
                type="submit"
                disabled={sending}
                className="w-full bg-chocolate-accent hover:bg-chocolate-accent/90 text-accent-foreground py-4 font-body font-bold text-base rounded-full transition-colors disabled:opacity-50"
              >
                {sending ? "Sending..." : "Send"}
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal direction="right" className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-sm">
            <h3 className="font-display text-2xl text-foreground mb-4">Guilia</h3>
            <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed">
              For orders, gifting boxes, or custom dessert requests, reach out and we’ll reply as soon as possible.
            </p>
            <div className="mt-8 space-y-4">
              <div className="rounded-xl border border-border bg-background/60 p-5">
                <p className="font-body text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Email</p>
                <a href="mailto:hello@guilia.com" className="mt-2 inline-block font-display text-xl text-foreground hover:text-chocolate-accent transition-colors">
                  hello@guilia.com
                </a>
              </div>
              <div className="rounded-xl border border-border bg-background/60 p-5">
                <p className="font-body text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Focus</p>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                  Chocolate, bakery, gifting, and personalized desserts.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
