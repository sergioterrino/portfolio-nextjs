"use client"

import { useEffect, useState } from "react";

const SliderTechnologies = ({ data, title, eyebrow }: { data: any[]; title: string; eyebrow: string }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const resolveImagePath = (path: string) => {
    if (!isClient) return path;
    if (window.location.hostname.includes('github.io')) {
      return `/portfolio-nextjs${path.replace('/portfolio-nextjs', '')}`;
    }
    return path.replace('/portfolio-nextjs', '');
  };

  return (
    <>
      <style>{`
        .skill-card {
          position: relative;
          min-height: 160px;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.035));
          border: 1px solid rgba(255, 255, 255, 0.11);
          border-radius: 18px;
          padding: 20px;
          transition: all 0.25s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          overflow: hidden;
          backdrop-filter: blur(10px);
          box-shadow: 0 18px 50px rgba(7, 5, 24, 0.18);
        }

        .skill-card:hover {
          transform: translateY(-6px);
          background: linear-gradient(145deg, rgba(245, 116, 28, 0.16), rgba(255, 255, 255, 0.055));
          border-color: rgba(245, 116, 28, 0.45);
          box-shadow: 0 22px 60px rgba(7, 5, 24, 0.28);
        }

        .skill-image {
          transition: all 0.25s ease;
          filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.24));
        }

        .skill-card:hover .skill-image {
          transform: scale(1.08);
        }

        .skill-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.82);
          text-align: center;
          transition: all 0.25s ease;
        }

        .skill-card:hover .skill-title {
          color: #fff;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 16px;
          width: 100%;
          max-width: 1200px;
        }

        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
          }

          .skill-card {
            padding: 16px;
          }
        }
      `}</style>

      <div className="w-full">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-bold tracking-[0.22em] uppercase text-secondary">{eyebrow}</p>
            <h2 className="text-xl font-bold md:text-2xl">{title}</h2>
          </div>
        </div>
        <div className="skills-grid">
          {data.map((item, index) => (
            <div key={index} className="skill-card">
              <img 
                src={resolveImagePath(item.src)} 
                alt={item.title} 
                width={80}
                height={80}
                className="skill-image w-16 h-16 object-contain"
              />
              <span className="skill-title">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default SliderTechnologies;