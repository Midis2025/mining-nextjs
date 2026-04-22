"use server";

import { strapiPost } from "@/services/api/client";

export async function submitNewsletter(formData: FormData) {
  const email = formData.get("email");
  if (!email || typeof email !== "string") {
    return { success: false, message: "Invalid email" };
  }

  try {
    await strapiPost("/subscribers", { data: { email } });
    return { success: true, message: "Thank you for subscribing!" };
  } catch (error) {
    console.error("Newsletter submission failed:", error);
    return { success: false, message: "Failed to subscribe. Please try again later." };
  }
}

export async function submitContact(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  if (!email || !name || !message || typeof email !== "string") {
    return { success: false, message: "Missing required fields" };
  }

  try {
    await strapiPost("/contact-uses", { 
      data: { name, email, subject, message } 
    });
    return { success: true, message: "Message sent successfully!" };
  } catch (error) {
    console.error("Contact submission failed:", error);
    return { success: false, message: "Failed to send message. Please try again later." };
  }
}
