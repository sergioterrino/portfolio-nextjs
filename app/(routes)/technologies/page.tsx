import AvatarPortfolio from "@/components/avatar-portfolio";
import Container from "@/components/container";
import SliderTechnologies from "@/components/slider-technologies";
import { dataFrameworks, dataLanguages, dataTools } from "@/data";

const TechnologiesPage = () => {
  return (
    <Container>
      <div className="mb-10 md:mt-10">
        <p className="mb-3 text-sm font-semibold tracking-[0.25em] uppercase text-secondary">
          Tecnologías y herramientas
        </p>
        <h1 className="text-3xl leading-tight text-center md:text-left md:text-5xl">
          Mi <span className="font-bold text-secondary">stack tecnológico</span>
        </h1>
        <p className="max-w-2xl mt-4 text-base leading-relaxed text-center text-slate-300 md:text-left md:text-lg">
          Especializado en backend, ingeniería de datos y plataformas cloud,
          con experiencia en desarrollo web y ecosistemas corporativos.
        </p>
      </div>

      <div className="space-y-12">
        <section className="tech-section">
          <SliderTechnologies
            title="Lenguajes y cloud"
            eyebrow="Core"
            data={[...dataLanguages.slice(0, 7)]}
          />
        </section>
        <section className="tech-section">
          <SliderTechnologies
            title="Frameworks y plataformas"
            eyebrow="Arquitectura"
            data={dataFrameworks}
          />
        </section>
        <section className="tech-section">
          <SliderTechnologies
            title="Herramientas y bases de datos"
            eyebrow="Producto"
            data={dataTools}
          />
        </section>
      </div>
    </Container>
  );
}

export default TechnologiesPage;