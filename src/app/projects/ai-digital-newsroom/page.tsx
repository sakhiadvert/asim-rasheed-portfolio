import type { Metadata } from "next";
import { AiDigitalNewsroomClient } from "@/components/newsroom/AiDigitalNewsroomClient";

export const metadata: Metadata = {
  description:
    "Interactive system case study for AI-Powered Digital Newsroom: an end-to-end 13-stage AI news intelligence, Human-in-the-Loop editorial verification, and automated multimedia distribution pipeline.",
};

export default function AiDigitalNewsroomPage() {
  return <AiDigitalNewsroomClient />;
}
