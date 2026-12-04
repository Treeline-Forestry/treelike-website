"use server";

import { acceptLead } from "@/lib/leads";

export async function submitLead(formData: FormData) {
  return acceptLead(formData);
}
