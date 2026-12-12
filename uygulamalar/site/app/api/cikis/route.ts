import { cikisYap } from '../../../sunucu/oyuncu.ts';

export async function POST() {
  await cikisYap();
  return Response.json({ tamam: true });
}
