import { ClipboardCheck, FileSearch, ShieldCheck } from "lucide-react";

export const vettingSteps = [
  { icon: ClipboardCheck, title: "Tell us what you need", body: "Reach our team on Telegram or by email. Start with the platform name and the type of task. No account details or screenshots." },
  { icon: FileSearch, title: "We vet the request", body: "Our team checks the platform’s rules. If they’re unclear, we ask the platform’s team for written confirmation before going ahead." },
  { icon: ShieldCheck, title: "We tell you what’s allowed", body: "If outside help is allowed, we explain the platform-approved way to invite a reviewer. If it’s not allowed or not confirmed, we don’t handle the account." },
] as const;
