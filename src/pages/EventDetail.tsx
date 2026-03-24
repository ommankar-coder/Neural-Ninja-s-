import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Clock, Share2, ExternalLink, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";

const EventDetail = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20 pb-12 container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Event Info */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              {/* Banner */}
              <div className="glass-card overflow-hidden mb-6">
                <div className="h-48 sm:h-64 bg-gradient-to-br from-primary/20 via-accent/10 to-background flex items-center justify-center">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold gradient-text">HackFest 2026</h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">Hackathon</span>
                <span className="text-xs px-3 py-1 rounded-full bg-success/10 text-success font-medium">Open</span>
              </div>

              <h1 className="font-display text-3xl font-bold mb-4">HackFest 2026 — Build the Future</h1>

              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> March 28-30, 2026</span>
                <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> Main Campus Auditorium</span>
                <span className="flex items-center gap-2"><Users className="w-4 h-4 text-primary" /> 142 / 200 spots</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> 48 hours</span>
              </div>

              <div className="glass-card p-6 mb-6">
                <h3 className="font-display text-lg font-semibold mb-3">About This Event</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Join 200+ developers, designers, and innovators for a 48-hour hackathon. Build solutions for real-world challenges, learn from industry mentors, and compete for prizes worth ₹1,00,000. Whether you're a beginner or a pro, HackFest welcomes all.
                </p>
              </div>

              <div className="glass-card p-6">
                <h3 className="font-display text-lg font-semibold mb-3">Rules & Guidelines</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {[
                    "Teams of 2-4 members allowed",
                    "All code must be written during the event",
                    "Projects must be submitted by March 30, 6:00 PM",
                    "Use of open-source libraries is allowed",
                    "Judges' decision is final",
                  ].map((rule, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>{rule}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Registration Card */}
          <div className="lg:col-span-1">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="sticky top-24 space-y-6">
              <div className="glass-card p-6">
                <div className="text-center mb-6">
                  <div className="font-display text-3xl font-bold gradient-text mb-1">₹299</div>
                  <div className="text-sm text-muted-foreground">Registration Fee</div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <Label className="text-xs">Full Name</Label>
                    <Input placeholder="Your name" className="mt-1 bg-muted/50 border-border" />
                  </div>
                  <div>
                    <Label className="text-xs">Email</Label>
                    <Input type="email" placeholder="you@college.edu" className="mt-1 bg-muted/50 border-border" />
                  </div>
                  <div>
                    <Label className="text-xs">Phone</Label>
                    <Input type="tel" placeholder="+91 98765 43210" className="mt-1 bg-muted/50 border-border" />
                  </div>
                </div>

                <Button variant="glow" className="w-full mb-3">
                  Register & Pay ₹299
                </Button>

                <div className="flex gap-2">
                  <Button variant="glass" size="sm" className="flex-1 gap-1.5 text-xs">
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </Button>
                  <Button variant="glass" size="sm" className="flex-1 gap-1.5 text-xs">
                    <QrCode className="w-3.5 h-3.5" /> QR Code
                  </Button>
                </div>
              </div>

              <div className="glass-card p-4 text-center">
                <div className="text-xs text-muted-foreground mb-2">Organized by</div>
                <div className="font-display font-semibold">Tech Society — IIT Campus</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
