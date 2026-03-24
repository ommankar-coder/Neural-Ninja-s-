import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, User, Mail, Phone, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Navbar from "@/components/Navbar";
import { useNavigate, useParams } from "react-router-dom";

const steps = [
  { id: 1, title: "Personal Info", icon: User },
  { id: 2, title: "Contact Details", icon: Mail },
  { id: 3, title: "Confirmation", icon: Check },
];

const EventRegistration: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const navigate = useNavigate();
  const { id } = useParams(); // event id

  const handleSubmit = () => {
    navigate("/user-dashboard");
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-20 pb-12 container mx-auto px-4 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Event Registration</h1>
          <p className="text-muted-foreground mb-6">
            Register for event ID: {id}
          </p>
        </motion.div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1">
              <div
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
                  step === s.id
                    ? "bg-primary/10 text-primary"
                    : step > s.id
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                <div className="w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold bg-muted">
                  {step > s.id ? <Check size={14} /> : s.id}
                </div>
                <span className="hidden sm:inline">{s.title}</span>
              </div>

              {i < steps.length - 1 && (
                <div className="flex-1 h-px bg-border mx-2" />
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-card border border-border rounded-xl p-6">
          <AnimatePresence mode="wait">

            {/* Step 1 */}
            {step === 1 && (
              <motion.div key="1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div>
                  <Label>Full Name</Label>
                  <Input placeholder="Enter your name" />
                </div>
                <div>
                  <Label>College / Organization</Label>
                  <Input placeholder="Enter college name" />
                </div>
              </motion.div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <motion.div key="2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <div>
                  <Label>Email</Label>
                  <Input type="email" placeholder="Enter email" />
                </div>
                <div>
                  <Label>Phone</Label>
                  <Input type="tel" placeholder="Enter phone number" />
                </div>
              </motion.div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <motion.div key="3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-center space-y-4">
                <Check className="mx-auto text-green-500" size={40} />
                <h2 className="text-xl font-semibold">Confirm Registration</h2>
                <p className="text-muted-foreground">
                  Click submit to complete your registration
                </p>
              </motion.div>
            )}

          </AnimatePresence>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
            >
              <ArrowLeft size={16} /> Back
            </Button>

            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)}>
                Next <ArrowRight size={16} />
              </Button>
            ) : (
              <Button onClick={handleSubmit}>
                Submit <Check size={16} />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventRegistration;