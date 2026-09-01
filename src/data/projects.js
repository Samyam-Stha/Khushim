const img = {
  chitwan: "https://www.figma.com/api/mcp/asset/435becc7-3153-439b-8bb5-a1a6114e50a4.png",
  chitwanAlt: "https://www.figma.com/api/mcp/asset/3177cde4-71a1-452f-ba15-10f2998e9ea8.png",
  image16: "https://www.figma.com/api/mcp/asset/69a29774-3b5a-4b27-b996-f31769ba9d74.png",
  image17: "https://www.figma.com/api/mcp/asset/4015cf7e-ebe7-49a1-8e92-db79540df111.png",
  hero: "https://www.figma.com/api/mcp/asset/6e6c6043-81eb-4845-a553-b0de2d5e284e.png",
  galleryA: "https://www.figma.com/api/mcp/asset/16d1a6f1-5820-4cf2-b7f1-4ee1057c02b8.png",
};

export const projects = [
  {
    id: "education-for-all",
    title: "Education for All - Kathmandu",
    shortTitle: "Education for All",
    category: "Education",
    status: "Completed",
    description:
      "Providing quality education and school supplies to underprivileged children in Kathmandu slums.",
    fullDescription:
      "Our Education for All project in Kathmandu focuses on breaking the cycle of poverty through quality education. We work directly with families in the slums to ensure children have access to school supplies, uniforms, and nutritious meals. The project includes after-school tutoring, computer literacy programs, and parent education workshops to create a supportive learning environment.",
    location: "Kathmandu, Nepal",
    date: "February 2024",
    people: "200 beneficiaries",
    image: img.chitwan,
    hero: img.hero,
    gallery: [img.galleryA, img.chitwan, img.image16, img.chitwanAlt, img.image17, img.galleryA],
    objectives: [
      "Provide school supplies and uniforms to 150 children",
      "Establish computer literacy programs",
      "Conduct parent education workshops",
      "Ensure 95% school attendance rate",
    ],
    achievements: [
      "Distributed school supplies to 150 children",
      "Set up 2 computer labs with 20 computers",
      "Trained 50 parents in child development",
      "Achieved 92% school attendance rate",
    ],
    budget: {
      raised: 18500,
      goal: 25000,
      breakdown: [
        { label: "School Supplies", amount: 8000 },
        { label: "Computer Equipment", amount: 12000 },
        { label: "Staff Training", amount: 3000 },
        { label: "Administrative Costs", amount: 2000 },
      ],
    },
  },
  {
    id: "donation-to-children",
    title: "Donation to Children - Bandipur",
    shortTitle: "Donation to Children",
    category: "Education",
    status: "Completed",
    description:
      "Donating study materials and much needed resources to underprivileged children in Bandipur.",
    fullDescription:
      "This project delivers study materials, books, and daily essentials to children in Bandipur whose families cannot afford them. Alongside supply drives, we run reading circles and mentorship sessions so kids stay engaged in school and have role models to look up to.",
    location: "Bandipur, Nepal",
    date: "October 2024",
    people: "250 children",
    image: img.image16,
    hero: img.image16,
    gallery: [img.image16, img.chitwan, img.galleryA, img.image17, img.chitwanAlt, img.image16],
    objectives: [
      "Distribute study materials to 250 children",
      "Run weekly reading circles",
      "Provide mentorship to at-risk students",
      "Reduce school drop-out rate by 15%",
    ],
    achievements: [
      "Delivered supplies to 250 children",
      "Launched 6 weekly reading circles",
      "Paired 40 students with mentors",
      "Reduced local drop-out rate by 12%",
    ],
    budget: {
      raised: 9200,
      goal: 12000,
      breakdown: [
        { label: "Study Materials", amount: 5000 },
        { label: "Mentorship Program", amount: 3500 },
        { label: "Transport & Logistics", amount: 2000 },
        { label: "Administrative Costs", amount: 1500 },
      ],
    },
  },
  {
    id: "nutrition-program-chitwan",
    title: "Nutrition Program - Chitwan",
    shortTitle: "Nutrition Program",
    category: "Nutrition",
    status: "Active",
    description:
      "Held program and provided meals filled with nutrition to malnourished children under 6.",
    fullDescription:
      "The Chitwan Nutrition Program addresses child malnutrition through daily fortified meals, growth monitoring, and nutrition education for mothers. Community health volunteers track each child's progress to ensure long-term improvement, not just short-term relief.",
    location: "Chitwan, Nepal",
    date: "March 2024",
    people: "500 beneficiaries",
    image: img.image17,
    hero: img.image17,
    gallery: [img.image17, img.chitwanAlt, img.chitwan, img.galleryA, img.image16, img.image17],
    objectives: [
      "Provide daily fortified meals to 500 children",
      "Train 30 community health volunteers",
      "Run monthly growth-monitoring clinics",
      "Cut severe malnutrition cases by 30%",
    ],
    achievements: [
      "Served over 60,000 meals to date",
      "Trained 28 community health volunteers",
      "Held 8 growth-monitoring clinics",
      "Reduced severe malnutrition cases by 22%",
    ],
    budget: {
      raised: 21000,
      goal: 30000,
      breakdown: [
        { label: "Fortified Meals", amount: 14000 },
        { label: "Health Volunteer Training", amount: 6000 },
        { label: "Clinic Supplies", amount: 5000 },
        { label: "Administrative Costs", amount: 3000 },
      ],
    },
  },
  {
    id: "mobile-health-camp",
    title: "Mobile Health Camp - Lalitpur",
    shortTitle: "Mobile Health Camp",
    category: "Health",
    status: "Active",
    description:
      "Free health checkups, vaccinations, and basic medicine distribution for rural families.",
    fullDescription:
      "Our mobile health camp brings a full clinical team directly to villages around Kupondole and Lalitpur that lack easy access to healthcare. Services include general checkups, vaccinations, maternal health screening, and free basic medicine for common illnesses.",
    location: "Kupondole, Lalitpur",
    date: "May 2024",
    people: "300 beneficiaries",
    image: img.chitwanAlt,
    hero: img.chitwanAlt,
    gallery: [img.chitwanAlt, img.image17, img.chitwan, img.image16, img.galleryA, img.chitwanAlt],
    objectives: [
      "Deliver free checkups to 300 villagers",
      "Vaccinate children under 5",
      "Screen 100 mothers for maternal health",
      "Distribute basic medicine kits",
    ],
    achievements: [
      "Held 6 mobile health camps so far",
      "Vaccinated 180 children",
      "Screened 95 mothers",
      "Distributed 300 medicine kits",
    ],
    budget: {
      raised: 15400,
      goal: 20000,
      breakdown: [
        { label: "Medical Supplies", amount: 9000 },
        { label: "Clinical Staff", amount: 6000 },
        { label: "Transport", amount: 3000 },
        { label: "Administrative Costs", amount: 2000 },
      ],
    },
  },
  {
    id: "shelter-rebuilding",
    title: "Shelter Rebuilding Project - Sindhupalchok",
    shortTitle: "Shelter Rebuilding Project",
    category: "Shelter",
    status: "Completed",
    description:
      "Rebuilding safe, earthquake-resistant homes for families displaced by natural disasters.",
    fullDescription:
      "In partnership with local builders, this project rebuilds permanent, earthquake-resistant homes for families in Sindhupalchok who lost their houses to natural disasters. Every home is built with reinforced foundations and trained local labor, strengthening the community's long-term resilience.",
    location: "Sindhupalchok, Nepal",
    date: "January 2024",
    people: "80 families",
    image: img.chitwan,
    hero: img.chitwan,
    gallery: [img.chitwan, img.image16, img.chitwanAlt, img.image17, img.galleryA, img.chitwan],
    objectives: [
      "Rebuild 80 earthquake-resistant homes",
      "Train 25 local builders in safe construction",
      "Provide temporary shelter during construction",
      "Complete builds within 12 months",
    ],
    achievements: [
      "Completed 80 permanent homes",
      "Trained 25 local builders",
      "Provided temporary shelter for all families",
      "Finished the project on schedule",
    ],
    budget: {
      raised: 42000,
      goal: 42000,
      breakdown: [
        { label: "Construction Materials", amount: 26000 },
        { label: "Labor & Training", amount: 9000 },
        { label: "Temporary Shelter", amount: 4000 },
        { label: "Administrative Costs", amount: 3000 },
      ],
    },
  },
  {
    id: "school-renovation",
    title: "School Renovation - Pokhara",
    shortTitle: "School Renovation",
    category: "Education",
    status: "Completed",
    description:
      "Renovating classrooms and providing furniture and learning materials for local schools.",
    fullDescription:
      "This project renovated aging, unsafe classrooms at three government schools near Pokhara, replacing damaged roofing and walls, and furnishing each room with proper desks, chairs, and learning materials so children have a safe place to learn.",
    location: "Pokhara, Nepal",
    date: "July 2024",
    people: "180 students",
    image: img.image16,
    hero: img.image16,
    gallery: [img.image16, img.galleryA, img.image17, img.chitwan, img.chitwanAlt, img.image16],
    objectives: [
      "Renovate classrooms at 3 schools",
      "Furnish rooms with desks and chairs for 180 students",
      "Improve lighting and ventilation",
      "Complete renovation before term start",
    ],
    achievements: [
      "Renovated 9 classrooms across 3 schools",
      "Furnished all rooms for 180 students",
      "Installed new lighting and ventilation",
      "Finished 2 weeks ahead of term start",
    ],
    budget: {
      raised: 17500,
      goal: 17500,
      breakdown: [
        { label: "Construction & Repairs", amount: 10000 },
        { label: "Furniture", amount: 4500 },
        { label: "Learning Materials", amount: 2000 },
        { label: "Administrative Costs", amount: 1000 },
      ],
    },
  },
];

export function getProject(id) {
  return projects.find((p) => p.id === id);
}
