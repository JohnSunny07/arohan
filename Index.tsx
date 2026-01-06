import { useRef } from "react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import RegistrationForm from "@/components/RegistrationForm";
import EventDetails from "@/components/EventDetails";
import EventsShowcase from "@/components/EventsShowcase";
import ContactSection from "@/components/ContactSection";
import CountdownTimer from "@/components/CountdownTimer";
import { ArrowDown, Heart, Sparkles, Users, Star, Trophy } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

const Index = () => {
  const registrationRef = useRef<HTMLDivElement>(null);

  const scrollToRegistration = () => {
    registrationRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image */}
        <div className="absolute inset-0 bg-black">
          <img
            src={heroBg}
            alt="AROHA Event Background"
            className="h-full w-full object-contain sm:object-cover opacity-90"
          />
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/3 right-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl animate-pulse-soft" style={{ animationDelay: "1s" }} />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-card/80 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-foreground border border-border/50 mb-8 shadow-lg">
              <Sparkles className="h-4 w-4 text-primary" />
              March 15-16, 2026 • Grand Convention Center
            </span>
          </div>

          <h1 
            className="animate-fade-up font-display text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] font-bold text-foreground mb-4 tracking-tight"
            style={{ animationDelay: "100ms" }}
          >
            AROHA
          </h1>

          <p 
            className="animate-fade-up max-w-2xl mx-auto text-xl sm:text-2xl text-muted-foreground mb-10 font-light leading-relaxed"
            style={{ animationDelay: "200ms" }}
          >
            A celebration of love, connection, and community. 
            Two unforgettable days of music, games, cars, and more.
          </p>

          {/* Countdown Timer */}
          <div 
            className="animate-fade-up mb-12"
            style={{ animationDelay: "300ms" }}
          >
            <CountdownTimer />
          </div>

          <div 
            className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-4"
            style={{ animationDelay: "400ms" }}
          >
            <Button 
              variant="hero" 
              size="xl" 
              onClick={scrollToRegistration}
              className="min-w-[200px]"
            >
              Register Now
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              className="min-w-[200px] border-foreground/20 bg-card/50 backdrop-blur-sm hover:bg-card"
              onClick={() => document.querySelector("#events")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Events
            </Button>
          </div>

          <div 
            className="animate-fade-up mt-20"
            style={{ animationDelay: "600ms" }}
          >
            <button 
              onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-foreground/20 bg-card/50 backdrop-blur-sm text-foreground/60 hover:text-foreground hover:border-foreground/40 transition-all duration-300 animate-float"
            >
              <ArrowDown className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Attendees Expected" },
              { value: "20+", label: "Performers & Artists" },
              { value: "50+", label: "Exotic Cars" },
              { value: "2", label: "Days of Fun" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-primary-foreground/70">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              About The Event
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              What is AROHA?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              AROHA is more than just an event—it's an experience that brings together 
              passionate individuals for two days of entertainment, inspiration, and 
              unforgettable memories. From live concerts to gaming tournaments, from exotic 
              car shows to culinary delights, there's something for everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Heart,
                title: "Love & Connection",
                description: "Build meaningful relationships with like-minded enthusiasts.",
              },
              {
                icon: Star,
                title: "World-Class Entertainment",
                description: "Top artists, performers, and experiences await you.",
              },
              {
                icon: Trophy,
                title: "Exciting Competitions",
                description: "Participate in tournaments and win amazing prizes.",
              },
              {
                icon: Users,
                title: "Community Spirit",
                description: "Join a vibrant community that celebrates together.",
              },
            ].map((feature) => (
              <div 
                key={feature.title}
                className="group text-center p-8 rounded-3xl bg-card border border-border/50 transition-all duration-300 hover:shadow-xl hover:border-primary/20 hover:-translate-y-1"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-5 transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Showcase Section */}
      <section id="events" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              What's Happening
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Featured Events
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the exciting lineup of events and activities at AROHA 2026
            </p>
          </div>
          <EventsShowcase />
        </div>
      </section>

      {/* Event Details Section */}
      <section id="details" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Plan Your Visit
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Event Details
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about AROHA
            </p>
          </div>
          <EventDetails />
        </div>
      </section>

      {/* Registration Section */}
      <section ref={registrationRef} className="py-24 bg-muted/30" id="register">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
                Join Us
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Register Now
              </h2>
              <p className="text-lg text-muted-foreground">
                Secure your spot at AROHA 2026. Limited seats available.
              </p>
            </div>

            <div className="bg-card rounded-3xl p-8 sm:p-10 shadow-xl border border-border/50">
              <RegistrationForm />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Reach Out
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Contact Us
            </h2>
            <p className="text-lg text-muted-foreground">
              Have questions? We're here to help.
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <ContactSection />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-foreground text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="font-display text-3xl font-bold mb-4">AROHA</h3>
              <p className="text-primary-foreground/60 max-w-md leading-relaxed">
                A celebration of love, connection, and community. Join us for two 
                unforgettable days of entertainment, inspiration, and memories.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/60">
                <li><a href="#about" className="hover:text-primary-foreground transition-colors">About</a></li>
                <li><a href="#events" className="hover:text-primary-foreground transition-colors">Events</a></li>
                <li><a href="#register" className="hover:text-primary-foreground transition-colors">Register</a></li>
                <li><a href="#contact" className="hover:text-primary-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-primary-foreground/60">
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Refund Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/10 pt-8 text-center">
            <p className="text-sm text-primary-foreground/40">
              © 2026 AROHA. All rights reserved. Made with ❤️
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
