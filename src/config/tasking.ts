import { ClipboardCheck, FileSearch, ShieldCheck } from "lucide-react";

export const vettingSteps = [
  { icon: ClipboardCheck, title: "Tell us what you need", body: "Reach our team on Telegram or by email. Start with the platform name and the type of task. No account details or screenshots." },
  { icon: FileSearch, title: "We vet the request", body: "Our team checks the platform’s rules. If they’re unclear, we ask the platform’s team for written confirmation before going ahead." },
  { icon: ShieldCheck, title: "We tell you what’s allowed", body: "If the rules allow it, we arrange a voice call. Screen sharing is optional and only used when allowed. If permission is unclear, we don’t guide live work on that platform." },
] as const;
