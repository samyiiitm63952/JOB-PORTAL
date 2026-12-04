import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { User } from "./models/user.model.js";
import { Review } from "./models/Review.model.js";

dotenv.config();

await mongoose.connect(process.env.MONGODB_URI);
console.log("✅ Connected to MongoDB");

const sampleReviewers = [
  {
    fullname: "Aarav Sharma",
    email: "aarav.sharma.review@example.com",
    phoneNumber: "9810001001",
    role: "Student",
    bio: "Software Engineer at Atlassian, Bengaluru",
    profilePhoto: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
    reviewtext:
      "Finding verified tech openings and tracking every application stage in one place made my job switch effortless. Recruiter responses were quick and transparent throughout!",
  },
  {
    fullname: "Priya Nair",
    email: "priya.nair.review@example.com",
    phoneNumber: "9810001002",
    role: "Student",
    bio: "Frontend Developer at Razorpay, Bengaluru",
    profilePhoto: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    reviewtext:
      "Bookmarking roles and uploading my resume once saved hours every week. I landed three interviews within ten days of completing my profile.",
  },
  {
    fullname: "Vikramaditya Rao",
    email: "vikram.rao.review@example.com",
    phoneNumber: "9810001003",
    role: "Recruiter",
    bio: "Engineering Manager at Microsoft, Hyderabad",
    profilePhoto: "https://randomuser.me/api/portraits/men/46.jpg",
    rating: 5,
    reviewtext:
      "Managing company profiles, posting drives, and reviewing candidate resumes from a single dashboard cut our shortlisting turnaround significantly.",
  },
  {
    fullname: "Ananya Gupta",
    email: "ananya.gupta.review@example.com",
    phoneNumber: "9810001004",
    role: "Student",
    bio: "Product Designer at Flipkart, Gurugram",
    profilePhoto: "https://randomuser.me/api/portraits/women/68.jpg",
    rating: 5,
    reviewtext:
      "Seeing real-time application status updates kept the whole interview journey stress-free and structured from day one.",
  },
  {
    fullname: "Rohan Verma",
    email: "rohan.verma.review@example.com",
    phoneNumber: "9810001005",
    role: "Student",
    bio: "Backend Engineer at CRED, Bengaluru",
    profilePhoto: "https://randomuser.me/api/portraits/men/22.jpg",
    rating: 4,
    reviewtext:
      "Clean job filters and clear role requirements helped me target the exact backend openings matching my skills without sifting through spam listings.",
  },
  {
    fullname: "Sneha Kulkarni",
    email: "sneha.kulkarni.review@example.com",
    phoneNumber: "9810001006",
    role: "Student",
    bio: "Data Analyst at Zomato, Pune",
    profilePhoto: "https://randomuser.me/api/portraits/women/26.jpg",
    rating: 4,
    reviewtext:
      "The curated listings across top product startups gave me direct visibility to hiring teams that actually review applications promptly.",
  },
  {
    fullname: "Kabir Mehta",
    email: "kabir.mehta.review@example.com",
    phoneNumber: "9810001007",
    role: "Recruiter",
    bio: "Cloud Architect at Amazon, Hyderabad",
    profilePhoto: "https://randomuser.me/api/portraits/men/64.jpg",
    rating: 5,
    reviewtext:
      "Simple onboarding, fast keyword search, and instant applicant filtering make this portal stand out for both candidates and recruiters.",
  },
  {
    fullname: "Neha Deshmukh",
    email: "neha.deshmukh.review@example.com",
    phoneNumber: "9810001008",
    role: "Recruiter",
    bio: "Talent Acquisition Lead at Swiggy, Mumbai",
    profilePhoto: "https://randomuser.me/api/portraits/women/52.jpg",
    rating: 5,
    reviewtext:
      "Reviewing structured applicant profiles and updating candidate status in one click makes campus and lateral hiring seamless.",
  },
];

const hashedPassword = await bcrypt.hash("ReviewPass@123", 10);
let createdReviews = 0;

for (const entry of sampleReviewers) {
  let user = await User.findOne({ email: entry.email });
  if (!user) {
    user = await User.create({
      fullname: entry.fullname,
      email: entry.email,
      phoneNumber: entry.phoneNumber,
      password: hashedPassword,
      role: entry.role,
      profile: {
        bio: entry.bio,
        profilePhoto: entry.profilePhoto,
      },
    });
  } else {
    user.fullname = entry.fullname;
    user.role = entry.role;
    user.profile = {
      ...user.profile,
      bio: entry.bio,
      profilePhoto: entry.profilePhoto,
    };
    await user.save();
  }

  const existingReview = await Review.findOne({ user: user._id });
  if (!existingReview) {
    await Review.create({
      reviewtext: entry.reviewtext,
      rating: entry.rating,
      user: user._id,
    });
    createdReviews++;
  }
}

const totalReviews = await Review.countDocuments();
const populated = await Review.find()
  .populate({
    path: "user",
    select: "fullname role profile.profilePhoto profile.bio",
  })
  .sort({ createdAt: -1 });

console.log(`✅ Inserted ${createdReviews} new reviews (Total in DB: ${totalReviews})`);
console.log(
  "Sample populated reviews:",
  populated.slice(0, 3).map((r) => ({
    name: r.user?.fullname,
    rating: r.rating,
    photo: r.user?.profile?.profilePhoto,
  }))
);

await mongoose.disconnect();
console.log("🔌 Disconnected from MongoDB");
process.exit(0);
