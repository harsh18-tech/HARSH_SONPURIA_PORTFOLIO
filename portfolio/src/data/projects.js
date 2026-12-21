// Live demo URLs come from the existing portfolio. `repo` is null until you add
// the real GitHub URL for each project; the card then shows a placeholder note
// instead of a link. `tech` lists only what the project descriptions state;
// add verified stack items once you confirm them from the repositories.
export const projects = [
  {
    id: "nisarg",
    index: "01",
    title: "Nisarg",
    type: "Climate tech / Monitoring",
    visual: "heat",
    description:
      "Heat hotspot detection system to identify, analyze and visualize high-temperature regions for effective heat-risk monitoring.",
    problem: "Heat-risk areas are hard to spot without a clear view of where temperatures concentrate.",
    features: ["Detects high-temperature regions", "Visualizes hotspots on a heat grid", "Supports heat-risk monitoring"],
    tech: ["Data visualization", "Heat monitoring"],
    demo: "https://mission-uih.vercel.app/",
    repo: null,
    video: null,
  },
  {
    id: "threat-bye",
    index: "02",
    title: "Threat Bye",
    type: "Cybersecurity / Web app",
    visual: "threat",
    description:
      "Email threat detection platform to identify phishing attacks, analyze suspicious URLs, trace IP addresses and generate explainable threat reports.",
    problem: "Phishing emails are easy to miss and users rarely get a clear explanation of why something is risky.",
    features: ["Phishing detection", "Suspicious URL analysis", "IP address tracing", "Explainable threat reports"],
    tech: ["Threat detection", "URL analysis"],
    demo: "https://threatbye-ai-powered-email-threat-d.vercel.app/",
    repo: null,
    video: "https://youtu.be/qdM9S5EXiOw",
  },
  {
    id: "uniconnect",
    index: "03",
    title: "UniConnect",
    type: "EdTech / Community",
    visual: "uni",
    description:
      "Centralized platform for real-time student communication, academic discussions, announcements and collaboration.",
    problem: "Campus communication is scattered across many apps, so announcements and discussions get lost.",
    features: ["Real-time student communication", "Academic discussions", "Announcements", "Collaboration"],
    tech: ["Student community", "Collaboration"],
    demo: "https://uniconnect-cm4vo08se-sentinels16.vercel.app/",
    repo: null,
    video: null,
  },
];
