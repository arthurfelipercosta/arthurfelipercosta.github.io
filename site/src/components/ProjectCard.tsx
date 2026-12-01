// src/components/ProjectCard.tsx

import { Link } from "react-router-dom";
import SkillBadge from "./SkillBadge";

type Project = {
    id: string;
    title: string;
    status: {
        pt: string;
        en: string;
    };
    description: {
        pt: string;
        en: string;
    };
    technologies: string[];
};

type Props = {
    project: Project;
    language: "pt" | "en";
    index?: number;
    total?: number;
};

export default function ProjectCard({ project, language, index, total }: Props) {
    return (
        <Link to={`/projects/${project.id}`} className="project-card">
            <div className="project-card-top">
                {index !== undefined && total !== undefined && (
                    <span className="project-number">{(index + 1).toString().padStart(2, '0')} / {total.toString().padStart(2, '0')}</span>
                )}
                <span className="project-status">{project.status[language]}</span>
                <span className="project-arrow">↗</span>
            </div>

            <h3>{project.title}</h3>
            <p>{project.description[language]}</p>

            <div className="tags">
                {project.technologies.map((technology) => (
                    <SkillBadge key={technology} name={technology} />
                ))}
            </div>

            <span className="project-link">
                {language === "pt" ? "Ver projeto" : "View project"} →
            </span>
        </Link>
    );
}