import type { ContactDeliveryResult, ContactSubmissionPayload } from "@/lib/contact/types";

interface ContactProvider {
  deliver(payload: ContactSubmissionPayload): Promise<ContactDeliveryResult>;
}

class UnconfiguredContactProvider implements ContactProvider {
  async deliver(): Promise<ContactDeliveryResult> {
    return {
      ok: false,
      code: "NOT_CONFIGURED",
      message:
        "Online contact delivery is not configured yet. Please try again later or use Bianca's direct contact details in the meantime."
    };
  }
}

class MisconfiguredContactProvider implements ContactProvider {
  async deliver(): Promise<ContactDeliveryResult> {
    return {
      ok: false,
      code: "DELIVERY_ERROR",
      message: "The enquiry could not be delivered right now because the contact service is misconfigured."
    };
  }
}

class WebhookContactProvider implements ContactProvider {
  constructor(
    private readonly webhookUrl: string,
    private readonly sharedSecret?: string
  ) {}

  async deliver(payload: ContactSubmissionPayload): Promise<ContactDeliveryResult> {
    try {
      const response = await fetch(this.webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(this.sharedSecret ? { "X-Contact-Webhook-Secret": this.sharedSecret } : {})
        },
        body: JSON.stringify(payload),
        cache: "no-store"
      });

      if (!response.ok) {
        const bodySnippet = await readResponseSnippet(response);
        console.error("[contact] webhook delivery failed", {
          status: response.status,
          bodySnippet
        });

        return {
          ok: false,
          code: "DELIVERY_ERROR",
          message: "The enquiry could not be delivered right now. Please try again later."
        };
      }

      return { ok: true };
    } catch (error) {
      console.error("[contact] webhook delivery threw", error);

      return {
        ok: false,
        code: "DELIVERY_ERROR",
        message: "The enquiry could not be delivered right now. Please try again later."
      };
    }
  }
}

async function readResponseSnippet(response: Response): Promise<string> {
  const text = await response.text().catch(() => "");
  return text.slice(0, 300);
}

export function getContactProvider(): ContactProvider {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!webhookUrl) {
    return new UnconfiguredContactProvider();
  }

  try {
    const parsedUrl = new URL(webhookUrl);

    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      return new MisconfiguredContactProvider();
    }
  } catch {
    return new MisconfiguredContactProvider();
  }

  const sharedSecret = process.env.CONTACT_WEBHOOK_SECRET?.trim();

  return new WebhookContactProvider(webhookUrl, sharedSecret || undefined);
}
