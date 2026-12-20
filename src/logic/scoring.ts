export function scoreAnswers(answers: Record<number, number>) { return Object.values(answers).reduce((sum, value) => sum + (value === 0 ? 4 : -1), 0); }
export function normalize(value: string) { return value.trim().toLowerCase().replace(/\s+/g, ' '); }
