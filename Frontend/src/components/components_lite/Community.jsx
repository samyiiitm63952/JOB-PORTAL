import React from "react";
import { Briefcase, PenSquare } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CommunityPosts from "./CommunityPosts";
import { Button } from "../ui/button";
import { useState, useEffect } from "react";
import axios from "axios";
import { COMMUNITY_API_ENDPOINT } from "@/utils/data";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Community = () => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);
  const [input, setInput] = useState({
    title: "",
    tags: "",
    content: ""
  });
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const handleopen = () => {
    if (!user) {
      toast.info("Please login first");
      navigate("/login")
    }
    else {
      setOpen(true);
    }

  }
  const fetchPosts = async () => {
    try {
      const res = await axios.get(`${COMMUNITY_API_ENDPOINT}/getAllposts`);
      if (res.data?.success) {
        setPosts(res.data.allposts || []);
      }
    } catch (e) {
      toast.error(e?.response?.data?.message || "Something went wrong");
    }
  }
  useEffect(() => {
    fetchPosts();
    return () => {

    };
  }, []);
  const inputHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    })
  }
  const handleTogglelike = async (postId) => {
    if (!user) {
      toast.info("Please Login First");
      navigate("/login");
      return;
    }
    try {
      const res = await axios.put(`${COMMUNITY_API_ENDPOINT}/togglelike/${postId}`, {}, { withCredentials: true });
      if (res.data?.success) {
        setPosts((prev) =>
          prev.map((p) => (p._id === postId ? { ...p, likedby: res.data.likedby } : p))
        );
      }
    } catch (e) {
      toast.error(e.response?.data?.message || "Something went Wrong");
    }
  }
  const handleDelete = async (postId) => {
    try {
      const res = await axios.delete(`${COMMUNITY_API_ENDPOINT}/deletepost/${postId}`, { withCredentials: true });
      if (res.data?.success) {
        toast.success("Post Deleted Successfully");
        setPosts((prev) => prev.filter((p) => p._id !== postId));
      }
    }
    catch (e) {
      toast.error(e.response?.data?.message || "Something went wrong");
    }
  }
  const submitHandler = async (e) => {
    try {
      e.preventDefault();
      setLoading(true);
      const res = await axios.post(`${COMMUNITY_API_ENDPOINT}/createPost`, input, {
        withCredentials: true
      });
      if (res.data?.success) {
        toast.success(res.data.message);
        setInput({
          title: "",
          content: "",
          tags: ""
        })
        setOpen(false);
        await fetchPosts();
      }
    } catch (e) {
      console.log(e);
      toast.error(e?.response?.data?.message || "Failed to post")
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="min-h-screen relative overflow-x-hidden bg-slate-50/40 bg-dot-pattern flex flex-col">
      <div className="pointer-events-none absolute -top-20 -left-24 h-96 w-96 rounded-full bg-[#6B3AC2]/15 blur-3xl" />
      <div className="pointer-events-none absolute top-44 -right-24 h-96 w-96 rounded-full bg-[#FA4F09]/10 blur-3xl" />

      <div className="relative z-10 flex-1">
        <Navbar />

        <main className="max-w-5xl mx-auto px-4 md:px-8 my-10 space-y-8">
          {/* Header Banner */}
          <section className="bg-white/95 rounded-3xl border border-gray-200 p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-[#6B3AC2]">
                <Briefcase className="w-3.5 h-3.5" />
                Candidate Community
              </span>
              <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
                Share <span className="text-[#702246]">Tips</span> {" "}
                <span className="text-[#6B3AC2]">Interview</span> &{" "}
                <span className="text-[#FA4F09]">Placement Experiences</span>
              </h1>
              <p className="text-sm md:text-base text-gray-600">
                Read real OA rounds, interview journeys, and hiring experiences
                shared by students and professionals.
              </p>
            </div>

            {/* Create Experience Dialog */}
            <Dialog open={open} onOpenChange={setOpen} >
              <Button
                onClick={handleopen}
                type="button"
                className="rounded-xl bg-[#6B3AC2] hover:bg-[#5a2fa8] text-white px-5 py-3 h-auto font-semibold shrink-0 cursor-pointer"
              >
                <PenSquare className="w-4 h-4 mr-2" />
                Post Now
              </Button>

              <DialogContent className="bg-white text-gray-900 border border-gray-200 rounded-2xl sm:max-w-[520px]">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold text-gray-900">
                    Share Your Experience
                  </DialogTitle>
                </DialogHeader>

                <form onSubmit={submitHandler} className="space-y-4 mt-2">
                  <div>
                    <Label
                      htmlFor="post-title"
                      className="text-sm font-medium text-gray-700"
                    >
                      Title
                    </Label>
                    <Input
                      id="post-title"
                      value={input.title}
                      onChange={inputHandler}
                      name="title"
                      placeholder="e.g. Visa SWE Intern OA & Interview Experience"
                      className="mt-1 rounded-xl"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="post-tags"
                      className="text-sm font-medium text-gray-700"
                    >
                      Tags (comma separated)
                    </Label>
                    <Input
                      id="post-tags"
                      value={input.tags}
                      onChange={inputHandler}
                      name="tags"
                      placeholder="e.g. DSA, MERN, Visa, Backend"
                      className="mt-1 rounded-xl"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="post-content"
                      className="text-sm font-medium text-gray-700"
                    >
                      Experience Details
                    </Label>
                    <textarea
                      id="post-content"
                      value={input.content}
                      onChange={inputHandler}
                      name="content"
                      rows={5}
                      placeholder="Write about your rounds, questions asked, and preparation..."
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#6B3AC2]"
                    />
                  </div>

                  <DialogFooter>
                    <DialogClose
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          className="rounded-xl cursor-pointer"
                        >
                          Cancel
                        </Button>
                      }
                    />
                    <Button
                      type="submit"
                      disabled={loading}
                      className="rounded-xl bg-[#6B3AC2] hover:bg-[#5a2fa8] text-white cursor-pointer"
                    >
                      Publish Experience
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </section>

          {/* Community Posts Feed UI */}
          <CommunityPosts posts={posts} currentUserId={user?._id} onToggleLike={handleTogglelike} onDelete={handleDelete} />
        </main>
      </div>

      <Footer />
    </div>
  );
};

export default Community;
