// backend/utils/seedData.js
const CV = require('../models/CV');
const Project = require('../models/Project');
const Admin = require('../models/Admin');

const seedInitialData = async () => {
  try {
    // Check if CV exists
    const cvCount = await CV.countDocuments();
    if (cvCount === 0) {
      await CV.create({
        name: "Aaliyan Ali",
        email: "aaliyanali202005@gmail.com",
        phone: "03325357127",
        address: "Pinstech Colony House No E4 Nilore Islamabad",
        profile: "BSCS student at PMAS-Arid Agriculture University with expertise in full-stack web development and software engineering. Skilled in HTML, CSS, Tailwind CSS, JavaScript, React.js, Node.js, Express.js, C#, ASP.NET. Experienced in C++, networking, and Jira, with a proven ability to build responsive, user-friendly applications and modern interfaces.",
        imageUrl: "https://randomuser.me/api/portraits/men/32.jpg",
        skills: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "React.js", "Node.js", "Express.js", "C#", "ASP.NET", "C++", "Computer Networking", "Jira"],
        experiences: [
          {
            title: "Web Developer",
            company: "Heaven Technology",
            dates: "04/2026 - Present",
            description: "Built responsive web applications using HTML, CSS, Tailwind CSS, and JavaScript. Developed modern interfaces with React.js and implemented backend functionality with Node.js and Express.js to deliver scalable, user-friendly solutions."
          },
          {
            title: "Business Developer",
            company: "Devrolin",
            dates: "11/2025 - 05/2026",
            description: "Professional strategist at DevRolin, specializing in Upwork market research to identify and extract high-potential projects across multiple industries. Responsible for analyzing diverse client requirements and strategically forwarding opportunities to specialized teams."
          },
          {
            title: "Front End Web Developer",
            company: "Developer Hub Corporation",
            dates: "02/2026 - 03/2026",
            description: "Professional Frontend Developer specialized in building high-performance ecommerce platforms using Html, React.js, JavaScript, and Tailwind CSS. Focus on transforming complex UI designs into responsive, functional, and pixel-perfect web applications."
          }
        ],
        educations: [
          {
            institution: "Pak-Turk Maarif International School and College",
            degree: "Higher Secondary School Certificate",
            dates: "04/2022 - 04/2024"
          },
          {
            institution: "PMAS Arid Agriculture University Rawalpindi",
            degree: "Bachelor of Science in Computer Science",
            dates: "09/2024 - Present"
          }
        ]
      });
      console.log("✅ Initial CV data seeded");
    }

    // Check if Projects exist
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.create([
        {
          title: "Sasko NorthEast Website",
          shortDescription: "Developed a responsive, professional website for Sasko Northeast, an American construction company. Designed modern user interfaces with clean layouts and interactive features.",
          cardImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400",
          images: ["https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800", "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800"],
          videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
          fullExplanation: "Sasko NorthEast is a construction company based in America. This project involved creating a complete corporate website with modern UI/UX design. The website features a responsive layout, interactive project gallery, service sections, and contact forms. Built with React.js, Tailwind CSS, and Node.js backend. The client was extremely satisfied with the pixel-perfect implementation and smooth animations.",
          technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js"],
          liveUrl: "https://example.com/sasko",
          githubUrl: "https://github.com/example/sasko"
        },
        {
          title: "Ecommerce Website",
          shortDescription: "Built a responsive e-commerce platform with product catalog, shopping cart, and secure checkout. Focused on scalability and smooth performance.",
          cardImage: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400",
          images: ["https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800", "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"],
          videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
          fullExplanation: "A complete e-commerce solution with product management, user authentication, shopping cart functionality, and secure payment integration. The platform supports product filtering, search, and order tracking. Built with MERN stack (MongoDB, Express.js, React.js, Node.js) and integrated Stripe for payments. Performance optimized with lazy loading and image optimization.",
          technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Stripe"],
          liveUrl: "https://example.com/ecommerce",
          githubUrl: "https://github.com/example/ecommerce"
        },
        {
          title: "Upwork Client Hunting",
          shortDescription: "Gained experience in identifying potential clients, writing targeted proposals, and maintaining clear communication to build trust on Upwork.",
          cardImage: "https://images.unsplash.com/photo-1553729459-eca14cf9ab1d?w=400",
          images: ["https://images.unsplash.com/photo-1553729459-eca14cf9ab1d?w=800", "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800"],
          videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
          fullExplanation: "This project focuses on strategies for successful freelancing on Upwork. It includes market research techniques, proposal writing frameworks, client communication templates, and methods to improve response rates. The system helps freelancers track their outreach and optimize their approach based on data-driven insights.",
          technologies: ["Market Research", "Data Analysis", "Proposal Writing"],
          liveUrl: "https://example.com/upwork",
          githubUrl: "https://github.com/example/upwork-hunting"
        }
      ]);
      console.log("✅ Initial projects seeded");
    }

    // Check if Admin exists
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      await Admin.create({
        email: process.env.ADMIN_EMAIL || "admin@example.com",
        password: process.env.ADMIN_PASSWORD || "admin123"
      });
      console.log("✅ Admin user seeded");
    }
  } catch (error) {
    console.error("Seeding error:", error);
  }
};

module.exports = seedInitialData;