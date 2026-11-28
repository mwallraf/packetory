import { notFound } from "next/navigation";
import { TextFsmWorkspace } from "./TextFsmWorkspace";

export const metadata = {
  title: "TextFSM Parser — Packetory",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (process.env.TEXTFSM_TRIAL !== "1") notFound();
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="text-[32px] leading-tight font-semibold">TextFSM Parser</h1>
      <p className="mt-2 text-muted-foreground">Turn device command output into structured rows. Parsing stays in your browser.</p>
      <div className="mt-6"><TextFsmWorkspace /></div>
    </main>
  );
}
