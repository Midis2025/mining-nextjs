"use client";

import { useState, type FormEvent } from "react";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { submitContact } from "@/app/actions/forms";
import { toast } from "sonner";

interface FormData {
  fullName: string;
  email: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formDataToSubmit = new FormData();
    formDataToSubmit.append("name", formData.fullName);
    formDataToSubmit.append("email", formData.email);
    formDataToSubmit.append("message", formData.message);
    // Setting a default subject since we don't have it in the UI
    formDataToSubmit.append("subject", "Contact Form Inquiry");

    const result = await submitContact(formDataToSubmit);
    
    if (result.success) {
      toast.success(result.message);
      setFormData({ fullName: "", email: "", message: "" });
    } else {
      toast.error(result.message);
    }
    
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Input
        type="text"
        id="fullName"
        name="fullName"
        value={formData.fullName}
        onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
        placeholder="Full Name"
        required
        variant="underline"
        inputSize="lg"
        className="text-brand-navy placeholder:text-brand-navy/50"
      />

      <Input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
        placeholder="E-mail"
        required
        variant="underline"
        inputSize="lg"
        className="text-brand-navy placeholder:text-brand-navy/50"
      />

      <Textarea
        id="message"
        name="message"
        value={formData.message}
        onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
        placeholder="Message"
        rows={1}
        required
        variant="underline"
        className="text-brand-navy placeholder:text-brand-navy/50"
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        variant="primary"
        size="lg"
        rounded="default"
        className="mt-2 w-fit"
      >
        {isSubmitting ? "Sending..." : "Contact Us"}
      </Button>
    </form>
  );
}
