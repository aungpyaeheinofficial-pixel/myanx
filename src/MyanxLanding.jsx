import React, { useState, useEffect } from 'react';
import { Users, Hammer, Lightbulb, TrendingUp, ArrowRight, Globe, MessageCircle, Briefcase, Home, Cpu, Palette, Factory } from 'lucide-react';

const MyanxLanding = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Scroll reveal animation
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const industries = [
    { icon: Cpu, name: 'Tech', color: '#22d3ee' },
    { icon: Briefcase, name: 'Business', color: '#fbbf24' },
    { icon: Hammer, name: 'Construction', color: '#f87171' },
    { icon: Home, name: 'Architecture', color: '#a78bfa' },
    { icon: Palette, name: 'Design', color: '#fb923c' },
    { icon: Globe, name: 'Real Estate', color: '#34d399' },
    { icon: Factory, name: 'Production', color: '#60a5fa' }
  ];

  const projects = [
    {
      title: 'Yangon Smart Waste Management',
      description: 'IoT sensors for efficient waste collection routes',
      skills: ['IoT', 'Mobile Dev', 'Urban Planning'],
      members: 7,
      stage: 'MVP'
    },
    {
      title: 'Modular Housing for Mandalay',
      description: 'Affordable prefab housing system',
      skills: ['Architecture', 'Construction', 'Finance'],
      members: 12,
      stage: 'Live'
    },
    {
      title: 'Farmer Connect Marketplace',
      description: 'Direct farm-to-consumer platform',
      skills: ['Backend', 'Logistics', 'Business'],
      members: 5,
      stage: 'Idea'
    }
  ];

  const stories = [
    {
      name: 'Thura Aung',
      role: 'Developer × Builder',
      story: 'Started coding at 15. Now building construction tech for rural Myanmar.',
      image: '👨‍💻'
    },
    {
      name: 'Khin Mar',
      role: 'Architect × Educator',
      story: 'Designing schools that survive monsoons. Training the next generation.',
      image: '👩‍🏫'
    },
    {
      name: 'Zaw Win',
      role: 'Entrepreneur × Maker',
      story: 'Failed twice. Third startup is transforming local manufacturing.',
      image: '🛠️'
    }
  ];

  return (
    <div className="app-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Chakra+Petch:wght@600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --jade: #0d9488;
          --jade-dark: #115e59;
          --jade-light: #14b8a6;
          --amber: #f59e0b;
          --amber-light: #fbbf24;
          --bg-primary: #0a0f0d;
          --bg-secondary: #111816;
          --bg-tertiary: #1a2420;
          --text-primary: #f0fdf4;
          --text-secondary: #d1fae5;
          --text-muted: #86efac;
        }

        body {
          font-family: 'IBM Plex Sans', -apple-system, sans-serif;
          background: var(--bg-primary);
          color: var(--text-primary);
          line-height: 1.6;
          overflow-x: hidden;
        }

        .app-container {
          min-height: 100vh;
          position: relative;
        }

        .bg-pattern {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 30%, rgba(13, 148, 136, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(245, 158, 11, 0.1) 0%, transparent 50%),
            linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
          z-index: 0;
        }

        .content {
          position: relative;
          z-index: 1;
        }

        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          padding: 1.5rem 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 100;
          transition: all 0.3s ease;
          background: ${scrolled ? 'rgba(10, 15, 13, 0.9)' : 'transparent'};
          backdrop-filter: ${scrolled ? 'blur(12px)' : 'none'};
          border-bottom: ${scrolled ? '1px solid rgba(13, 148, 136, 0.2)' : 'none'};
        }

        .logo {
          font-family: 'Chakra Petch', sans-serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--jade-light);
          letter-spacing: -0.02em;
          animation: fadeSlideDown 0.6s ease;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          animation: fadeSlideDown 0.6s ease 0.1s both;
        }

        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.2s;
          position: relative;
        }

        .nav-link:hover {
          color: var(--jade-light);
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--jade-light);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--jade) 0%, var(--jade-dark) 100%);
          color: white;
          border: none;
          padding: 0.75rem 1.75rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          font-size: 0.95rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 12px rgba(13, 148, 136, 0.3);
          animation: fadeSlideDown 0.6s ease 0.2s both;
          position: relative;
          overflow: hidden;
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.5s ease;
        }

        .btn-primary:hover::before {
          left: 100%;
        }

        .btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(13, 148, 136, 0.5);
          background: linear-gradient(135deg, var(--jade-light) 0%, var(--jade) 100%);
        }

        .btn-primary:active {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(13, 148, 136, 0.4);
        }

        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 8rem 5% 4rem;
          text-align: center;
        }

        .hero-title-myanmar {
          font-family: 'IBM Plex Sans', sans-serif;
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, var(--jade-light) 0%, var(--amber-light) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.2;
          animation: fadeSlideUp 0.8s ease 0.3s both;
        }

        .hero-subtitle {
          font-family: 'Chakra Petch', sans-serif;
          font-size: clamp(1rem, 2.5vw, 1.4rem);
          color: var(--text-muted);
          margin-bottom: 1rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          animation: fadeSlideUp 0.8s ease 0.4s both;
        }

        .hero-tagline {
          font-size: clamp(1.1rem, 2vw, 1.5rem);
          color: var(--text-secondary);
          margin-bottom: 3rem;
          max-width: 600px;
          animation: fadeSlideUp 0.8s ease 0.5s both;
        }

        .hero-cta {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          justify-content: center;
          animation: fadeSlideUp 0.8s ease 0.6s both;
        }

        .btn-large {
          padding: 1.1rem 2.5rem;
          font-size: 1.1rem;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-secondary {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
          border: 2px solid var(--jade);
          backdrop-filter: blur(10px);
          position: relative;
          overflow: hidden;
        }

        .btn-secondary::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(13, 148, 136, 0.2);
          transform: translate(-50%, -50%);
          transition: width 0.4s ease, height 0.4s ease;
        }

        .btn-secondary:hover::after {
          width: 300px;
          height: 300px;
        }

        .btn-secondary:hover {
          background: rgba(13, 148, 136, 0.1);
          border-color: var(--jade-light);
          transform: translateY(-3px);
        }

        .section {
          padding: 6rem 5%;
          max-width: 1400px;
          margin: 0 auto;
        }

        .section-title {
          font-family: 'Chakra Petch', sans-serif;
          font-size: clamp(2rem, 4vw, 3rem);
          margin-bottom: 3rem;
          text-align: center;
          color: var(--text-primary);
        }

        .why-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .why-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(13, 148, 136, 0.2);
          border-radius: 16px;
          padding: 2.5rem;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(10px);
          opacity: 0;
          transform: translateY(40px);
        }

        .why-card.reveal.active {
          opacity: 1;
          transform: translateY(0);
        }

        .why-card:hover {
          transform: translateY(-10px) scale(1.02);
          border-color: var(--jade);
          box-shadow: 0 16px 48px rgba(13, 148, 136, 0.25);
          background: rgba(13, 148, 136, 0.05);
        }

        .why-card:hover .why-icon {
          transform: scale(1.1) rotate(5deg);
        }

        .why-icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, var(--jade) 0%, var(--jade-dark) 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .why-title {
          font-family: 'Chakra Petch', sans-serif;
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--jade-light);
        }

        .why-text {
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .industries-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .industry-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 2rem 1rem;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          opacity: 0;
          transform: translateY(30px) scale(0.95);
        }

        .industry-card.reveal.active {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .industry-card:hover {
          transform: translateY(-8px) scale(1.05);
          border-color: var(--jade);
          background: rgba(13, 148, 136, 0.08);
          box-shadow: 0 8px 24px rgba(13, 148, 136, 0.2);
        }

        .industry-card:hover .industry-icon {
          transform: scale(1.2) rotate(360deg);
        }

        .industry-icon {
          margin-bottom: 1rem;
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .industry-name {
          font-weight: 600;
          color: var(--text-primary);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .project-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(13, 148, 136, 0.2);
          border-radius: 16px;
          padding: 2rem;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          transform: translateY(40px);
        }

        .project-card.reveal.active {
          opacity: 1;
          transform: translateY(0);
        }

        .project-card:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: var(--jade-light);
          box-shadow: 0 12px 40px rgba(13, 148, 136, 0.2);
          background: rgba(13, 148, 136, 0.05);
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 1rem;
        }

        .project-title {
          font-family: 'Chakra Petch', sans-serif;
          font-size: 1.3rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .project-stage {
          padding: 0.3rem 0.8rem;
          border-radius: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          background: rgba(245, 158, 11, 0.2);
          color: var(--amber-light);
          border: 1px solid var(--amber);
        }

        .project-desc {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .project-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .skill-tag {
          padding: 0.4rem 0.9rem;
          background: rgba(13, 148, 136, 0.15);
          color: var(--jade-light);
          border-radius: 6px;
          font-size: 0.85rem;
          border: 1px solid rgba(13, 148, 136, 0.3);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }

        .skill-tag:hover {
          background: rgba(13, 148, 136, 0.3);
          transform: translateY(-2px);
          border-color: var(--jade-light);
        }

        .project-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .project-members {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .btn-join {
          padding: 0.6rem 1.5rem;
          background: linear-gradient(135deg, var(--jade) 0%, var(--jade-dark) 100%);
          border: none;
          border-radius: 8px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .btn-join::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: width 0.4s ease, height 0.4s ease;
        }

        .btn-join:hover::before {
          width: 200px;
          height: 200px;
        }

        .btn-join:hover {
          transform: translateX(5px);
          box-shadow: 0 4px 16px rgba(13, 148, 136, 0.4);
        }

        .stories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .story-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 2rem;
          text-align: center;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          transform: translateY(40px) scale(0.95);
        }

        .story-card.reveal.active {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .story-card:hover {
          transform: translateY(-8px) scale(1.03);
          border-color: var(--amber);
          box-shadow: 0 12px 40px rgba(245, 158, 11, 0.2);
          background: rgba(245, 158, 11, 0.05);
        }

        .story-card:hover .story-avatar {
          transform: scale(1.2);
        }

        .story-avatar {
          font-size: 4rem;
          margin-bottom: 1rem;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .story-name {
          font-family: 'Chakra Petch', sans-serif;
          font-size: 1.3rem;
          color: var(--text-primary);
          margin-bottom: 0.3rem;
        }

        .story-role {
          color: var(--amber-light);
          font-size: 0.9rem;
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .story-text {
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .final-cta {
          text-align: center;
          padding: 6rem 5% 4rem;
          background: linear-gradient(180deg, transparent 0%, rgba(13, 148, 136, 0.05) 100%);
        }

        .final-quote {
          font-family: 'Chakra Petch', sans-serif;
          font-size: clamp(1.5rem, 3vw, 2.5rem);
          color: var(--text-primary);
          margin-bottom: 2rem;
          font-weight: 600;
          line-height: 1.3;
        }

        .stats {
          display: flex;
          justify-content: center;
          gap: 4rem;
          margin: 4rem 0;
          flex-wrap: wrap;
        }

        .stat {
          text-align: center;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .stat.reveal.active {
          opacity: 1;
          transform: translateY(0);
        }

        .stat:hover .stat-number {
          transform: scale(1.15);
          color: var(--amber-light);
        }

        .stat-number {
          font-family: 'Chakra Petch', sans-serif;
          font-size: 3rem;
          color: var(--jade-light);
          font-weight: 700;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .stat-label {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-top: 0.5rem;
        }

        .footer {
          padding: 3rem 5%;
          border-top: 1px solid rgba(13, 148, 136, 0.2);
          text-align: center;
          color: var(--text-muted);
        }

        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeSlideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .reveal {
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .section-title {
          opacity: 0;
          transform: translateY(30px);
        }

        .section-title.reveal.active {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          
          .hero-cta {
            flex-direction: column;
            width: 100%;
          }

          .btn-large {
            width: 100%;
            justify-content: center;
          }

          .stats {
            gap: 2rem;
          }
        }
      `}</style>

      <div className="bg-pattern" />
      
      <div className="content">
        <nav className="nav">
          <div className="logo">MYANX</div>
          <div className="nav-links">
            <a href="#communities" className="nav-link">Communities</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#stories" className="nav-link">Stories</a>
            <a href="#learn" className="nav-link">Learn</a>
          </div>
          <button className="btn-primary">Join Now</button>
        </nav>

        <section className="hero">
          <h1 className="hero-title-myanmar">
            မြန်မာ လူငယ်တွေ အတူတကွ တည်ဆောက်ကြမယ်
          </h1>
          <p className="hero-subtitle">
            Tech • Business • Construction • Architecture • Design • Real Estate • Production
          </p>
          <p className="hero-tagline">
            Learn. Build. Grow. Together.
          </p>
          <div className="hero-cta">
            <button className="btn-primary btn-large">
              Join the Community
              <ArrowRight size={20} />
            </button>
            <button className="btn-primary btn-secondary btn-large">
              Start Building
              <Hammer size={20} />
            </button>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title reveal">Why MYANX?</h2>
          <div className="why-cards">
            <div className="why-card reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="why-icon">
                <Users size={28} color="white" />
              </div>
              <h3 className="why-title">Connect Across Industries</h3>
              <p className="why-text">
                Architects meet developers. Builders meet planners. Break silos. Create unexpected collaborations.
              </p>
            </div>
            <div className="why-card reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="why-icon">
                <Hammer size={28} color="white" />
              </div>
              <h3 className="why-title">Build Real Projects</h3>
              <p className="why-text">
                Not talk. Not theory. Real collaboration on projects that matter to Myanmar's future.
              </p>
            </div>
            <div className="why-card reveal" style={{ transitionDelay: '0.3s' }}>
              <div className="why-icon">
                <TrendingUp size={28} color="white" />
              </div>
              <h3 className="why-title">Grow Myanmar Talent</h3>
              <p className="why-text">
                Built for Myanmar. By Myanmar builders. Level up together and inspire the next generation.
              </p>
            </div>
          </div>

          <h2 className="section-title reveal">Our Communities</h2>
          <div className="industries-grid">
            {industries.map((industry, i) => (
              <div key={i} className="industry-card reveal" style={{ transitionDelay: `${i * 0.05}s` }}>
                <div className="industry-icon">
                  <industry.icon size={32} color={industry.color} />
                </div>
                <div className="industry-name">{industry.name}</div>
              </div>
            ))}
          </div>

          <h2 className="section-title reveal" id="projects">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, i) => (
              <div key={i} className="project-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="project-header">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                  </div>
                  <span className="project-stage">{project.stage}</span>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-skills">
                  {project.skills.map((skill, j) => (
                    <span key={j} className="skill-tag">{skill}</span>
                  ))}
                </div>
                <div className="project-footer">
                  <div className="project-members">
                    <Users size={16} />
                    {project.members} members
                  </div>
                  <button className="btn-join">Join →</button>
                </div>
              </div>
            ))}
          </div>

          <h2 className="section-title reveal" id="stories">Builder Stories</h2>
          <div className="stories-grid">
            {stories.map((story, i) => (
              <div key={i} className="story-card reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="story-avatar">{story.image}</div>
                <h3 className="story-name">{story.name}</h3>
                <p className="story-role">{story.role}</p>
                <p className="story-text">{story.story}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <h2 className="final-quote">
            "You don't need permission to build the future."
          </h2>
          
          <div className="stats">
            <div className="stat reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="stat-number">1,247</div>
              <div className="stat-label">Active Builders</div>
            </div>
            <div className="stat reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="stat-number">89</div>
              <div className="stat-label">Projects Created</div>
            </div>
            <div className="stat reveal" style={{ transitionDelay: '0.3s' }}>
              <div className="stat-number">7</div>
              <div className="stat-label">Industries Connected</div>
            </div>
          </div>

          <button className="btn-primary btn-large">
            Start Building Today
            <ArrowRight size={20} />
          </button>
        </section>

        <footer className="footer">
          <p>© 2026 MYANX — Built by Myanmar builders, for Myanmar builders</p>
        </footer>
      </div>
    </div>
  );
};

export default MyanxLanding;
