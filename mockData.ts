import {
  AccommodationListing,
  FoodSpot,
  ServiceListing,
  SportsTournament,
  MarketplaceItem,
  Opportunity,
  UserStats
} from "../types";

export const INITIAL_ACCOMMODATIONS: AccommodationListing[] = [
  {
    id: "acc-1",
    name: "Sri Sai Luxury Men's PG & Hostel",
    type: "PG",
    rent: "₹6,500 / month",
    distance: "500m from College",
    rating: 4.6,
    verified: true,
    contact: "+91 98480 22334",
    reviews: [
      "Excellent Wi-Fi and clean beds.",
      "The food is very decent compared to other PGs nearby.",
      "Strict security and CCTV, feel very safe here."
    ],
    safetyRating: 4.8,
    photos: ["Hostel room, clean study table, attached bathroom"]
  },
  {
    id: "acc-2",
    name: "Elite Girls Luxury Co-Living & PG",
    type: "PG",
    rent: "₹7,200 / month",
    distance: "800m from College",
    rating: 4.8,
    verified: true,
    contact: "+91 88997 12124",
    reviews: [
      "Very hygienic, washing machine and backup generator available.",
      "Homely food, and gym access is included inside!",
      "Super polite warden and strict night curfew."
    ],
    safetyRating: 4.9,
    photos: ["Twin sharing bed layout, air conditioned lobby"]
  },
  {
    id: "acc-3",
    name: "Cozy 2BHK Shared Apartment for Students",
    type: "Shared Room",
    rent: "₹4,500 / head (4 sharing)",
    distance: "1.2 km from College",
    rating: 4.2,
    verified: false,
    contact: "+91 91223 34455",
    reviews: [
      "Great if you want complete freedom with friends.",
      "No curfew, but electricity and maid costs are extra.",
      "Needs minor repairs but owner is cooperative."
    ],
    safetyRating: 4.0,
    photos: ["Living room with bean bags, kitchen area"]
  },
  {
    id: "acc-4",
    name: "Vikas Boys Student Residencia",
    type: "Hostel",
    rent: "₹5,800 / month",
    distance: "200m from Campus Gates",
    rating: 4.4,
    verified: true,
    contact: "+91 94411 22332",
    reviews: [
      "Literally a 2 minute walk to class.",
      "Decent tiffin options, hot water in mornings.",
      "Sometimes noisy during exam nights."
    ],
    safetyRating: 4.5,
    photos: ["Bunk beds, common study hall"]
  }
];

export const INITIAL_FOOD_SPOTS: FoodSpot[] = [
  {
    id: "food-1",
    name: "Amma Tiffin & Meals Centre",
    type: "Tiffin Center & Mess",
    costPerMeal: "₹40 - ₹60",
    distance: "150m from gate",
    rating: 4.7,
    vegOnly: true,
    studentDiscount: "Get 10% off on Monthly Mess Card (₹1,500 only)"
  },
  {
    id: "food-2",
    name: "The Coding Cafe",
    type: "Cafeteria / Hangout",
    costPerMeal: "₹100 - ₹180",
    distance: "400m from gate",
    rating: 4.5,
    vegOnly: false,
    studentDiscount: "Free extra garlic bread with any large pizza if you show student ID!"
  },
  {
    id: "food-3",
    name: "Sowmya Aunty PG Mess & Healthy Eats",
    type: "Mess Facility",
    costPerMeal: "₹70 (Unlimited Plate)",
    distance: "600m away",
    rating: 4.8,
    vegOnly: false,
    studentDiscount: "Monthly sub for 2 meals/day is ₹3,000"
  },
  {
    id: "food-4",
    name: "Sai Ram Fast Food & Chinese Tents",
    type: "Street Food",
    costPerMeal: "₹50 - ₹90",
    distance: "300m away",
    rating: 4.3,
    vegOnly: false,
    studentDiscount: "Get extra fried noodles on any Manchuria order"
  }
];

export const INITIAL_SERVICES: ServiceListing[] = [
  {
    id: "serv-1",
    name: "Express Campus Laundry & Dry Cleaning",
    category: "Laundry",
    location: "Behind PG Street",
    rating: 4.5,
    pricing: "₹8 / kg (Wash + Iron)"
  },
  {
    id: "serv-2",
    name: "Venkateswara Mega Xerox & Binding Hub",
    category: "Printing/Xerox",
    location: "Opposite Admin Block Main Gate",
    rating: 4.9,
    pricing: "₹0.80 per copy, Spiral Binding ₹30"
  },
  {
    id: "serv-3",
    name: "Dharma Mobile & Laptop Repair Clinic",
    category: "Repair",
    location: "Ground Floor, City Complex",
    rating: 4.7,
    pricing: "Diagnosis Free, OS reinstall ₹300, 20% off for students"
  },
  {
    id: "serv-4",
    name: "PedalPower Campus Bicycle Rentals",
    category: "Bicycle Rental",
    location: "Cycle Stand 3, Main Campus",
    rating: 4.6,
    pricing: "₹10 / hour or ₹250 / month"
  }
];

export const INITIAL_SPORTS_TOURNAMENTS: SportsTournament[] = [
  {
    id: "sport-1",
    name: "Student Nation Premium Cricket League (SNPL)",
    sport: "Cricket",
    level: "District",
    date: "July 12, 2026",
    location: "College Stadium Ground",
    registrationFee: "₹1,500 / Team",
    registeredTeamsCount: 14,
    organizer: "Physical Education Council",
    prizes: "₹25,000 Cash + Gold Cup"
  },
  {
    id: "sport-2",
    name: "State Inter-Collegiate Futsal Derby",
    sport: "Football",
    level: "State",
    date: "July 20, 2026",
    location: "Arena Artificial Turf",
    registrationFee: "₹1,000 / Team",
    registeredTeamsCount: 8,
    organizer: "Football Club & Student Body",
    prizes: "₹15,000 Cash + MVP Trophy"
  },
  {
    id: "sport-3",
    name: "Chess Gladiators Rapid Tournament",
    sport: "Chess",
    level: "Open",
    date: "July 08, 2026",
    location: "Central Library Hall",
    registrationFee: "₹100 / Player",
    registeredTeamsCount: 32,
    organizer: "Student Nation Chess Club",
    prizes: "FIDE Rated Chess Sets + ₹5,000"
  },
  {
    id: "sport-4",
    name: "Badminton Smash-Fest Singles & Doubles",
    sport: "Badminton",
    level: "College",
    date: "August 02, 2026",
    location: "Indoor Sports Complex",
    registrationFee: "₹200 / Team",
    registeredTeamsCount: 18,
    organizer: "Badminton Association",
    prizes: "Yonex Duora Rackets + Certificates"
  }
];

export const INITIAL_MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: "item-1",
    title: "Standard Textbook of Engineering Physics - 8th Edition",
    category: "Books",
    price: 250,
    condition: "Good",
    description: "Used during 1st year. Has minor pen marks on some pages but completely intact. Author: Gaur and Gupta.",
    contact: "WhatsApp +91 99887 76655",
    sellerType: "Student",
    location: "Room 104, Block-B Hostel"
  },
  {
    id: "item-2",
    title: "Casio Scientific Calculator fx-991EX ClassWiz",
    category: "Calculators",
    price: 800,
    condition: "Like New",
    description: "Imported calculator, highly recommended for engineering mathematics, matrices, and integrations. Perfect working condition.",
    contact: "Call Suresh +91 88812 34567",
    sellerType: "Student",
    location: "Day Scholar, Near College Main Arch"
  },
  {
    id: "item-3",
    title: "Handwritten 3rd Year DBMS & Compiler Design Class Notes",
    category: "Notes",
    price: 100,
    condition: "Good",
    description: "Fully completed class notes covering all 5 units. Includes diagrammatic representations and previous semester questions solved.",
    contact: "WhatsApp Deepika +91 96521 12233",
    sellerType: "Student",
    location: "Library Reading Room (Available 4-6 PM)"
  },
  {
    id: "item-4",
    title: "Bicycle (Hero Sprint - 18 Speed Gear)",
    category: "Hostel Items",
    price: 3500,
    condition: "Fair",
    description: "Perfect for moving around campus. Back tire recently replaced. Gears are working smoothly. Selling as I am graduating.",
    contact: "Call Rahul +91 77665 44321",
    sellerType: "Alumni",
    location: "Hostel Cycle Stand A"
  }
];

export const INITIAL_OPPORTUNITIES: Opportunity[] = [
  {
    id: "opp-1",
    title: "National Merit Scholarship for Technical Education",
    type: "Scholarship",
    provider: "Ministry of Education",
    deadline: "August 15, 2026",
    reward: "₹50,000 / year + Tuition waiver",
    link: "https://scholarships.gov.in"
  },
  {
    id: "opp-2",
    title: "Smart India Hackathon (SIH) 2026 Edition",
    type: "Hackathon",
    provider: "AICTE & Govt of India",
    deadline: "July 25, 2026",
    reward: "₹1,000,000 Total Prize Pool + Incubation",
    link: "https://sih.gov.in"
  },
  {
    id: "opp-3",
    title: "Google Summer of Code (GSoC) 2026 Mentorship",
    type: "Fellowship",
    provider: "Google Open Source",
    deadline: "March 20, 2027",
    reward: "₹2,50,000 Stipend + Global Mentorship",
    link: "https://summerofcode.withgoogle.com"
  },
  {
    id: "opp-4",
    title: "Student Nation Ultimate Code-A-Thon",
    type: "Coding Contest",
    provider: "Student Nation AI Hub",
    deadline: "July 10, 2026",
    reward: "₹15,000 Cash + Student Nation Gold Badge",
    link: "#"
  }
];

export const INITIAL_USER_STATS: UserStats = {
  coins: 450,
  xp: 1250,
  level: 4,
  badges: ["pioneer", "coder-pro", "quiz-champ"],
  attendance: {
    "Data Structures & Algorithms": { attended: 32, total: 36 },
    "Database Management Systems": { attended: 28, total: 35 },
    "Object Oriented Programming": { attended: 24, total: 24 },
    "Discrete Mathematics": { attended: 18, total: 25 },
    "Computer Architecture": { attended: 15, total: 24 }
  },
  gpa: 8.64,
  targetGpa: 9.0,
  studyHoursThisWeek: 18.5
};

export const REWARD_BADGES = [
  { id: "pioneer", name: "Pioneer", description: "First sign-up on Student Nation", icon: "🚀", unlocked: true },
  { id: "coder-pro", name: "Code Ninja", description: "Compiled 5 correct codes in Playground", icon: "💻", unlocked: true },
  { id: "quiz-champ", name: "Quiz Master", description: "Scored 100% in a Daily Quiz Challenge", icon: "🏆", unlocked: true },
  { id: "philanthropist", name: "Syllabus Donor", description: "Uploaded verified study notes for peers", icon: "🎁", unlocked: false },
  { id: "fitness-guru", name: "Life Balance", description: "Registered for any physical sport tournament", icon: "🏅", unlocked: false },
  { id: "ai-collaborator", name: "Super Mind", description: "Asked Gemini Study Assistant 10 doubts", icon: "🧠", unlocked: false }
];
