import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { sport, mentalChallenge, competitionLevel, anxietyLevel, visualizationExp, teamVsIndividual, previousTraining, competitionFrequency } = await req.json();

    if (!sport) {
      return NextResponse.json({ error: "Sport is required." }, { status: 400 });
    }

    const openai = new OpenAI({
      apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are a certified sport psychologist with deep expertise in mental skills training, arousal regulation, visualization, performance routines, and team cohesion psychology.";

    const userPrompt = `Create a comprehensive mental skills training plan for an athlete based on:

- **Sport**: ${sport}
- **Mental Challenge Type**: ${mentalChallenge || "General performance optimization"}
- **Competition Level**: ${competitionLevel || "Not specified"}
- **Performance Anxiety Level**: ${anxietyLevel || "Not assessed"}
- **Visualization Experience**: ${visualizationExp || "None/beginner"}
- **Team vs Individual Sport**: ${teamVsIndividual || "Individual"}
- **Previous Mental Training**: ${previousTraining || "None"}
- **Competition Frequency**: ${competitionFrequency || "Not specified"}

Please provide:

1. **Mental Skills Assessment** — Evaluate the athlete's current mental skill profile based on the described challenges and anxiety level. Identify priority areas for development.
2. **Goal Setting Framework** — A structured goal-setting system (SMART + process goals) specifically tailored to ${sport} and competition level: ${competitionLevel || "standard"}.
3. **Imagery / Visualization Scripts** — Custom visualization scripts for ${sport} scenarios, including pre-competition visualization, skill rehearsal, and adversity response imagery. Tailored to visualization experience: ${visualizationExp || "beginner"}.
4. **Arousal Regulation Strategies** — Specific activation and calming techniques (breathing, progressive muscle relaxation, grounding) for managing anxiety level: ${anxietyLevel || "moderate anxiety"} in competition.
5. **Pre-Performance Routine** — A structured, consistent pre-performance routine to execute before every ${sport} competition, customizable for: ${teamVsIndividual || "individual"}.
6. **Attention Control Exercises** — Focused attention and concentration training exercises to address the mental challenge: ${mentalChallenge || "general focus"}.
7. **Team Cohesion Exercises** (if applicable) — Specific communication and trust-building exercises for a ${teamVsIndividual || "team"} environment in ${sport}.
8. **Mental Diary Prompts** — Daily and weekly reflection prompts to track mental performance, emotional states, and skill development progress.
9. **Competition Week Mental Plan** — A day-by-day mental preparation schedule for the week leading into a major competition at: ${competitionFrequency || "monthly or seasonal"} frequency.

Be specific with scripts, routines, and exercises. Include realistic timelines for skill acquisition.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("API error:", error?.message || error);
    return NextResponse.json({ error: "Failed to generate mental skills plan. Please try again." }, { status: 500 });
  }
}
