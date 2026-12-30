import type { Metadata } from 'next'
import ProjectDirectory from '@/components/ProjectDirectory'
import { projects } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Proof checkers, compression patches, browser-only scientific tools, games, and odd experiments by Sean Yang.',
}

export default function ProjectsPage() {
  return (
    <div>
      <header className="reveal reveal-1">
        <h1 className="page-heading">Projects</h1>
        <p className="page-lead">
          Things I have built or contributed to — from zero-dependency Lean 4 proof
          checkers and zstd patches to client-side genomics tools, Western Zhou
          chronology, strategy sims, and odd weekend hacks.
        </p>
      </header>

      <section className="reveal reveal-2" aria-label="Project directory">
        <ProjectDirectory items={projects} />
      </section>
    </div>
  )
}
