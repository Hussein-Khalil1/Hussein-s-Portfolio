import type { Metadata } from "next";
import { Interview } from "./interview";

export const metadata: Metadata = { title: "Interview Hussein" };

export default function InterviewPage() {
  return <Interview />;
}
