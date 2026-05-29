import vasylPhoto from './files/vasyl_img.jpeg'
import anthonyPhoto from './files/anth.jpeg'
import romanPhoto from './files/roman.jpeg'

export const team = [
  {
    id: 'ID-001',
    name: 'Vasyl Kazmenko',
    initials: 'VK',
    role: 'Frontend Developer / Software Test Engineer',
    photo: vasylPhoto,
    linkedin: 'https://www.linkedin.com/in/vasyl-kazmenko-4172ab1a6',
    current: {
      title: 'Software Engineer · Fiserv',
      location: 'King of Prussia, PA',
    },
    expertise:
      '8+ yrs in QA engineering across web & mobile (iOS/Android). Automation pipelines, CI/CD, cross-platform testing at enterprise scale.',
    trackLabel: '// track record',
    track: 'Fiserv · Growers · Goldfish',
    tags: ['TypeScript', 'Selenium', 'CI/CD', 'API Testing', 'iOS/Android'],
    bio: 'QA engineer with eight years building automation infrastructure for high-volume web and mobile applications. Focused on test reliability, CI/CD discipline, and the kind of cross-platform coverage that catches problems before users do.',
    experience: [
      { name: 'Fiserv', desc: 'Software Engineer (2024–present) — developing and testing financial applications used at enterprise scale.' },
      { name: 'Growers', desc: 'Software QA Engineer (2021–2023) — API & UI automation across web and mobile, with CI/CD test pipelines.' },
      { name: 'Goldfish', desc: 'QA Engineer (2017–2018) — mobile (iOS/Android) and web (Windows/macOS) testing.' },
    ],
    education: [
      { name: 'A.A.S · Computer Science', desc: 'Community College of Philadelphia · 2019–2021 · GPA 3.7.' },
      { name: "Bachelor's Degree", desc: 'Rivne State University, Ukraine.' },
    ],
  },
  {
    id: 'ID-002',
    name: 'Anthony Kim',
    initials: 'AK',
    role: 'Lead Architect',
    photo: anthonyPhoto,
    linkedin: 'https://www.linkedin.com/in/myanthony/',
    current: {
      title: 'Lead Software Engineer · Fiserv CardConnect',
      location: 'Greater Philadelphia',
    },
    expertise:
      '18+ yrs spanning telecom billing (7M+ users at Comcast), digital forensics at Nuix, microservices on Kubernetes. 2× Hackathon Award winner.',
    trackLabel: '// track record',
    track: 'Fiserv · Nuix · Comcast · T-Mobile · SK Telecom',
    tags: ['Java', 'Spring Boot', 'React', 'AWS', 'Kubernetes'],
    bio: `Innovative software engineer with 18+ years building scalable, user-centric systems across fintech, telecom, and digital forensics. He leans on computer-science fundamentals — data structures, algorithms, and system design — to take on complex business problems and optimize large-scale platforms.

Today he leads engineering at Fiserv CardConnect, architecting microservices-based payment systems and the CI/CD that ships them. Before that, six years at Nuix building "Investigate," a full-stack digital-forensics platform — where he won the company hackathon two years running (2023, 2024).`,
    experience: [
      { name: 'Fiserv', desc: 'Lead Software Engineer, CardConnect (2025–present) — leads a Scrum team building a scalable payment-processing platform on Kubernetes (ArgoCD, Helm).' },
      { name: 'Nuix', desc: 'Senior Software Engineer, "Investigate" (2019–2025) — full-stack digital-forensics app (Spring Boot, React, PostgreSQL, AWS). 2× Hackathon Award winner.' },
      { name: 'Comcast', desc: 'Telecom billing platform serving 7M+ subscribers.' },
    ],
    education: [
      { name: 'Computer & Electrical Engineering', desc: 'University of Florida.' },
    ],
    certifications: [
      { name: 'Architecting & Developing on AWS', desc: 'ExitCertified · 2021.' },
      { name: 'PMP — Project Management Professional', desc: 'Project Management Institute · #424700.' },
    ],
  },
  {
    id: 'ID-003',
    name: 'Roman Marchuk',
    initials: 'RM',
    role: 'Founder / CEO',
    photo: romanPhoto,
    linkedin: null,
    current: {
      title: 'Agency Founder',
      location: 'Greater Philadelphia',
    },
    expertise:
      'Founder and operator. Built Anjel and Improve LLC from the ground up — drives strategy, growth, and the client relationships behind the business.',
    tags: ['Business Dev', 'Strategy', 'CRM', 'Agency Ops'],
    bio: `I am a technology entrepreneur and innovator with a passion for building practical solutions that drive real-world impact. Born in Belarus in 1992, I developed a strong drive for innovation, creation, and business from an early age. Growing up in a large family as the third of five children, I learned the value of hard work and resourcefulness through hands-on experiences, from helping my family harvest potatoes in Ukraine to selling flowers with my mother in Belarus at ages 8–10.

In 2004, my family immigrated to the United States as refugees due to religious persecution. This journey instilled in me resilience, adaptability, and a deep appreciation for opportunity. I pursued higher education and earned a Master's degree in Communication Sciences and Disorders in 2017.

My entrepreneurial path began in earnest with the development of the Anjel mobile app in 2018, a safety-focused tool designed to help users locate registered sex offenders in their area. In 2020, I founded Improve LLC, an early intervention agency, where I also designed and implemented custom websites and digital tools to streamline operations, enhance efficiency, and improve service delivery.

Today, I lead my tech company with the same commitment to innovation that has defined my journey. I specialize in creating user-centered digital solutions that solve meaningful problems, drawing on both my technical development experience and my understanding of operational needs in service-based industries.

My story reflects a continuous pursuit of growth — from humble beginnings to building scalable technology and businesses that make a positive difference. I remain dedicated to developing intelligent, practical tools that empower people and organizations.`,
    experience: [
      { name: 'Skaiscraper', desc: 'Founder & CEO — leading the company today.' },
      { name: 'Improve LLC', href: 'https://improve.llc/', desc: 'Founder of an early-intervention agency, with custom digital tools built in-house (2020).' },
      { name: 'Anjel', desc: 'Creator of the Anjel mobile safety app (2018).' },
    ],
    education: [
      { name: "Master's Degree", desc: 'Communication Sciences & Disorders · 2017.' },
    ],
  },
]
