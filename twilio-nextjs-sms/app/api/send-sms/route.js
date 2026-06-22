import { NextResponse } from "next/server";
import { Twilio } from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER;

const client = new Twilio(accountSid, authToken);

export async function POST(request) {
  try {
    const { to, body } = await request.json();

    const message = await client.messages.create({
      body,
      from: twilioPhoneNumber,
      to,
    });

    return NextResponse.json({
      success: true,
      message: "SMS sent successfully!",
      sid: message.sid,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}