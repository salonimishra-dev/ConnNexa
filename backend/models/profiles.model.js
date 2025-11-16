import mongoose from "mongoose";

// Education Schema
const EducationSchema = new mongoose.Schema({
  level: { type: String, enum: ["School", "Higher Secondary", "College", "University"], required: true },
  institution: { type: String, required: true },
  fieldOfStudy: { type: String, default: "" },
  startYear: { type: Number },
  endYear: { type: Number },
  description: { type: String, default: "" },
});

// Work Experience Schema
const WorkExperienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  startDate: { type: Date },
  endDate: { type: Date },
  description: { type: String, default: "" },
});

// Project Schema
const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  link: { type: String, default: "" },
  startDate: { type: Date },
  endDate: { type: Date },
});

// Skill Schema
const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
});

// Profile Schema
const ProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  bio: { type: String, default: "" },
  profilePicture: { type: String, default: "" },
  coverPicture: { type: String, default: "" },
  website: { type: String, default: "" },
  location: { type: String, default: "" },
  
  education: [EducationSchema],
  workExperience: [WorkExperienceSchema],
  projects: [ProjectSchema],
  skills: [SkillSchema],
  hobbies: [{ type: String }],
  portfolioLinks: [{ type: String }], // any external links
  
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Auto-update updatedAt
ProfileSchema.pre("save", function () {
  this.updatedAt = Date.now();
});

const Profile = mongoose.model("Profile", ProfileSchema);
export default Profile;
