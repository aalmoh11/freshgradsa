// The last day the facts below were checked. Update it when you review them.
export const checkedOn = "2026-12-29";

// price: null means the official page does not show one price.
export const certificates = [
  { id: "aws-cloud-practitioner", name: "AWS Certified Cloud Practitioner", provider: "AWS", level: "beginner", price: "$100", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
  { id: "aws-ai-practitioner", name: "AWS Certified AI Practitioner", provider: "AWS", level: "beginner", price: "$100", url: "https://aws.amazon.com/certification/certified-ai-practitioner/" },
  { id: "aws-solutions-architect", name: "AWS Certified Solutions Architect - Associate", provider: "AWS", level: "intermediate", price: "$150", url: "https://aws.amazon.com/certification/certified-solutions-architect-associate/" },
  { id: "aws-developer", name: "AWS Certified Developer - Associate", provider: "AWS", level: "intermediate", price: "$150", url: "https://aws.amazon.com/certification/certified-developer-associate/" },
  { id: "azure-fundamentals", name: "Azure Fundamentals (AZ-900)", provider: "Microsoft", level: "beginner", price: null, url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/" },
  { id: "azure-ai", name: "Azure AI Fundamentals (AI-901)", provider: "Microsoft", level: "beginner", price: null, url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-901/" },
  { id: "azure-data", name: "Azure Data Fundamentals (DP-900)", provider: "Microsoft", level: "beginner", price: null, url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/" },
  { id: "microsoft-security", name: "Security, Compliance, and Identity Fundamentals (SC-900)", provider: "Microsoft", level: "beginner", price: null, url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/sc-900/" },
  { id: "power-bi", name: "Power BI Data Analyst Associate (PL-300)", provider: "Microsoft", level: "intermediate", price: null, url: "https://learn.microsoft.com/en-us/credentials/certifications/data-analyst-associate/" },
  { id: "github-foundations", name: "GitHub Foundations (GH-900)", provider: "GitHub", level: "beginner", price: null, url: "https://learn.microsoft.com/en-us/credentials/certifications/github-foundations/" },
  { id: "google-cloud-leader", name: "Cloud Digital Leader", provider: "Google Cloud", level: "beginner", price: "$99", url: "https://cloud.google.com/learn/certification/cloud-digital-leader" },
  { id: "google-genai-leader", name: "Generative AI Leader", provider: "Google Cloud", level: "beginner", price: "$99", url: "https://cloud.google.com/learn/certification/generative-ai-leader" },
  { id: "google-cloud-engineer", name: "Associate Cloud Engineer", provider: "Google Cloud", level: "intermediate", price: "$125", url: "https://cloud.google.com/learn/certification/cloud-engineer" },
  { id: "terraform", name: "Terraform Associate (004)", provider: "HashiCorp", level: "intermediate", price: "$70.50", url: "https://developer.hashicorp.com/certifications/terraform-associate" },
  { id: "kcna", name: "Kubernetes and Cloud Native Associate (KCNA)", provider: "Linux Foundation", level: "beginner", price: "$250", url: "https://training.linuxfoundation.org/certification/kubernetes-cloud-native-associate/" },
  { id: "lfcs", name: "Linux Foundation Certified System Administrator (LFCS)", provider: "Linux Foundation", level: "intermediate", price: "$445", url: "https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/" },
  { id: "ccna", name: "CCNA (200-301)", provider: "Cisco", level: "intermediate", price: "$300", note: "The exam content changes on 3 February 2027", url: "https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna.html" },
  { id: "network-plus", name: "Network+", provider: "CompTIA", level: "intermediate", price: null, url: "https://www.comptia.org/en-us/certifications/network/" },
  { id: "a-plus", name: "A+", provider: "CompTIA", level: "beginner", price: null, note: "Requires two exams", url: "https://www.comptia.org/en-us/certifications/a/core-1-v15/" },
  { id: "security-plus", name: "Security+", provider: "CompTIA", level: "intermediate", price: null, url: "https://www.comptia.org/en-us/certifications/security/" },
  { id: "isc2-cc", name: "Certified in Cybersecurity (CC)", provider: "ISC2", level: "beginner", price: "$199", note: "Plus a $50 yearly membership fee after you pass", url: "https://www.isc2.org/certifications/cc" },
  { id: "google-data", name: "Google Data Analytics Certificate", provider: "Google", level: "beginner", price: "subscription", url: "https://grow.google/certificates/data-analytics/" },
  { id: "google-it", name: "Google IT Support Certificate", provider: "Google", level: "beginner", price: "subscription", url: "https://grow.google/certificates/it-support/" },
  { id: "google-cyber", name: "Google Cybersecurity Certificate", provider: "Google", level: "beginner", price: "subscription", url: "https://grow.google/certificates/cybersecurity/" },
  { id: "google-ux", name: "Google UX Design Certificate", provider: "Google", level: "beginner", price: "subscription", url: "https://grow.google/certificates/ux-design/" },
  { id: "meta-front-end", name: "Meta Front-End Developer Certificate", provider: "Meta", level: "beginner", price: "subscription", url: "https://www.coursera.org/professional-certificates/meta-front-end-developer" },
  { id: "meta-back-end", name: "Meta Back-End Developer Certificate", provider: "Meta", level: "beginner", price: "subscription", url: "https://www.coursera.org/professional-certificates/meta-back-end-developer" },
  { id: "pcep", name: "Certified Entry-Level Python Programmer (PCEP)", provider: "Python Institute", level: "beginner", price: "$69", url: "https://pythoninstitute.org/pcep" },
  { id: "istqb", name: "ISTQB Certified Tester Foundation Level (CTFL)", provider: "ISTQB", level: "beginner", price: null, url: "https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/" },
  { id: "capm", name: "Certified Associate in Project Management (CAPM)", provider: "PMI", level: "beginner", price: null, url: "https://www.pmi.org/certifications/certified-associate-capm" },
];

// certificates are in the order we suggest taking them.
export const jobs = [
  { id: "software-developer", title: "Software Developer", about: "Builds and improves apps and systems.", certificates: ["github-foundations", "pcep", "meta-back-end", "aws-developer"] },
  { id: "front-end-developer", title: "Front-End Developer", about: "Builds the part of a website that people see and use.", certificates: ["meta-front-end", "github-foundations", "google-ux"] },
  { id: "devops-engineer", title: "DevOps Engineer", about: "Automates how software is tested, released and run.", certificates: ["github-foundations", "aws-cloud-practitioner", "kcna", "terraform"] },
  { id: "cloud-engineer", title: "Cloud Engineer", about: "Sets up and runs cloud servers and services.", certificates: ["aws-cloud-practitioner", "azure-fundamentals", "google-cloud-leader", "aws-solutions-architect", "google-cloud-engineer"] },
  { id: "data-analyst", title: "Data Analyst", about: "Turns data into reports that help people decide.", certificates: ["google-data", "azure-data", "power-bi"] },
  { id: "ai-engineer", title: "AI Engineer", about: "Builds products that use artificial intelligence.", certificates: ["aws-ai-practitioner", "azure-ai", "google-genai-leader", "pcep"] },
  { id: "cybersecurity-analyst", title: "Cybersecurity Analyst", about: "Monitors systems and protects them from attacks.", certificates: ["isc2-cc", "google-cyber", "microsoft-security", "security-plus"] },
  { id: "network-engineer", title: "Network Engineer", about: "Designs and runs networks, and fixes their problems.", certificates: ["ccna", "network-plus"] },
  { id: "system-administrator", title: "System Administrator", about: "Manages servers, accounts and operating systems.", certificates: ["azure-fundamentals", "network-plus", "lfcs"] },
  { id: "it-support", title: "IT Support Specialist", about: "Helps staff and fixes hardware and software problems.", certificates: ["google-it", "a-plus", "network-plus"] },
  { id: "qa-engineer", title: "QA Engineer", about: "Tests software and finds bugs before users do.", certificates: ["istqb", "github-foundations", "pcep"] },
  { id: "ux-designer", title: "UX Designer", about: "Designs products that are clear and easy to use.", certificates: ["google-ux"] },
  { id: "project-coordinator", title: "Project Coordinator", about: "Organizes the tasks and deadlines of tech projects.", certificates: ["capm"] },
];

// type: "bootcamp" or "gdp".
// closesOn: null means we did not find a closing date.
// confirmed: false means the facts came from a job site, not the official page.
export const programs = [
  { id: 1, type: "bootcamp", name: "AI Solutions Engineers (FDE)", provider: "Saudi Digital Academy", jobs: ["ai-engineer", "software-developer"], length: "6 weeks", closesOn: "2027-01-03", confirmed: true, url: "https://sda.mcit.gov.sa/ar/program/11534" },
  { id: 2, type: "bootcamp", name: "AWS Cloud Engineering and Cybersecurity Bootcamp", provider: "Tuwaiq Academy", jobs: ["cloud-engineer", "devops-engineer", "cybersecurity-analyst"], closesOn: null, confirmed: true, url: "https://tuwaiq.edu.sa/bootcamp/aJ3GaAZE/view" },
  { id: 3, type: "bootcamp", name: "Tuwaiq IT Bootcamp: Software Development", provider: "Tuwaiq Academy", jobs: ["software-developer", "front-end-developer", "qa-engineer"], closesOn: null, confirmed: true, url: "https://tuwaiq.edu.sa/bootcamp/BVQRDM3Y/view" },
  { id: 4, type: "bootcamp", name: "Data Science and AI Bootcamp", provider: "Tuwaiq Academy", jobs: ["data-analyst", "ai-engineer"], closesOn: null, confirmed: true, url: "https://tuwaiq.edu.sa/bootcamp/Qg27w2kK/view" },

  { id: 20, type: "gdp", name: "Graduate Development Program in Cybersecurity", provider: "The Financial Academy", city: "Riyadh", length: "9 months", closesOn: "2027-01-28", confirmed: true, majors: "Cybersecurity, IT, computer science", note: "Saudi nationals who graduated in the last two years, with a GPA of 3/4 or 3.5/5", url: "https://fa.gov.sa/Services/ProgramDetails/d505bbdb-a3a6-4511-8047-b4c100f998ee?page=1" },
  { id: 21, type: "gdp", name: "Graduate Development Program (GDP)", provider: "Saudi Tadawul Group", city: "Riyadh", length: "9 months", closesOn: "2026-12-31", confirmed: false, majors: "Finance, accounting, business, HR, IT, engineering, law, statistics, economics", note: "Saudi nationals", url: "https://careers.tadawulgroup.sa/jobs/details/66ef532502c3f5c33f3846fd" },
  { id: 22, type: "gdp", name: "GEN E: Integration Engineer Graduate", provider: "Ericsson", city: "Riyadh", length: "12 months", closesOn: "2027-06-01", confirmed: false, majors: "Computer engineering, computer science, telecom, electrical engineering", url: "https://jobs.ericsson.com/careers/job/563121777710819" },
  { id: 23, type: "gdp", name: "GEN E: MS IT Operations Support Engineer", provider: "Ericsson", city: "Riyadh", length: "12 months", closesOn: "2027-06-01", confirmed: false, majors: "Computer engineering, computer science, telecom, electrical engineering", url: "https://jobs.ericsson.com/careers/job/563121777710891" },
  { id: 24, type: "gdp", name: "GEN E: Project Planner Graduate", provider: "Ericsson", city: "Riyadh", closesOn: "2027-06-01", confirmed: false, majors: "Computer science, information systems, telecom, engineering, business", url: "https://jobs.ericsson.com/careers/job/563121777710462" },
  { id: 25, type: "gdp", name: "Elite Program", provider: "Mobily", closesOn: null, confirmed: false, majors: "Software, computer, network, telecom and electrical engineering", note: "Saudi nationals who graduated in 2025 or 2026", url: "https://careers.mobily.com.sa/ar-AE/sites/CX_3001/job/2105" },
  { id: 26, type: "gdp", name: "Associate Consultant, Launch Program 2027", provider: "Mastercard", city: "Riyadh", length: "18 months", closesOn: null, confirmed: false, note: "Graduation between March 2026 and July 2027", url: "https://careers.mastercard.com/us/en/job/R-287588/Associate-Consultant-Launch-Program-2027-Saudi-Arabia" },
  { id: 27, type: "gdp", name: "Fresh Graduate Engineer Development Program", provider: "AspenTech", length: "12 months", closesOn: null, confirmed: true, url: "https://aspentech.wd5.myworkdayjobs.com/en-US/aspentech/job/Saudi-Arabia/Computer-Science-Engineering-Intern_R10061" },
  { id: 28, type: "gdp", name: "IT Fresh Graduate", provider: "DXC Technology", city: "Riyadh", closesOn: null, confirmed: true, majors: "IT, computer science, computer engineering", note: "A job for fresh graduates, not a training program", url: "https://careers.dxc.com/job/24339496/it-fresh-graduate-riyadh-sa/" },
  { id: 29, type: "gdp", name: "Branch Banking Program", provider: "Saudi National Bank (SNB)", closesOn: null, confirmed: true, majors: "Business, accounting, marketing, finance, sales, English, computer, public relations", note: "Saudi nationals. The work is in bank branches", url: "https://www.alahli.com/en/pages/about-us/careers/snb-branch-banking-program" },
  { id: 30, type: "gdp", name: "Graduate Programme 2027", provider: "FGS Global", city: "Riyadh or Dubai", closesOn: "2027-01-15", confirmed: true, note: "Communications and media work. Excellent English required", url: "https://job-boards.greenhouse.io/fgsglobal/jobs/5303039007" },
  { id: 32, type: "gdp", name: "2027 Graduate Programme - Saudi Arabia", provider: "Mace", city: "Riyadh", length: "2 years", closesOn: "2027-02-28", confirmed: false, majors: "Engineering, architecture, project management, construction", note: "Saudi nationals with a GPA of 3.3 or higher. May close early", url: "https://careers.macegroup.com/gb/en/job/48563/2027-Graduate-Programme---Saudi-Arabia" },
  { id: 31, type: "gdp", name: "Tamheer", provider: "HRDF", length: "3 to 6 months", closesOn: null, confirmed: true, note: "On-the-job training for Saudi nationals, with SAR 3,000 a month. Openings change by employer", url: "https://www.hrdf.org.sa/en/products-and-services/programs/individuals/training/graduate-development/" },
];
