"use client";

import { useEffect, useRef, useState } from "react";

export default function Portfolio() {
  return (
    <>
      <ScrollAnimation />
      <MainContent />
    </>
  );
}

function ScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loading, setLoading] = useState(true);
  const [loadPercent, setLoadPercent] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);

  const frameCount = 240;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();

    // Preload images
    const images: HTMLImageElement[] = [];
    let imagesLoaded = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;

      img.onload = () => {
        imagesLoaded++;
        const percent = Math.round((imagesLoaded / frameCount) * 100);
        setLoadPercent(percent);

        if (imagesLoaded === frameCount) {
          setLoading(false);
          renderFrame(0);
        }
      };

      img.onerror = () => {
        imagesLoaded++;
      };

      images.push(img);
    }

    imagesRef.current = images;

    // Render frame function
    const renderFrame = (index: number) => {
      const img = images[index];
      if (img && img.complete) {
        const imgAspect = img.width / img.height;
        const canvasAspect = canvas.width / canvas.height;

        let drawWidth, drawHeight, offsetX, offsetY;

        // Cover mode - fill entire screen
        if (canvasAspect > imgAspect) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgAspect;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawHeight = canvas.height;
          drawWidth = canvas.height * imgAspect;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    // Handle scroll
    let ticking = false;
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxScroll));

      const frameIndex = Math.min(
        frameCount - 1,
        Math.floor(scrollFraction * frameCount)
      );

      if (frameIndex !== currentFrameRef.current && images[frameIndex]) {
        currentFrameRef.current = frameIndex;
        renderFrame(frameIndex);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    // Handle resize
    let resizeTimeout: NodeJS.Timeout;
    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setCanvasSize();
        renderFrame(currentFrameRef.current);
      }, 100);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 w-screen h-screen overflow-hidden bg-black z-0">
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>

      {loading && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center z-50">
          <div className="text-lg mb-2">Loading frames...</div>
          <div className="text-3xl font-bold">{loadPercent}%</div>
        </div>
      )}
    </>
  );
}

function MainContent() {
  return (
    <div className="relative z-10">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            Full Stack Developer
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 drop-shadow-lg">
            Specializing in MERN Stack | 2 Years Experience
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all shadow-lg"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all"
            >
              View Work
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Background</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Full Stack Developer with ~2 years of professional experience,
                based in Bengaluru, India. Previously worked at Omnexia
                Technology and contributed to DigiGo Care/Plus projects.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Passionate about building scalable, production-grade
                applications and continuously improving my technical skills.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-4">Career Goals</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">▹</span>
                  Master advanced JavaScript, TypeScript, React.js & Next.js
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">▹</span>
                  Deepen expertise in backend, databases & system design
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">▹</span>
                  Improve DSA and problem-solving skills
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">▹</span>
                  Secure a Full Stack role in product-based company/MNC
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <SkillCard
              title="Frontend"
              skills={[
                "React.js",
                "Next.js",
                "JavaScript",
                "TypeScript",
                "Tailwind CSS",
              ]}
            />
            <SkillCard
              title="Backend"
              skills={[
                "Node.js",
                "Express.js",
                "Python",
                "Django",
                "REST API",
              ]}
            />
            <SkillCard
              title="Database & Tools"
              skills={["MongoDB", "PostgreSQL", "Git", "Docker", "AWS"]}
            />
            <SkillCard
              title="Authentication"
              skills={["JWT", "Role-Based Access Control", "OAuth"]}
            />
            <SkillCard
              title="Real-time & Integration"
              skills={["Socket.IO", "AI API Integrations", "Webhooks"]}
            />
            <SkillCard
              title="DevOps"
              skills={["CI/CD", "GitHub Actions", "AWS Deployment"]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Featured Projects
          </h2>
          <div className="space-y-12">
            <ProjectCard
              title="DigiGo Care"
              description="Healthcare SaaS platform with clinic management, appointments, inventory tracking, authentication, dashboards, website builder, notifications, and AI-powered features. Handled production debugging and optimization."
              tech={[
                "React.js",
                "Node.js",
                "MongoDB",
                "Socket.IO",
                "AI APIs",
              ]}
            />
            <ProjectCard
              title="SkillUp"
              description="EdTech platform featuring course management system, Razorpay payment integration, AI-powered course discovery, and interactive question practice modules."
              tech={["Next.js", "PostgreSQL", "Razorpay", "AI Integration"]}
            />
            <ProjectCard
              title="CRM & Real-Time Chat"
              description="Sales management workflows with REST API integrations, real-time chat using Socket.IO, and comprehensive user management system."
              tech={["React.js", "Node.js", "Socket.IO", "MongoDB"]}
            />
            <ProjectCard
              title="Sellbird"
              description="Sales automation and lead-generation platform with email automation, intelligent lead discovery, and CRM workflow management."
              tech={["React.js", "Express.js", "Email APIs", "PostgreSQL"]}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-20 px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Let&apos;s Connect
          </h2>
          <p className="text-xl text-gray-700 mb-12">
            Currently seeking Full Stack Developer opportunities in product-based
            companies and MNCs.
          </p>
          <div className="flex gap-6 justify-center flex-wrap">
            <a
              href="mailto:your.email@example.com"
              className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all"
            >
              📧 Email Me
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all"
            >
              💼 LinkedIn
            </a>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gray-800 text-white rounded-full hover:bg-gray-900 transition-all"
            >
              💻 GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 px-6 text-center">
        <p className="text-gray-400">
          © 2024 Full Stack Developer Portfolio. Built with Next.js & Tailwind
          CSS.
        </p>
      </footer>
    </div>
  );
}

function SkillCard({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-semibold mb-4 text-blue-600">{title}</h3>
      <ul className="space-y-2">
        {skills.map((skill) => (
          <li key={skill} className="text-gray-700">
            • {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({
  title,
  description,
  tech,
}: {
  title: string;
  description: string;
  tech: string[];
}) {
  return (
    <div className="bg-gray-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-gray-200">
      <h3 className="text-2xl font-semibold mb-4">{title}</h3>
      <p className="text-gray-700 mb-4 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tech.map((t) => (
          <span
            key={t}
            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
