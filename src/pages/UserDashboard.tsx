import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { MapPin, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Event {
  id: number;
  name: string;
  city: string;
  date: string;
}

const sampleEvents: Event[] = [
  { id: 1, name: "HackFest 2026", city: "Nagpur", date: "2026-04-01" },
  { id: 2, name: "AI Workshop", city: "Wardha", date: "2026-04-05" },
  { id: 3, name: "Design Sprint", city: "Nagpur", date: "2026-04-10" },
  { id: 4, name: "Startup Meetup", city: "Mumbai", date: "2026-04-12" },
  { id: 5, name: "Gaming Tournament", city: "Wardha", date: "2026-04-15" },
];

const UserDashboard: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [events, setEvents] = useState<Event[]>(sampleEvents);
  const navigate = useNavigate();

  const handleFilter = () => {
    if (!city) {
      setEvents(sampleEvents);
    } else {
      setEvents(
        sampleEvents.filter((e) =>
          e.city.toLowerCase().includes(city.toLowerCase())
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Navbar />

      <div className="pt-20 pb-12 px-4 max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">🎉 Explore Events</h1>

        {/* Filter */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="px-4 py-2 border rounded-lg w-full"
          />
          <Button onClick={handleFilter}>Search</Button>
        </div>

        {/* Events */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <motion.div
              key={event.id}
              whileHover={{ scale: 1.03 }}
              className="p-5 border rounded-xl shadow"
            >
              <h2 className="text-lg font-semibold">{event.name}</h2>

              <p className="flex items-center gap-2 text-sm mt-2">
                <MapPin size={16} /> {event.city}
              </p>

              <p className="flex items-center gap-2 text-sm">
                <CalendarDays size={16} /> {event.date}
              </p>

              <Button
                className="w-full mt-4"
                onClick={() => navigate(`/event/${event.id}`)} // ✅ FIXED
              >
                Join Event 🚀
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;