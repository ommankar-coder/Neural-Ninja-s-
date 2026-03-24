import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, FileText, DollarSign, Settings, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import Navbar from "@/components/Navbar";
import { useNavigate } from "react-router-dom";

const steps = [
  { id: 1, title: "Basic Info", icon: FileText },
  { id: 2, title: "Date & Limits", icon: Calendar },
  { id: 3, title: "Pricing", icon: DollarSign },
  { id: 4, title: "Rules & Settings", icon: Settings },
];

const CreateEvent = () => {
  const [step, setStep] = useState(1);
  const [isPaid, setIsPaid] = useState(false);
  const navigate = useNavigate();

  const handleCreate = () => {
    navigate("/event/demo");
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-20 pb-12 container mx-auto px-4 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold mb-2">Create Event</h1>
          <p className="text-muted-foreground mb-8">Set up your event in a few simple steps</p>
        </motion.div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1">
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                step === s.id ? "glass-card border-primary/40 text-primary" :
                step > s.id ? "text-primary" : "text-muted-foreground"
              }`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  step > s.id ? "bg-primary text-primary-foreground" :
                  step === s.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                }`}>
                  {step > s.id ? <Check className="w-4 h-4" /> : s.id}
                </div>
                <span className="hidden sm:inline">{s.title}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-px mx-2 ${step > s.id ? "bg-primary/40" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Form Steps */}
        <div className="glass-card p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                <div>
                  <Label>Event Title</Label>
                  <Input placeholder="e.g., HackFest 2026" className="mt-1.5 bg-muted/50 border-border" />
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea placeholder="Tell participants what your event is about..." rows={4} className="mt-1.5 bg-muted/50 border-border" />
                </div>
                <div>
                  <Label>Event Type</Label>
                  <div className="grid grid-cols-3 gap-3 mt-1.5">
                    {["Hackathon", "Workshop", "Fest"].map((type) => (
                      <button key={type} className="glass-card-hover p-3 text-sm font-medium text-center hover:text-primary">
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <Label>Start Date</Label>
                    <Input type="date" className="mt-1.5 bg-muted/50 border-border" />
                  </div>
                  <div>
                    <Label>End Date</Label>
                    <Input type="date" className="mt-1.5 bg-muted/50 border-border" />
                  </div>
                </div>
                <div>
                  <Label>Venue / Location</Label>
                  <Input placeholder="e.g., Main Auditorium or Online" className="mt-1.5 bg-muted/50 border-border" />
                </div>
                <div>
                  <Label>Participant Limit</Label>
                  <Input type="number" placeholder="e.g., 200" className="mt-1.5 bg-muted/50 border-border" />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                <div className="flex items-center justify-between glass-card p-4">
                  <div>
                    <div className="font-medium">Paid Event</div>
                    <div className="text-sm text-muted-foreground">Enable registration fee</div>
                  </div>
                  <Switch checked={isPaid} onCheckedChange={setIsPaid} />
                </div>
                {isPaid && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-5">
                    <div>
                      <Label>Registration Fee (₹)</Label>
                      <Input type="number" placeholder="e.g., 299" className="mt-1.5 bg-muted/50 border-border" />
                    </div>
                    <div>
                      <Label>Payment Methods</Label>
                      <div className="grid grid-cols-2 gap-3 mt-1.5">
                        {["UPI", "Credit/Debit Card", "Net Banking", "Wallet"].map((method) => (
                          <button key={method} className="glass-card-hover p-3 text-sm font-medium text-center hover:text-primary">
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                <div>
                  <Label>Event Rules & Guidelines</Label>
                  <Textarea placeholder="Add your custom rules, guidelines, and terms..." rows={5} className="mt-1.5 bg-muted/50 border-border" />
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Enable QR Check-in", desc: "Generate QR codes for attendees" },
                    { label: "Email Notifications", desc: "Send automatic updates to participants" },
                    { label: "Public Event", desc: "Make event discoverable by everyone" },
                  ].map((setting) => (
                    <div key={setting.label} className="flex items-center justify-between glass-card p-4">
                      <div>
                        <div className="font-medium text-sm">{setting.label}</div>
                        <div className="text-xs text-muted-foreground">{setting.desc}</div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-border">
            <Button variant="glass" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1} className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
            {step < 4 ? (
              <Button variant="glow" onClick={() => setStep(step + 1)} className="gap-2">
                Next <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button variant="gradient" onClick={handleCreate} className="gap-2">
                Create Event <Check className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;
