import React, { useState } from "react";
import ReviewCard from "./ReviewCard";

const leftColumnReviews = [
  {
    name: "Aarav Sharma",
    subtitle: "Software Engineer at Atlassian, Bengaluru, India",
    rating: 5,
    quote:
      "Finding verified tech openings and tracking every application stage in one place made my job switch effortless. The recruiter responses were quick and transparent throughout!",
  },
  {
    name: "Priya Nair",
    subtitle: "Frontend Developer at Razorpay, Bengaluru, India",
    rating: 5,
    quote:
      "Bookmarking roles and uploading my resume once saved hours every week. I landed three interviews within ten days of completing my profile.",
  },
  {
    name: "Rohan Verma",
    subtitle: "Backend Engineer at CRED, Bengaluru, India",
    rating: 4,
    quote:
      "Clean job filters and clear role requirements helped me target the exact backend openings matching my skills without sifting through spam listings.",
  },
  {
    name: "Ananya Gupta",
    subtitle: "Product Designer at Flipkart, Gurugram, India",
    rating: 5,
    quote:
      "Being able to see real-time application status updates kept the whole interview journey stress-free and structured from day one.",
  },
];

const rightColumnReviews = [
  {
    name: "Vikramaditya Rao",
    subtitle: "Engineering Manager at Microsoft, Hyderabad, India",
    rating: 5,
    quote:
      "Managing company profiles, posting drives, and reviewing candidate resumes from a single dashboard cut our shortlisting turnaround significantly.",
  },
  {
    name: "Sneha Kulkarni",
    subtitle: "Data Analyst at Zomato, Pune, India",
    rating: 4,
    quote:
      "The curated listings across top product startups gave me direct visibility to hiring teams that actually review applications promptly.",
  },
  {
    name: "Kabir Mehta",
    subtitle: "Cloud Architect at Amazon, Hyderabad, India",
    rating: 5,
    quote:
      "Simple onboarding, fast keyword search, and instant applicant filtering make this portal stand out for both candidates and recruiters.",
  },
  {
    name: "Neha Deshmukh",
    subtitle: "Talent Acquisition Lead at Swiggy, Mumbai, India",
    rating: 5,
    quote:
      "Reviewing structured applicant profiles and updating candidate status in one click makes campus and lateral hiring seamless.",
  },
];

const fadeMaskStyle = {
  maskImage:
    "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
};

const ReviewSection = () => {
  const [hoveredId, setHoveredId] = useState(null);

  const renderColumnCard = (item, cardKey) => (
    <div
      key={cardKey}
      onMouseEnter={() => setHoveredId(cardKey)}
      onMouseLeave={() => setHoveredId(null)}
      className={`transition-all duration-300 cursor-pointer ${
        hoveredId && hoveredId !== cardKey ? "blur-[2px] opacity-75" : ""
      } ${hoveredId === cardKey ? "scale-105 relative z-20" : ""}`}
    >
      <ReviewCard
        name={item.name}
        subtitle={item.subtitle}
        rating={item.rating}
        quote={item.quote}
      />
    </div>
  );

  return (
    <section className="max-w-7xl select-none mx-auto my-20 px-4 md:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
        {/* Left Context Column */}
        <div className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide bg-purple-100 text-[#6B3AC2]">
            Community Voices
          </span>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight text-gray-900">
            Trusted by <span className="text-[#6B3AC2]">Candidates</span> &{" "}
            <span className="text-[#FA4F09]">Hiring Teams</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Hear how engineers, designers, and recruiters across India connect
            faster and streamline their hiring journey. Hover any card to focus
            and read.
          </p>
        </div>

        {/* Right Dual-Column Vertical Marquee */}
        <div
          className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 h-[540px] overflow-hidden"
          style={fadeMaskStyle}
        >
          {/* Column 1: Moving Up */}
          <div className="marquee-column h-full overflow-hidden px-3">
            <div
              className="flex flex-col gap-6 pb-6 animate-marquee-up"
              style={{
                animationPlayState: hoveredId ? "paused" : "running",
              }}
            >
              {[...leftColumnReviews, ...leftColumnReviews].map((item, idx) =>
                renderColumnCard(item, `left-${idx}`)
              )}
            </div>
          </div>

          {/* Column 2: Moving Down */}
          <div className="marquee-column hidden md:block h-full overflow-hidden px-3">
            <div
              className="flex flex-col gap-6 pb-6 animate-marquee-down"
              style={{
                animationPlayState: hoveredId ? "paused" : "running",
              }}
            >
              {[...rightColumnReviews, ...rightColumnReviews].map((item, idx) =>
                renderColumnCard(item, `right-${idx}`)
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
