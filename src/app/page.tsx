import { cookies } from "next/headers";
import { COOKIE, verifyToken } from "@/lib/auth";
import Gate from "@/components/Gate";
import Experience from "@/components/Experience";

export const dynamic = "force-dynamic";

export default async function Home() {
  let liberado = false;
  try {
    liberado = verifyToken((await cookies()).get(COOKIE)?.value);
  } catch {
    liberado = false;
  }
  return liberado ? <Experience /> : <Gate />;
}
