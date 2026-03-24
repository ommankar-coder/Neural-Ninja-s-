import { motion } from "framer-motion";
import { Palette, CreditCard, BarChart3, Shield, QrCode, Mail } from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Full Customization",
    description: "Custom titles, descriptions, rules, posters, and participant limits. Your event, your rules.",
  },
  {
    icon: CreditCard,
    title: "Flexible Payments",
    description: "Free or paid events with multiple payment options. Track every transaction in real time.",
  },
  {
    icon: BarChart3,
    title: "Rich Analytics",
    description: "Visual dashboards with registration trends, revenue tracking, and engagement metrics.",
  },
  {
    icon: Shield,
    title: "Secure Access",
    description: "Role-based access control with secure authentication. Organizers and participants, separated.",
  },
  {
    icon: QrCode,
    title: "QR Check-in",
    description: "Generate QR codes for instant event check-in. No more manual attendance tracking.",
  },
  {
    icon: Mail,
    title: "Notifications",
    description: "Automated email notifications for registrations, updates, and event reminders.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Everything you need to <span className="gradient-text">run events</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From creation to check-in, EventFlex handles every aspect of event management with powerful, flexible tools.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-hover p-6 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-all duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
