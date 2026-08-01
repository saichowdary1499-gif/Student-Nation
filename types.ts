export interface Resource {
  id: string;
  title: string;
  type: 'Note' | 'PDF Book' | 'Slide' | 'Practical File' | 'Assignment' | 'Paper';
  subject: string;
  branch?: string;
  year?: string;
  downloads: number;
  rating: number;
  fileSize: string;
}

export interface Syllabus {
  university: string;
  branch: string;
  year: string;
  subjects: string[];
}

export interface ProgrammingLanguage {
  name: string;
  icon: string;
  description: string;
  playgroundCode: string;
  interviewPrep: string[];
}

export interface CareerOption {
  title: string;
  description: string;
  eligibility: string;
  avgSalary: string;
  growth: string;
  roadmapSteps: string[];
}

export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface RewardBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface AccommodationListing {
  id: string;
  name: string;
  type: 'Hostel' | 'PG' | 'Shared Room' | 'Flat';
  rent: string;
  distance: string;
  rating: number;
  verified: boolean;
  contact: string;
  reviews: string[];
  safetyRating: number;
  photos: string[];
}

export interface FoodSpot {
  id: string;
  name: string;
  type: string;
  costPerMeal: string;
  distance: string;
  rating: number;
  vegOnly: boolean;
  studentDiscount: string;
}

export interface ServiceListing {
  id: string;
  name: string;
  category: 'Laundry' | 'Printing/Xerox' | 'Repair' | 'Bicycle Rental';
  location: string;
  rating: number;
  pricing: string;
}

export interface SportsTournament {
  id: string;
  name: string;
  sport: string;
  level: 'College' | 'District' | 'State' | 'Open';
  date: string;
  location: string;
  registrationFee: string;
  registeredTeamsCount: number;
  organizer: string;
  prizes: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  category: string;
  price: number;
  condition: string;
  description: string;
  contact: string;
  sellerType: 'Student' | 'Alumni';
  location: string;
}

export interface Opportunity {
  id: string;
  title: string;
  type: 'Scholarship' | 'Fellowship' | 'Hackathon' | 'Workshop' | 'Coding Contest';
  provider: string;
  deadline: string;
  reward: string;
  link: string;
}

export interface UserStats {
  coins: number;
  xp: number;
  level: number;
  badges: string[];
  attendance: { [subject: string]: { attended: number; total: number } };
  gpa: number;
  targetGpa: number;
  studyHoursThisWeek: number;
}

export interface NotificationItem {
  id: string;
  category: 'academic' | 'social' | 'marketplace' | 'pg' | 'laundry' | 'jobs' | 'quiz' | 'rewards';
  title: string;
  desc: string;
  time: string;
  read: boolean;
  hubTarget?: string;
}

export interface UserLocation {
  name: string;
  lat: number;
  lng: number;
  isCustomGPS?: boolean;
}

export interface PartTimeJob {
  id: string;
  title: string;
  company: string;
  category: 'Internship' | 'Part-time' | 'Freelance' | 'Campus Ambassador' | 'Volunteer' | 'Tuition' | 'Content Creation';
  stipend: string;
  monthlyPay: number;
  location: string;
  distanceKm: number;
  workType: 'Remote' | 'On-site' | 'Hybrid';
  verifiedEmployer: boolean;
  postedTime: string;
  description: string;
  requirements: string[];
  duration: string;
  saved?: boolean;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  appliedDate: string;
  status: 'Applied' | 'Under Review' | 'Shortlisted' | 'Interview Scheduled' | 'Accepted';
  resumeName: string;
}

export interface AcademicPdf {
  id: string;
  title: string;
  branch: string;
  semester: number;
  subject: string;
  chapter: string;
  type: 'Note' | 'PDF Book' | 'Lab Manual' | 'Previous Paper' | 'Assignment' | 'Reference Book';
  fileSize: string;
  author: string;
  rating: number;
  rentalPriceCoins: number;
  rentalPriceRupees: number;
  purchasePriceCoins: number;
  purchasePriceRupees: number;
  previewSnippet: string;
  downloadsCount: number;
}

export interface PdfRental {
  id: string;
  pdfId: string;
  title?: string;
  pdfTitle?: string;
  author?: string;
  subject?: string;
  branch?: string;
  rentedAt?: string;
  rentedDate?: string;
  expiresAt?: string;
  daysRemaining?: number;
  expiryDaysRemaining?: number;
  downloadUrl?: string;
  priceCoins?: number;
}

export interface PdfPurchase {
  id: string;
  pdfId: string;
  title?: string;
  pdfTitle?: string;
  author?: string;
  subject?: string;
  branch?: string;
  purchasedAt?: string;
  purchasedDate?: string;
  fileSize?: string;
  downloadUrl?: string;
  priceCoins?: number;
}

export type RentedPdfItem = PdfRental;
export type PurchasedPdfItem = PdfPurchase;

export interface LaundryService {
  id: string;
  name: string;
  address: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  pricePerKg: number;
  steamIronPricePerCloth: number;
  expressDeliveryHours: number;
  pickupAvailable: boolean;
  deliveryAvailable: boolean;
  phone: string;
  timings: string;
  popularPackages: { name: string; price: string; items: string }[];
}

export interface ReferenceVideo {
  id: string;
  title: string;
  branch: string;
  semester: number;
  subject: string;
  chapter: string;
  concept: string;
  youtubeUrl: string;
  youtubeId: string;
  duration: string;
  instructor: string;
  rating: number;
  bookmarked?: boolean;
  watchProgress?: number; // 0 to 100
  aiSummary: string;
}

export interface ChallengeItem {
  id: string;
  title: string;
  desc: string;
  type?: 'daily' | 'weekly' | 'monthly' | string;
  category?: 'Daily' | 'Weekly' | 'Monthly' | string;
  rewardCoins?: number;
  coinReward?: number;
  rewardXp?: number;
  xpReward?: number;
  progress?: number;
  currentCount?: number;
  maxProgress?: number;
  targetCount?: number;
  claimed: boolean;
  completed?: boolean;
  expiresIn?: string;
  badgeReward?: string;
}

export interface FeedbackItem {
  id: string;
  userName: string;
  userEmail?: string;
  category: 'Bug Report' | 'Feature Request' | 'UI Feedback' | 'Service Feedback';
  title: string;
  description: string;
  rating: number;
  isAnonymous: boolean;
  submittedAt: string;
  status: 'Submitted' | 'Under Review' | 'In Progress' | 'Implemented' | 'Resolved';
  adminReply?: string;
}

export interface ResumeData {
  id: string;
  title: string;
  templateType: 'ATS-Student' | 'Modern-Tech' | 'Fresher-Academic' | 'Internship-Volunteer';
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  summary: string;
  education: { institution: string; degree: string; branch: string; year: string; cgpa: string }[];
  skills: string[];
  projects: { name: string; tech: string; link: string; description: string }[];
  experience: { company: string; role: string; period: string; summary: string }[];
  certifications: string[];
  updatedAt: string;
}
