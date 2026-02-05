import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message required" },
        { status: 400 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { reply: "AI service is not configured yet." },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama3-8b-8192",
          messages: [
            { role: "system", content: "You are a helpful AI assistant." },
            { role: "user", content: message },
          ],
          temperature: 0.7,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Groq API Error:", data);
      return NextResponse.json(
        {
          reply:
            "The AI service is temporarily unavailable. Please try again later.",
        },
        { status: 500 }
      );
    }

    // ✅ SAFE AI RESPONSE HANDLING
    const aiReply =
      data?.choices?.[0]?.message?.content?.trim() ||
      "Sorry, I couldn’t generate a response right now. Please try again.";

    return NextResponse.json({ reply: aiReply });
  } catch (err) {
    console.error("Server Error:", err);
    return NextResponse.json(
      {
        reply:
          "Something went wrong on the server. Please try again later.",
      },
      { status: 500 }
    );
  }
}
