import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

const ContactWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setSending(true);
    // TODO: wire up email sending
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setSending(false);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: "", email: "", message: "" });
      setIsOpen(false);
    }, 2500);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-chocolate-accent/80 hover:bg-chocolate-accent transition-colors flex items-center justify-center shadow-lg"
        aria-label={isOpen ? "Close contact form" : "Open contact form"}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-accent-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-accent-foreground" />
        )}
      </button>

      {/* Popup Form */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 bg-card rounded-xl shadow-2xl border border-border overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300">
          {/* Header */}
          <div className="bg-chocolate-brown p-4">
            <h3 className="font-display text-lg text-primary-foreground">Guilia</h3>
            <div className="mt-2 bg-chocolate-cream/20 rounded-lg p-3">
              <p className="text-primary-foreground/90 text-sm font-body">
                Hi! Let us know how we can help and we'll respond shortly.
              </p>
            </div>
          </div>

          {/* Form */}
          {sent ? (
            <div className="p-8 text-center">
              <p className="font-display text-xl text-foreground mb-2">Thank you!</p>
              <p className="text-muted-foreground text-sm font-body">We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-4 space-y-3">
              <input
                type="text"
                placeholder="Name*"
                required
                maxLength={100}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
              <input
                type="email"
                placeholder="Email*"
                required
                maxLength={255}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
              />
              <textarea
                placeholder="How can we help?*"
                required
                maxLength={1000}
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-y"
              />
              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  disabled={sending}
                  className="bg-chocolate-accent/70 hover:bg-chocolate-accent text-accent-foreground px-10 py-3 rounded-full font-body font-bold text-sm transition-colors disabled:opacity-50"
                >
                  {sending ? "Sending..." : "Send"}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </>
  );
};

export default ContactWidget;
