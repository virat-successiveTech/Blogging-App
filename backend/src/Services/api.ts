// src/Services/api.ts
export const ok = <T>(data: T) => ({ success: true, data });
export const fail = (message: string, code?: string, details?: unknown) =>
  ({ success: false, error: { message, code, details }});
