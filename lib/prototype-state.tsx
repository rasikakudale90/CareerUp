"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import {
  StudentProfile,
  CareerPath,
  SkillGapItem,
  RoadmapMilestone,
  SimulationSkill,
  JobListing,
  AIInsight,
  INITIAL_STUDENT_PROFILE,
  CAREER_PATHS,
  SKILL_GAPS,
  INITIAL_ROADMAP,
  AVAILABLE_SIMULATION_SKILLS,
  SAMPLE_JOB_MATCHES,
  AI_INSIGHTS,
  EMPTY_STUDENT_PROFILE,
  EMPTY_CAREER_PATHS,
  EMPTY_JOB_MATCHES,
} from "./mock-data";
import { parseResumeFileToProfile } from "./resume-parser";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: "student" | "mentor" | "recruiter";
}

export interface SignUpData {
  name: string;
  email: string;
  university: string;
  degree: string;
  graduationYear: string;
  targetRole?: string;
  password?: string;
}

export function getAIAvatarUrl(name: string, style: "bottts" | "adventurer" | "identicon" | "lorelei" = "bottts", seedOverride?: string): string {
  const seed = encodeURIComponent(seedOverride || name.trim().toLowerCase().replace(/\s+/g, "-") || "careerup-student");
  return `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}&backgroundColor=0f172a,1e293b,3b82f6`;
}

// Helper to compute intelligent career path match scores based on candidate skills
export function calculateDynamicCareerMatches(skills: { name: string; proficiency: number }[]): CareerPath[] {
  const skillNames = skills.map((s) => s.name.toLowerCase());

  const calculateScore = (targetSkills: string[]) => {
    let matches = 0;
    targetSkills.forEach((ts) => {
      if (skillNames.some((sn) => sn.includes(ts.toLowerCase()) || ts.toLowerCase().includes(sn))) {
        matches++;
      }
    });
    const ratio = matches / Math.max(1, targetSkills.length);
    return Math.min(98, Math.max(48, Math.round(48 + ratio * 50)));
  };

  return CAREER_PATHS.map((career) => {
    let matchScore = career.matchScore;
    if (career.id === "ai-product-engineer") {
      matchScore = calculateScore(["react", "next", "typescript", "fastapi", "python", "gemini", "openai", "tailwind", "rag"]);
    } else if (career.id === "fullstack-ai-dev") {
      matchScore = calculateScore(["react", "node", "typescript", "python", "sql", "postgresql", "rest", "fastapi", "docker"]);
    } else if (career.id === "data-scientist-applied-ml") {
      matchScore = calculateScore(["python", "pandas", "pytorch", "scikit", "statistic", "sql", "rag", "fine-tuning"]);
    } else if (career.id === "ux-ai-researcher") {
      matchScore = calculateScore(["figma", "tailwind", "accessibility", "react", "framer", "communication"]);
    } else if (career.id === "mlops-platform-engineer") {
      matchScore = calculateScore(["docker", "kubernetes", "terraform", "aws", "ci/cd", "prometheus", "vllm", "python"]);
    } else if (career.id === "solutions-architect-ai") {
      matchScore = calculateScore(["architecture", "aws", "security", "sql", "microservices", "communication", "grpc"]);
    }

    return {
      ...career,
      matchScore,
    };
  }).sort((a, b) => b.matchScore - a.matchScore);
}

// Helper to calculate candidate radar polygon scores based on verified skills
export function calculateDynamicRadarScores(skills: { name: string; category: string; proficiency: number }[]) {
  const getCategoryAvg = (cat: string, fallback: number) => {
    const items = skills.filter((s) => s.category.toLowerCase() === cat.toLowerCase());
    if (items.length === 0) return fallback;
    const avg = items.reduce((acc, curr) => acc + curr.proficiency, 0) / items.length;
    return Math.round(avg);
  };

  return {
    technical: Math.min(99, Math.max(50, getCategoryAvg("Technical", 80))),
    analytical: Math.min(99, Math.max(50, getCategoryAvg("Analytical", 78))),
    communication: Math.min(99, Math.max(50, getCategoryAvg("Communication", 75))),
    leadership: Math.min(99, Math.max(50, getCategoryAvg("Leadership", 72))),
    domainKnowledge: Math.min(99, Math.max(50, Math.round((getCategoryAvg("Technical", 80) + getCategoryAvg("Analytical", 78)) / 2))),
  };
}

// Helper to calculate job matches for candidate skills
export function calculateDynamicJobMatches(skills: { name: string }[]): JobListing[] {
  const candidateTokens = skills.flatMap((s) =>
    s.name
      .toLowerCase()
      .split(/[\s/,&()]+/)
      .filter((t) => t.length >= 2)
  );

  return SAMPLE_JOB_MATCHES.map((job) => {
    const matchedSkills = job.requiredSkills.filter((req) => {
      const reqTokens = req
        .toLowerCase()
        .split(/[\s/,&()]+/)
        .filter((t) => t.length >= 2);
      return reqTokens.some((rt) =>
        candidateTokens.some((ct) => ct.includes(rt) || rt.includes(ct))
      );
    });
    const missingSkills = job.requiredSkills.filter((req) => !matchedSkills.includes(req));
    const matchPercentage = Math.min(
      99,
      Math.max(15, Math.round((matchedSkills.length / Math.max(1, job.requiredSkills.length)) * 100))
    );

    return {
      ...job,
      matchedSkills,
      missingSkills,
      matchPercentage,
      applied: false,
    };
  });
}

// Helper to compute skill gaps based on top career track and candidate skills
export function calculateDynamicSkillGaps(topCareer: CareerPath, skills: { name: string }[]): SkillGapItem[] {
  const candidateSkillNames = skills.map((s) => s.name.toLowerCase());
  const trackGaps = (topCareer.keyMissingSkills || []).map((missingName, idx): SkillGapItem => {
    const keyword = missingName.toLowerCase().split(/[\s/(]+/)[0];
    const isPresent = candidateSkillNames.some((cs) => cs.includes(keyword));
    return {
      id: `gap-track-${idx + 1}`,
      name: missingName,
      category: idx === 0 ? "Critical" : "Advantage",
      currentLevel: isPresent ? 68 : 20,
      requiredLevel: 85,
      estimatedHours: 16 + idx * 4,
      relevanceScore: 95 - idx * 4,
      marketDemand: idx === 0 ? "Very High" : "High",
      recommendedAction: `Build a production-grade ${missingName} project tailored for ${topCareer.title} roles.`,
      resources: [
        { title: `${missingName} Architecture & Best Practices`, provider: "CareerUp Lab" },
        { title: `Official ${missingName.split("/")[0].trim()} Documentation`, provider: "Official Docs" },
      ],
    };
  });

  const baseGaps = SKILL_GAPS.filter(
    (g) => !trackGaps.some((tg) => tg.name.toLowerCase().includes(g.name.toLowerCase().split(" ")[0]))
  ).map((gap) => {
    const keyword = gap.name.toLowerCase().split(" ")[0];
    const isPresent = candidateSkillNames.some((cs) => cs.includes(keyword));
    return {
      ...gap,
      currentLevel: isPresent ? 70 : 20,
    };
  });

  return [...trackGaps, ...baseGaps].slice(0, 6);
}

interface PrototypeContextType {
  hasUploadedResume: boolean;
  setHasUploadedResume: (val: boolean) => void;
  isAuthenticated: boolean;
  currentUser: AuthUser | null;
  signIn: (email: string, password?: string) => boolean;
  signUp: (data: SignUpData) => boolean;
  resetPassword: (email: string, newPassword: string) => boolean;
  signOut: () => void;
  studentProfile: StudentProfile;
  setStudentProfile: React.Dispatch<React.SetStateAction<StudentProfile>>;
  updateAvatar: (newUrl: string) => void;
  generateAIAvatar: () => string;
  removeAvatar: () => void;
  updateProfileFromResume: (parsed: Partial<StudentProfile>) => void;
  parseAndUploadResumeFile: (file: File) => Promise<void>;
  careerPaths: CareerPath[];
  selectedCareerId: string;
  setSelectedCareerId: (id: string) => void;
  selectedCareer: CareerPath;
  skillGaps: SkillGapItem[];
  roadmap: RoadmapMilestone[];
  toggleRoadmapTask: (milestoneId: string, taskId: string) => void;
  completeAllRoadmapTasks: () => void;
  resetRoadmapTasks: () => void;
  simulatedSkills: SimulationSkill[];
  customSimulatedSkills: SimulationSkill[];
  addCustomSimulationSkill: (name: string, category?: string, impactScore?: number, description?: string) => SimulationSkill;
  removeCustomSimulationSkill: (skillId: string) => void;
  toggleSimulatedSkill: (skillId: string) => void;
  isSimulatedSkillActive: (skillId: string) => boolean;
  commitSimulatedSkillsToRoadmap: () => { addedSkillsCount: number; newMilestonesCount: number };
  resetSimulation: () => void;
  jobMatches: JobListing[];
  addCustomJobMatch: (job: JobListing) => void;
  applyToJob: (jobId: string) => void;
  insights: AIInsight[];
  notifications: AIInsight[];
  unreadNotificationsCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearAllNotifications: () => void;
  addNotification: (notification: Omit<AIInsight, "id" | "date">) => void;
  overallReadinessScore: number;
  completedTasksCount: number;
  totalTasksCount: number;
  resetState: () => void;
  deleteAllUserData: () => Promise<void>;
  isLoaded: boolean;
  greeting: string;
}

const PrototypeContext = createContext<PrototypeContextType | undefined>(undefined);

const LOCAL_STORAGE_BASE_KEY = "careerup_state_v4";

function migrateCareerPathsToINR(paths: CareerPath[]): CareerPath[] {
  return paths.map((c) => {
    if (c.avgSalary && c.avgSalary.includes("$")) {
      const fresh = CAREER_PATHS.find((fc) => fc.id === c.id);
      return { ...c, avgSalary: fresh ? fresh.avgSalary : "₹14 LPA – ₹26 LPA" };
    }
    return c;
  });
}

function migrateJobMatchesToINR(jobs: JobListing[]): JobListing[] {
  return jobs.map((j) => {
    if (j.salaryRange && j.salaryRange.includes("$")) {
      const fresh = SAMPLE_JOB_MATCHES.find((fj) => fj.id === j.id);
      return { ...j, salaryRange: fresh ? fresh.salaryRange : "₹14 LPA – ₹26 LPA" };
    }
    return j;
  });
}

export function getTimeBasedGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return "Good morning";
  } else if (hour >= 12 && hour < 17) {
    return "Good afternoon";
  } else {
    return "Good evening";
  }
}

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [greeting, setGreeting] = useState<string>("Good day");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [hasUploadedResume, setHasUploadedResume] = useState<boolean>(false);

  // Update greeting based on client-side time
  useEffect(() => {
    setGreeting(getTimeBasedGreeting());
    const interval = setInterval(() => {
      setGreeting(getTimeBasedGreeting());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [savedPassword, setSavedPassword] = useState<string | undefined>(undefined);
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(EMPTY_STUDENT_PROFILE);
  const [careerPaths, setCareerPaths] = useState<CareerPath[]>(EMPTY_CAREER_PATHS);
  const [selectedCareerId, setSelectedCareerId] = useState<string>(EMPTY_CAREER_PATHS[0].id);
  const [skillGaps, setSkillGaps] = useState<SkillGapItem[]>([]);
  const [roadmap, setRoadmap] = useState<RoadmapMilestone[]>([]);
  const [activeSimSkillIds, setActiveSimSkillIds] = useState<string[]>([]);
  const [customSimulatedSkills, setCustomSimulatedSkills] = useState<SimulationSkill[]>([]);
  const [jobMatches, setJobMatches] = useState<JobListing[]>(EMPTY_JOB_MATCHES);
  const [notifications, setNotifications] = useState<AIInsight[]>([]);

  // Helper to get storage key scoped to current user email
  const getUserStorageKey = (email?: string) => {
    const userEmail = email || currentUser?.email || "guest";
    return `${LOCAL_STORAGE_BASE_KEY}_${userEmail.replace(/[^a-zA-Z0-9]/g, "_")}`;
  };

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      // Check for active user session first
      const sessionUserStr = localStorage.getItem("careerup_active_user");
      if (sessionUserStr) {
        const sessionUser = JSON.parse(sessionUserStr);
        if (sessionUser && sessionUser.email) {
          const storageKey = `${LOCAL_STORAGE_BASE_KEY}_${sessionUser.email.replace(/[^a-zA-Z0-9]/g, "_")}`;
          const saved = localStorage.getItem(storageKey);
          if (saved) {
            const parsed = JSON.parse(saved);
            setIsAuthenticated(true);
            setCurrentUser(parsed.currentUser || sessionUser);
            setSavedPassword(parsed.savedPassword);
            if (typeof parsed.hasUploadedResume === "boolean") {
              setHasUploadedResume(parsed.hasUploadedResume);
            }
            if (parsed.studentProfile) {
              setStudentProfile(parsed.studentProfile);
            }
            if (parsed.selectedCareerId) {
              setSelectedCareerId(parsed.selectedCareerId);
            }
            if (parsed.careerPaths && Array.isArray(parsed.careerPaths)) {
              setCareerPaths(migrateCareerPathsToINR(parsed.careerPaths));
            }
            if (parsed.skillGaps && Array.isArray(parsed.skillGaps)) {
              setSkillGaps(parsed.skillGaps);
            }
            if (parsed.roadmap && Array.isArray(parsed.roadmap)) {
              setRoadmap(parsed.roadmap);
            }
            if (parsed.activeSimSkillIds && Array.isArray(parsed.activeSimSkillIds)) {
              setActiveSimSkillIds(parsed.activeSimSkillIds);
            }
            if (parsed.customSimulatedSkills && Array.isArray(parsed.customSimulatedSkills)) {
              setCustomSimulatedSkills(parsed.customSimulatedSkills);
            }
            if (parsed.jobMatches && Array.isArray(parsed.jobMatches)) {
              setJobMatches(migrateJobMatchesToINR(parsed.jobMatches));
            }
            if (parsed.notifications && Array.isArray(parsed.notifications)) {
              setNotifications(parsed.notifications);
            }
          } else {
            setIsAuthenticated(true);
            setCurrentUser(sessionUser);
          }
        } else {
          setIsAuthenticated(false);
          setCurrentUser(null);
          localStorage.removeItem("careerup_active_user");
        }
      } else {
        // No active user logged in - strict unauthenticated / guest visitor state
        setIsAuthenticated(false);
        setCurrentUser(null);
      }
    } catch (e) {
      console.warn("Could not load stored prototype state:", e);
      setIsAuthenticated(false);
      setCurrentUser(null);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to LocalStorage whenever state changes for an authenticated user
  useEffect(() => {
    if (!isLoaded) return;
    try {
      if (isAuthenticated && currentUser && currentUser.email) {
        const storageKey = getUserStorageKey(currentUser.email);
        localStorage.setItem(
          storageKey,
          JSON.stringify({
            isAuthenticated: true,
            hasUploadedResume,
            currentUser,
            savedPassword,
            studentProfile,
            selectedCareerId,
            careerPaths,
            skillGaps,
            roadmap,
            activeSimSkillIds,
            customSimulatedSkills,
            jobMatches,
            notifications,
          })
        );
        localStorage.setItem("careerup_active_user", JSON.stringify(currentUser));
      } else {
        localStorage.removeItem("careerup_active_user");
      }
    } catch (e) {
      console.warn("Could not save prototype state:", e);
    }
  }, [
    isAuthenticated,
    hasUploadedResume,
    currentUser,
    savedPassword,
    studentProfile,
    selectedCareerId,
    careerPaths,
    skillGaps,
    roadmap,
    activeSimSkillIds,
    customSimulatedSkills,
    jobMatches,
    notifications,
    isLoaded,
  ]);

  const selectedCareer = careerPaths.find((c) => c.id === selectedCareerId) || careerPaths[0];

  // Strictly ONE Single User Sign-In with isolated account state (Addresses Bug 4)
  const signIn = (email: string, password?: string) => {
    const userEmail = email.trim().toLowerCase();
    if (!userEmail) return false;

    const userName = userEmail.includes("@")
      ? userEmail.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
      : "Student Candidate";

    const storageKey = `${LOCAL_STORAGE_BASE_KEY}_${userEmail.replace(/[^a-zA-Z0-9]/g, "_")}`;
    const savedUserSession = localStorage.getItem(storageKey);

    if (savedUserSession) {
      try {
        const parsed = JSON.parse(savedUserSession);
        if (parsed.savedPassword && password && parsed.savedPassword !== password) {
          return false;
        }
        const userObj: AuthUser = parsed.currentUser || {
          id: `user-${Date.now()}`,
          name: userName,
          email: userEmail,
          avatarUrl: getAIAvatarUrl(userName),
          role: "student",
        };
        setIsAuthenticated(true);
        setHasUploadedResume(!!parsed.hasUploadedResume);
        setCurrentUser(userObj);
        setSavedPassword(parsed.savedPassword);
        localStorage.setItem("careerup_active_user", JSON.stringify(userObj));
        setStudentProfile(parsed.studentProfile || { ...EMPTY_STUDENT_PROFILE, id: userObj.id, name: userObj.name, avatarUrl: userObj.avatarUrl });
        setCareerPaths(parsed.careerPaths && Array.isArray(parsed.careerPaths) ? migrateCareerPathsToINR(parsed.careerPaths) : EMPTY_CAREER_PATHS);
        setSelectedCareerId(parsed.selectedCareerId || EMPTY_CAREER_PATHS[0].id);
        setSkillGaps(parsed.skillGaps && Array.isArray(parsed.skillGaps) ? parsed.skillGaps : []);
        setRoadmap(parsed.roadmap && Array.isArray(parsed.roadmap) ? parsed.roadmap : []);
        setJobMatches(parsed.jobMatches && Array.isArray(parsed.jobMatches) ? migrateJobMatchesToINR(parsed.jobMatches) : EMPTY_JOB_MATCHES);
        setCustomSimulatedSkills(parsed.customSimulatedSkills && Array.isArray(parsed.customSimulatedSkills) ? parsed.customSimulatedSkills : []);
        setActiveSimSkillIds(parsed.activeSimSkillIds && Array.isArray(parsed.activeSimSkillIds) ? parsed.activeSimSkillIds : []);
        setNotifications(parsed.notifications && Array.isArray(parsed.notifications) ? parsed.notifications : []);
        return true;
      } catch (e) {
        console.warn("Error restoring session:", e);
      }
    }

    // New account session initialization for this specific user (strictly zero dead data)
    const userObj: AuthUser = {
      id: `user-${Date.now()}`,
      name: userName,
      email: userEmail,
      avatarUrl: getAIAvatarUrl(userName),
      role: "student",
    };
    const userProfile: StudentProfile = {
      ...EMPTY_STUDENT_PROFILE,
      id: userObj.id,
      name: userName,
      avatarUrl: userObj.avatarUrl,
      summary: `Welcome ${userName}! Upload your resume to calibrate your live Career DNA.`,
    };

    setSavedPassword(password);
    setStudentProfile(userProfile);
    setCurrentUser(userObj);
    localStorage.setItem("careerup_active_user", JSON.stringify(userObj));
    setHasUploadedResume(false);
    setCareerPaths(EMPTY_CAREER_PATHS);
    setSelectedCareerId(EMPTY_CAREER_PATHS[0].id);
    setSkillGaps([]);
    setRoadmap([]);
    setActiveSimSkillIds([]);
    setCustomSimulatedSkills([]);
    setJobMatches(EMPTY_JOB_MATCHES);
    setNotifications([]);
    setIsAuthenticated(true);
    return true;
  };

  const signUp = (data: SignUpData) => {
    const userEmail = data.email.trim().toLowerCase();
    const avatar = getAIAvatarUrl(data.name);
    const userId = `student-${Date.now()}`;
    const userObj: AuthUser = {
      id: userId,
      name: data.name,
      email: userEmail,
      avatarUrl: avatar,
      role: "student",
    };
    const newProfile: StudentProfile = {
      ...EMPTY_STUDENT_PROFILE,
      id: userId,
      name: data.name,
      avatarUrl: avatar,
      university: data.university || "Not Specified",
      degree: data.degree || "B.Tech Computer Science",
      graduationYear: data.graduationYear || "2026",
      summary: `Welcome ${data.name}! Upload your resume to calibrate your live Career DNA for ${data.targetRole || "AI Engineering"} roles.`,
    };

    setSavedPassword(data.password);
    setStudentProfile(newProfile);
    setCurrentUser(userObj);
    localStorage.setItem("careerup_active_user", JSON.stringify(userObj));
    try {
      const storageKey = getUserStorageKey(userEmail);
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          isAuthenticated: true,
          hasUploadedResume: false,
          currentUser: userObj,
          savedPassword: data.password || undefined,
          studentProfile: newProfile,
          selectedCareerId: EMPTY_CAREER_PATHS[0].id,
          careerPaths: EMPTY_CAREER_PATHS,
          skillGaps: [],
          roadmap: [],
          activeSimSkillIds: [],
          customSimulatedSkills: [],
          jobMatches: EMPTY_JOB_MATCHES,
          notifications: [],
        })
      );
    } catch {}
    setHasUploadedResume(false);
    setCareerPaths(EMPTY_CAREER_PATHS);
    setSelectedCareerId(EMPTY_CAREER_PATHS[0].id);
    setSkillGaps([]);
    setRoadmap([]);
    setActiveSimSkillIds([]);
    setCustomSimulatedSkills([]);
    setJobMatches(EMPTY_JOB_MATCHES);
    setNotifications([]);
    setIsAuthenticated(true);
    return true;
  };

  const resetPassword = (email: string, newPassword: string) => {
    const userEmail = email.trim().toLowerCase();
    if (!userEmail) return false;

    const storageKey = `${LOCAL_STORAGE_BASE_KEY}_${userEmail.replace(/[^a-zA-Z0-9]/g, "_")}`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        parsed.savedPassword = newPassword;
        localStorage.setItem(storageKey, JSON.stringify(parsed));
      } catch (e) {
        console.warn("Could not update local storage for user:", e);
      }
    }
    return true;
  };

  const signOut = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setSavedPassword(undefined);
    setHasUploadedResume(false);
    setStudentProfile(EMPTY_STUDENT_PROFILE);
    setSelectedCareerId(EMPTY_CAREER_PATHS[0].id);
    setCareerPaths(EMPTY_CAREER_PATHS);
    setSkillGaps([]);
    setRoadmap([]);
    setActiveSimSkillIds([]);
    setCustomSimulatedSkills([]);
    setJobMatches(EMPTY_JOB_MATCHES);
    setNotifications([]);
    try {
      localStorage.removeItem("careerup_active_user");
    } catch {}
  };

  // Avatar Management
  const updateAvatar = (newUrl: string) => {
    setStudentProfile((prev) => ({ ...prev, avatarUrl: newUrl }));
    setCurrentUser((prev) => (prev ? { ...prev, avatarUrl: newUrl } : null));
  };

  const generateAIAvatar = () => {
    const randomSeed = `${studentProfile.name}-${Date.now()}`;
    const newAvatar = getAIAvatarUrl(studentProfile.name, "bottts", randomSeed);
    updateAvatar(newAvatar);
    return newAvatar;
  };

  const removeAvatar = () => {
    const defaultAI = getAIAvatarUrl(studentProfile.name, "bottts");
    updateAvatar(defaultAI);
  };

  // Reactive Resume Ingestion Engine & Dynamic Multi-System Calibration (Addresses Bug 2)
  const updateProfileFromResume = (parsed: Partial<StudentProfile>) => {
    if (!isAuthenticated || !currentUser) return;
    setHasUploadedResume(true);

    const updatedSkills = parsed.skills && parsed.skills.length > 0 ? parsed.skills : studentProfile.skills;
    const dynamicRadar = parsed.radarScores || calculateDynamicRadarScores(updatedSkills);
    const dynamicCareerPaths = calculateDynamicCareerMatches(updatedSkills);
    const dynamicTopCareer = dynamicCareerPaths[0] || CAREER_PATHS[0];
    const dynamicSkillGaps = calculateDynamicSkillGaps(dynamicTopCareer, updatedSkills);
    const dynamicJobMatches = calculateDynamicJobMatches(updatedSkills);

    // Build personalized dynamic roadmap for this candidate
    const dynamicRoadmap: RoadmapMilestone[] = [
      {
        id: "m-1",
        phaseNumber: 1,
        title: `Phase 1: ${dynamicSkillGaps[0]?.name?.split("(")[0]?.trim() || "Advanced Architecture"} Foundations`,
        timeframe: "Weeks 1 – 3",
        description: `Targeted bridge sprint to close primary hiring gap for ${dynamicTopCareer.title}.`,
        status: "in-progress",
        tasks: [
          {
            id: `t-dyn-101-${updatedSkills.length}`,
            title: `Build Hands-On Implementation of ${dynamicSkillGaps[0]?.name?.split("(")[0]?.trim() || "Core Skill"}`,
            description: dynamicSkillGaps[0]?.recommendedAction || "Develop and deploy benchmark project showcasing production capability.",
            estimatedHours: dynamicSkillGaps[0]?.estimatedHours || 12,
            completed: false,
            category: "Build",
            readinessDelta: 5,
          },
          {
            id: `t-dyn-102-${updatedSkills.length}`,
            title: `Create Performance Benchmarks & Integration Tests`,
            description: "Validate p99 latency SLAs and automated regression suites.",
            estimatedHours: 8,
            completed: false,
            category: "Build",
            readinessDelta: 3,
          },
          {
            id: `t-dyn-103-${updatedSkills.length}`,
            title: `Publish Architecture Breakdown & Open-Source Artifact`,
            description: "Document design trade-offs and share with engineering recruiters.",
            estimatedHours: 6,
            completed: false,
            category: "Publish",
            readinessDelta: 4,
          },
        ],
      },
      {
        id: "m-2",
        phaseNumber: 2,
        title: `Phase 2: ${dynamicSkillGaps[1]?.name?.split("(")[0]?.trim() || "System Specialization"} Mastery`,
        timeframe: "Weeks 4 – 6",
        description: "Scale from single-module solutions to distributed architectures.",
        status: "locked",
        tasks: [
          {
            id: `t-dyn-201-${updatedSkills.length}`,
            title: `Master ${dynamicSkillGaps[1]?.name?.split("(")[0]?.trim() || "Advanced Workflows"}`,
            description: dynamicSkillGaps[1]?.recommendedAction || "Construct deterministic workflows with automated error recovery.",
            estimatedHours: 14,
            completed: false,
            category: "Learn",
            readinessDelta: 4,
          },
          {
            id: `t-dyn-202-${updatedSkills.length}`,
            title: "Build Production-Ready Integration with Telemetry",
            description: "Instrument full-stack tracing, error logging, and performance metrics.",
            estimatedHours: 10,
            completed: false,
            category: "Build",
            readinessDelta: 5,
          },
        ],
      },
      {
        id: "m-3",
        phaseNumber: 3,
        title: "Phase 3: Production Cloud & Container Infrastructure",
        timeframe: "Weeks 7 – 9",
        description: "Deploy microservices into containerized environments with CI/CD automation.",
        status: "locked",
        tasks: [
          {
            id: `t-dyn-301-${updatedSkills.length}`,
            title: "Multi-Stage Docker & Cloud Microservice Deployment",
            description: "Build slim container images and configure automated cloud deployment pipelines.",
            estimatedHours: 8,
            completed: false,
            category: "Build",
            readinessDelta: 4,
          },
        ],
      },
      {
        id: "m-4",
        phaseNumber: 4,
        title: "Phase 4: Tier-1 Capstone Showcase & Interview Defense",
        timeframe: "Weeks 10 – 12",
        description: "Public project demonstration and mock technical interview evaluations.",
        status: "locked",
        tasks: [
          {
            id: `t-dyn-401-${updatedSkills.length}`,
            title: `Deploy Capstone AI Showcase for ${dynamicTopCareer.title}`,
            description: "Publish live portfolio project with public documentation and interactive demo.",
            estimatedHours: 16,
            completed: false,
            category: "Publish",
            readinessDelta: 6,
          },
        ],
      },
    ];

    setStudentProfile((prev) => {
      const updated: StudentProfile = {
        ...prev,
        ...parsed,
        skills: updatedSkills,
        radarScores: dynamicRadar,
        projects: parsed.projects && parsed.projects.length > 0 ? parsed.projects : prev.projects,
        experience: parsed.experience && parsed.experience.length > 0 ? parsed.experience : prev.experience,
        strengths: parsed.strengths || prev.strengths,
        blindspots: parsed.blindspots || prev.blindspots,
      };

      if (parsed.name) {
        setCurrentUser((u) => (u ? { ...u, name: parsed.name! } : null));
      }

      return updated;
    });

    setCareerPaths(dynamicCareerPaths);
    setSelectedCareerId(dynamicTopCareer.id);
    setSkillGaps(dynamicSkillGaps);
    setRoadmap(dynamicRoadmap);
    setJobMatches(dynamicJobMatches);
    setActiveSimSkillIds([]);

    addNotification({
      category: "System Update",
      title: `Career DNA Calibrated from Resume`,
      message: `Extracted ${updatedSkills.length} verified skills. Recalculated match scores for ${dynamicCareerPaths.length} career tracks. Top match: ${dynamicTopCareer.title} (${dynamicTopCareer.matchScore}%).`,
      actionText: "Inspect Dashboard",
      actionHref: "/dashboard",
    });
  };

  // Universal Resume File Parser (reads actual file contents & calibrates all 6 systems)
  const parseAndUploadResumeFile = async (file: File) => {
    if (!isAuthenticated || !currentUser) return;

    // Optional background sync to FastAPI if configured
    try {
      const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "https://careerup-h35y.onrender.com";
      const apiBase = rawApiUrl.endsWith("/api/v1") ? rawApiUrl : `${rawApiUrl.replace(/\/$/, "")}/api/v1`;
      const formData = new FormData();
      formData.append("file", file);
      fetch(`${apiBase}/resume/upload`, {
        method: "POST",
        body: formData,
      }).catch(() => {});
    } catch {}

    const parsedProfile = await parseResumeFileToProfile(file);
    updateProfileFromResume(parsedProfile);
  };

  const toggleRoadmapTask = (milestoneId: string, taskId: string) => {
    setRoadmap((prev) =>
      prev.map((milestone) => {
        if (milestone.id !== milestoneId) return milestone;
        return {
          ...milestone,
          tasks: milestone.tasks.map((task) =>
            task.id === taskId ? { ...task, completed: !task.completed } : task
          ),
        };
      })
    );
  };

  const completeAllRoadmapTasks = () => {
    setRoadmap((prev) =>
      prev.map((milestone) => ({
        ...milestone,
        status: "completed",
        tasks: milestone.tasks.map((task) => ({ ...task, completed: true })),
      }))
    );
  };

  const resetRoadmapTasks = () => {
    setRoadmap((prev) =>
      prev.map((milestone, idx) => ({
        ...milestone,
        status: idx === 0 ? "in-progress" : "locked",
        tasks: milestone.tasks.map((task) => ({ ...task, completed: false })),
      }))
    );
  };

  // Simulation Management
  const addCustomSimulationSkill = (
    name: string,
    category: string = "Custom Exploration",
    impactScore: number = 12,
    description?: string
  ): SimulationSkill => {
    const id = `custom-sim-${Date.now()}`;
    const newSkill: SimulationSkill = {
      id,
      name: name.trim(),
      category,
      impactScore,
      description: description || `User-defined simulation: ${name.trim()}`,
      added: true,
    };

    setCustomSimulatedSkills((prev) => [newSkill, ...prev]);
    setActiveSimSkillIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    return newSkill;
  };

  const removeCustomSimulationSkill = (skillId: string) => {
    setCustomSimulatedSkills((prev) => prev.filter((s) => s.id !== skillId));
    setActiveSimSkillIds((prev) => prev.filter((id) => id !== skillId));
  };

  const toggleSimulatedSkill = (skillId: string) => {
    setActiveSimSkillIds((prev) =>
      prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId]
    );
  };

  const isSimulatedSkillActive = (skillId: string) => activeSimSkillIds.includes(skillId);

  const resetSimulation = () => {
    setActiveSimSkillIds([]);
  };

  // Commit Simulated Skills permanently to Student Profile & 12-Week Roadmap
  const commitSimulatedSkillsToRoadmap = () => {
    const allAvailable = [...AVAILABLE_SIMULATION_SKILLS, ...customSimulatedSkills];
    const activeSkills = allAvailable.filter((s) => activeSimSkillIds.includes(s.id));

    if (activeSkills.length === 0) {
      return { addedSkillsCount: 0, newMilestonesCount: 0 };
    }

    // 1. Add to student profile skills
    setStudentProfile((prev) => {
      const existingNames = new Set(prev.skills.map((s) => s.name.toLowerCase()));
      const newSkillsToAdd = activeSkills
        .filter((s) => !existingNames.has(s.name.toLowerCase()))
        .map((s) => ({
          name: s.name,
          category: (s.category.includes("AI") || s.category.includes("Architecture") ? "Technical" : "Analytical") as any,
          proficiency: 75,
          verified: false, // In-learning roadmap target; strictly not marked verified without completed project proof
        }));

      return {
        ...prev,
        skills: [...newSkillsToAdd, ...prev.skills],
        radarScores: {
          ...prev.radarScores,
          technical: Math.min(99, prev.radarScores.technical + activeSkills.length * 2),
          analytical: Math.min(99, prev.radarScores.analytical + activeSkills.length * 1),
        },
      };
    });

    // 2. Add tasks into the roadmap
    setRoadmap((prev) => {
      const newTasks = activeSkills.map((s, idx) => ({
        id: `t-sim-${Date.now()}-${idx}`,
        title: `Master & Build Capstone: ${s.name}`,
        description: s.description || `Integrate ${s.name} into real-world projects with automated testing and benchmarking.`,
        estimatedHours: 12,
        completed: false,
        category: "Build" as const,
        readinessDelta: Math.round(s.impactScore * 0.4),
      }));

      return prev.map((milestone, idx) => {
        if (idx === 1) {
          return {
            ...milestone,
            tasks: [...milestone.tasks, ...newTasks],
          };
        }
        return milestone;
      });
    });

    // 3. Add an AI notification
    addNotification({
      category: "Skill Milestone",
      title: `${activeSkills.length} Simulated Skills Committed to Roadmap`,
      message: `Successfully integrated ${activeSkills.map((s) => s.name).join(", ")} into your active learning milestones.`,
      actionText: "Open Roadmap",
      actionHref: "/roadmap",
    });

    return { addedSkillsCount: activeSkills.length, newMilestonesCount: activeSkills.length };
  };

  const addCustomJobMatch = (job: JobListing) => {
    setJobMatches((prev) => [job, ...prev]);
  };

  const applyToJob = (jobId: string) => {
    setJobMatches((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, applied: true } : j))
    );
  };

  // Notifications
  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => {
      const target = prev.find((n) => n.id === id);
      if (!target || !target.unread) return prev;
      return prev.map((n) => (n.id === id ? { ...n, unread: false } : n));
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => {
      if (!prev.some((n) => n.unread)) return prev;
      return prev.map((n) => (n.unread ? { ...n, unread: false } : n));
    });
  }, []);

  const clearAllNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const addNotification = useCallback((notification: Omit<AIInsight, "id" | "date">) => {
    const newNotif: AIInsight = {
      ...notification,
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      date: "Just now",
      unread: true,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  }, []);

  const resetState = () => {
    setStudentProfile(EMPTY_STUDENT_PROFILE);
    setCurrentUser(null);
    setSavedPassword(undefined);
    setHasUploadedResume(false);
    setIsAuthenticated(false);
    setSelectedCareerId(EMPTY_CAREER_PATHS[0].id);
    setCareerPaths(EMPTY_CAREER_PATHS);
    setSkillGaps([]);
    setRoadmap([]);
    setActiveSimSkillIds([]);
    setCustomSimulatedSkills([]);
    setJobMatches(EMPTY_JOB_MATCHES);
    setNotifications([]);
    try {
      if (currentUser?.email) {
        const storageKey = getUserStorageKey(currentUser.email);
        localStorage.removeItem(storageKey);
      }
      localStorage.removeItem("careerup_active_user");
    } catch {
      // ignore
    }
  };

  const deleteAllUserData = async () => {
    const currentEmail = currentUser?.email;
    try {
      const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "https://careerup-h35y.onrender.com";
      const apiBase = rawApiUrl.endsWith("/api/v1") ? rawApiUrl : `${rawApiUrl.replace(/\/$/, "")}/api/v1`;
      await fetch(`${apiBase}/profile/data`, { method: "DELETE" }).catch(() => {});
    } catch {}

    if (currentEmail) {
      try {
        const storageKey = getUserStorageKey(currentEmail);
        localStorage.removeItem(storageKey);
      } catch {}
    }
    resetState();
    setHasUploadedResume(false);
  };

  // Calculate dynamic readiness score
  const allTasks = roadmap.flatMap((m) => m.tasks);
  const completedTasks = allTasks.filter((t) => t.completed);
  const totalTasksCount = allTasks.length;
  const completedTasksCount = completedTasks.length;

  // Baseline score is calibrated based on verified candidate skills (0 until resume uploaded)
  const baselineScore = hasUploadedResume
    ? Math.min(85, Math.max(55, Math.round(50 + studentProfile.skills.length * 2.5)))
    : 0;

  const taskDelta = completedTasks.reduce((sum, t) => sum + (t.readinessDelta || 2), 0);

  const allAvailableSkills = [...AVAILABLE_SIMULATION_SKILLS, ...customSimulatedSkills];
  const simDelta = activeSimSkillIds.reduce((sum, id) => {
    const item = allAvailableSkills.find((s) => s.id === id);
    return sum + (item ? Math.round(item.impactScore * 0.4) : 0);
  }, 0);

  const overallReadinessScore = hasUploadedResume
    ? Math.min(99, Math.max(40, baselineScore + taskDelta + simDelta))
    : 0;

  const allSimulatedSkillsWithActiveState: SimulationSkill[] = [
    ...AVAILABLE_SIMULATION_SKILLS.map((s) => ({
      ...s,
      added: activeSimSkillIds.includes(s.id),
    })),
    ...customSimulatedSkills.map((s) => ({
      ...s,
      added: activeSimSkillIds.includes(s.id),
    })),
  ];

  const unreadNotificationsCount = notifications.filter((n) => n.unread).length;

  return (
    <PrototypeContext.Provider
      value={{
        hasUploadedResume,
        setHasUploadedResume,
        isAuthenticated,
        currentUser,
        signIn,
        signUp,
        resetPassword,
        signOut,
        studentProfile,
        setStudentProfile,
        updateAvatar,
        generateAIAvatar,
        removeAvatar,
        updateProfileFromResume,
        parseAndUploadResumeFile,
        careerPaths,
        selectedCareerId,
        setSelectedCareerId,
        selectedCareer,
        skillGaps,
        roadmap,
        toggleRoadmapTask,
        completeAllRoadmapTasks,
        resetRoadmapTasks,
        simulatedSkills: allSimulatedSkillsWithActiveState,
        customSimulatedSkills,
        addCustomSimulationSkill,
        removeCustomSimulationSkill,
        toggleSimulatedSkill,
        isSimulatedSkillActive,
        commitSimulatedSkillsToRoadmap,
        resetSimulation,
        jobMatches,
        addCustomJobMatch,
        applyToJob,
        insights: notifications,
        notifications,
        unreadNotificationsCount,
        markNotificationRead,
        markAllNotificationsRead,
        clearAllNotifications,
        addNotification,
        overallReadinessScore,
        completedTasksCount,
        totalTasksCount,
        resetState,
        deleteAllUserData,
        isLoaded,
        greeting,
      }}
    >
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototype() {
  const context = useContext(PrototypeContext);
  if (!context) {
    throw new Error("usePrototype must be used within a PrototypeProvider");
  }
  return context;
}
