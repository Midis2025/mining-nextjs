"use client";

import { useEffect, useState, Suspense, type FormEvent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { ArrowLeft, ShieldCheck, Lock } from "lucide-react";
import Link from "next/link";
import { createCheckoutSession } from "@/services/api/checkout";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function formatAmount(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(cents / 100);
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

interface CheckoutFormProps {
  planName: string;
  amount: number;
  cycle: string;
}

function CheckoutForm({ planName, amount, cycle }: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage(null);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/submit-news?success=true&plan=${encodeURIComponent(planName)}`,
      },
    });

    if (error) {
      setErrorMessage(error.message ?? "Payment failed. Please try again.");
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <PaymentElement
        options={{
          layout: "tabs",
        }}
      />

      {errorMessage && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {errorMessage}
        </p>
      )}

      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full rounded-xl py-7 text-sm font-black tracking-widest uppercase shadow-xl transition-transform active:scale-95"
      >
        {isProcessing ? "Processing..." : `Pay ${formatAmount(amount)}`}
      </Button>

      <div className="flex items-center justify-center gap-2 text-xs font-medium text-gray-400">
        <Lock size={12} />
        <span>Secured by Stripe · 256-bit SSL encryption</span>
      </div>
    </form>
  );
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const planName = searchParams.get("plan") ?? "";
  const amount = Number(searchParams.get("amount") ?? "0");
  const cycle = searchParams.get("cycle") ?? "monthly";

  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!planName || !amount) {
      router.replace("/submit-news");
      return;
    }

    const controller = new AbortController();

    createCheckoutSession(
      { planName, priceInCents: amount, billingCycle: cycle },
      controller.signal,
    )
      .then(setClientSecret)
      .catch((err: unknown) => {
        // Ignore aborted requests (caused by React Strict Mode double-mount cleanup)
        if (err instanceof Error && err.name === "AbortError") return;
        const msg = err instanceof Error ? err.message : "Failed to load checkout";
        setError(msg);
      });

    return () => controller.abort();
  }, [planName, amount, cycle, router]);

  return (
    <main className="min-h-screen bg-gray-50/50">
      <div className="bg-navy py-5">
        <Container>
          <Link
            href="/submit-news"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to packages
          </Link>
        </Container>
      </div>

      <Container className="py-12 lg:py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 lg:grid-cols-2">

          {/* ── Order Summary ── */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-micro font-black tracking-widest text-brand-gold uppercase mb-2">
                Order Summary
              </p>
              <h1 className="text-3xl font-black tracking-tighter text-navy uppercase lg:text-4xl">
                {planName} Package
              </h1>
              <p className="mt-2 text-sm font-medium text-gray-500">
                {capitalize(cycle)} distribution billing cycle
              </p>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <div className="flex items-baseline justify-between border-b border-gray-100 pb-4">
                <span className="text-sm font-bold text-gray-600">Subtotal</span>
                <span className="font-black text-navy">{formatAmount(amount)}</span>
              </div>
              <div className="flex items-baseline justify-between pt-4">
                <span className="text-base font-black text-navy">Total due today</span>
                <span className="text-2xl font-black text-navy">{formatAmount(amount)}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-gold/20 bg-brand-gold/5 p-6">
              <div className="mb-3 flex items-center gap-2">
                <ShieldCheck size={18} className="text-brand-gold" />
                <span className="text-sm font-black tracking-wider text-navy uppercase">What&apos;s included</span>
              </div>
              <ul className="space-y-2 text-sm font-medium text-gray-600">
                <li>· Press release distribution to major networks</li>
                <li>· {capitalize(cycle)} billing — cancel anytime</li>
                <li>· Analytics report after each distribution</li>
                <li>· Dedicated support throughout</li>
              </ul>
            </div>
          </div>

          {/* ── Payment Form ── */}
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm lg:p-10">
            <h2 className="mb-6 text-lg font-black tracking-tighter text-navy uppercase">
              Payment Details
            </h2>

            {error ? (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
                {error}
              </div>
            ) : !clientSecret ? (
              <div className="flex h-48 items-center justify-center">
                <div className="size-8 animate-spin rounded-full border-2 border-gray-200 border-t-brand-gold" />
              </div>
            ) : (
              <Elements
                stripe={stripePromise}
                options={{
                  clientSecret,
                  appearance: {
                    theme: "stripe",
                    variables: {
                      colorPrimary: "#a88848",
                      colorBackground: "#ffffff",
                      colorText: "#081121",
                      colorDanger: "#dc2626",
                      fontFamily: "system-ui, sans-serif",
                      borderRadius: "12px",
                    },
                  },
                }}
              >
                <CheckoutForm planName={planName} amount={amount} cycle={cycle} />
              </Elements>
            )}
          </div>
        </div>
      </Container>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-gray-50/50">
          <div className="size-8 animate-spin rounded-full border-2 border-gray-200 border-t-brand-gold" />
        </main>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
