import React, { useState } from "react";
import { Star } from "lucide-react";

const OpeningQuoteIcon = () => (
  <svg
    width="22"
    height="16"
    viewBox="0 0 24 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M9.6 0.5C4.5 2.4 1.2 6.6 1.2 12.1C1.2 15.3 3.3 17.5 6.1 17.5C8.6 17.5 10.5 15.6 10.5 13.1C10.5 10.8 8.9 9 6.7 8.8C6.9 6.1 8.5 4.1 11.1 2.7L9.6 0.5ZM21.9 0.5C16.8 2.4 13.5 6.6 13.5 12.1C13.5 15.3 15.6 17.5 18.4 17.5C20.9 17.5 22.8 15.6 22.8 13.1C22.8 10.8 21.2 9 19 8.8C19.2 6.1 20.8 4.1 23.4 2.7L21.9 0.5Z"
      fill="#702246"
    />
  </svg>
);

const ClosingQuoteIcon = () => (
  <svg
    width="22"
    height="16"
    viewBox="0 0 24 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M14.4 17.5C19.5 15.6 22.8 11.4 22.8 5.9C22.8 2.7 20.7 0.5 17.9 0.5C15.4 0.5 13.5 2.4 13.5 4.9C13.5 7.2 15.1 9 17.3 9.2C17.1 11.9 15.5 13.9 12.9 15.3L14.4 17.5ZM2.1 17.5C7.2 15.6 10.5 11.4 10.5 5.9C10.5 2.7 8.4 0.5 5.6 0.5C3.1 0.5 1.2 2.4 1.2 4.9C1.2 7.2 2.8 9 5 9.2C4.8 11.9 3.2 13.9 0.6 15.3L2.1 17.5Z"
      fill="#702246"
    />
  </svg>
);

const Reviewcard = ({
  name = "Aarav Sharma",
  subtitle = "Software Engineer at Atlassian, Bengaluru, India",
  image = "",
  rating = 5,
  quote = "Finding verified tech openings and tracking every application stage in one place made my job switch effortless. The recruiter responses were quick and transparent throughout!",
}) => {
  const [imgError, setImgError] = useState(false);

  const clampedRating = Math.min(5, Math.max(0, Math.round(Number(rating) || 0)));

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <article className="w-full max-w-[360px] mx-auto bg-white rounded-tl-[54px] rounded-tr-lg rounded-bl-sm rounded-br-[44px] shadow-md overflow-hidden border border-gray-200/80">
      {/* Top curved maroon banner */}
      <div className="bg-[#702246] text-white rounded-tl-[54px] rounded-br-[44px] pt-1.5 pl-1.5 pb-3.5 pr-5 flex items-center gap-3.5">
        <div className="w-24 h-24 rounded-full bg-[#f3f1ed] overflow-hidden shrink-0 flex items-center justify-center">
          {image && !imgError ? (
            <img
              src={image}
              alt={name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-xl font-bold text-[#702246] select-none">
              {initials || "JP"}
            </span>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-bold text-[15px] leading-snug text-white">
            {name}
          </h3>
          <p className="text-[13px] leading-snug text-white/90 mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>

      {/* White testimonial body */}
      <div className="px-5 pt-3.5 pb-5 bg-white">
        <div className="flex items-center justify-between mb-2">
          <OpeningQuoteIcon />
          <div
            className="flex items-center gap-0.5"
            aria-label={`${clampedRating} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= clampedRating
                    ? "fill-amber-400 text-amber-400"
                    : "fill-gray-200 text-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-[14.5px] leading-[1.45] text-[#1f2937]">
          {quote}
        </p>

        <div className="flex justify-end mt-1.5 pr-3">
          <ClosingQuoteIcon />
        </div>
      </div>
    </article>
  );
};

export default Reviewcard;
