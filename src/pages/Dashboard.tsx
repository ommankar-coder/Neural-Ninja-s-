import { motion } from "framer-motion";
import { Users, Calendar, DollarSign, TrendingUp, MoreVertical, Download, ChevronDown } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";

const registrationData = [
  { name: "Mon", count: 12 }, { name: "Tue", count: 19 }, { name: "Wed", count: 28 },
  { name: "Thu", count: 35 }, { name: "Fri", count: 42 }, { name: "Sat", count: 58 }, { name: "Sun", count: 45 },
];

const revenueData = [
  { name: "Week 1", revenue: 1200 }, { name: "Week 2", revenue: 2800 },
  { name: "Week 3", revenue: 4200 }, { name: "Week 4", revenue: 6100 },
];

const stats = [
  { label: "Total Events", value: "12", change: "+2 this month", icon: Calendar, color: "text-primary" },
  { label: "Participants", value: "1,847", change: "+324 this week", icon: Users, color: "text-accent" },
  { label: "Revenue", value: "₹45,200", change: "+18% growth", icon: DollarSign, color: "text-success" },
  { label: "Engagement", value: "92%", change: "+5% from last", icon: TrendingUp, color: "text-warning" },
];

const participants = [
  { name: "Arjun Mehta", email: "arjun@college.edu", event: "HackFest 2026", status: "Confirmed", paid: true },
  { name: "Priya Sharma", email: "priya@uni.ac.in", event: "AI Workshop", status: "Pending", paid: false },
  { name: "Rohan Gupta", email: "rohan@student.com", event: "HackFest 2026", status: "Confirmed", paid: true },
  { name: "Sneha Patel", email: "sneha@campus.edu", event: "Design Sprint", status: "Confirmed", paid: true },
  { name: "Kiran Joshi", email: "kiran@college.edu", event: "AI Workshop", status: "Rejected", paid: false },
];

const Dashboard = () => (
  <div className="min-h-screen">
    <Navbar />
    <div className="pt-20 pb-12 container mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-3xl font-bold mb-2">Organizer Dashboard</h1>
        <p className="text-muted-foreground">Manage your events and track performance</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <MoreVertical className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="font-display text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.label}</div>
            <div className="text-xs text-primary mt-1">{stat.change}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6">
          <h3 className="font-display text-lg font-semibold mb-4">Registrations This Week</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={registrationData}>
              <defs>
                <linearGradient id="regGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(187, 80%, 55%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(187, 80%, 55%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
              <XAxis dataKey="name" stroke="hsl(215, 20%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(215, 20%, 55%)" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(222, 47%, 9%)", border: "1px solid hsl(222, 30%, 18%)", borderRadius: "8px", color: "hsl(210, 40%, 96%)" }} />
              <Area type="monotone" dataKey="count" stroke="hsl(187, 80%, 55%)" fill="url(#regGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6">
          <h3 className="font-display text-lg font-semibold mb-4">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
              <XAxis dataKey="name" stroke="hsl(215, 20%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(215, 20%, 55%)" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(222, 47%, 9%)", border: "1px solid hsl(222, 30%, 18%)", borderRadius: "8px", color: "hsl(210, 40%, 96%)" }} />
              <Bar dataKey="revenue" fill="hsl(270, 60%, 60%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Participants Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card overflow-hidden">
        <div className="p-6 flex items-center justify-between border-b border-border">
          <h3 className="font-display text-lg font-semibold">Recent Participants</h3>
          <Button variant="glass" size="sm" className="gap-2">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-muted-foreground p-4">Name</th>
                <th className="text-left text-xs font-medium text-muted-foreground p-4 hidden sm:table-cell">Email</th>
                <th className="text-left text-xs font-medium text-muted-foreground p-4">Event</th>
                <th className="text-left text-xs font-medium text-muted-foreground p-4">Status</th>
                <th className="text-left text-xs font-medium text-muted-foreground p-4">Payment</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((p) => (
                <tr key={p.email} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="p-4 text-sm font-medium">{p.name}</td>
                  <td className="p-4 text-sm text-muted-foreground hidden sm:table-cell">{p.email}</td>
                  <td className="p-4 text-sm text-muted-foreground">{p.event}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      p.status === "Confirmed" ? "bg-success/10 text-success" :
                      p.status === "Pending" ? "bg-warning/10 text-warning" :
                      "bg-destructive/10 text-destructive"
                    }`}>{p.status}</span>
                  </td>
                  <td className="p-4">
                    <span className={`text-xs font-medium ${p.paid ? "text-success" : "text-muted-foreground"}`}>
                      {p.paid ? "Paid" : "Unpaid"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  </div>
);

export default Dashboard;
