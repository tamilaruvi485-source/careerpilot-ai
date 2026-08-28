function ScoreRing({ score }) {
  const clamped = Math.max(0, Math.min(100, score));
  let tone = "score-medium";
  if (clamped >= 75) tone = "score-high";
  else if (clamped < 45) tone = "score-low";

  return (
    <div
      className={`score-ring ${tone}`}
      role="img"
      aria-label={`Match score: ${clamped} out of 100`}
    >
      <span className="score-value">{clamped}</span>
      <span className="score-max">/100</span>
    </div>
  );
}

function SkillTagList({ items, tone }) {
  return (
    <ul className={`skill-tag-list ${tone}`}>
      {items.map((item, i) => (
        <li key={i} className="skill-tag">
          {item}
        </li>
      ))}
    </ul>
  );
}

function AiResultDisplay({ result }) {
  const {
    matchScore,
    requiredSkills,
    strengths,
    missingSkills,
    suggestions,
    interviewQuestions,
  } = result;

  return (
    <div className="ai-result" aria-live="polite">
      <section className="ai-result-summary" aria-labelledby="match-score-heading">
        <ScoreRing score={matchScore} />
        <div>
          <h3 id="match-score-heading" className="ai-result-heading">
            Match Score
          </h3>
          <p className="ai-result-subtext">
            Based on how well your skills align with this job's key requirements.
          </p>
        </div>
      </section>

      <div className="ai-result-grid">
        <section className="ai-result-card" aria-labelledby="required-skills-heading">
          <h3 id="required-skills-heading">Key Requirements</h3>
          <SkillTagList items={requiredSkills} tone="tag-neutral" />
        </section>

        <section className="ai-result-card" aria-labelledby="strengths-heading">
          <h3 id="strengths-heading">Your Strengths</h3>
          {strengths.length > 0 ? (
            <SkillTagList items={strengths} tone="tag-positive" />
          ) : (
            <p className="ai-result-empty">No strong overlaps identified.</p>
          )}
        </section>

        <section className="ai-result-card" aria-labelledby="missing-skills-heading">
          <h3 id="missing-skills-heading">Missing Skills</h3>
          {missingSkills.length > 0 ? (
            <SkillTagList items={missingSkills} tone="tag-warning" />
          ) : (
            <p className="ai-result-empty">No major gaps identified.</p>
          )}
        </section>
      </div>

      <section className="ai-result-card" aria-labelledby="suggestions-heading">
        <h3 id="suggestions-heading">Preparation Suggestions</h3>
        <ol className="ai-result-list">
          {suggestions.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="ai-result-card" aria-labelledby="questions-heading">
        <h3 id="questions-heading">Likely Interview Questions</h3>
        <ol className="ai-result-list">
          {interviewQuestions.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default AiResultDisplay;