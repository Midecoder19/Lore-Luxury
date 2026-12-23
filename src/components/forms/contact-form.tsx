"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema } from "@/lib/validations";
import { toast } from "@/components/ui/toast";
import { Check } from "lucide-react";
import { createDemoEnquiry } from "@/lib/demo-store";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<{
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { fullName: "", email: "", phone: "", subject: "", message: "" },
  });

  const [sent, setSent] = useState(false);

  const onSubmit = async (data: {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }) => {
    try {
      const enquiry = createDemoEnquiry({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        subject: data.subject,
        message: data.message,
      });
      if (enquiry) {
        setSent(true);
        reset();
        toast.success("Message sent", { description: "We'll get back to you shortly." });
      } else {
        throw new Error("Failed to send");
      }
    } catch {
      toast.error("Error", { description: "Please try again later." });
    }
  };

  if (sent) {
    return (
      <div className="border border-brown/15 bg-white px-6 py-14 text-center md:px-12">
        <div className="mx-auto flex h-12 w-12 items-center justify-center bg-champagne text-brown-dark"><Check className="h-5 w-5" /></div>
        <h2 className="mt-6 font-serif text-3xl text-brown-dark">Your message has been received.</h2>
        <p className="mt-4 text-sm leading-7 text-muted">Thank you for contacting LORE LUX. Our client care team will be in touch shortly.</p>
        <button onClick={() => setSent(false)} className="luxury-button luxury-button-secondary mt-8">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-7 border border-brown/15 bg-white p-6 md:p-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-brown-dark mb-1">Full Name</label>
          <input
            id="fullName"
            {...register("fullName")}
            className="luxury-input"
          />
          {errors.fullName && <p className="mt-1 text-xs text-brown-dark">{errors.fullName.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brown-dark mb-1">Email Address</label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="luxury-input"
          />
          {errors.email && <p className="mt-1 text-xs text-brown-dark">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-brown-dark mb-1">Phone Number</label>
        <input
          id="phone"
          {...register("phone")}
          className="luxury-input"
        />
        {errors.phone && <p className="mt-1 text-xs text-brown-dark">{errors.phone.message}</p>}
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-brown-dark mb-1">Subject</label>
        <input
          id="subject"
          {...register("subject")}
          className="luxury-input"
        />
        {errors.subject && <p className="mt-1 text-xs text-brown-dark">{errors.subject.message}</p>}
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-brown-dark mb-1">Message</label>
        <textarea
          id="message"
          {...register("message")}
          rows={5}
          className="luxury-input"
        />
        {errors.message && <p className="mt-1 text-xs text-brown-dark">{errors.message.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting} className="luxury-button luxury-button-primary w-full disabled:opacity-60">
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
