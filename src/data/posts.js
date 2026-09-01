const img = {
  educationHero: "https://www.figma.com/api/mcp/asset/4221519f-5698-45c8-8119-acfc3dc0713f.png",
  healthcare: "https://www.figma.com/api/mcp/asset/e6037639-f896-4994-8908-2c03cecbf3ec.png",
  water: "https://www.figma.com/api/mcp/asset/87cb4638-ef0a-40ba-927a-1f5c7c01ec79.png",
  healthcareDetail1: "https://www.figma.com/api/mcp/asset/20f4872c-323c-4637-af48-ccdc5db223d4.png",
  healthcareDetail2: "https://www.figma.com/api/mcp/asset/8e395119-979b-44d8-a939-253656037d04.png",
};

export const posts = [
  {
    id: "education-initiative-rural-kathmandu",
    title: "Education Initiative in Rural Kathmandu",
    category: "Education",
    tagColor: "#f3f4f6",
    tagText: "#1e2939",
    date: "November 12, 2024",
    author: "Migen Pulami",
    excerpt:
      "Bringing quality education to underprivileged children in the remote villages of Kathmandu district. Our mission is to empower young minds with knowledge and skills for a better future.",
    image: img.educationHero,
    featured: true,
    body: [
      {
        heading: null,
        text: "Bringing quality education to underprivileged children in the remote villages of Kathmandu district has been at the heart of our work this year. Our mission is to empower young minds with knowledge and skills for a better future.",
      },
      {
        heading: "Program Components",
        text: "Our education initiative includes:",
        list: [
          "Distribution of school supplies and uniforms",
          "After-school tutoring sessions",
          "Computer literacy programs",
          "Parent education workshops",
          "Scholarship support for top students",
        ],
      },
      {
        heading: "Coverage",
        text: "The program currently reaches 8 schools across rural Kathmandu, directly benefiting 400+ children and supporting their families with resources to keep them in school.",
      },
      {
        heading: "Partnership and Support",
        text: "We work closely with local school administrations and community leaders to ensure the program addresses each village's specific needs, building sustainable, locally-owned improvements in education access.",
      },
      {
        heading: null,
        text: "Every child deserves the chance to learn. Help us make this a reality.",
      },
    ],
  },
  {
    id: "healthcare-support-program-launches",
    title: "Healthcare Support Program Launches",
    category: "Health Care",
    tagColor: "#7dffad",
    tagText: "#000000",
    date: "November 10, 2024",
    author: "Dr. Ramesh Poudel",
    excerpt:
      "We are excited to announce the launch of our comprehensive healthcare support program for rural communities across Nepal.",
    image: img.healthcare,
    heroImages: [img.healthcareDetail1, img.healthcareDetail2],
    body: [
      {
        heading: null,
        text: "Healthcare is a fundamental right, yet many children in rural Nepal lack access to basic medical services. We are thrilled to announce the launch of our comprehensive Healthcare Support Program.",
      },
      {
        heading: "Program Components",
        text: "Our healthcare initiative includes:",
        list: [
          "Regular health camps and medical check-ups",
          "Vaccination programs and immunization drives",
          "Nutritional support and meal programs",
          "Mental health awareness and counseling",
          "Emergency medical fund for critical cases",
        ],
      },
      {
        heading: "Coverage",
        text: "The program will initially cover 15 villages in the Kathmandu and Kavre districts, directly benefiting 500+ children and indirectly impacting 2000+ family members.",
      },
      {
        heading: "Partnership and Support",
        text: "We are working with local health centers and partnering with NGOs that specialize in rural healthcare. This collaborative approach ensures sustainability and local ownership of the program.",
      },
      {
        heading: null,
        text: "Every child deserves access to healthcare. Help us make this a reality.",
      },
    ],
  },
  {
    id: "community-water-project-success",
    title: "Community Water Project Success",
    category: "Infrastructure",
    tagColor: "#bfdbff",
    tagText: "#1e2939",
    date: "November 5, 2024",
    author: "Rajesh Thapa",
    excerpt:
      "Our latest water sustainability project has provided clean drinking water to 15 villages, dramatically reducing waterborne illness in the region.",
    image: img.water,
    body: [
      {
        heading: null,
        text: "Our latest water sustainability project has provided clean drinking water to 15 villages, dramatically reducing waterborne illness in the region and freeing up hours previously spent walking to distant water sources.",
      },
      {
        heading: "Program Components",
        text: "The water project includes:",
        list: [
          "Construction of community wells and filtration systems",
          "Rainwater harvesting infrastructure",
          "Water quality testing and monitoring",
          "Hygiene and sanitation education",
          "Ongoing maintenance training for local caretakers",
        ],
      },
      {
        heading: "Coverage",
        text: "15 villages across Chitwan and Bandipur now have reliable access to clean water, benefiting more than 3,000 residents directly.",
      },
      {
        heading: "Partnership and Support",
        text: "This project was made possible through partnerships with local water boards and engineering volunteers who helped design systems suited to each village's terrain and needs.",
      },
      {
        heading: null,
        text: "Clean water changes everything — health, education, and time. Thank you for making this possible.",
      },
    ],
  },
];

export function getPost(id) {
  return posts.find((p) => p.id === id);
}
