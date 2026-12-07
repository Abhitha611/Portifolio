export interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  description: string;
  overview: string;
  problemStatement: string;
  solution: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl?: string;
  liveUrl?: string;
  accentColor: "purple" | "blue";
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  status: "Current" | "Completed";
  highlights: string[];
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  role: string;
  year: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  score: string;
  highlights: string[];
}

export const PERSONAL_INFO = {
  name: "Abhitha Polupe",
  shortName: "Abhitha",
  initials: "AP",
  greeting: "Hello, I'm",
  headline: "Aspiring Software Developer | Data Analyst | Python Developer",
  heroIntro:
    "I'm a Computer Science graduate passionate about building practical applications, analyzing data, and solving real-world problems through technology. I enjoy working with Python, SQL, Power BI, and modern web technologies while continuously improving my development skills.",
  aboutSummary:
    "Computer Science and Engineering graduate from Swarnandhra College of Engineering and Technology with a strong foundation in Python, SQL, Excel, and Power BI. I focus on transforming raw data into actionable business insights and crafting clean, reliable software applications.",
  email: "polupeabhitha2004@gmail.com",
  phone: "+91-8498872292",
  location: "West Godavari, Andhra Pradesh, India",
  github: "https://github.com/Abhitha611",
  linkedin: "https://linkedin.com/in/abhithapolupe06",
  resumePath: "/Abhitha_Polupe_Resume.pdf",
  availability: "Open to Software Development & Data Analyst Roles",
} as const;

export const ABOUT_HIGHLIGHTS = [
  {
    title: "Software Development",
    description:
      "Designing practical, maintainable applications across Python, Flask, React.js, and Microsoft Power Platform.",
    icon: "Code2",
  },
  {
    title: "Data Analytics & BI",
    description:
      "Exploring datasets with SQL, Pandas, Power BI, and Tableau to uncover trends and support data-driven decisions.",
    icon: "BarChart3",
  },
  {
    title: "Problem Solving",
    description:
      "Breaking down real-world challenges into structured workflows, predictive models, and intuitive user interfaces.",
    icon: "Lightbulb",
  },
  {
    title: "Team Collaboration",
    description:
      "Led a six-member team for Smart India Hackathon 2025, coordinating planning, development, testing, and delivery.",
    icon: "Users",
  },
] as const;

export const EDUCATION: EducationItem[] = [
  {
    id: "btech-cse",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Swarnandhra College of Engineering and Technology",
    location: "Narsapur, Andhra Pradesh",
    year: "2026 Graduate",
    score: "CGPA: 8.67 • 82%",
    highlights: [
      "Strong academic grounding in Data Structures, DBMS, Python Programming, and Software Engineering.",
      "Applied analytical and full-stack concepts across academic projects in machine learning, BI visualization, and web development.",
      "Led a six-member engineering team as Smart India Hackathon (SIH) 2025 Team Lead.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description: "Core languages for software logic, scripting, and querying.",
    icon: "Terminal",
    skills: ["Python", "Java", "JavaScript", "SQL"],
  },
  {
    id: "data-analytics",
    title: "Data Analytics & BI",
    description: "Transforming raw datasets into insights and interactive visuals.",
    icon: "LineChart",
    skills: [
      "SQL",
      "MySQL",
      "Excel",
      "Power BI",
      "Tableau Desktop",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Exploration",
    ],
  },
  {
    id: "web-dev",
    title: "Web Development",
    description: "Building responsive interfaces and modern frontend experiences.",
    icon: "Globe",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    id: "microsoft",
    title: "Microsoft Technologies",
    description: "Low-code business apps, structured lists, and process automation.",
    icon: "Layers",
    skills: ["SharePoint", "Power Apps", "Power Automate"],
  },
  {
    id: "cloud",
    title: "Cloud & Developer Tools",
    description: "Cloud service fundamentals and modern version-controlled workflows.",
    icon: "Cloud",
    skills: [
      "AWS Fundamentals",
      "IAM / EC2 / S3 / CloudWatch",
      "Git",
      "GitHub",
      "VS Code",
    ],
  },
  {
    id: "foundations",
    title: "Core CS & ML Foundations",
    description: "Database design and predictive modeling fundamentals.",
    icon: "Cpu",
    skills: ["DBMS", "Machine Learning Fundamentals", "Scikit-learn", "Flask"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "traffic-telligence",
    title: "Traffic-Telligence",
    subtitle: "Traffic Volume Estimation & ML Prediction",
    year: "2025",
    category: "Machine Learning & Python",
    description:
      "Developed a traffic volume prediction application using machine learning and a Flask-based interface to estimate traffic levels from date-time, weather, and contextual parameters.",
    overview:
      "Traffic-Telligence is an end-to-end predictive analytics application that analyzes historical traffic patterns alongside contextual environmental factors to estimate roadway traffic volume.",
    problemStatement:
      "Urban commuters and traffic planners struggle with unexpected congestion because raw traffic logs combined with weather and time indicators are rarely translated into accessible forecasts.",
    solution:
      "Engineered date-time and weather features using Pandas and NumPy, explored trends through Matplotlib visualizations, trained a Scikit-learn regression model, and exposed real-time predictions through a clean Flask interface.",
    technologies: [
      "Python",
      "Flask",
      "Machine Learning",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Scikit-learn",
    ],
    keyFeatures: [
      "Date-time and weather feature engineering for contextual traffic modeling",
      "Exploratory data analysis and trend visualization with Matplotlib",
      "Trained ML prediction pipeline integrated with a Flask web interface",
      "Interactive parameter input for estimating traffic levels on demand",
    ],
    githubUrl: "https://github.com/Abhitha611/Traffic-Telligence",
    accentColor: "purple",
  },
  {
    id: "task-management-app",
    title: "Project Task Management Application",
    subtitle: "Enterprise Workflow & Role-Based Tracker",
    year: "2025",
    category: "Microsoft Power Platform",
    description:
      "Developed a task management application using Power Apps Canvas, SharePoint Lists, and Power Automate with role-based access, task assignments, dashboards, and workflow automation.",
    overview:
      "A centralized task coordination system designed on the Microsoft Power Platform to streamline team deliverables, progress visibility, and automated notifications.",
    problemStatement:
      "Teams tracking project milestones across scattered spreadsheets face missed deadlines, unclear ownership, and manual follow-ups.",
    solution:
      "Built a Canvas app backed by structured SharePoint Lists and automated Power Automate flows to handle assignments, status transitions, and role-specific views.",
    technologies: ["Power Apps", "SharePoint", "Power Automate"],
    keyFeatures: [
      "Role-based access views tailored for team leads and contributors",
      "Structured task assignment and real-time status tracking",
      "Executive summary dashboard highlighting open, in-progress, and completed work",
      "Automated alerts and workflow triggers built with Power Automate",
    ],
    accentColor: "blue",
  },
  {
    id: "economic-freedom-analysis",
    title: "Economic Freedom Analysis",
    subtitle: "Multi-Indicator Exploratory BI Dashboards",
    year: "2026",
    category: "Data Analytics & BI",
    description:
      "Examined global economic freedom datasets using MySQL, Power BI, and Tableau Desktop to compare key indicators and uncover regional patterns through interactive visualizations.",
    overview:
      "An analytical study and visual reporting suite comparing economic freedom metrics across indicators to highlight disparities, trends, and structural drivers.",
    problemStatement:
      "Large multi-country indicator datasets are difficult to interpret in tabular form, hiding relationships between policy metrics and overall economic scores.",
    solution:
      "Queried and structured indicator records in MySQL, then created comparative Power BI and Tableau Desktop dashboards to surface clear cross-indicator insights.",
    technologies: ["MySQL", "Power BI", "Tableau Desktop", "Data Visualization"],
    keyFeatures: [
      "SQL-driven data preparation and indicator comparison queries",
      "Interactive filtering across regions, indicators, and score distributions",
      "Dual-tool visual storytelling crafted in both Power BI and Tableau Desktop",
      "Clear summary of observed patterns for data-backed interpretation",
    ],
    accentColor: "purple",
  },
  {
    id: "ecomart-sparkathon",
    title: "Ecomart – Walmart Sparkathon",
    subtitle: "Eco-Friendly E-Commerce Shopping Concept",
    year: "2025",
    category: "Web Development",
    description:
      "Designed and built an eco-friendly e-commerce web concept for the Walmart Sparkathon initiative that helps shoppers discover sustainable alternatives to plastic products.",
    overview:
      "Ecomart is a sustainability-focused storefront prototype encouraging conscious consumer choices by spotlighting low-waste, plastic-free alternatives.",
    problemStatement:
      "Everyday online shoppers often default to conventional plastic-heavy products because sustainable substitutes are hard to discover and compare.",
    solution:
      "Created a clean, responsive HTML, CSS, and JavaScript shopping interface that pairs conventional product browsing with clear eco-friendly product alternatives and impact messaging.",
    technologies: ["HTML", "CSS", "JavaScript"],
    keyFeatures: [
      "Curated sustainable product catalog promoting plastic-free alternatives",
      "Eco-conscious product details and guided alternative suggestions",
      "Responsive layout engineered with semantic HTML, modern CSS, and vanilla JS",
      "Developed collaboratively as part of the Walmart Sparkathon challenge",
    ],
    accentColor: "blue",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "10000-coders",
    role: "Python and Data Science Training",
    organization: "10000 Coders",
    duration: "Currently Pursuing",
    status: "Current",
    highlights: [
      "Advancing practical fluency in Python programming, data manipulation, SQL querying, and exploratory data analysis.",
      "Applying analytical workflows and problem-solving patterns to structured data science exercises.",
    ],
    tags: ["Python", "Data Science", "SQL", "Pandas"],
  },
  {
    id: "python-internship",
    role: "Python Internship",
    organization: "Technical Internship Program",
    duration: "Completed",
    status: "Completed",
    highlights: [
      "Developed foundational programming skills using Python, focusing on problem-solving and logical implementation.",
      "Gained hands-on exposure to Python application development, clean coding practices, and core programming concepts.",
    ],
    tags: ["Python", "Problem Solving", "Application Development"],
  },
  {
    id: "eduskills-de",
    role: "Data Engineering Internship",
    organization: "EduSkills",
    duration: "Completed",
    status: "Completed",
    highlights: [
      "Explored core data engineering concepts including data ingestion, transformation workflows, and structured storage.",
      "Built foundational understanding of how reliable data pipelines support analytics and business intelligence.",
    ],
    tags: ["Data Engineering", "SQL", "ETL Concepts"],
  },
  {
    id: "java-cohort-9",
    role: "Java Full Stack Internship – Cohort 9",
    organization: "Virtual Internship Program",
    duration: "Cohort 9 • Completed",
    status: "Completed",
    highlights: [
      "Practiced object-oriented Java programming alongside frontend web technologies and relational database fundamentals.",
      "Learned end-to-end application structure connecting UI layers with backend logic.",
    ],
    tags: ["Java", "Web Development", "DBMS"],
  },
  {
    id: "aws-cohort-8",
    role: "AWS Cloud Internship – Cohort 8",
    organization: "AWS Academy / Virtual Internship",
    duration: "Cohort 8 • Completed",
    status: "Completed",
    highlights: [
      "Gained practical knowledge of core AWS services including IAM, EC2, S3, and CloudWatch.",
      "Learned cloud computing fundamentals, identity and resource management, and basic deployment concepts.",
    ],
    tags: ["AWS", "IAM", "EC2", "S3", "CloudWatch"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "sih-2025",
    title: "Smart India Hackathon (SIH) 2025",
    role: "Team Lead (6-Member Team)",
    year: "2025",
    description:
      "Led a team of six members, coordinated project planning and development milestones, and supported end-to-end testing and final presentation.",
  },
  {
    id: "sparkathon",
    title: "Walmart Sparkathon",
    role: "Project Participant",
    year: "2025",
    description:
      "Participated in a collaborative innovation initiative focused on designing sustainable digital shopping solutions to reduce single-use plastic.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ibm-python-ds",
    title: "IBM Python for Data Science",
    issuer: "IBM",
    category: "Data Science",
    description:
      "Covers Python fundamentals, data structures, Pandas, NumPy, and foundational workflows for analyzing datasets.",
    skills: ["Python", "Pandas", "NumPy", "Data Science"],
  },
  {
    id: "infosys-python",
    title: "Infosys Python",
    issuer: "Infosys Springboard",
    category: "Programming",
    description:
      "Validates core Python syntax, control flow, modular functions, and algorithmic problem-solving fundamentals.",
    skills: ["Python", "Logic Building", "Scripting"],
  },
  {
    id: "smartbridge-aiml",
    title: "SmartBridge AI / ML",
    issuer: "SmartBridge",
    category: "Artificial Intelligence",
    description:
      "Focused on supervised learning workflows, data preprocessing, model evaluation, and applied ML use cases.",
    skills: ["Machine Learning", "Python", "Model Evaluation"],
  },
  {
    id: "aws-cloud-cert",
    title: "AWS Cloud Internship",
    issuer: "Cohort 8",
    category: "Cloud Computing",
    description:
      "Training in AWS cloud architecture basics, IAM security, EC2 compute, S3 storage, and CloudWatch monitoring.",
    skills: ["AWS", "IAM", "EC2", "S3", "CloudWatch"],
  },
  {
    id: "eduskills-de-cert",
    title: "EduSkills Data Engineering",
    issuer: "EduSkills",
    category: "Data Engineering",
    description:
      "Foundational data engineering curriculum covering structured data workflows, database concepts, and pipeline design.",
    skills: ["Data Pipelines", "DBMS", "Data Processing"],
  },
  {
    id: "employability-skills",
    title: "Employability Skills Job Ready Virtual Internship",
    issuer: "Virtual Career Readiness Program",
    category: "Professional Readiness",
    description:
      "Strengthened workplace communication, analytical problem-solving, teamwork, and industry readiness.",
    skills: ["Communication", "Team Collaboration", "Problem Solving"],
  },
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;
