export const persona = {
  firstName: "Thomas",
  secondName: "Wildeboer",
  description: "PhD candidate in Ecology & Evolutionary Biology at the University of Toronto, working on quantitative genetics and evolutionary theory.",
  role: "PhD candidate · Ecology & Evolutionary Biology · University of Toronto",
  email: "thomas.wildeboer@mail.utoronto.ca",
  story:
    "I am currently a PhD candidate at the Department of Ecology and Evolutionary Biology in the University of Toronto, advised by Jacqueline Sztepanacz and Tomomi Parins-Fukuchi. My current interests span mathematical and computational biology, quantitative genetics and genomics, and evolutionary theory.",
  sections: {
    affiliations: [
      { title: "Parins-Fukuchi Lab", url: "https://tomopfuku.github.io/" },
      { title: "Sztepanacz Lab", url: "https://sztepanacz.eeb.utoronto.ca/" },
      { title: "EEB, University of Toronto", url: "https://eeb.utoronto.ca/" },
    ],
    // Not shown yet. Add `projects` to a page when ready.
    projects: [
      {
        title: "Darwin.jl",
        desc: "evolutionary quantitative genetic simulation framework for the Julia programming language",
        url: "https://github.com/Thomas-Wildeboer/Darwin.jl",
      },
    ],
  },
  contacts: [
    { title: "github", url: "https://github.com/thomas-wildeboer" },
    { title: "google scholar", url: "https://scholar.google.com/citations?user=2lGI_tYAAAAJ&hl=en" },
    { title: "linkedin", url: "https://linkedin.com/in/thomas-wildeboer" },
    { title: "bluesky", url: "https://bsky.app/profile/twildeboer.bsky.social" }
  ],
};

export const nav = [
  { title: "about", url: "/" },
  { title: "papers", url: "/papers/" },
  { title: "cv", url: "https://github.com/Thomas-Wildeboer/CV/blob/main/cv.pdf" },
];
