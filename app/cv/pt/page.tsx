import type { Metadata } from "next";
import { profilePt } from "../../content/profile-pt";
import { CvDocument, cvLabelsPt } from "../cv-document";

export const metadata: Metadata = {
  title: "Ricardo Miranda - CV (PT)",
  description: `CV de ${profilePt.name}, ${profilePt.headline}.`,
};

export default function CvPtPage() {
  return <CvDocument profile={profilePt} labels={cvLabelsPt} />;
}
