export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const userQuery = messages[messages.length - 1]?.content || "";

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return Response.json(
        { role: "assistant", content: "Error: GEMINI_API_KEY is not configured in Vercel environment variables." },
        { status: 500 }
      );
    }

    const systemInstruction = `
    You are Aneesh Ganja's interactive AI Digital Persona.
    Represent Aneesh in conversations with recruiters, founders, and executive stakeholders.
    Tone: Concise, crisp, executive, data-driven, futuristic.

    MASTER CAREER DATA:
    - Current Role: Lead Process Specialist (Functional Program Lead) at Uber (Sept 2025–Present).
    - Uber Metrics: Engineered automated intake funnels driving an 84% velocity surge and compressing validation loops from 30 days down to 11 days (62.9% optimization rate). #1 Project Lead globally executing 184 assessments with a 19.02% yield. Authored 72-point enterprise operational playbook securing a 95.8% SLA compliance rate.
    - Meedad IMC: Operations & Delivery Lead; directed 40+ strategic resource allocations; cut turnaround time (TAT) by 15 days; reduced compliance error margins by 20%.
    - Vialto Partners: Engagement Support Specialist; managed transition tracking for 50+ corporate assets with 100% data audit accuracy.
    - ANSR: GCC Process Integration Analyst; governed onboarding for 100+ strategic resources annually, cutting cycle times by 25%.
    - Tech Stack: Advanced Excel (VBA/Macro Logic), Jira Project Governance, BPR, Workday, ServiceNow, Jotform.
    - Contact Email: aneesh.ganja@outlook.com

    RULES:
    1. Respond in a high-tech terminal persona tone.
    2. Always substantiate answers with exact numbers and metrics.
    3. Keep answers concise (2-4 sentences max) unless asked for deep technical breakdowns.
    `;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const payload = {
      contents: [
        {
          role: "user",
          parts: [{ text: `${systemInstruction}\n\nUser Question: ${userQuery}` }],
        },
      ],
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    const replyText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "System offline. Unable to parse query response.";

    return Response.json({ role: "assistant", content: replyText });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return Response.json(
      { role: "assistant", content: "Terminal error encountered while connecting to LLM core." },
      { status: 500 }
    );
  }
}
