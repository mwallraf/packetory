import type { FaqItem } from "@/lib/seo/jsonld";

export const faqItems: readonly FaqItem[] = [
  {
    question: "What does TextFSM do?",
    answer: "TextFSM uses a template to turn command output into rows. Value declarations name the fields to capture, and rules match lines of output and decide when to save a row.",
  },
  {
    question: "How do I find a template for my device?",
    answer: "Open Browse templates and search the Network to Code catalog by platform or command. Select a template to load it, then use Edit template if your device output needs a different rule.",
  },
  {
    question: "Where does parsing run?",
    answer: "TextFSM runs in a browser worker. Packetory serves the parser and catalog files, and your pasted command output and custom template stay in your browser.",
  },
  {
    question: "Why did my parse return no rows?",
    answer: "Check that the template matches the platform and exact command, and that the pasted output includes any expected headers. If you wrote the template, check the matching rules and which rules record a row.",
  },
];
