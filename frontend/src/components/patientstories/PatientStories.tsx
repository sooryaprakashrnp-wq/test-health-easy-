"use client";

import React from "react";
import VideoTestimonials from "../videotestimonials";

import { CTASource } from "../../utils/analytics";

interface PatientStoriesProps {
  onRegisterClick?: (source?: CTASource) => void;
}

export default function PatientStories({ onRegisterClick }: PatientStoriesProps) {
  return <VideoTestimonials onRegisterClick={onRegisterClick} />;
}
