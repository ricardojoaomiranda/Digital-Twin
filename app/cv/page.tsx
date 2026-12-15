import type { Metadata } from "next";
import { profile } from "../content/profile";
import { CvDocument, cvLabelsEn } from "./cv-document";

export const metadata: Metadata = {
  title: "Ricardo Miranda - CV",
  description: `CV of ${profile.name}, ${profile.headline}.`,
};

export default function CvPage() {
  return <CvDocument profile={profile} labels={cvLabelsEn} />;
}
