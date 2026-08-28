// Vercel serverless function.
// Runs server-side only — the Gemini API key never reaches the browser.

import { parseAnalysisResponse } from "./_analysisParser.js";

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent";

function buildPrompt(jobDescription, userSkills) {
  return `You are a career-preparation assistant embedded inside a job application tracker.
A candidate has pasted a job description and their own skills. Analyze the fit and respond with ONLY valid JSON, no markdown, no prose, no code fences — just the raw JSON object, matching this exact shape:

{
  "matchScore": number (0-100, overall fit based on required skills vs candidate skills),
  "requiredSkills": string[] (5-8 key skills/requirements extracted from the job description),
  "strengths": string[] (3-5 candidate skills that align well with the job),
  "missingSkills": string[] (3-6 important skills/requirements the candidate's skills do not cover),
  "suggestions": string[] (3-5 concrete, practical preparation suggestions, e.g. what to study, build, or practice),
  "interviewQuestions": string[] (3-5 realistic interview questions likely for this specific role, based on the job description)
}

Job Description:
"""
${jobDescription.trim().slice(0, 6000)}
"""

Candidate Skills:
"""
${userSkills.trim().slice(0, 1000)}
"""

Respond with ONLY the JSON object described above.`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { jobDescription, userSkills } = req.body || {};

  if (
    !jobDescription ||
    typeof jobDescription !== "string" ||
    jobDescription.trim().length < 30
  ) {
    return res.status(400).json({
      error: "Job description is required and should be a real description (30+ characters).",
    });
  }

  if (!userSkills || typeof userSkills !== "string" || userSkills.trim().length < 3) {
    return res.status(400).json({
      error: "Your skills are required.",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("Missing GEMINI_API_KEY environment variable.");
    return res.status(500).json({
      error: "AI service is not configured. Please try again later.",
    });
  }

  const prompt = buildPrompt(jobDescription, userSkills);

  let response;
  try {
    response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 1200,
          responseMimeType: "application/json",
        },
      }),
    });
  } catch (networkErr) {
    // Network failure reaching Gemini (DNS, timeout, connection reset, etc.)
    console.error("Network error calling Gemini API:", networkErr);
    return res.status(502).json({
      error: "Could not reach the AI service. Please try again.",
    });
  }

  if (response.status === 429) {
    console.error("Gemini API rate limit hit (429).");
    return res.status(429).json({
      error: "The AI service is receiving too many requests right now. Please try again shortly.",
    });
  }

  if (response.status === 401 || response.status === 403) {
    const errText = await response.text().catch(() => "");
    console.error("Gemini API authentication error:", response.status, errText);
    return res.status(500).json({
      error: "AI service is not configured correctly. Please try again later.",
    });
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    console.error("Gemini API error:", response.status, errText);
    return res.status(502).json({
      error: "The AI service could not process this request. Please try again.",
    });
  }

  let data;
  try {
    data = await response.json();
  } catch (jsonErr) {
    console.error("Failed to parse Gemini HTTP response as JSON:", jsonErr);
    return res.status(502).json({
      error: "The AI returned an unexpected response. Please try again.",
    });
  }

  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  const result = parseAnalysisResponse(rawText);

  if (!result.success) {
    console.error("AI response validation failed:", result.reason, rawText);
    const friendlyMessage =
      result.reason === "empty_response"
        ? "The AI returned an empty response. Please try again."
        : "The AI returned an unexpected response. Please try again.";
    return res.status(502).json({ error: friendlyMessage });
  }

  return res.status(200).json(result.data);
}