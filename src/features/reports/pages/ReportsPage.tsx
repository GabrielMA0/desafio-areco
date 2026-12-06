import { useState} from 'react'
import { AddIcon, AutoAwesomeIcon, CloseIcon, SearchIcon } from '@/components/Icons'
import { Breadcrumb, Button, Header, Input, Sidebar } from '@/components'
import { useReports } from '@/features/reports/hooks/useReports'
import type { Report } from '@/features/reports/types'
import { ReportTable } from '@/features/reports/components/ReportTable'

export function ReportsPage() {
  const { reports, query, setQuery } = useReports()
  const [notice, setNotice] = useState('')

  function handleAction(action: 'executar' | 'editar', report: Report) {
    setNotice(action === 'executar'
      ? `O relatório “${report.name}” está pronto para execução.`
      : `Edição do relatório “${report.name}” selecionada.`)
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <Header />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="flex min-w-0 flex-1 flex-col gap-5 p-4 md:p-5">
          <Breadcrumb items={[
            { label: 'Núcleo do Sistema', href: '#' },
            { label: 'Relatórios Avançados' },
          ]} />

          <section className="flex flex-col gap-4 rounded-md border border-slate-200 bg-white p-4 md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-semibold tracking-tight text-blue-800">Relatórios Avançados</h1>
                <p className="mt-1 max-w-3xl text-sm text-slate-600">
                  Gerencie relatórios personalizados do ERP ou crie novas consultas em linguagem natural com o Assistente de IA.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button>
                  <AddIcon className="text-lg text-slate-500" />Novo relatório
                </Button>
                <a href="/assistente-ia" className="inline-flex items-center gap-2 rounded bg-blue-700 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                  <AutoAwesomeIcon className="text-lg" />Criar relatório com IA
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center">
              <label className="relative block w-full max-w-xl">
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-slate-500" />
                <Input
                  type="search"
                  aria-label="Pesquisar relatórios"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Pesquisar por código, nome do relatório, descrição ou autor..."
                />
              </label>
              <p role="status" className="flex items-center gap-2 whitespace-nowrap text-xs text-slate-500">
                Exibindo <span className="rounded-full bg-slate-100 px-2.5 py-1 font-bold tabular-nums text-slate-800">{reports.length}</span> relatórios autorizados
              </p>
            </div>
          </section>

          {notice && (
            <div role="status" className="flex items-center justify-between rounded border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
              {notice}
              <Button variant="icon" aria-label="Fechar aviso" onClick={() => setNotice('')}>
                <CloseIcon className="text-base" />
              </Button>
            </div>
          )}

          <ReportTable reports={reports} onAction={handleAction} />
        </main>
      </div>
    </div>
  )
}
