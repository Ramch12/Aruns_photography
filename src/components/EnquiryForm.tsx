"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";

export const EVENT_TYPES = [
  "Wedding Photography",
  "Pre-Wedding Shoot",
  "Haldi and Mehendi Photography",
  "Baby Photoshoot",
  "Wedding Cinematography",
  "Pre-Wedding Cinematography",
] as const;

export const BUDGET_RANGES = [
  "₹75,000 – ₹1,50,000",
  "₹1,50,000 – ₹3,00,000",
  "₹3,00,000 – ₹5,00,000",
  "₹5,00,000+",
] as const;

interface EnquiryFormProps {
  enquirySource:
    | "general-contact"
    | "pre-wedding-cinematography"
    | "wedding-cinematography";
  defaultEventType?: string;
  showLocationField?: boolean;
  darkVariant?: boolean;
  submitLabel?: string;
}

export function EnquiryForm({
  enquirySource,
  defaultEventType = "Wedding Photography",
  showLocationField = false,
  darkVariant = false,
  submitLabel = "Send Enquiry",
}: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    eventType: defaultEventType,
    eventDate: "",
    budget: "",
    location: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setStatus("error");
      setFeedback("Please enter both your first and last name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (formData.phone.trim().length < 7) {
      setStatus("error");
      setFeedback("Please provide a valid phone number.");
      return;
    }

    if (!formData.message.trim()) {
      setStatus("error");
      setFeedback("Please share a few details about your celebration.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          enquirySource,
        }),
      });

      const data = (await res.json()) as {
        message?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data.error || "Unable to submit your enquiry. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your enquiry has been received. We will contact you shortly."
      );
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        eventType: defaultEventType,
        eventDate: "",
        budget: "",
        location: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your enquiry. Please try again or reach us on WhatsApp."
      );
    }
  };

  const inputBase = darkVariant
    ? "w-full bg-white/5 border border-white/20 px-4 py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold transition-colors"
    : "w-full bg-white border border-espresso/15 px-4 py-3 text-sm text-espresso placeholder:text-charcoal/40 focus:outline-none focus:border-gold-dark transition-colors";

  const selectOptionClass = darkVariant ? "bg-espresso text-cream" : "";

  const labelBase = darkVariant
    ? "block text-xs uppercase tracking-[0.16em] text-gold-light mb-2"
    : "block text-xs uppercase tracking-[0.16em] text-charcoal/80 mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${enquirySource}-firstName`} className={labelBase}>
            First Name *
          </label>
          <input
            id={`${enquirySource}-firstName`}
            name="firstName"
            type="text"
            required
            value={formData.firstName}
            onChange={handleChange}
            placeholder="e.g. Aarav"
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor={`${enquirySource}-lastName`} className={labelBase}>
            Last Name *
          </label>
          <input
            id={`${enquirySource}-lastName`}
            name="lastName"
            type="text"
            required
            value={formData.lastName}
            onChange={handleChange}
            placeholder="e.g. Sharma"
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${enquirySource}-email`} className={labelBase}>
            Email Address *
          </label>
          <input
            id={`${enquirySource}-email`}
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor={`${enquirySource}-phone`} className={labelBase}>
            Phone Number *
          </label>
          <input
            id={`${enquirySource}-phone`}
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={inputBase}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${enquirySource}-eventType`} className={labelBase}>
            Event Type *
          </label>
          <select
            id={`${enquirySource}-eventType`}
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            className={inputBase}
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type} className={selectOptionClass}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${enquirySource}-eventDate`} className={labelBase}>
            Event Date
          </label>
          <input
            id={`${enquirySource}-eventDate`}
            name="eventDate"
            type="date"
            value={formData.eventDate}
            onChange={handleChange}
            className={inputBase}
          />
        </div>
      </div>

      <div
        className={`grid grid-cols-1 ${showLocationField ? "sm:grid-cols-2" : ""} gap-5`}
      >
        <div>
          <label htmlFor={`${enquirySource}-budget`} className={labelBase}>
            Estimated Budget
          </label>
          <select
            id={`${enquirySource}-budget`}
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className={inputBase}
          >
            <option value="" className={selectOptionClass}>
              Select Budget Range
            </option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range} className={selectOptionClass}>
                {range}
              </option>
            ))}
          </select>
        </div>

        {showLocationField && (
          <div>
            <label htmlFor={`${enquirySource}-location`} className={labelBase}>
              Shoot Destination / Venue
            </label>
            <input
              id={`${enquirySource}-location`}
              name="location"
              type="text"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Udaipur, Jaipur, Goa"
              className={inputBase}
            />
          </div>
        )}
      </div>

      <div>
        <label htmlFor={`${enquirySource}-message`} className={labelBase}>
          Your Story &amp; Requirements *
        </label>
        <textarea
          id={`${enquirySource}-message`}
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your wedding dates, venues, ceremonies, or film vision..."
          className={inputBase}
        />
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2.5 p-3.5 bg-red-500/10 border border-red-500/30 text-red-600 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "success" && (
        <div className="flex items-start gap-2.5 p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gold text-espresso text-xs uppercase tracking-[0.22em] font-semibold hover:bg-gold-dark hover:text-cream transition-all duration-300 disabled:opacity-60 cursor-pointer"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            {submitLabel}
          </>
        )}
      </button>
    </form>
  );
}

