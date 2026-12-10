import { useMemo, useState } from 'react'
import { projectFilters, projects } from '../../data/projects'
import { site } from '../../data/site'
import ContentNote from '../ui/ContentNote'
import ProjectCard from '../ui/ProjectCard'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            index="04"
            label="Selected work"
            id="projects-title"
            title={
              <>
                Websites built to <em className="serif">look good</em> and work hard.
              </>
            }
            description="A mix of website development, e-commerce and digital marketing concepts. Each preview shows how I approach structure, visual rhythm and the path to action."
          />
        </Reveal>

        {site.showContentNotices ? (
          <Reveal delay={60}>
            <ContentNote>
              These are concept previews, not client case studies. Replace the project details,
              screenshots and links in <code>src/data/projects.js</code> with real work before
              publishing.
            </ContentNote>
          </Reveal>
        ) : null}

        <Reveal className="projects__toolbar" delay={100}>
          <div className="project-filters" role="group" aria-label="Filter projects by category">
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`project-filter${activeFilter === filter ? ' is-active' : ''}`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className="projects__count" aria-live="polite">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </Reveal>

        <div className="projects__grid" key={activeFilter}>
          {filteredProjects.map((project, index) => (
            <div
              className="projects__item"
              key={project.id}
              style={{ '--item-index': index }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        <Reveal className="projects__footer" delay={100}>
          <p>
            More case studies can be added as live projects are completed and approved for
            sharing.
          </p>
          <a href="#contact" className="text-link">
            Talk about your project
            <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
