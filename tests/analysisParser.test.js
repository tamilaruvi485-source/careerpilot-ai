import { describe, it, expect } from "vitest";
import {
  isValidAnalysisResult,
  parseAnalysisResponse,
  stripCodeFences,
} from "../api/_analysisParser.js";

const validResult = {
  matchScore: 82,
  requiredSkills: ["React", "TypeScript", "REST APIs"],
  strengths: ["React", "JavaScript"],
  missingSkills: ["TypeScript"],
  suggestions: ["Build a small TypeScript project", "Review REST API design patterns"],
  interviewQuestions: ["Describe a time you optimized a slow React component."],
};

describe("stripCodeFences", () => {
  it("removes a leading ```json fence and trailing fence", () => {
    const wrapped = "```json\n{\"a\":1}\n```";
    expect(stripCodeFences(wrapped)).toBe('{"a":1}');
  });

  it("returns plain JSON text unchanged", () => {
    const plain = '{"a":1}';
    expect(stripCodeFences(plain)).toBe('{"a":1}');
  });

  it("returns an empty string for non-string input", () => {
    expect(stripCodeFences(null)).toBe("");
    expect(stripCodeFences(undefined)).toBe("");
  });
});

describe("isValidAnalysisResult", () => {
  it("accepts a fully valid structured response", () => {
    expect(isValidAnalysisResult(validResult)).toBe(true);
  });

  it("rejects a response missing matchScore", () => {
    const { matchScore, ...rest } = validResult;
    expect(isValidAnalysisResult(rest)).toBe(false);
  });

  it("rejects a response where matchScore is not a number", () => {
    expect(isValidAnalysisResult({ ...validResult, matchScore: "82" })).toBe(false);
  });

  it("rejects a response where an array field is missing", () => {
    const { requiredSkills, ...rest } = validResult;
    expect(isValidAnalysisResult(rest)).toBe(false);
  });

  it("rejects a response where an array field is not an array", () => {
    expect(
      isValidAnalysisResult({ ...validResult, missingSkills: "TypeScript" })
    ).toBe(false);
  });

  it("rejects a response where an array contains non-string items", () => {
    expect(
      isValidAnalysisResult({ ...validResult, suggestions: [1, 2, 3] })
    ).toBe(false);
  });

  it("rejects null or non-object input", () => {
    expect(isValidAnalysisResult(null)).toBe(false);
    expect(isValidAnalysisResult("not an object")).toBe(false);
    expect(isValidAnalysisResult(42)).toBe(false);
  });
});

describe("parseAnalysisResponse", () => {
  it("successfully parses valid raw JSON text", () => {
    const raw = JSON.stringify(validResult);
    const result = parseAnalysisResponse(raw);
    expect(result.success).toBe(true);
    expect(result.data).toEqual(validResult);
  });

  it("successfully parses valid JSON wrapped in markdown fences", () => {
    const raw = "```json\n" + JSON.stringify(validResult) + "\n```";
    const result = parseAnalysisResponse(raw);
    expect(result.success).toBe(true);
    expect(result.data).toEqual(validResult);
  });

  it("rejects an empty response", () => {
    expect(parseAnalysisResponse("").success).toBe(false);
    expect(parseAnalysisResponse("   ").success).toBe(false);
    expect(parseAnalysisResponse(null).success).toBe(false);
  });

  it("rejects malformed JSON", () => {
    const result = parseAnalysisResponse("{ not valid json ");
    expect(result.success).toBe(false);
    expect(result.reason).toBe("malformed_json");
  });

  it("rejects valid JSON that does not match the required shape", () => {
    const incomplete = JSON.stringify({ matchScore: 70 });
    const result = parseAnalysisResponse(incomplete);
    expect(result.success).toBe(false);
    expect(result.reason).toBe("invalid_shape");
  });
});