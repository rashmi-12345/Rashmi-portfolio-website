"use client";

import { services } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  return (
    <form
      id="consultation-form"
      action="https://formsubmit.co/marketingwithrashmi@gmail.com"
      method="POST"
      className="glass grid gap-4 rounded-[8px] p-6 sm:grid-cols-2"
      aria-label="Consultation request form"
    >
      <input type="hidden" name="_subject" value="New consultation request from Rashmi portfolio" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_next" value="http://localhost:3000/contact?submitted=true" />
      <input name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
      {[
        ["name", "Name *"],
        ["email", "Email *"],
        ["phone", "Phone"],
        ["company", "Company"],
        ["businessName", "Business Name"],
        ["preferredDate", "Preferred Date"]
      ].map(([name, label]) => (
        <label key={name} className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
          {label}
          <input
            name={name}
            required={name === "name" || name === "email"}
            type={name === "email" ? "email" : name === "preferredDate" ? "date" : "text"}
            className="focus-ring rounded-[8px] border border-slate-200 bg-white px-4 py-3 font-normal dark:border-slate-700 dark:bg-slate-950"
          />
        </label>
      ))}
      <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Service *
        <select name="service" required className="focus-ring rounded-[8px] border border-slate-200 bg-white px-4 py-3 font-normal dark:border-slate-700 dark:bg-slate-950">
          <option value="">Select a service</option>
          {services.map((service) => <option key={service.slug}>{service.title}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Budget
        <select name="budget" className="focus-ring rounded-[8px] border border-slate-200 bg-white px-4 py-3 font-normal dark:border-slate-700 dark:bg-slate-950">
          <option>Not sure yet</option>
          <option>Under NPR 50,000</option>
          <option>NPR 50,000 - 150,000</option>
          <option>NPR 150,000+</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Preferred Time
        <input name="preferredTime" type="time" className="focus-ring rounded-[8px] border border-slate-200 bg-white px-4 py-3 font-normal dark:border-slate-700 dark:bg-slate-950" />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Goals
        <input name="goals" className="focus-ring rounded-[8px] border border-slate-200 bg-white px-4 py-3 font-normal dark:border-slate-700 dark:bg-slate-950" placeholder="Leads, automation, SEO..." />
      </label>
      <label className="grid gap-2 text-sm font-semibold text-slate-700 sm:col-span-2 dark:text-slate-200">
        Message *
        <textarea name="message" required rows={5} className="focus-ring rounded-[8px] border border-slate-200 bg-white px-4 py-3 font-normal dark:border-slate-700 dark:bg-slate-950" placeholder="Tell me what you want to improve." />
      </label>
      <div className="sm:col-span-2">
        <Button className="w-full sm:w-auto">Submit Form</Button>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Form submissions are sent to marketingwithrashmi@gmail.com.
        </p>
      </div>
    </form>
  );
}
