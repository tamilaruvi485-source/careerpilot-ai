// Pure helper functions for parsing and validating the AI response.
// Extracted from api/analyze.js so they can be unit tested directly
// without mocking HTTP requests.

/**
 * Strips accidental markdown code fences from a raw text response.
 */
export function stripCodeFences(rawText) {
    if (typeof rawText !== "string") return "";
    return rawText.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
  }
  
  /**
   * Validates that a parsed object matches the exact structured shape
   * the AI Career Analyzer requires:
   * {
   *   matchScore: number,
   *   requiredSkills: string[],
   *   strengths: string[],
   *   missingSkills: string[],
   *   suggestions: string[],
   *   interviewQuestions: string[]
   * }
   */
  export function isValidAnalysisResult(parsed) {
    if (!parsed || typeof parsed !== "object") return false;
  
    const hasValidScore =
      typeof parsed.matchScore === "number" &&
      Number.isFinite(parsed.matchScore);
  
    const arrayFields = [
      "requiredSkills",
      "strengths",
      "missingSkills",
      "suggestions",
      "interviewQuestions",
    ];
  
    const hasValidArrays = arrayFields.every(
      (field) =>
        Array.isArray(parsed[field]) &&
        parsed[field].every((item) => typeof item === "string")
    );
  
    return hasValidScore && hasValidArrays;
  }
  
  /**
   * Parses raw AI text output into a validated structured result.
   * Returns { success: true, data } or { success: false, reason }.
   * Never throws — all failure paths are returned, not thrown.
   */
  export function parseAnalysisResponse(rawText) {
    if (!rawText || typeof rawText !== "string" || !rawText.trim()) {
      return { success: false, reason: "empty_response" };
    }
  
    const cleaned = stripCodeFences(rawText);
  
    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      return { success: false, reason: "malformed_json" };
    }
  
    if (!isValidAnalysisResult(parsed)) {
      return { success: false, reason: "invalid_shape" };
    }
  
    return { success: true, data: parsed };
  }