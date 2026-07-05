import { NextResponse } from "next/server";
import { mesh, MODELS } from "@/lib/mesh";

export async function POST() {
    try {
        // Hardcoded test string for Day 1
        const testText = "The employee agrees not to work for any competitor for a period of 10 years after termination, anywhere in the universe.";

        const prompt = `
    You are a contract risk analyst. Analyze the following clause and return ONLY valid JSON:
    {
      "risk_level": "Standard" | "Unusual" | "Risky",
      "explanation": "Brief explanation of the risk."
    }
    `;

        const completion = await mesh.chat.completions.create({
            model: MODELS.primary,
            response_format: { type: "json_object" },
            messages: [
                { role: "system", content: prompt },
                { role: "user", content: testText },
            ],
        });

        const content = completion.choices?.[0]?.message?.content;
        if (!content) {
            throw new Error("The model returned an empty response.");
        }

        const result = JSON.parse(content);
        return NextResponse.json({ success: true, data: result, sourceText: testText });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("Mesh API Error:", message);
        return NextResponse.json({ success: false, error: message }, { status: 500 });
    }
}