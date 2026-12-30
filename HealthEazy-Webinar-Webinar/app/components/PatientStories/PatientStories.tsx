"use client";

import React from "react";
import VideoTestimonials from "../VideoTestimonials";

import { CTASource } from "../../lib/client/analytics";

interface PatientStoriesProps {
  onRegisterClick?: (source?: CTASource) => void;
}

export default function PatientStories({ onRegisterClick }: PatientStoriesProps) {
  return <VideoTestimonials onRegisterClick={onRegisterClick} />;
}
