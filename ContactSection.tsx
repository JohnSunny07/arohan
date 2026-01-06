import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter } from "lucide-react";

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
    
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hello@aroha.event",
      href: "mailto:hello@aroha.event",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 123-4567",
      href: "tel:+15551234567",
    },
    {
      icon: MapPin,
      label: "Venue",
      value: "Grand Convention Center, 123 Main St",
      href: "#",
    },
  ];

  const socials = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
      {/* Contact Info */}
      <div>
        <h3 className="font-display text-3xl font-bold text-foreground mb-6">
          Get in Touch
        </h3>
        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Have questions about AROHA? We'd love to hear from you. Reach out to us 
          through any of the channels below or fill out the contact form.
        </p>

        <div className="space-y-6 mb-10">
          {contactInfo.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-start gap-4 group"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {item.label}
                </p>
                <p className="text-foreground font-medium group-hover:text-primary transition-colors">
                  {item.value}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Social Links */}
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-4">
            Follow us on social media
          </p>
          <div className="flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-card rounded-3xl p-8 shadow-lg border border-border/50">
        <h4 className="font-display text-xl font-semibold text-foreground mb-6">
          Send us a Message
        </h4>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="contact-name" className="text-foreground/80">
              Your Name
            </Label>
            <Input
              id="contact-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Doe"
              required
              className="h-12 bg-background/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-email" className="text-foreground/80">
              Email Address
            </Label>
            <Input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="you@example.com"
              required
              className="h-12 bg-background/50"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-message" className="text-foreground/80">
              Message
            </Label>
            <Textarea
              id="contact-message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us what's on your mind..."
              required
              rows={4}
              className="bg-background/50 resize-none"
            />
          </div>

          <Button
            type="submit"
            variant="hero"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              "Sending..."
            ) : (
              <>
                Send Message
                <Send className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ContactSection;
