import React from "react";
import { Briefcase, Search, ThumbsUp, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";

const CommunityPosts = ({ posts = [], currentUserId, onToggleLike, onDelete }) => {
  return (
    <div className="space-y-6">
      {/* Search & Sort Bar */}
      <div className="bg-white/95 rounded-2xl border border-gray-200 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            type="text"
            placeholder="Search experiences by title, tag, or author..."
            className="pl-9 rounded-xl"
          />
        </div>

        <select
          defaultValue="latest"
          className="h-9 rounded-xl border border-gray-300 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:ring-2 focus:ring-[#6B3AC2]"
        >
          <option value="latest">Latest First</option>
          <option value="helpful">Most Helpful</option>
        </select>
      </div>

      {/* Feed */}
      {posts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-10 text-center">
          <p className="text-gray-700 font-semibold">
            No experiences shared yet. Be the first to post!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {posts.map((post) => {
            const authorName = post.author?.fullname || "Anonymous";
            const initials = authorName
              .split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((p) => p[0]?.toUpperCase())
              .join("");

            return (
              <article
                key={post._id}
                className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Author + Badge */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar className="h-11 w-11 shrink-0 border border-gray-200">
                      <AvatarImage
                        src={post.author?.profile?.profilePhoto || undefined}
                        alt={authorName}
                      />
                      <AvatarFallback className="bg-purple-100 text-[#6B3AC2] font-bold text-sm">
                        {initials || "U"}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-sm text-gray-900 truncate">
                          {authorName}
                        </h3>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                          {post.author?.role || "Member"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {post.createdAt
                          ? new Date(post.createdAt).toLocaleDateString()
                          : ""}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant="outline"
                    className="shrink-0 px-2.5 py-1 text-xs font-semibold rounded-full bg-purple-100 text-[#6B3AC2] border-purple-200"
                  >
                    <Briefcase className="w-3.5 h-3.5 mr-1" />
                    Experience
                  </Badge>
                </div>

                {/* Title & Content */}
                <div className="mt-4">
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-sm md:text-[15px] text-gray-700 leading-relaxed whitespace-pre-line">
                    {post.content}
                  </p>
                </div>

                {/* Tags */}
                {post.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {post.tags.map((tag, idx) => (
                      <span
                        key={`${post._id}-tag-${idx}`}
                        className="text-xs px-2.5 py-0.5 rounded-md bg-slate-100 text-gray-600 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Actions */}
                <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onToggleLike?.(post._id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gray-100 text-gray-600 hover:bg-purple-100 hover:text-[#6B3AC2] transition-colors cursor-pointer"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Helpful ({post.likedby?.length || 0})
                  </button>

                  {currentUserId && currentUserId === post.author?._id && (
                    <button
                      type="button"
                      onClick={() => onDelete?.(post._id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CommunityPosts;
