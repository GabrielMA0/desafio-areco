import { DatasetIcon, SaveIcon, VerifiedUserIcon } from '@/components/Icons'
import { Button } from '@/components/Button'

export function Header() {
  return (
    <header className="flex h-10 shrink-0 items-center justify-between border-b border-slate-200 bg-slate-50 px-5">
      <div className="flex items-center gap-8">
        <a href="#" className="flex items-center gap-2 font-semibold text-blue-800" aria-label="Areco Manager">
          <span className="grid size-6 place-items-center rounded bg-blue-700 text-white">
            <DatasetIcon className="text-base" />
          </span>
          <span>Areco Manager</span>
        </a>
        <nav aria-label="Menu principal" className="hidden items-center gap-1 md:flex">
          <Button variant="navigation">Objetos</Button>
          <Button variant="navigation">Ferramentas</Button>
          <Button variant="navigation">Auxílio</Button>
          <Button variant="navigation" className="text-blue-700">
            <SaveIcon className="text-base" /> Salvar Dicionário
          </Button>
        </nav>
      </div>
      <div className="hidden items-center gap-2 rounded px-3 py-1.5 text-xs text-slate-600 sm:flex">
        <VerifiedUserIcon className="text-sm text-blue-700" />
        Ana Paula · Gestão Comercial
      </div>
    </header>
  )
}
