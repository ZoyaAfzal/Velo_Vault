import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import { PageHero } from "@/components/PageHero";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VeloVault" },
      {
        name: "description",
        content:
          "Speak with a VeloVault specialist, book a test drive, or inquire about our curated collection.",
      },
      { property: "og:title", content: "Contact — VeloVault" },
      { property: "og:description", content: "Speak with a VeloVault specialist." },
    ],
  }),
  component: ContactPage,
});

const info = [
  { Icon: Mail, label: "Email", value: "hello@velovault.com" },
  { Icon: Clock, label: "Hours", value: "Mon – Sat · 9am – 8pm" },
];

function ContactPage() {
  const [inquiry, setInquiry] = useState("test-drive");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent — a specialist will be in touch within 24 hours.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <PageHero
        title="Let's Connect"
        subtitle="Tell us what you're looking for. A specialist will respond personally — usually within the hour."
        image="https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1920&q=80&auto=format&fit=crop"
      />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="p-8 bg-carbon rounded-2xl border border-chrome space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                required
                placeholder="Full name"
                className="bg-obsidian border-chrome h-11"
              />
              <Input
                required
                type="email"
                placeholder="Email"
                className="bg-obsidian border-chrome h-11"
              />
            </div>
            <Select value={inquiry} onValueChange={setInquiry}>
              <SelectTrigger className="bg-obsidian border-chrome h-11">
                <SelectValue placeholder="Inquiry type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="test-drive">Book a Test Drive</SelectItem>
                <SelectItem value="purchase">Purchase Enquiry</SelectItem>
                <SelectItem value="trade-in">Trade-in / Consignment</SelectItem>
                <SelectItem value="finance">Finance Options</SelectItem>
                <SelectItem value="general">General Question</SelectItem>
              </SelectContent>
            </Select>
            <Textarea
              required
              rows={5}
              placeholder="Tell us about the car you're interested in..."
              className="bg-obsidian border-chrome"
            />
            <Button type="submit" variant="ember" size="lg" className="w-full">
              Send Message
            </Button>
          </motion.form>

          <div className="space-y-4">
            {info.map(({ Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-carbon border border-chrome hover:border-ember/40 transition-colors"
              >
                <div className="grid place-items-center h-12 w-12 rounded-full bg-ember/10 text-ember shrink-0">
                  <Icon className="size-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {label}
                  </p>
                  <p className="font-display text-lg mt-1">{value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
