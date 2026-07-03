import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(2, "Please choose a service."),
  budget: z.string().optional(),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
  businessName: z.string().optional(),
  goals: z.string().optional(),
  message: z.string().min(10, "Please share a little more detail."),
  website: z.string().max(0, "Spam detected.").optional()
});

export type ContactPayload = z.infer<typeof contactSchema>;
