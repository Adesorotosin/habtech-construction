/*
  HOW TO ADD MORE IMAGES / PROJECTS
  1. Drop the photo in /public/assets/projects/<project-folder>/
  2. Add { src: "/assets/projects/<project-folder>/<file>.jpg", caption: "..." } to that project's `images` array.
  The first image is used as the cover. The gallery grows automatically.
*/

export const featuredProjects = [
  {
    id: "apata-ibadan",
    title: "4 Bedroom Bungalow with Penthouse",
    type: "Renovation",
    category: "RESIDENTIAL",
    status: "Completed",
    location: "Apata, Ibadan, Oyo State",
    summary:
      "A full renovation of a 4 bedroom bungalow with penthouse, giving the building a modern stone-clad facade, new glazing, a glass balcony and refreshed exterior finishes.",
    highlights: [
      "Stone-effect facade cladding",
      "New tinted, aluminium-framed windows",
      "Glass-balustrade balcony",
      "Recessed LED soffit lighting",
      "Repainted exterior, perimeter wall and fencing",
    ],
    images: [
      { src: "/assets/projects/apata-ibadan/01-exterior-front.jpg", caption: "Completed front elevation" },
      { src: "/assets/projects/apata-ibadan/02-night-facade.jpg", caption: "Facade lighting at night" },
      { src: "/assets/projects/apata-ibadan/03-window-installation.jpg", caption: "Window installation in progress" },
      { src: "/assets/projects/apata-ibadan/04-extension-works.jpg", caption: "Side extension works" },
    ],
  },
  {
    id: "sango-ota",
    title: "4 Bedroom Duplex",
    type: "New Construction",
    category: "RESIDENTIAL",
    status: "Ongoing",
    location: "Sango Ota, Ogun State",
    summary:
      "A new 4 bedroom duplex under construction. Work is moving through the structural stages, with site supervision and inspections carried out as each stage is completed.",
    highlights: [
      "Foundation excavation and works",
      "Sandcrete blockwork and reinforced columns",
      "Reinforced slab with formwork",
      "On-site supervision and inspection",
    ],
    images: [
      { src: "/assets/projects/sango-ota/05-slab-reinforcement.jpg", caption: "Slab reinforcement" },
      { src: "/assets/projects/sango-ota/01-foundation-trench.jpg", caption: "Foundation trench" },
      { src: "/assets/projects/sango-ota/02-foundation-works.jpg", caption: "Foundation works" },
      { src: "/assets/projects/sango-ota/03-site-inspection.jpg", caption: "Site inspection of blockwork and columns" },
      { src: "/assets/projects/sango-ota/04-blockwork-lintel.jpg", caption: "Blockwork and door frame lintel" },
      { src: "/assets/projects/sango-ota/06-slab-formwork.jpg", caption: "Slab formwork and reinforcement" },
    ],
  },
];

// Earlier placeholder visuals, kept as a secondary gallery until real project details are added.
export const moreVisuals = [
  { image: "/assets/portfolio_1.avif", category: "RESIDENTIAL", title: "Residential Development" },
  { image: "/assets/portfolio_2.avif", category: "INFRASTRUCTURE", title: "Infrastructure Project" },
  { image: "/assets/portfolio_3.avif", category: "INDUSTRIAL", title: "Industrial Project" },
  { image: "/assets/portfolio_4.avif", category: "INFRASTRUCTURE", title: "Infrastructure Works" },
];
