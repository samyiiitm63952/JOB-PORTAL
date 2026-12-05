import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/user.model.js";
import { CommunityPost } from "./models/community_posts.models.js";

dotenv.config();

await mongoose.connect(process.env.MONGODB_URI);
console.log("✅ Connected to MongoDB");

const users = await User.find({}).select("_id fullname role").lean();

if (users.length === 0) {
  console.log("❌ No users found in database to attach as authors.");
  await mongoose.disconnect();
  process.exit(1);
}

const findAuthorId = (preferredName, fallbackIdx) => {
  const match = users.find((u) =>
    u.fullname?.toLowerCase().includes(preferredName.toLowerCase())
  );
  return match ? match._id : users[fallbackIdx % users.length]._id;
};

const sampleExperiences = [
  {
    preferredAuthor: "Aarav Sharma",
    title: "Atlassian SDE Intern OA & Technical Interview Experience",
    tags: ["Atlassian", "DSA", "SystemDesign", "SDEIntern"],
    content:
      "The process started with a 90-minute HackerRank OA having 3 medium-hard DSA problems focused on sliding window, trees, and greedy intervals.\n\nRound 1 (Coding): Built an in-memory rate limiter in C++/JS and discussed edge cases around concurrency and sliding window logs.\nRound 2 (System & Values): Discussed REST API design, database indexing, and past project tradeoffs. Tip: Write clean modular code and communicate time/space complexity before coding.",
  },
  {
    preferredAuthor: "Priya Nair",
    title: "Razorpay Frontend Intern Hiring Journey — React & Performance",
    tags: ["Razorpay", "React", "Frontend", "FinTech"],
    content:
      "Round 1 was a machine-coding round where I built a debounced search dropdown with keyboard navigation in 60 minutes without external UI libraries.\n\nRound 2 focused on JavaScript event loop, closures, React re-render optimization, and securing payment checkout flows against CSRF/XSS. Keep your fundamentals in vanilla JS rock solid!",
  },
  {
    preferredAuthor: "Rohan Verma",
    title: "CRED Backend Intern Selection — Node.js, MongoDB & Caching",
    tags: ["CRED", "Backend", "NodeJS", "MongoDB"],
    content:
      "Instead of purely theoretical questions, CRED's backend panel went deep into my MERN projects.\n\nThey asked about JWT HTTP-only cookies vs localStorage, N+1 query bottlenecks in Mongoose .populate(), and how to structure atomic database updates. Having clear architectural diagrams and honest metrics in my resume helped a lot.",
  },
  {
    preferredAuthor: "Sneha Kulkarni",
    title: "Zomato Data & Product Analytics On-Campus Drive Breakdown",
    tags: ["Zomato", "SQL", "Analytics", "OnCampus"],
    content:
      "The OA consisted of 25 aptitude + SQL MCQs and 2 live PostgreSQL window-function queries (RANK, LAG, and cohort retention).\n\nIn the interview, we solved a real product case study on delivery ETA spikes during rain and how to identify bottleneck hubs using metrics. Practice SQL joins and CTEs thoroughly!",
  },
  {
    preferredAuthor: "Ananya Gupta",
    title: "Flipkart Grid & Summer Internship Interview Takeaways",
    tags: ["Flipkart", "Graphs", "DP", "InterviewTips"],
    content:
      "Cleared the initial coding round by solving 2/2 problems (BFS shortest path on a grid and 0/1 knapsack variant).\n\nDuring the technical round, the interviewer asked me to optimize an initial O(N^2) approach down to O(N log N) and trace dry-run test cases step by step. Always start with a brute-force approach, confirm constraints, and then optimize.",
  },
];

let inserted = 0;

for (let i = 0; i < sampleExperiences.length; i++) {
  const exp = sampleExperiences[i];
  const exists = await CommunityPost.findOne({ title: exp.title });
  if (exists) continue;

  const authorId = findAuthorId(exp.preferredAuthor, i);
  const likers = users
    .filter((u) => u._id.toString() !== authorId.toString())
    .slice(0, (i % 3) + 1)
    .map((u) => u._id);

  await CommunityPost.create({
    title: exp.title,
    tags: exp.tags,
    content: exp.content,
    author: authorId,
    likedby: likers,
  });
  inserted++;
}

const total = await CommunityPost.countDocuments();
console.log(`✅ Inserted ${inserted} experiences (Total in DB: ${total})`);

await mongoose.disconnect();
console.log("🔌 Disconnected from MongoDB");
process.exit(0);
