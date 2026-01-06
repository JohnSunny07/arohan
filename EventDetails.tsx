import { Calendar, MapPin, Clock, Users } from "lucide-react";

const details = [
  {
    icon: Calendar,
    title: "Date",
    value: "March 15-16, 2026",
    description: "Saturday & Sunday",
  },
  {
    icon: Clock,
    title: "Time",
    value: "9:00 AM - 6:00 PM",
    description: "Both days",
  },
  {
    icon: MapPin,
    title: "Venue",
    value: "Grand Convention Center",
    description: "123 Main Street, City",
  },
  {
    icon: Users,
    title: "Capacity",
    value: "500 Attendees",
    description: "Limited spots available",
  },
];

const EventDetails = () => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {details.map((detail, index) => (
        <div
          key={detail.title}
          className="group relative overflow-hidden rounded-2xl bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="relative">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <detail.icon className="h-6 w-6" />
            </div>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {detail.title}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-foreground">
              {detail.value}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {detail.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventDetails;
