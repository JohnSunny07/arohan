import { useState } from "react";
import { Music, Gamepad2, Car, UtensilsCrossed, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import concertImg from "@/assets/event-concert.jpg";
import gamesImg from "@/assets/event-games.jpg";
import autoshowImg from "@/assets/event-autoshow.jpg";
import foodImg from "@/assets/event-food.jpg";

const events = [
  {
    id: 1,
    title: "Live Concert",
    description: "Experience electrifying performances from top artists and bands. Dance the night away with incredible music and stunning visuals.",
    image: concertImg,
    icon: Music,
    time: "7:00 PM - 11:00 PM",
    day: "Day 1 & 2",
  },
  {
    id: 2,
    title: "Gaming Arena",
    description: "Compete in thrilling esports tournaments or enjoy casual gaming sessions. VR experiences, retro games, and modern titles await.",
    image: gamesImg,
    icon: Gamepad2,
    time: "10:00 AM - 8:00 PM",
    day: "Both Days",
  },
  {
    id: 3,
    title: "Auto Show",
    description: "Marvel at exotic supercars, classic automobiles, and cutting-edge electric vehicles. Meet automotive enthusiasts and experts.",
    image: autoshowImg,
    icon: Car,
    time: "9:00 AM - 6:00 PM",
    day: "Both Days",
  },
  {
    id: 4,
    title: "Food Festival",
    description: "Savor culinary delights from around the world. Food trucks, gourmet stalls, and live cooking demonstrations.",
    image: foodImg,
    icon: UtensilsCrossed,
    time: "11:00 AM - 10:00 PM",
    day: "Both Days",
  },
];

const EventsShowcase = () => {
  const [activeEvent, setActiveEvent] = useState(0);

  return (
    <div className="space-y-12">
      {/* Event Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {events.map((event, index) => (
          <div
            key={event.id}
            className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 ${
              activeEvent === index ? "ring-2 ring-primary ring-offset-4 ring-offset-background" : ""
            }`}
            onClick={() => setActiveEvent(index)}
            onMouseEnter={() => setActiveEvent(index)}
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
            
            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 backdrop-blur-sm text-primary-foreground transition-all group-hover:bg-primary group-hover:scale-110">
                <event.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-2xl font-bold text-primary-foreground mb-1">
                {event.title}
              </h3>
              <p className="text-sm text-primary-foreground/70">
                {event.day} • {event.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Event Detail */}
      <div className="relative overflow-hidden rounded-3xl bg-card border border-border/50">
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="relative aspect-video lg:aspect-auto overflow-hidden">
            <img
              src={events[activeEvent].image}
              alt={events[activeEvent].title}
              className="h-full w-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/50 lg:block hidden" />
          </div>
          
          <div className="p-8 lg:p-12 flex flex-col justify-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-6">
              {(() => {
                const Icon = events[activeEvent].icon;
                return <Icon className="h-7 w-7" />;
              })()}
            </div>
            
            <h3 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              {events[activeEvent].title}
            </h3>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {events[activeEvent].description}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                {events[activeEvent].day}
              </span>
              <span className="inline-flex items-center rounded-full bg-accent/50 px-4 py-2 text-sm font-medium text-accent-foreground">
                {events[activeEvent].time}
              </span>
            </div>
            
            <Button variant="hero" size="lg" className="w-fit group">
              Register for this Event
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsShowcase;
