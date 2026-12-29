const fail = (message) => Object.assign(new Error(message), { status: 502 });

function mockSuggestion(title, mode) {
  if (mode === 'description') {
    return { source: 'mock', description: `Complete "${title}". Define the expected result, gather what you need, and review the outcome before closing.` };
  }
  return {
    source: 'mock',
    steps: [`Define what done means for "${title}"`, 'Collect the required information and tools', 'Finish a first version', 'Review and fix issues', 'Share or submit the result']
  };
}

export async function suggest(title, mode) {
  const { AI_API_URL, AI_API_KEY, AI_MODEL } = process.env;
  if (!AI_API_URL || !AI_API_KEY || !AI_MODEL) return mockSuggestion(title, mode);

  const shape = mode === 'steps' ? '{"steps": ["3 to 6 short actionable steps"]}' : '{"description": "2 to 3 sentences"}';

  try {
    const response = await fetch(AI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${AI_API_KEY}` },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [
          { role: 'system', content: `You help plan tasks. Reply only with JSON shaped like ${shape}` },
          { role: 'user', content: title }
        ]
      }),
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error(`AI provider returned ${response.status}: ${await response.text()}`);
    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content.match(/\{[\s\S]*\}/)[0]);
    if (mode === 'steps' && !Array.isArray(result.steps)) throw new Error('Invalid steps');
    if (mode === 'description' && typeof result.description !== 'string') throw new Error('Invalid description');
    return { source: 'ai', ...result };
  } catch (err) {
    console.error(err.message);
    throw fail('AI suggestion failed. Please try again.');
  }
}