/** Converte `targetDate` em Date; retorna null quando vazio ou inválido (data ainda não definida). */
export function parseTargetDate(value: string | undefined | null): Date | null {
  if (!value || !value.trim()) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
