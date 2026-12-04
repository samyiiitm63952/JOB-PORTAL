import React from "react";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const QuoteIcon = ({ flip = false }) => (
  <svg
    width="20"
    height="15"
    viewBox="0 0 24 18"
    fill="none"
    aria-hidden="true"
    className={flip ? "rotate-180" : ""}
  >
    <path
      d="M9.6 0.5C4.5 2.4 1.2 6.6 1.2 12.1C1.2 15.3 3.3 17.5 6.1 17.5C8.6 17.5 10.5 15.6 10.5 13.1C10.5 10.8 8.9 9 6.7 8.8C6.9 6.1 8.5 4.1 11.1 2.7L9.6 0.5ZM21.9 0.5C16.8 2.4 13.5 6.6 13.5 12.1C13.5 15.3 15.6 17.5 18.4 17.5C20.9 17.5 22.8 15.6 22.8 13.1C22.8 10.8 21.2 9 19 8.8C19.2 6.1 20.8 4.1 23.4 2.7L21.9 0.5Z"
      fill="#702246"
    />
  </svg>
);

const ReviewCard = ({
  name = "",
  subtitle = "",
  image = "",
  rating = 0,
  quote = "",
}) => {
  const stars = Math.min(5, Math.max(0, Math.round(Number(rating) || 0)));
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <article className="relative w-full max-w-[360px] mx-auto mt-2 bg-white rounded-tl-[52px] rounded-tr-lg rounded-bl-sm rounded-br-[44px] shadow-md border border-gray-200/80">
      <div className="bg-[#702246] text-white rounded-tl-[52px] rounded-tr-lg rounded-br-[44px] pb-3.5 pr-5 flex items-center gap-3.5">
        <Avatar className="-mt-2 -ml-2 w-24 h-24 shrink-0 bg-[#f3f1ed] shadow-sm">
          <AvatarImage src={image || undefined}  alt={name} />
          <AvatarFallback className="bg-[#f3f1ed]  text-xl font-bold text-[#702246]">
            {initials || "?"}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0">
          <h3 className="font-bold text-[15px] leading-snug text-white">
            {name}
          </h3>
          {subtitle && (
            <p className="text-[13px] leading-snug text-white/90 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="px-5 pt-3.5 pb-5 bg-white rounded-bl-sm rounded-br-[44px]">
        <div className="flex items-center justify-between mb-2">
          <QuoteIcon />
          <div
            className="flex items-center gap-0.5"
            aria-label={`${stars} out of 5 stars`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-4 h-4 ${
                  star <= stars
                    ? "fill-amber-400 text-amber-400"
                    : "fill-gray-200 text-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-[14.5px] leading-[1.45] text-[#1f2937]">{quote}</p>

        <div className="flex justify-end mt-1.5 pr-3">
          <QuoteIcon flip />
        </div>
      </div>
    </article>
  );
};

export default ReviewCard;
