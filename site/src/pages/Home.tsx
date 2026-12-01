// src/pages/Home.tsx

import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import SkillBadge from "../components/SkillBadge";
import { projects } from "../data/projects";
import { resumeData } from "../data/resume";

type Props = {
    language: "pt" | "en";
};

export default function Home({ language }: Props) {
    const en = language === "en";

    return (
        <>
            <section className="hero">
                <div className="eyebrow">
                    <span className="availability-dot" />
                    {en ? "SOFTWARE DEVELOPER" : "DESENVOLVEDOR DE SOFTWARE"}
                </div>

                <h1>
                    {en ? "Building digital solutions for real problems." : "Transformando problemas reais em soluções digitais."}
                </h1>

                <p className="hero-description">
                    {en
                        ? "I'm a software developer focused on mobile applications, integrations and automation."
                        : "Sou desenvolvedor de software com foco em aplicativos mobile, integrações e automações."}
                </p>

                <div className="hero-actions">
                    <Link to="/#projects" className="button button-primary">
                        {en ? "Explore projects" : "Explorar projetos"} ↓
                    </Link>
                    <Link to="/#contact" className="button button-secondary">
                        {en ? "Get in touch" : "Entrar em contato"} ↗
                    </Link>
                </div>

                <div className="hero-tech">
                    <SkillBadge name="React Native" />
                    <SkillBadge name="TypeScript" />
                    <SkillBadge name="Python" />
                    <SkillBadge name="REST APIs" />
                </div>
            </section>

            <section id="projects" className="section">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">{en ? "SELECTED WORK" : "TRABALHOS SELECIONADOS"}</span>
                        <h2>{en ? "Featured projects" : "Projetos em destaque"}</h2>
                    </div>
                </div>

                <div className="project-grid">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} language={language} index={index} total={projects.length} />
                    ))}
                </div>
            </section>

            <section id="skills" className="section">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">{en ? "TECH STACK" : "STACK TECNOLÓGICA"}</span>
                        <h2>{en ? "Skills & technologies" : "Habilidades e tecnologias"}</h2>
                    </div>
                </div>

                <div className="skills-grid">
                    {resumeData[language].skills.map((group) => (
                        <div key={group.category} className="skill-group">
                            <h3 className="skill-group-title">{group.category}</h3>
                            <div className="skill-items">
                                {group.items.map((skill) => (
                                    <SkillBadge key={skill} name={skill} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section id="about" className="section about-section">
                <span className="eyebrow">{en ? "ABOUT ME" : "SOBRE MIM"}</span>
                <h2>{en ? "Software development with a practical mindset." : "Desenvolvimento de software com foco em soluções práticas."}</h2>
                <p>
                    {en
                        ? "Computer Engineering graduate from UFRN, with experience developing mobile applications, maintaining production software and building integrations and automations."
                        : "Graduado em Engenharia da Computação pela UFRN, com experiência no desenvolvimento de aplicativos mobile, manutenção de software em produção e criação de integrações e automações."}
                </p>
                <Link className="text-link" to="/resume">
                    {en ? "View resume" : "Ver currículo e resume"} →
                </Link>
            </section>

            <section id="contact" className="contact-section">
                <span className="eyebrow">{en ? "CONTACT" : "CONTATO"}</span>
                <h2>{en ? "Let's build something useful." : "Vamos construir algo útil."}</h2>
                <p>{en ? "Find me on GitHub and LinkedIn." : "Encontre meus projetos e minha trajetória profissional."}</p>
                <div className="contact-links">
                    <a href="https://github.com/arthurfelipercosta" target="_blank" rel="noreferrer">GitHub ↗</a>
                    <a href="https://www.linkedin.com/in/arthurfrc/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                </div>
            </section>
        </>
    );
}