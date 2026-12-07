import { NextRequest, NextResponse } from "next/server";
import {
  ContactEnquiryPayload,
  sendEnquiryEmail,
} from "@/services/emailService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ContactEnquiryPayload>;

    if (!body.firstName?.trim() || !body.lastName?.trim()) {
      return NextResponse.json(
        { error: "Please provide both your first and last name." },
        { status: 400 }
      );
    }

    if (!body.email?.trim() || !EMAIL_REGEX.test(body.email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!body.phone?.trim() || body.phone.trim().length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (!body.message?.trim()) {
      return NextResponse.json(
        { error: "Please tell us a little about your celebration." },
        { status: 400 }
      );
    }

    const result = await sendEnquiryEmail({
      enquirySource: body.enquirySource || "general-contact",
      firstName: body.firstName.trim(),
      lastName: body.lastName.trim(),
      email: body.email.trim(),
      phone: body.phone.trim(),
      eventType: body.eventType?.trim() || "Wedding Photography",
      eventDate: body.eventDate?.trim() || "",
      budget: body.budget?.trim() || "",
      message: body.message.trim(),
      location: body.location?.trim(),
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("[API /contact] Error:", error);
    return NextResponse.json(
      {
        error:
          "We encountered an issue sending your enquiry. Please try again or reach us via WhatsApp.",
      },
      { status: 500 }
    );
  }
}

