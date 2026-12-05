"use server";

export async function verifyPassword(password: string): Promise<boolean> {
  const expected = process.env.DEALROOM_PASSWORD;
  return Boolean(expected && password === expected);
}
