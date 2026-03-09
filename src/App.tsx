import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Phone, Menu, Linkedin, Github, Users, Lightbulb, Rocket, ExternalLink, X, Database, Cloud, Code } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Software Engineer building scalable backend and full-stack applications using Ruby on Rails, PostgreSQL, AWS, and React. Built a GenAI-powered insights platform at Chime analyzing 15K+ support interactions, reducing escalations by 25% and automating reporting workflows by 80%. Strong in RESTful service design, data modeling, authentication systems, and production analytics.";

  const experience = [
    {
      company: "Chime Financial Inc",
      role: "Software Engineer Intern",
      location: "San Francisco, CA",
      dates: "May 2025 – Dec 2025",
      highlights: [
        "Designed and shipped a GenAI-powered Contact Insights platform processing 15K+ support interactions, enabling trend reporting across 10+ product teams and reducing escalations by 25%.",
        "Architected an event-driven ingestion pipeline using Ruby on Rails and PostgreSQL to process structured contact reasons and unstructured call summaries for scalable analytics and reporting.",
        "Automated bi-weekly insight generation using scheduled background jobs and Slackbot delivery, eliminating 80% of manual analysis time for stakeholders.",
        "Partnered with product and data teams to define reporting metrics and ensure consistency across insight dashboards."
      ]
    },
    {
      company: "Cousistant",
      role: "Software Engineer Intern",
      location: "Los Angeles, CA",
      dates: "Jan 2025 – May 2025",
      highlights: [
        "Designed and implemented backend services and REST APIs using Spring Boot and Node.js, delivering 10+ production endpoints and improving feature delivery throughput by 25% through modular, reusable service design.",
        "Optimized backend performance by implementing caching, query tuning, and pagination, reducing average API response time by 35% and improving reliability for high-traffic production usage.",
        "Improved backend quality and maintainability by introducing unit and integration tests, structured logging, Swagger/OpenAPI documentation, and CI/CD validation gates, reducing production regressions by 30%.",
        "Integrated an embedding-based personalization and recommendation service into Cousistant's learning workflow via Spring Boot/Node.js REST APIs, improving content relevance and increasing user engagement by 30%."
      ]
    },
    {
      company: "University Annual Giving, USC",
      role: "Software Developer",
      location: "Los Angeles, CA",
      dates: "May 2024 – May 2025",
      highlights: [
        "Increased online donation completion by 30% by enhancing full-stack fundraising workflows using React, Flask, and AWS Lambda, improving mobile and silent auction user flows.",
        "Engineered and automated donor data processing pipelines, reducing reporting turnaround time by 50% and improving campaign analytics accuracy.",
        "Built and maintained RESTful APIs to support campaign reporting dashboards and internal fundraising analytics tools.",
        "Applied time-series analysis and clustering techniques in Python to identify donation patterns across 15+ departments, informing campaign targeting strategies."
      ]
    },
    {
      company: "Ecolab Digital Center",
      role: "Associate Software Engineer",
      location: "Bangalore, India",
      dates: "Sep 2022 – Dec 2023",
      highlights: [
        "Led full-stack migration of a key feature by integrating backend APIs with frontend UI components, improving scalability and overall system performance for core workflows.",
        "Developed modular web components using Lightning Web Components (LWC), improving user workflows and increasing internal tool efficiency by 30%.",
        "Automated customer onboarding and order-processing workflows through REST API integrations, reducing manual effort by 40%.",
        "Implemented server-side business logic and data validation rules in an object-oriented backend environment, reducing system errors by 25% and enforcing compliance requirements."
      ]
    },
    {
      company: "PhonePe India Pvt. Ltd.",
      role: "Software Engineer Intern",
      location: "Bangalore, India",
      dates: "Mar 2022 – Jul 2022",
      highlights: [
        "Deployed highly available MariaDB Galera clusters using Terraform, achieving 99.9% uptime and improving database scalability.",
        "Automated cluster validation and failover workflows using Python, reducing data inconsistencies by 40% and strengthening system reliability.",
        "Integrated backend API workflows supporting insurance transaction flows within the iOS application, improving transaction processing efficiency by 30%."
      ]
    }
  ];

  const projects = [
    {
      title: "Vaultify",
      subtitle: "Microservices-based Full-Stack Platform",
      category: "Full Stack Development",
      introduction: "Engineered a microservices-based full-stack platform using Spring Boot and React, sustaining 100K+ API calls/day with 99.9% availability.",
      problem: "Organizations need secure, scalable platforms for managing sensitive data with high availability and robust access controls.",
      objective: "Build a secure, high-performance platform with microservices architecture supporting 100K+ daily API calls.",
      methodology: [
        "Designed microservices architecture using Spring Boot for backend services.",
        "Built responsive frontend using React.js with Tailwind CSS.",
        "Implemented JWT and OAuth2 authentication with BCrypt credential encryption.",
        "Deployed RBAC admin controls for granular access management.",
        "Containerized services using Docker and deployed on AWS infrastructure."
      ],
      results: [
        "Achieved 99.9% platform availability.",
        "Reduced unauthorized access by 90% through robust authentication.",
        "Improved query performance by 30%.",
        "Sustained 100K+ API calls per day."
      ],
      conclusion: "Successfully delivered a production-ready, secure platform demonstrating expertise in microservices, authentication, and cloud deployment.",
      technologies: "Spring Boot 3, React.js, Tailwind CSS, JWT, OAuth2, MySQL, Docker, AWS"
    },
    {
      title: "ConversQL (ChatDB)",
      subtitle: "Natural Language Query Interface",
      category: "Data Engineering",
      introduction: "Orchestrated a natural-language query interface using Flask, SQLAlchemy, and PyMongo to translate prompts into SQL/NoSQL queries for structured and unstructured datasets.",
      problem: "Non-technical users struggle to write database queries, limiting access to data insights across organizations.",
      objective: "Create an intuitive natural language interface that converts user prompts into accurate database queries.",
      methodology: [
        "Developed Flask backend with SQLAlchemy for SQL databases and PyMongo for MongoDB.",
        "Built regex-based translation layer for parsing natural language.",
        "Implemented metadata extraction for schema understanding.",
        "Created query generation engine for both SQL and NoSQL databases."
      ],
      results: [
        "Improved query accuracy by 50%.",
        "Enabled non-technical users to generate complex queries.",
        "Supported both structured (SQL) and unstructured (NoSQL) datasets."
      ],
      conclusion: "Successfully bridged the gap between natural language and database queries, democratizing data access across technical and non-technical teams.",
      technologies: "Flask, SQLAlchemy, PyMongo, MongoDB"
    },
    {
      title: "Contact Insights Platform",
      subtitle: "GenAI-Powered Analytics at Chime",
      category: "GenAI / Backend Engineering",
      introduction: "Built a GenAI-powered platform at Chime analyzing 15K+ support interactions, reducing escalations by 25% and automating reporting workflows by 80%.",
      problem: "Manual analysis of support interactions was time-consuming and inconsistent, delaying product improvements.",
      objective: "Automate insights generation from support data using GenAI to enable faster product decision-making.",
      methodology: [
        "Architected event-driven ingestion pipeline using Ruby on Rails and PostgreSQL.",
        "Processed structured contact reasons and unstructured call summaries.",
        "Implemented scheduled background jobs for automated analysis.",
        "Built Slackbot integration for automated report delivery.",
        "Partnered with product teams to define reporting metrics."
      ],
      results: [
        "Analyzed 15K+ support interactions automatically.",
        "Reduced escalations by 25% through proactive insights.",
        "Automated 80% of manual analysis workflows.",
        "Enabled trend reporting across 10+ product teams."
      ],
      conclusion: "Demonstrated ability to leverage GenAI for production-scale analytics, delivering measurable business impact through automated insights.",
      technologies: "Ruby on Rails, PostgreSQL, GenAI, Slackbot, DataDog"
    }
  ];

  const skillCategories = [
    {
      icon: Code,
      title: 'Backend & Frameworks',
      skills: ['Ruby on Rails', 'Spring Boot', 'Node.js', 'Express.js', 'Flask', 'React.js']
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'MariaDB (Galera Cluster)', 'SQL', 'Data Modeling']
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      skills: ['AWS (EC2, S3, Lambda, DynamoDB)', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'CI/CD']
    },
    {
      icon: Lightbulb,
      title: 'Languages & Tools',
      skills: ['Ruby', 'Java', 'JavaScript', 'TypeScript', 'Python', 'Git', 'Jira', 'Postman', 'LLMs', 'GenAI Gateway']
    }
  ];

  const education = [
    {
      school: "University of Southern California",
      degree: "Master of Science in Computer Science",
      location: "Los Angeles, CA",
      dates: "Jan 2024 – Dec 2025",
      details: "Relevant Coursework: Advanced Software Engineering, Database Systems, Cloud Computing, Machine Learning"
    },
    {
      school: "Visvesvaraya Technological University",
      degree: "Bachelor of Engineering in Computer Science",
      location: "Karnataka, India",
      dates: "Aug 2018 – Jul 2022",
      details: "Relevant Coursework: Data Structures & Algorithms, Database Management, Web Development, Software Engineering"
    }
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            {/* Logo */}
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              ISHITA KATIYAR
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <div className="mb-12">
              <div className="w-36 h-36 rounded-full mx-auto mb-6 bg-black flex items-center justify-center border-4 border-brown/30 shadow-lg">
                <span className="text-4xl font-display text-white">IK</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              ISHITA KATIYAR
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Software Engineer (Backend / Full Stack) | Ruby on Rails, PostgreSQL, AWS
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              LOS ANGELES, CA, USA · HYBRID/REMOTE READY
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🚀 VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'SUPPORT INTERACTIONS ANALYZED', value: '15K+', detail: 'GenAI Platform at Chime' },
              { label: 'WORKFLOW AUTOMATION', value: '80%', detail: 'Reporting Time Reduction' },
              { label: 'API CALLS/DAY', value: '100K+', detail: 'Vaultify Platform Scale' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Software Engineer specializing in scalable backend systems and full-stack applications. Experienced in building GenAI-powered platforms, RESTful APIs, and cloud-native solutions across fintech and enterprise environments.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Database,
                title: 'Backend Engineering',
                detail: 'Architect scalable systems using Ruby on Rails, Spring Boot, and Node.js. Designed event-driven pipelines processing 15K+ daily interactions with PostgreSQL and MongoDB. Expert in RESTful API design, data modeling, and authentication systems.'
              },
              {
                icon: Rocket,
                title: 'Full Stack Delivery',
                detail: 'Deliver end-to-end solutions using React, Flask, and AWS. Increased donation completion by 30% and reduced reporting time by 50% through full-stack optimization. Strong in frontend-backend integration and responsive UI development.'
              },
              {
                icon: Cloud,
                title: 'Cloud & DevOps',
                detail: 'Deploy production systems on AWS (EC2, S3, Lambda, DynamoDB) with Docker and Kubernetes. Implemented CI/CD pipelines and infrastructure as code using Terraform. Achieved 99.9% uptime for database clusters and microservices.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Software engineering experience across Chime, USC, and technology companies in both US and India.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} · {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Full-stack applications, GenAI platforms, and data engineering projects demonstrating backend and frontend expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>

              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in detailed technical documentation?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for comprehensive project details.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
                <p className="text-sm text-brown/70 mt-2">
                  <strong>Technologies:</strong> {projects[selectedProject].technologies}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Technical expertise spanning backend frameworks, databases, cloud infrastructure, and development tools
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} · {edu.dates}
                  </div>
                </div>
                <p className="text-brown leading-relaxed font-light">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss backend engineering opportunities, full-stack development roles, or software architecture challenges.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+12132842144"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (213) 284-2144
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/ishita-katiyar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Github className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://github.com/ishita-katiyar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                GitHub
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:ishita.katiyar24@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                ishita.katiyar24@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2025 Ishita Katiyar · Software Engineer (Backend / Full Stack).
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;