"use client"

import Link from 'next/link';
import { TypeAnimation } from 'react-type-animation';
import { useEffect, useState } from 'react';

const Introduction = () => {
  const [basePath, setBasePath] = useState('');
  
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hostname.includes('github.io')) {
      setBasePath('/portfolio-nextjs');
    }
  }, []);

  return (
    <div className='z-20 w-full bg-darkBg/60'>
      <div className="z-20 grid items-center h-full p-6 py-20 md:py-0 md:grid-cols-2">
        <img src={`${basePath}/images/perfil-clean-circle.png`} alt='Sergio Terrino' width="450" height="450"
          className='mx-auto w-[min(78vw,450px)] pt-4 animate-levitate object-contain' />
        <div className="flex flex-col justify-center max-w-lg">
          <h1 className="mb-5 text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-10">
            Construyo soluciones
            <TypeAnimation
              sequence={[
                'backend escalables', 1400,
                'data-driven', 1400,
                'con Python y Google Cloud', 1600,
                'pensadas para impacto real', 1600
              ]}
              repeat={Infinity}
              wrapper="span"
              className='block font-bold text-4xl text-secondary'
            />
          </h1>
          <p className="mx-auto mb-2 text-xl leading-relaxed md:text-xl md:mx-0 md:mb-8 w-128 text-slate-200">
            Soy <span className='font-bold text-white'>Backend Software Engineer</span> especializado en
            ingeniería de datos con Python y Google Cloud. Desarrollo productos robustos,
            automatizo procesos y conecto tecnología con objetivos de negocio.
          </p>
          <div className="flex item-center justify-center gap-7 md:justify-start md:gap-10 mb-8 sm:mb-0">
            <Link href="/portfolio"
              className='font-bold text-lg text-center p-4 transition-all w-fit border-2 rounded-full hover:shadow-lg 
              hover:shadow-white/50 cursor-pointer'>
              Ver proyectos
            </Link>
            <Link href="https://www.linkedin.com/in/sergioterrino/" target="_blank"
              className='font-bold text-lg text-center text-secondary p-4 transition-all w-fit border-2 border-secondary 
              rounded-full hover:shadow-lg hover:shadow-secondary cursor-pointer'>
              Contacta conmigo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Introduction;