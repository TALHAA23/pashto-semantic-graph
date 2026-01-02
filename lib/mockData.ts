export const mockGraphData = {
  nodes: [
    { id: "1", name: "کور (House)", group: "Noun" },
    { id: "2", name: "کتاب (Book)", group: "Noun" },
    { id: "3", name: "ښوونځی (School)", group: "Noun" },
    { id: "4", name: "زده کړه (Education)", group: "Noun" },
    { id: "5", name: "ژبه (Language)", group: "Noun" },
    { id: "6", name: "کمپیوټر (Computer)", group: "Noun" },
    { id: "7", name: "AI", group: "Noun" },
    { id: "8", name: "الګوریتم (Algorithm)", group: "Noun" },
  ],
  links: [
    { source: "1", target: "2", value: 1 }, // House - Book (loose)
    { source: "2", target: "3", value: 5 }, // Book - School (Strong)
    { source: "3", target: "4", value: 8 }, // School - Education (Very Strong)
    { source: "4", target: "5", value: 3 }, // Education - Language
    { source: "6", target: "7", value: 5 }, // Computer - AI
    { source: "7", target: "8", value: 8 }, // AI - Algorithm
    { source: "6", target: "8", value: 4 }, // Computer - Algorithm
    { source: "5", target: "1", value: 1 }, // Language - House ("Mother tongue"?)
  ],
};
