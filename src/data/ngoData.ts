/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Internship, Testimonial, TeamMember, FAQ, StatItem } from "../types";

export const statsData: StatItem[] = [
  {
    label: "Students Engaged",
    value: "15,000+",
    iconName: "GraduationCap",
    description: "Empowered through skill programs, camps and mentorship.",
  },
  {
    label: "Social Events Run",
    value: "120+",
    iconName: "CalendarRange",
    description: "Food distribution circles, health camps, and blood drives.",
  },
  {
    label: "Active Volunteers",
    value: "850+",
    iconName: "Users",
    description: "Dedicated changemakers spreading smiles across multiple states.",
  },
  {
    label: "Success Placement",
    value: "94%",
    iconName: "Briefcase",
    description: "Our internship alumni advancing to top corporate & tech roles.",
  },
];

export const internshipsData: Internship[] = [
  {
    id: "int-web-dev",
    title: "Web Development Intern",
    category: "Technology",
    duration: "6 Weeks",
    type: "Virtual",
    perks: ["Verified Certificate", "Letter of Recommendation", "Flexible Hours", "Industry Mentor Assistance"],
    description: "Work on real-world projects, building responsive web interfaces, contributing to open-source foundation portals, and learning modern toolchains including React and Tailwind CSS.",
    responsibilities: [
      "Collaborate on designing and developing portal features for NayePankh's student and volunteer networks.",
      "Optimize website performance, ensuring responsiveness across countless screen resolutions.",
      "Integrate client-side forms, dynamic validation, and user feedback mechanisms.",
      "Participate in sprint planning and design review sessions under lead engineer guidance."
    ],
    requirements: [
      "Basic understanding of HTML5, CSS3, modern JavaScript (ES6+), and Git.",
      "Familiarity with React or styled component concepts is an added advantage.",
      "Eagerness to write clean, maintainable, and well-documented modular code.",
      "Strong self-discipline to operate efficiently in a remote, output-driven setup."
    ]
  },
  {
    id: "int-social-media",
    title: "Digital & Social Media Marketing",
    category: "Marketing",
    duration: "4 Weeks",
    type: "Virtual",
    perks: ["Verified Certificate", "Flexible Hours", "Performance Rewards", "LinkedIn Endorsement"],
    description: "Develop social media content strategies, design viral campaigns, write engaging promotional articles, and track real-time analytics to promote our education programs.",
    responsibilities: [
      "Create high-engagement social posts, infographics, and reel scripts focused on student welfare.",
      "Manage social communities, replying to inquiries and coordinating outreach campaigns.",
      "Track marketing campaign performance using social analytic dashboards.",
      "Collaborate with graphic designer interns to ensure professional branding consistency."
    ],
    requirements: [
      "Excellent written and verbal English communication style.",
      "Active presence on LinkedIn, Instagram, and other digital communities.",
      "Familiarity with Canva, Buffer, or similar graphic planning and scheduling tools.",
      "Basic understanding of organic growth, hashtags, and SEO keywords."
    ]
  },
  {
    id: "int-graphic-design",
    title: "UI/UX & Graphic Designer",
    category: "Design",
    duration: "4 Weeks",
    type: "Virtual",
    perks: ["Verified Certificate", "Portfolio Reviews", "Reference Letter", "Skill Certificate"],
    description: "Create stunning promotional graphics, design high-quality social banners, pitch flyer assets for social impact drives, and contribute to mobile/web interface blueprints.",
    responsibilities: [
      "Create and iterate visually cohesive design templates for NayePankh's monthly digital newsletter.",
      "Design banners, posters, and pitch decks for food distribution and education-for-all campaigns.",
      "Work together with the Development team to supply responsive SVG icons and layout mockups.",
      "Ensure color palettes and typography align strictly with the brand's warm, welcoming visual guides."
    ],
    requirements: [
      "Proficiency in Figma, Adobe Illustrator, Photoshop, or Canva.",
      "Solid foundation in visual principles: typography pairing, layouts, negative space, and contrast.",
      "Capable of translating complex social statistics into beautiful, highly scannable infographics.",
      "Good time management skills to handle multiple rolling deadlines."
    ]
  },
  {
    id: "int-hr-admin",
    title: "Human Resources Associate",
    category: "Management",
    duration: "8 Weeks",
    type: "Virtual",
    perks: ["Verified Certificate", "Management Letter", "One-on-One Mentoring", "Career Seminar Pass"],
    description: "Run candidate acquisition flows, review incoming applications, facilitate onboarding sessions for volunteers, and manage peer-to-peer developer coordination channels.",
    responsibilities: [
      "Review incoming student internship forms against preset criteria metrics.",
      "Draft, finalize, and dispatch professional onboarding letters and completion certificates.",
      "Coordinate weekly remote meetings, tracking attendance and collecting progress check-ins.",
      "Resolve internal volunteer queries and manage the organizational feedback database."
    ],
    requirements: [
      "Pursuing or completed a business, human resources, or management-related degree program.",
      "Outstanding organization traits with extreme attention to detail.",
      "Friendly, highly collaborative personality capable of leading group introductory calls.",
      "Hands-on familiarity with Google Workspace (Sheets, Docs, Forms, Meet)."
    ]
  },
  {
    id: "int-content-writing",
    title: "Creative Content Writer",
    category: "Writing",
    duration: "4 Weeks",
    type: "Virtual",
    perks: ["Verified Certificate", "Author Bylines", "Letter of Appreciation", "Mentorship Guide"],
    description: "Draft powerful blog posts, write media releases, create newsletter articles, and draft inspiring student success case studies to share with global stakeholders.",
    responsibilities: [
      "Author original articles focusing on education, NGO leadership, and child welfare.",
      "Conduct soft interviews with previous internship graduates to document key success milestones.",
      "Compose compelling copy for fundraising pages and charity landing segments.",
      "Proofread content draft bundles, ensuring crisp grammar and consistent semantic tone."
    ],
    requirements: [
      "Impeccable copy-editing skills and a diverse vocabulary range.",
      "Ability to write clear, emotionally moving, yet professional non-profit narratives.",
      "Basic understanding of blogging platforms and structured outline techniques.",
      "Strong research capacity to verify education topics and developmental concepts."
    ]
  },
  {
    id: "int-social-work",
    title: "Fundraising & Social Upliftment",
    category: "Social Work",
    duration: "6 Weeks",
    type: "Hybrid",
    perks: ["Social Hero Certificate", "Letter of Recommendation", "Field Experience Award", "Stipend (Performance)"],
    description: "Gain hands-on experience in social welfare by leading local food donation camps, educational awareness programs, crowdfunding strategies, and networking with corporate sponsors.",
    responsibilities: [
      "Organize local community distribution camps focusing on stationery, food, and clothes.",
      "Create, support, and execute digital peer-to-peer crowdfunding campaigns for child schooling.",
      "Liaise with retail owners and local leaders to expand community support circles.",
      "Document field reports, clicking secure photos and compiling impact reports."
    ],
    requirements: [
      "Incredible interpersonal skills with high empathy and emotional intelligence.",
      "Passion for social upliftment, education equity, and grassroots welfare.",
      "Comfortable speaking with donors and leading local volunteer gather groups.",
      "Strong sense of ethical responsibility, handling all activities with extreme transparency."
    ]
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "t-1",
    name: "Ananya Patel",
    role: "Former Web Dev Intern",
    college: "M.S. Ramaiah Institute of Technology",
    quote: "Building the portal dashboard during my Web Development internship at NayePankh was turning point in my tech career! Having an experienced technical lead guide my commits, review pull requests and help me with styling was incredible. I gained supreme confidence that landed me a full-time role pre-graduation.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: "t-2",
    name: "Kabir Mehta",
    role: "Impact Lead Volunteer",
    college: "Delhi University",
    quote: "Registering as a volunteer with NayePankh was the proudest decision I have made. Co-directing the winter clothing drive for shelter homes taught me project coordination, budget management, and deep empathy. NayePankh isn't just an NGO, it is a massive warm family of changemakers.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: "t-3",
    name: "Tanvi Shah",
    role: "Design Team Alumni",
    college: "National Institute of Design",
    quote: "My graphic design internship pushed my boundaries of translating statistics into visual visual stories. The feedback cycle from managers was highly constructive and motivating. Seeing my posters used in real food drives that reached thousands of people was overwhelmingly rewarding.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export const teamData: TeamMember[] = [
  {
    id: "team-1",
    name: "Vivek Singh",
    role: "Founder & Executive Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300&h=300",
    bio: "An MBA graduate and youth activist with a sole dream of ensuring no student is left behind due to the lack of guidance or skills. Vivek establishes corporate partnerships and steers primary growth.",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "vivek@nayepankh.org"
    }
  },
  {
    id: "team-2",
    name: "Prashant Sharma",
    role: "Co-Founder & Chief Operations",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300&h=300",
    bio: "Prashant handles ground volunteer channels, distribution permissions, and coordinates active campaigns. He has an extensive background in crisis response and social field operations.",
    socials: {
      linkedin: "https://linkedin.com",
      email: "prashant@nayepankh.org"
    }
  },
  {
    id: "team-3",
    name: "Dr. Rohini Sen",
    role: "Director of Skill Programs",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300",
    bio: "With over 12 years of academic leadership, Dr. Sen shapes our internship curriculums, mentoring parameters, and feedback frameworks to align with industrial hiring benchmarks.",
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "rohini@nayepankh.org"
    }
  },
  {
    id: "team-4",
    name: "Meera Fernandez",
    role: "Community Reach Coordinator",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=300",
    bio: "Meera connects with rural academies, setting up NayePankh's free workshops and matching local volunteers to community areas needing immediate material and mentoring support.",
    socials: {
      linkedin: "https://linkedin.com",
      email: "meera@nayepankh.org"
    }
  }
];

export const faqData: FAQ[] = [
  {
    id: "faq-1",
    question: "What is NayePankh Foundation, and who operates it?",
    answer: "NayePankh Foundation is a registered, youth-led non-governmental organization (NGO) committed to student development, professional skill-building, and social impact. We empower young dreamers by providing accessible virtual/hybrid internships, conducting skill workshops, and running grassroots relief initiatives like food networks and blanket donation drives."
  },
  {
    id: "faq-2",
    question: "Do I get a certificate after completing an internship?",
    answer: "Absolutely! Every single student who successfully completes their goals during their internship tenure receives a verified, shareable digital Certificate of Completion. High performers also qualify for an official Letter of Recommendation (LOR) signed by the board and LinkedIn skill endorsements."
  },
  {
    id: "faq-3",
    question: "Are these internships part-time, and can I balance them with college classes?",
    answer: "Yes, our internships are designed completely keeping college students in mind. They are highly flexible and virtual (requiring 10-15 hours a week) so you can easily balance them with your lectures, labs, semesters, and exams."
  },
  {
    id: "faq-4",
    question: "What is the fee or cost to apply for volunteering or internships?",
    answer: "There are absolutely ZERO application fees or registration charges to join as a NayePankh intern or register as a volunteer. We strictly believe that career-building opportunities and charity should be inclusive, barrier-free, and open to every student regardless of their economic background."
  },
  {
    id: "faq-5",
    question: "How are volunteers coordinated, and how do I receive event details?",
    answer: "Once you register via our Volunteer form, our HR team adds you to our regional WhatsApp and Telegram coordination groups. When a social drive (like a distribution camp, blood donation helper group, or teaching workshop) is scheduled in your area, details are posted and you can choose to join based on your availability."
  }
];
