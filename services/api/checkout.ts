export interface CheckoutPayload {
  planName: string;
  priceInCents: number;
  billingCycle: string;
}

export async function createCheckoutSession(
  payload: CheckoutPayload,
  signal?: AbortSignal,
): Promise<string> {
  const res = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });

  if (!res.ok) {
    const data = (await res.json()) as { error?: string };
    throw new Error(data.error ?? 'Failed to create payment intent');
  }

  const data = (await res.json()) as { clientSecret: string };
  return data.clientSecret;
}
