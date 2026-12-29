/* ------------------------------------------------------------------
   ALL WEBSITE CONTENT LIVES IN THIS FILE.
   1. Change the text between the quotation marks.
   2. Save, then run:  node build.mjs
   Anything in [CAPITALS IN BRACKETS] shows on the site as a marked
   placeholder until you replace it. The build lists what is left.
------------------------------------------------------------------- */
export default {
  name: "Mahad Ahmed Mohamed",
  title: "Senior Lawyer | Legal Consultant & Crime Data Analyst",
  location: "Mogadishu, Somalia",
  greeting: "Hello, I’m",
  availability: "Available for legal consultancy & freelance data projects",
  intro:
    "I turn complex legal and justice data into clear reports and dashboards that help institutions make informed decisions.",

  // Files: put them in the "site" folder, then write the path here,
  // for example photo: "images/portrait.jpg" and cv: "mahad-ahmed-mohamed-cv.pdf"
  photo: "images/portrait.webp",
  cv: "mahad-ahmed-mohamed-cv.pdf",

  // The web address of the live site. Change it if you connect your own domain.
  siteUrl: "https://avv-mahad-ahmed.vercel.app",

  // Where the contact form sends messages (see README.md). If the service cannot
  // take a message, the visitor is offered email or WhatsApp instead.
  formEndpoint: "https://formsubmit.co/ajax/avv.mahad@gmail.com",

  contact: {
    heading: "Let’s discuss your case or project",
    text: "Tell me briefly what you need and which service it concerns. Please leave confidential details out of your first message.",
    email: "avv.mahad@gmail.com",
    phone: "+252615932407",
    phoneDisplay: "+252 61 593 2407",
    linkedin: "https://www.linkedin.com/in/mr-mahad-ahmed-203298288",
  },
  footerNote: "Information on this website is general and is not legal advice.",

  seo: {
    title: "Mahad Ahmed Mohamed | Senior Lawyer & Crime Data Analyst",
    description:
      "Senior lawyer, legal consultant and crime data analyst with over 11 years of experience. I turn legal and justice data into clear reports and dashboards.",
  },

  about: {
    text: [
      "I am a legal professional with a Master’s degree in Law and over 11 years of practical experience in legal consultancy, case management and crime statistics analysis.",
    ],
    facts: [
      { value: "11+", label: "years of experience" },
      { value: "Master", label: "of Law" },
      // opens: "recognition" makes this shape a button that lists every entry under "recognition"
      { value: "5", label: "certificates of appreciation", opens: "recognition" },
    ],
  },

  // Taken from the experience and training listed in this file.
  skills: {
    heading: "Skills",
    groups: [
      { name: "Legal practice", items: ["Case management", "Interviewing in criminal proceedings", "Human trafficking cases"] },
      { name: "Data and reporting", items: ["Crime statistics", "Visual reports and dashboards", "Monitoring and evaluation"] },
      { name: "Management and training", items: ["Training facilitation", "Strategic management", "Teaching"] },
    ],
  },

  services: {
    heading: "Services",
    groups: [
      {
        name: "Law",
        items: [
          {
            title: "Legal Consultancy",
            text: "I advise institutions, organizations and private clients, and set out their options in plain language.",
          },
          {
            title: "Case Management",
            text: "I organize case files, documents and deadlines from intake to closure.",
          },
        ],
      },
      {
        name: "Data",
        items: [
          {
            title: "Crime Statistics Analysis",
            text: "I check, structure and analyze crime and justice data, and explain what it shows.",
          },
          {
            title: "Reports & Dashboards",
            text: "I present findings in clear visual reports that support decisions.",
          },
        ],
      },
    ],
  },

  // Copy a block to add a project. "image" is optional, e.g. "images/training.jpg";
  // without it a drawn picture is shown (art: "shield", "exam" or "forum").
  work: {
    heading: "Projects",
    projects: [
      { year: 2024, client: "ATMIS", title: "Child protection training", text: "I facilitated training on child protection and preventing the recruitment of child soldiers.", art: "shield", image: "images/child-protection-training.webp", imageAlt: "A certificate being presented on stage at the closing ceremony of a community and child protection training" },
      { year: 2023, client: "Supreme Court of Somalia", title: "Unified recruitment examination", text: "I contributed to the unified examination for judges, deputy prosecutors and court clerks.", art: "exam", image: "images/recruitment-examination.webp", imageAlt: "Three men in suits holding a framed certificate of honor" },
      { year: 2022, client: "Supreme Court of Somalia", title: "Annual Judicial Conference", text: "I helped organize the 2022 Annual Judicial Conference.", art: "forum", image: "images/conference.webp", imageAlt: "Mahad Ahmed Mohamed in front of the backdrop of the 6th Somali Prosecutors’ Conference, February 2024" },
    ],
  },

  credentials: {
    heading: "Credentials",
    degrees: [
      { year: 2023, title: "Master of Law", org: "Accord University" },
      { year: 2016, title: "Bachelor of Law", org: "Jobkey University" },
    ],
    training: [
      { year: 2026, title: "Interrogation and Interviewing in Criminal Proceedings", org: "EUCAP Somalia" },
      { year: 2024, title: "Effective Prosecution of Trafficking in Persons and Smuggling of Migrants Cases", org: "UNODC and IOM" },
      { year: 2024, title: "Counter-Trafficking Training", org: "IOM" },
      { year: 2023, title: "Crime Statistics Training", org: "UN Women" },
      { year: 2022, title: "Results-Based Monitoring and Evaluation", org: "School of Management and Public Administration and Kenya School of Government" },
    ],
    certificates: [
      { year: 2026, title: "Diploma in Strategic Management", org: "Alison" },
      { year: 2025, title: "Intermediate Level English Certificate", org: "Graffins College, Kenya" },
      { year: 2024, title: "Certificate, English Language Program", org: "US Embassy in Mogadishu" },
      { year: 2022, title: "ESL Teacher Training Fundamentals (12 months)", org: "US Embassy in Mogadishu" },
    ],
    earlier: [
      { year: 2014, title: "Diploma in Education", org: "Banadir Teacher Training Institute" },
      { year: 2007, title: "Secondary Certificate", org: "Aqoon-Bile Secondary School" },
    ],
  },

  recognition: {
    heading: "Recognition",
    featured: { year: 2022, title: "Employee of the Year", org: "Office of the Attorney General of Somalia" },
    items: [
      { year: 2024, title: "Recognition as a training facilitator on child protection and preventing the recruitment of child soldiers", org: "ATMIS" },
      { year: 2023, title: "Certificate of Appreciation for good work performance", org: "Office of the Attorney General" },
      { year: 2023, title: "Certificate of Appreciation for contributions to the unified recruitment examination for judges, deputy prosecutors and court clerks", org: "Supreme Court of Somalia" },
      { year: 2022, title: "Certificate of Appreciation for my role in organizing the 2022 Annual Judicial Conference", org: "Supreme Court of Somalia" },
    ],
  },
};
