// All club information lives here so it can be updated without touching layout code.
//
// Photos: drop an image into /public/team/ (e.g. /public/team/ruthwik.jpg) and set `photo: "/team/ruthwik.jpg"`.
// Until a photo is set, an oval placeholder with the member's initials is shown.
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
  { name: "Ruthwik", role: "President", featured: true },
  { name: "D.N.S. Pavan Kumar", role: "Technical Lead" },
  { name: "Shyam", role: "Marketing & Social Media Lead" },
  { name: "G. Rishikesh", role: "Logistics & Operations Lead" },
  { name: "Pavani", role: "Creative Lead" },
  { name: "Sanjana", role: "PR & Sponsorship Lead" },
];

export const mentor: Person & { department: string; description: string } = {
  name: "L. Pallavi Ma'am",
  role: "Associate Head of Department (Associate HOD)",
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
  when: "Tentatively December 2026",
  theme: "Cloud Computing & AWS – From Fundamentals to Hands-on Building.",
  details: [
    { label: "Date", value: "To be announced" },
    { label: "Proposed month", value: "December 2026" },
    { label: "Duration", value: "2 Days" },
    { label: "Format", value: "In-person workshop" },
    { label: "Venue", value: "To be announced" },
    { label: "Expected attendance", value: "20–30 students" },
    { label: "Organised by", value: "AWS Student Builder Group – BVRIT" },
    { label: "Faculty mentor", value: "L. Pallavi Ma'am" },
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

export type EventPlanItem = {
  id: string;
  number: string;
  label: string;
  title: string;
  date: string;
  description: string;
  status: "TENTATIVE" | "OPTIONAL";
  isFirst?: boolean;
  isOptional?: boolean;
  format?: string;
};

export const eventPlan: EventPlanItem[] = [
  {
    id: "event-01",
    number: "01",
    label: "EVENT 01",
    title: "Club Inauguration & Hands-On Workshop",
    date: "27–28 November 2026",
    description:
      "Officially launch the AWS Student Builder Group, introduce its vision and welcome students to the world of AWS and cloud computing through a beginner-friendly hands-on practical activity.",
    status: "TENTATIVE",
    isFirst: true,
    format: "In-Person Launch & Practical Activity",
  },
  {
    id: "event-02",
    number: "02",
    label: "EVENT 02",
    title: "Promethean",
    date: "Last Week of December 2026",
    description:
      "Promethean – an upcoming club activity. Present it as a dedicated event in the proposed activity calendar without inventing specific activities or details that have not been finalized.",
    status: "TENTATIVE",
    format: "Club Activity",
  },
  {
    id: "event-03",
    number: "03",
    label: "EVENT 03",
    title: "Online Workshop",
    date: "Second Week of February 2027",
    description:
      "An interactive online learning session focused on AWS, cloud computing and practical technology concepts. Encourage participants to learn, explore and gain hands-on knowledge remotely.",
    status: "TENTATIVE",
    format: "Interactive Online Session",
  },
  {
    id: "event-04",
    number: "04",
    label: "EVENT 04",
    title: "AWS Hackathon",
    date: "Third Week of February 2027",
    description:
      "A team-based building experience where participants work on real-world problem statements, develop innovative prototypes and present their solutions, followed by evaluation and recognition.",
    status: "TENTATIVE",
    format: "Team Hackathon & Evaluation",
  },
  {
    id: "event-05",
    number: "05",
    label: "EVENT 05",
    title: "Technical Workshop",
    date: "First Week of March 2027",
    description:
      "A focused, practical technical session designed to deepen students' knowledge of AWS and cloud technologies and connect theoretical concepts with real-world projects.",
    status: "TENTATIVE",
    format: "Hands-on Technical Session",
  },
  {
    id: "event-06",
    number: "06",
    label: "OPTIONAL EVENT",
    title: "Community Day",
    date: "Optional – Towards the end of the academic year.",
    description:
      "A larger community gathering featuring student project demonstrations, guest interactions, networking and recognition. This activity will be conducted only if the academic calendar, venue availability and organising team's capacity permit.",
    status: "OPTIONAL",
    isOptional: true,
    format: "Community Gathering & Networking",
  },
];

export const planningNotes = [
  "The roadmap uses approximate week-based windows rather than fixed event dates, except for the launch dates.",
  "The last week of December overlaps with the I B.Tech semester-end examination period, so the online/club activity schedule should remain flexible.",
  "February activities are planned after the II B.Tech mid-examinations (1–6 February 2027).",
  "The first week of March is close to the R&D Showcase scheduled for 6 March 2027. Coordination may be required.",
  "Community Day is optional and subject to academic calendar, venue and organiser availability.",
];

export const roadmap = eventPlan.map((event) => ({
  when: event.date,
  activity: event.title,
}));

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
