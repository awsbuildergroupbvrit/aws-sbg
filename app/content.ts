// All club information lives here so it can be updated without touching layout code.
//
// Photos: crop the source photo yourself, then add a resized copy to /public/team/ (480px wide, metadata
// stripped), e.g. `ffmpeg -i shyam.jpeg -vf scale=480:-2 -map_metadata -1 -q:v 4 public/team/shyam-own.jpg`,
// and set `photo: "/team/shyam-own.jpg"`. Keep full-size originals out of /public: everything there is downloadable.
// Cards are square and show each photo anchored near the top.
// Until a photo is set, a framed placeholder with the member's initials is shown.
//
// Links: leave a URL as "" until the official one is confirmed. Empty links render as clearly marked
// "coming soon" placeholders instead of broken or invented URLs.

export const club = {
  name: "AWS Student Builder Group – BVRIT",
  tagline: "Learn. Build. Innovate.",
  about: [
    "A student-driven technology community at BVRIT focused on cloud computing, AWS technologies, hands-on learning, open-source contributions and collaborative project building.",
    "We aim to create an environment where students can explore new technologies, develop practical skills, collaborate on real-world projects and grow as future technology professionals.",
  ],
};

export const links = {
  joinForm: "", // Official recruitment Google Form URL
  instagram: "",
  linkedin: "",
  github: "",
};

export type Person = { name: string; role: string; photo?: string };

export const team: (Person & { featured?: boolean })[] = [
  { name: "Ruthwik", role: "President", featured: true, photo: "/team/ruthwik-own.jpg" },
  { name: "D.N.S. Pavan Kumar", role: "Technical Lead", photo: "/team/pavan-own.jpg" },
  { name: "Shyam", role: "Creative Lead", photo: "/team/shyam-own.jpg" },
  { name: "G. Rishikesh", role: "Logistics & Operations Lead", photo: "/team/rishikesh-own.jpg" },
  { name: "Pavani", role: "Marketing & Social Media Lead", photo: "/team/pavani-own.jpg" },
  { name: "Sanjana", role: "PR & Sponsorship Lead", photo: "/team/sanjana-own.jpg" },
];

export const mentor: Person & { department: string; description: string } = {
  name: "Dr. Lanke Pallavi",
  role: "Associate Head of Department (Associate HOD)",
  photo: "/team/pallavi-own.jpg",
  department: "Computer Science Department, BVRIT",
  description: "Guiding our community towards technical growth, collaboration and meaningful learning experiences.",
};

export type ObjectiveIcon = "cloud" | "build" | "collab" | "career";

export const objectives: { title: string; description: string; icon: ObjectiveIcon }[] = [
  { title: "Cloud Learning", description: "Build practical knowledge of AWS and cloud computing.", icon: "cloud" },
  { title: "Hands-on Building", description: "Encourage students to work on real-world projects and technical challenges.", icon: "build" },
  { title: "Open Source & Collaboration", description: "Promote open-source contributions, teamwork and knowledge sharing.", icon: "collab" },
  { title: "Career Development", description: "Help students develop industry-relevant skills and prepare for internships and placement opportunities.", icon: "career" },
];

export const vision =
  "Our vision is to create a community of confident student builders who turn ideas into real-world solutions through cloud technology, collaboration and continuous learning — while helping students become industry-ready and better prepared for internships and placements.";

export const featuredEvent = {
  title: "Club Inauguration & Cloud Workshop",
  statuses: ["Upcoming", "Tentative"],
  when: "Tentatively 27–28 November 2026",
  theme: "Cloud Computing & AWS – From Fundamentals to Hands-on Building.",
  details: [
    { label: "Date", value: "27–28 November 2026 (tentative)" },
    { label: "Proposed month", value: "November 2026" },
    { label: "Duration", value: "2 Days" },
    { label: "Format", value: "In-person workshop" },
    { label: "Venue", value: "To be announced" },
    { label: "Expected attendance", value: "20–30 students" },
    { label: "Organised by", value: "AWS Student Builder Group – BVRIT" },
    { label: "Faculty mentor", value: "Dr. Lanke Pallavi" },
  ],
  days: [
    {
      label: "Day 1",
      title: "Club Inauguration & Cloud Fundamentals",
      theme: "Understanding the Cloud, the Community and the Vision.",
      sessions: [
        "Club inauguration and introduction",
        "Introduction to AWS Student Builder Group",
        "Vision, objectives and upcoming community activities",
        "Introduction to cloud computing",
        "How cloud services work",
        "Introduction to AWS and its global infrastructure",
        "Overview of EC2, S3, RDS, IAM and Lambda",
        "Open-source contributions and collaborative project building",
        "Q&A and closing",
      ],
    },
    {
      label: "Day 2",
      title: "Hands-on AWS Workshop",
      theme: "Learn by Building – Exploring AWS in Practice.",
      sessions: [
        "AWS Management Console introduction",
        "AWS account setup and navigation",
        "Amazon EC2: Launching a virtual server and hosting a simple application",
        "Amazon S3: Understanding cloud storage and uploading objects",
        "Amazon RDS: Introduction to managed relational databases",
        "Understanding application deployment and cloud architecture",
        "Q&A and closing",
      ],
    },
  ],
};

// Tentative plan of events for the academic year (source: timeline.jpeg and someshit.jpg).
export const roadmapInfo = {
  title: "Tentative Plan of Events",
  year: "Academic Year 2026–27",
  summary: "A year of cloud learning, hands-on experiences, innovation and collaboration.",
  note: "All activities are proposed and dates are tentative, subject to confirmation.",
};

export type RoadmapStep = { when: string; activity: string; status: "Tentative" | "Optional"; details: string; format: string; note: string };

const confirmNote = "Exact event dates and schedule will be announced after confirmation.";

export const roadmap: RoadmapStep[] = [
  {
    when: "27–28 November 2026", activity: "Club Inauguration & Hands-On Workshop", status: "Tentative",
    details: "Officially launch the AWS Student Builder Group, introduce its vision and welcome students to the world of AWS and cloud computing through a beginner-friendly hands-on practical activity.",
    format: "In-Person Launch & Practical Activity", note: confirmNote,
  },
  {
    when: "Last Week of December 2026", activity: "Promethean", status: "Tentative",
    details: "Promethean – an upcoming club activity. Details have not been finalized yet.",
    format: "Club Activity", note: confirmNote,
  },
  {
    when: "Second Week of February 2027", activity: "Online Workshop", status: "Tentative",
    details: "An interactive online learning session focused on AWS, cloud computing and practical technology concepts. Encourage participants to learn, explore and gain hands-on knowledge remotely.",
    format: "Interactive Online Session", note: confirmNote,
  },
  {
    when: "Third Week of February 2027", activity: "AWS Hackathon", status: "Tentative",
    details: "A team-based building experience where participants work on real-world problem statements, develop innovative prototypes and present their solutions, followed by evaluation and recognition.",
    format: "Team Hackathon & Evaluation", note: confirmNote,
  },
  {
    when: "First Week of March 2027", activity: "Technical Workshop", status: "Tentative",
    details: "A focused, practical technical session designed to deepen students' knowledge of AWS and cloud technologies and connect theoretical concepts with real-world projects.",
    format: "Hands-on Technical Session", note: confirmNote,
  },
  {
    when: "Optional – Towards the end of the academic year", activity: "Community Day", status: "Optional",
    details: "A larger community gathering featuring student project demonstrations, guest interactions, networking and recognition. This activity will be conducted only if the academic calendar, venue availability and organising team's capacity permit.",
    format: "Community Gathering & Networking", note: "Conducted only if academic calendar, venue availability and organising team capacity permit.",
  },
];

// Academic calendar & schedule considerations behind the roadmap (from the team's planning notes).
export const planningNotes = [
  "The roadmap uses approximate week-based windows rather than fixed event dates, except for the launch dates.",
  "The last week of December overlaps with the I B.Tech semester-end examination period, so the online/club activity schedule should remain flexible.",
  "February activities are planned after the II B.Tech mid-examinations (1–6 February 2027).",
  "The first week of March is close to the R&D Showcase scheduled for 6 March 2027. Coordination may be required.",
  "Community Day is optional and subject to academic calendar, venue and organiser availability.",
];

export const departments = [
  "Event Management",
  "Operations",
  "Sponsorship",
  "Logistics",
  "Media (Video Editors)",
  "Technical",
  "Marketing",
  "Design",
];
