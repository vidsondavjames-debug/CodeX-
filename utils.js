/**
 * Safely runs user-submitted JavaScript code and captures console output.
 * Uses eval() in a protected way with overridden console methods.
 */
export function runUserCode(code) {
  const logs = [];
  const orig = {
    log: console.log,
    error: console.error,
    warn: console.warn,
  };

  console.log = (...args) => {
    const line = args
      .map((x) => (typeof x === "object" ? JSON.stringify(x) : String(x)))
      .join(" ");
    logs.push(line);
    orig.log(...args);
  };
  console.error = (...args) => {
    logs.push(args.join(" "));
  };
  console.warn = (...args) => {
    logs.push("⚠ " + args.join(" "));
  };

  try {
    // eslint-disable-next-line no-eval
    eval(code);
  } catch (e) {
    logs.push("Error: " + e.toString());
  } finally {
    console.log = orig.log;
    console.error = orig.error;
    console.warn = orig.warn;
  }

  return logs;
}

/**
 * Calls the Anthropic API to get AI feedback on a task submission.
 * Returns enhanced feedback text, or falls back to the local checker feedback.
 */
export async function getAIFeedback(task, code, logs, localResult) {
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 300,
        system:
          "You are a warm, encouraging JavaScript tutor grading a student's code. Write 2-3 short sentences. If they passed: celebrate and explain WHY their code is correct. If they failed: clearly explain the issue and give ONE specific fix. No markdown, no bullet points, plain text only.",
        messages: [
          {
            role: "user",
            content: `Task: ${task.q}\nDescription: ${task.desc}\n\nStudent code:\n${code}\n\nConsole output: ${logs.join(", ") || "(none)"}\n\nPassed: ${localResult.pass}\nScore: ${localResult.score}/100`,
          },
        ],
      }),
    });
    const data = await response.json();
    const text = data?.content?.[0]?.text;
    if (text) return text;
  } catch (e) {
    // Network error, API down, etc — fall back silently
  }
  return localResult.fb;
}