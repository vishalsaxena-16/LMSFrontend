import { 
  DollarSign, 
  Users, 
  BookOpen, 
  Download 
} from "lucide-react";

export const DASHBOARD_STATS = [
  {
    title: "Total Revenue",
    value: "₹ 4,82,500",
    change: "+18.4%",
    isPositive: true,
    icon: DollarSign,
    badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
  },
  {
    title: "Enrolled Students",
    value: "1,420+",
    change: "+12.2%",
    isPositive: true,
    icon: Users,
    badgeColor: "text-orange-400 bg-orange-500/10 border-orange-500/20"
  },
  {
    title: "Live Cohort Courses",
    value: "8 Batches",
    change: "+2 New",
    isPositive: true,
    icon: BookOpen,
    badgeColor: "text-orange-400 bg-orange-500/10 border-orange-500/20"
  },
  {
    title: "Resource Downloads",
    value: "3,850+",
    change: "+24.8%",
    isPositive: true,
    icon: Download,
    badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20"
  }
];

export const RECENT_ENROLLMENTS = [
  {
    id: "ord-1",
    studentName: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    item: "Web Dev Cohort - Live 1.0",
    type: "Cohort Batch",
    amount: "₹ 6,999",
    date: "Just now",
    status: "Active"
  },
  {
    id: "ord-2",
    studentName: "Priya Patel",
    email: "priya.p@outlook.com",
    item: "Distributed Systems & System Design",
    type: "Cohort Batch",
    amount: "₹ 5,499",
    date: "2 hours ago",
    status: "Active"
  },
  {
    id: "ord-3",
    studentName: "Aman Verma",
    email: "amanv@gmail.com",
    item: "System Design HLD & LLD Cheat Sheet",
    type: "Digital PDF",
    amount: "₹ 499",
    date: "5 hours ago",
    status: "Completed"
  },
  {
    id: "ord-4",
    studentName: "Sneha Reddy",
    email: "sneha.reddy@gmail.com",
    item: "DevOps & Cloud Masterclass",
    type: "Cohort Batch",
    amount: "₹ 5,999",
    date: "Yesterday",
    status: "Active"
  }
];

export const BATCH_CAPACITIES = [
  { name: "Web Dev Cohort - Live 1.0", capacity: 85, students: "425 / 500" },
  { name: "System Design & Distributed", capacity: 68, students: "272 / 400" },
  { name: "DevOps & Cloud Architecture", capacity: 52, students: "156 / 300" }
];

export const INITIAL_ARTICLE_REQUESTS = [
  {
    id: "req-1",
    courseName: "Distributed Transactions: 2PC vs Saga Pattern in Microservices",
    topicArea: "System Design & Distributed Systems",
    userName: "Aman Sharma",
    userEmail: "aman.sharma@gmail.com",
    courseLink: "https://microservices.io/patterns/data/saga.html",
    message: "Hi team! Could you write an article breaking down the Saga pattern with choreography vs orchestration? Our team is struggling with transaction consistency in distributed payment processing, and a practical architecture breakdown with code would help immensely.",
    submittedDate: "Oct 28, 2026",
    status: "Pending Review"
  },
  {
    id: "req-2",
    courseName: "Next.js 15 Server Actions & Optimistic UI Updates",
    topicArea: "Full-Stack Web Development",
    userName: "Priya Patel",
    userEmail: "priya.patel@gmail.com",
    courseLink: "https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions",
    message: "Please create a step-by-step breakdown of how Server Actions handle form mutations without useEffect or external state libraries. Especially interested in how useOptimistic handles rollback when the network fails.",
    submittedDate: "Oct 26, 2026",
    status: "Approved"
  },
  {
    id: "req-3",
    courseName: "Zero-Knowledge Proofs (ZK-Rollups) for Backend Engineers",
    topicArea: "Cryptography & Web3",
    userName: "Rohan Verma",
    userEmail: "rohan.verma@outlook.com",
    courseLink: "https://ethereum.org/en/developers/docs/scaling/zk-rollups/",
    message: "Would love to see an article demystifying zk-SNARKs and zk-STARKs from an engineering perspective rather than heavy academic mathematics. How do state proofs actually get verified on-chain?",
    submittedDate: "Oct 24, 2026",
    status: "In Research"
  },
  {
    id: "req-4",
    courseName: "PostgreSQL Connection Pooling: PgBouncer vs Supavisor",
    topicArea: "Databases & DevOps",
    userName: "Sneha Reddy",
    userEmail: "sneha.reddy@techcorp.in",
    courseLink: "https://www.pgbouncer.org/",
    message: "We hit connection limit bottlenecks on AWS RDS Aurora during traffic spikes. A practical comparison with benchmark configuration scripts and pooling modes (Session vs Transaction) would be awesome.",
    submittedDate: "Oct 20, 2026",
    status: "Published"
  }
];

export const INITIAL_CONTACT_INQUIRIES = [
  {
    id: "inq-1",
    name: "Aman Sharma",
    email: "aman.sharma@gmail.com",
    subject: "Full-Stack Cohort Syllabus & Weekend Timings",
    message: "Hi Team! I am currently working full-time as a frontend engineer. Are the live cohort masterclasses recorded, and can we submit our architectural projects over the weekends? Looking forward to enrolling in the upcoming batch.",
    submittedDate: "Oct 29, 2026",
    status: "New"
  },
  {
    id: "inq-2",
    name: "Priya Verma",
    email: "priya.verma@techlabs.io",
    subject: "Corporate & Team Upskilling Partnership",
    message: "Hello! Our engineering team of 15 developers wants structured upskilling in Docker, Kubernetes, and Distributed System Design. Do you provide corporate group licenses or custom team mentorship cohorts? Would love to schedule a quick call.",
    submittedDate: "Oct 28, 2026",
    status: "In Review"
  },
  {
    id: "inq-3",
    name: "Rohan Gupta",
    email: "rohan.dev@gmail.com",
    subject: "Doubt Support and 1-on-1 Code Reviews",
    message: "I am preparing for SDE-2 interviews. How does the mentor code review workflow work on GitHub for the microservices assignments? Do mentors review individual pull requests?",
    submittedDate: "Oct 25, 2026",
    status: "Replied"
  },
  {
    id: "inq-4",
    name: "Sneha Kulkarni",
    email: "sneha.k@outlook.com",
    subject: "Accessing Downloadable Resource Packs",
    message: "Can we download lecture summary notes and architecture diagrams for offline study while traveling? Loving the free guides and cohort content so far!",
    submittedDate: "Oct 22, 2026",
    status: "Resolved"
  }
];

export const INITIAL_STORIES = [
  {
    id: 1,
    name: "Aman Sharma",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote: "The microservices and system design projects in this cohort were a complete game changer for me. Mentors reviewed every single line of my PRs and guided me to think like a staff engineer."
  },
  {
    id: 2,
    name: "Priya Patel",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote: "College taught us theoretical concepts, but this platform taught us production-grade React, state management, and real performance optimization. The mock interviews gave me insane confidence."
  },
  {
    id: 3,
    name: "Rohan Verma",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote: "If you want to move beyond CRUD apps and actually learn how high-scale distributed systems, Kafka queues, and Redis caching work in production, this cohort is second to none."
  },
  {
    id: 4,
    name: "Sneha Reddy",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote: "The structured 4-step roadmap, beginner-friendly explanations, and 1-on-1 mentorship made every complex topic digestible. Best investment in my dev career!"
  },
  {
    id: 5,
    name: "Ankit Kulkarni",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote: "The DSA problem patterns and architecture breakdown classes are world-class. Instead of memorizing solutions, I learned how to approach unknown problems methodically."
  },
  {
    id: 6,
    name: "Deepak Mehta",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=400&auto=format&fit=crop",
    rating: 5,
    quote: "Hands-on labs with real AWS infra, Terraform, and Kubernetes clusters gave me real production exposure. The community and mentor support is active round the clock."
  }
];

export const INITIAL_FAQS = [
  {
    id: 1,
    question: "Language and Prerequisites?",
    answer: "The cohort is taught in a friendly mix of Hinglish (Hindi + English) so you can grasp complex architectural concepts effortlessly. Basic problem-solving or introductory programming in any language is helpful, but we cover foundational concepts from the ground up."
  },
  {
    id: 2,
    question: "Will I get recordings if I miss a class?",
    answer: "Yes, absolutely! Every live session is recorded in 1080p HD and made available on your student dashboard within a few hours, along with source code repositories, class notes, and reference materials."
  },
  {
    id: 3,
    question: "How long will I have access to the course content?",
    answer: "You get lifetime access to all lecture recordings, assignments, architectural diagrams, project repositories, and future curriculum additions without any recurring fees."
  },
  {
    id: 4,
    question: "What is TECHx and community?",
    answer: "TECHx is our custom AI-powered interactive learning & code assistant available 24/7 to help you debug errors, optimize queries, and review your code. You also get access to our private Discord developer community for peer collaboration and live mentor doubt clearing."
  },
  {
    id: 5,
    question: "What projects will I build?",
    answer: "You will build 5+ production-grade applications including an end-to-end full stack platform, distributed microservices with Kafka, Redis caching pipelines, secure OAuth2/JWT auth systems, and live cloud deployments with Docker & AWS."
  }
];

export const INITIAL_STUDENTS = [
  {
    id: "stu-1",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    course: "Web Dev Cohort - Live 1.0",
    enrolledDate: "Nov 12, 2026",
    progress: 75,
    amount: "₹ 6,999",
    status: "Active"
  },
  {
    id: "stu-2",
    name: "Priya Patel",
    email: "priya.p@outlook.com",
    course: "Distributed Systems & System Design",
    enrolledDate: "Nov 10, 2026",
    progress: 45,
    amount: "₹ 5,499",
    status: "Active"
  },
  {
    id: "stu-3",
    name: "Aman Verma",
    email: "amanv@gmail.com",
    course: "System Design HLD & LLD Masterclass",
    enrolledDate: "Oct 28, 2026",
    progress: 100,
    amount: "₹ 4,999",
    status: "Completed"
  },
  {
    id: "stu-4",
    name: "Sneha Reddy",
    email: "sneha.reddy@gmail.com",
    course: "DevOps & Cloud Masterclass",
    enrolledDate: "Nov 05, 2026",
    progress: 30,
    amount: "₹ 5,999",
    status: "Active"
  },
  {
    id: "stu-5",
    name: "Rohan Gupta",
    email: "rohan.g@yahoo.com",
    course: "Full-Stack Web Dev - Live 1.0",
    enrolledDate: "Oct 15, 2026",
    progress: 90,
    amount: "₹ 6,999",
    status: "Active"
  },
  {
    id: "stu-6",
    name: "Ananya Iyer",
    email: "ananya.iyer@gmail.com",
    course: "Data Structures & Algorithms in Go",
    enrolledDate: "Nov 01, 2026",
    progress: 60,
    amount: "₹ 3,999",
    status: "Active"
  }
];
