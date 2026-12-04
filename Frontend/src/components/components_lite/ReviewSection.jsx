import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, MessageSquarePlus, Star } from "lucide-react";
import ReviewCard from "./ReviewCard";
import { REVIEW_API_ENDPOINT } from "@/utils/data";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";

const fadeMaskStyle = {
  maskImage:
    "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
};

const mapApiReview = (item) => ({
  id: item._id,
  name: item.user?.fullname || "Verified User",
  subtitle: item.user?.profile?.bio || item.user?.role || "Community Member",
  image: item.user?.profile?.profilePhoto || "",
  rating: item.rating ?? 5,
  quote: item.reviewtext,
});

const ReviewSection = () => {
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);

  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${REVIEW_API_ENDPOINT}/getAllReviews`);
      if (res.data?.success && Array.isArray(res.data.reviews)) {
        const realReviews = res.data.reviews
          .filter((item) => item?.reviewtext)
          .map(mapApiReview);
        setReviews(realReviews);
      }
    } catch (error) {
      console.log("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleOpenModal = () => {
    if (!user) {
      toast.info("Please login first to share a review");
      navigate("/login");
      return;
    }
    setOpen(true);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!text.trim()) {
      toast.error("Please write your review before submitting");
      return;
    }
    try {
      setSubmitting(true);
      const res = await axios.post(
        `${REVIEW_API_ENDPOINT}/postreview`,
        { text: text.trim(), rating },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );
      if (res.data?.success) {
        toast.success(res.data.message || "Review submitted successfully");
        setText("");
        setRating(5);
        setOpen(false);
        fetchReviews();
      } else {
        toast.error(res.data?.message || "Could not submit review");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  const leftColumnReviews = reviews.filter((_, idx) => idx % 2 === 0);
  const rightColumnReviews = reviews.filter((_, idx) => idx % 2 === 1);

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
        image={item.image}
        rating={item.rating}
        quote={item.quote}
      />
    </div>
  );

  const buildTrackItems = (col) => {
    const half = col.length >= 3 ? col : [...col, ...col];
    return [...half, ...half];
  };

  const activeStars = hoverRating || rating;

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
          <div className="pt-2">
            <Button
              type="button"
              onClick={handleOpenModal}
              className="rounded-xl bg-[#6B3AC2] hover:bg-[#5a2fa8] text-white px-5 py-2.5 cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4 mr-2" />
              Write a Review
            </Button>
          </div>
        </div>

        {/* Right Reviews Display */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-56 rounded-2xl bg-white border border-gray-200 p-5 animate-pulse"
                >
                  <div className="h-16 w-16 rounded-full bg-gray-200 mb-4" />
                  <div className="h-3 w-3/4 bg-gray-200 rounded mb-2" />
                  <div className="h-3 w-full bg-gray-200 rounded" />
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white/80 p-10 text-center">
              <p className="text-gray-700 font-medium">
                No reviews yet. Be the first to share your experience!
              </p>
            </div>
          ) : reviews.length < 4 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {reviews.map((item, idx) =>
                renderColumnCard(item, item.id || `review-${idx}`)
              )}
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[540px] overflow-hidden"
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
                  {buildTrackItems(leftColumnReviews).map((item, idx) =>
                    renderColumnCard(item, `left-${item.id || idx}-${idx}`)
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
                  {buildTrackItems(rightColumnReviews).map((item, idx) =>
                    renderColumnCard(item, `right-${item.id || idx}-${idx}`)
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Review Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-white text-gray-900 border border-gray-200 rounded-2xl sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gray-900">
              Share Your Experience
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmitReview} className="space-y-4 mt-2">
            <div>
              <Label className="text-sm font-medium text-gray-700">
                Your Rating
              </Label>
              <div className="flex items-center gap-1.5 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-0.5 cursor-pointer transition-transform hover:scale-110"
                    aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= activeStars
                          ? "fill-amber-400 text-amber-400"
                          : "fill-gray-200 text-gray-300"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm text-gray-600 font-medium">
                  {rating} / 5
                </span>
              </div>
            </div>

            <div>
              <Label
                htmlFor="review-text"
                className="text-sm font-medium text-gray-700"
              >
                Review
              </Label>
              <textarea
                id="review-text"
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Share how this portal helped your job search or hiring..."
                className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B3AC2]"
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="rounded-xl cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-[#6B3AC2] hover:bg-[#5a2fa8] text-white cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Review"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ReviewSection;
