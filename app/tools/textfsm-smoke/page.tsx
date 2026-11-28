import { notFound } from "next/navigation";
import { TextFsmSmoke } from "./TextFsmSmoke";

export const metadata = { robots: { index: false, follow: false } };

export default function Page() {
  if (process.env.TEXTFSM_SMOKE !== "1") notFound();
  return <TextFsmSmoke />;
}
