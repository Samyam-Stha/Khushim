export const products = [
  {
    id: "urban-harmony",
    title: "Urban Harmony",
    artist: "James Chen",
    price: 3000,
    category: "Sculpture",
    image:
      "https://www.figma.com/api/mcp/asset/50a30da4-4f88-4943-9363-8157a01a9226.png",
    description:
      "A striking bronze-toned sculpture that spirals inward, symbolizing the layered complexity of city life finding its center.",
    dimensions: "18\" x 18\" x 24\"",
    year: "2024",
    status: "In Stock",
  },
  {
    id: "ocean-whispers",
    title: "Ocean Whispers",
    artist: "Sarah Johnson",
    price: 2000,
    category: "Artwork",
    image:
      "https://www.figma.com/api/mcp/asset/f7e5ecda-70c9-4f6e-b9fe-7394b049e596.png",
    description:
      "A digital seascape capturing the exact moment a wave crests, rendered in cool blues and soft foam whites.",
    dimensions: "20\" x 30\"",
    year: "2024",
    status: "In Stock",
  },
  {
    id: "forest-meditation",
    title: "Forest Meditation",
    artist: "David Kim",
    price: 1500,
    category: "Painting",
    image:
      "https://www.figma.com/api/mcp/asset/004e66cb-c56c-41ea-adbd-4fc3f21715a5.png",
    description:
      "Sunlight filters through a dense canopy in this calming acrylic painting, inviting a moment of quiet reflection.",
    dimensions: "24\" x 36\"",
    year: "2023",
    status: "In Stock",
  },
  {
    id: "city-lights",
    title: "City Lights",
    artist: "Michael Brown",
    price: 4500,
    category: "Artwork",
    image:
      "https://www.figma.com/api/mcp/asset/f7364c89-0787-41f5-b384-7456ea98d2d9.png",
    description:
      "A neon-drenched skyline glows against the night in this vibrant digital piece exploring urban energy after dark.",
    dimensions: "24\" x 32\"",
    year: "2024",
    status: "Limited Stock",
  },
  {
    id: "floral-symphony",
    title: "Floral Symphony",
    artist: "Anna Thompson",
    price: 2950,
    category: "Painting",
    image:
      "https://www.figma.com/api/mcp/asset/a9845922-5fcc-4853-b98e-3086481b05f9.png",
    description:
      "An abundant bouquet rendered in rich, layered brushstrokes celebrates color and texture in full bloom.",
    dimensions: "22\" x 28\"",
    year: "2023",
    status: "In Stock",
  },
  {
    id: "abstract-emotions",
    title: "Abstract Emotions",
    artist: "Robert Wilson",
    price: 3000,
    category: "Artwork",
    image:
      "https://www.figma.com/api/mcp/asset/a1480772-b2c5-4455-bf96-d3173db01b0a.png",
    description:
      "Bold, sweeping strokes of fire and gold collide in this expressive piece exploring the intensity of feeling.",
    dimensions: "20\" x 20\"",
    year: "2024",
    status: "In Stock",
  },
];

export function getProduct(id) {
  return products.find((p) => p.id === id);
}
