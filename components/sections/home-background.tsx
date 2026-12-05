import type { ReactNode } from 'react'

export function HomeBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate">
      {/* Fond décoratif : reste en place pendant le défilement, derrière tout le contenu */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="sticky top-0 h-lvh overflow-hidden">
          <div className="absolute -inset-10 bg-[url('/images/hero-bg.svg')] bg-cover bg-center blur-md" />
          <div className="absolute inset-0 bg-white/50" />
        </div>
      </div>
      {children}
    </div>
  )
}