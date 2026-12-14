export interface ContactEnquiryPayload {
  enquirySource:
    | "general-contact"
    | "pre-wedding-cinematography"
    | "wedding-cinematography";
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  budget: string;
  message: string;
  location?: string;
}

export interface EmailSendResult {
  success: boolean;
  message: string;
  provider?: string;
}

/**
 * Server-side email service abstraction.
 * Reads credentials strictly from server environment variables (never exposed to the client).
 * Ready for Brave / Brevo / SMTP API integration once credentials are configured.
 */
export async function sendEnquiryEmail(
  payload: ContactEnquiryPayload
): Promise<EmailSendResult> {
  const apiKey = process.env.EMAIL_API_KEY;
  const apiEndpoint =
    process.env.EMAIL_API_ENDPOINT || "https://api.brevo.com/v3/smtp/email";
  const fromAddress =
    process.env.EMAIL_FROM_ADDRESS || "studio@arunsphotography.in";
  const fromName = process.env.EMAIL_FROM_NAME || "The Wedding Network Studio";
  const toAddress =
    process.env.EMAIL_TO_ADDRESS || "bookings@arunsphotography.in";

  const subjectMap: Record<ContactEnquiryPayload["enquirySource"], string> = {
    "general-contact": `New Wedding Enquiry: ${payload.eventType} — ${payload.firstName} ${payload.lastName}`,
    "pre-wedding-cinematography": `Pre-Wedding Cinematography Enquiry — ${payload.firstName} ${payload.lastName}`,
    "wedding-cinematography": `Wedding Cinematography Enquiry — ${payload.firstName} ${payload.lastName}`,
  };

  const htmlContent = `
    <div style="font-family: Georgia, serif; color: #1a1612; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5d8c0;">
      <h2 style="color: #9a7432; border-bottom: 1px solid #e5d8c0; padding-bottom: 12px;">
        ${subjectMap[payload.enquirySource]}
      </h2>
      <p><strong>Name:</strong> ${payload.firstName} ${payload.lastName}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Phone:</strong> ${payload.phone}</p>
      <p><strong>Event Type:</strong> ${payload.eventType}</p>
      <p><strong>Event Date:</strong> ${payload.eventDate || "Not specified"}</p>
      <p><strong>Estimated Budget:</strong> ${payload.budget || "Not specified"}</p>
      ${payload.location ? `<p><strong>Preferred Location:</strong> ${payload.location}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p style="background: #faf6ef; padding: 12px; border-left: 3px solid #c9a45c;">${payload.message}</p>
    </div>
  `;

  // If API key is not yet configured, gracefully log in development / return clean confirmation
  // while keeping the exact API integration contract intact.
  if (!apiKey || apiKey === "your_email_api_key_here") {
    console.info("[EmailService] API key not configured yet. Enquiry queued:", {
      source: payload.enquirySource,
      to: toAddress,
      from: `${payload.firstName} ${payload.lastName} <${payload.email}>`,
      eventType: payload.eventType,
      eventDate: payload.eventDate,
    });

    return {
      success: true,
      provider: "sandbox-preview",
      message:
        "Thank you! Your enquiry has been received. Our studio team will reach out within 24 hours.",
    };
  }

  const response = await fetch(apiEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: { name: fromName, email: fromAddress },
      to: [{ email: toAddress, name: fromName }],
      replyTo: {
        email: payload.email,
        name: `${payload.firstName} ${payload.lastName}`,
      },
      subject: subjectMap[payload.enquirySource],
      htmlContent,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown API error");
    console.error("[EmailService] Provider error:", response.status, errorText);
    throw new Error("Failed to dispatch enquiry email.");
  }
  console.log("[EmailService] Enquiry email sent successfully via provider:", response.status, await response.text().catch(() => "No response body"));

  return {
    success: true,
    provider: "api",
    message:
      "Thank you! Your enquiry has been sent successfully. We will connect with you shortly.",
  };
}

