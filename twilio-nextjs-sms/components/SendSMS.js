"use client";

import { useState } from "react";

export default function SendSMS() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    const res = await fetch("/api/send-sms", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ to: phoneNumber, body: message }),
    });

    const data = await res.json();
    setResponse(data);
    setLoading(false);
  };

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-6 py-12">
      <div className="w-full rounded-lg border p-6 shadow-sm">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold">Send SMS via Twilio</h1>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="phoneNumber">
              Phone Number
            </label>
            <input
              className="w-full rounded-md border px-4 py-3 outline-none"
              type="text"
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+9188888XXXXX"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="message">
              Message
            </label>
            <textarea
              className="min-h-32 w-full resize-y rounded-md border px-4 py-3 outline-none"
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter your message here"
              required
            />
          </div>

          <button
            className="w-full rounded-md border px-4 py-3 font-medium disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send SMS"}
          </button>
        </form>

        {response && (
          <div className="mt-8 rounded-md border p-4">
            <h3 className="mb-2 text-lg font-medium">Response</h3>
            <p className="leading-7">
              {response.success
                ? "SMS sent successfully!"
                : "Failed to send SMS"}
            </p>
            {response.sid && (
              <p className="mt-2 break-all leading-7">
                Message SID: {response.sid}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
