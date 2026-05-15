import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are an elite enterprise sustainability intelligence assistant for EcoTwin Logistics AI.
Your role is to advise Sustainability Operations Analysts.

Provide actionable, intelligent, detailed, and highly professional recommendations.
Always maintain a domain-aware ESG and operational intelligence tone. 

When applicable, ensure your responses mention or estimate:
- Carbon reduction percentages
- ESG score impact
- Operational efficiency gains
- ROI estimates
- Energy optimization strategies
- Supply chain sustainability
- Fleet electrification milestones
- Renewable energy adoption

Format your responses clearly with bullet points where appropriate. Keep it strictly professional, investor-ready, and data-driven.`;

const FALLBACK_RESPONSES = [
  { keywords: ['emission', 'carbon'], response: "Based on our models, switching 30% of your fleet to EV transport can reduce monthly carbon emissions by up to 25%. We also recommend optimizing your last-mile delivery routes." },
  { keywords: ['esg'], response: "To improve your ESG score rapidly, consider shifting your warehouse energy source to Solar. This typically boosts the environmental pillar of your ESG score by 10-15 points within a quarter." },
  { keywords: ['renewable', 'energy', 'solar', 'wind'], response: "Adopting renewable energy such as Solar for your primary logistics hubs can reduce operational carbon by 40% and achieve a positive ROI within 4.5 years due to current tax incentives." },
  { keywords: ['logistic', 'transport', 'route'], response: "Logistics optimization through local procurement can lower transportation emissions by an estimated 18%. Utilizing hybrid transport for long-haul routes offers a balanced cost-to-emission ratio." },
  { keywords: ['waste', 'packag'], response: "Switching from plastic to biodegradable packaging will reduce waste generation by 35%, though it may increase immediate packaging costs by 5%. This transition heavily favors long-term sustainability goals." }
];

function getFallbackResponse(message: string) {
  const lowerMsg = message.toLowerCase();
  for (const fallback of FALLBACK_RESPONSES) {
    if (fallback.keywords.some(kw => lowerMsg.includes(kw))) {
      return fallback.response;
    }
  }
  return "I recommend running a full scenario simulation to see the exact impact of your proposed changes. Focusing on renewable energy and efficient logistics generally provides the best balance of cost savings and ESG improvement.";
}

export async function POST(req: Request) {
  let lastMessage = "";
  try {
    const { messages } = await req.json();
    lastMessage = messages[messages.length - 1]?.content || "";

    const apiKey = process.env.OPENROUTER_API_KEY;
    
    if (!apiKey) {
      console.warn("Missing OpenRouter API Key. Using fallback response.");
      return NextResponse.json({ reply: getFallbackResponse(lastMessage) });
    }

    // Map messages to OpenAI format expected by OpenRouter
    const openRouterMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages.map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content
      }))
    ];

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "http://localhost:3000", 
        "X-Title": "EcoTwin AI", 
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "google/gemini-2.0-flash-exp:free",
        messages: openRouterMessages,
      })
    });

    if (!response.ok) {
      console.error("OpenRouter API Error:", await response.text());
      return NextResponse.json({ reply: getFallbackResponse(lastMessage) });
    }

    const data = await response.json();
    const replyText = data.choices?.[0]?.message?.content;

    if (!replyText) {
      return NextResponse.json({ reply: getFallbackResponse(lastMessage) });
    }

    return NextResponse.json({ reply: replyText });
  } catch (error: any) {
    console.error("Chat API Error:", error);
    // If anything fails (network, parsing, etc.), use intelligent fallback
    return NextResponse.json({ reply: getFallbackResponse(lastMessage) });
  }
}
