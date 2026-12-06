import { AutoAwesomeIcon, EditIcon, PlayArrowIcon } from '@/components/Icons'
import { Button } from '@/components'
import type { Report } from '@/features/reports/types'

type ReportTableProps = {
  reports: Report[]
  onAction: (action: 'executar' | 'editar', report: Report) => void
}

export function ReportTable({ reports, onAction }: ReportTableProps) {
  return (
    <section className="overflow-hidden rounded-md border border-slate-200 bg-white" aria-label="Relatórios disponíveis">
      <div className="overflow-x-auto">
        <table className="w-full min-w-212.5 border-collapse text-left">
          <thead className="border-b border-slate-200 bg-slate-100 text-xs font-bold text-slate-600">
            <tr>
              <th scope="col" className="px-4 py-3">Código</th>
              <th scope="col" className="px-4 py-3">Nome do relatório</th>
              <th scope="col" className="px-4 py-3">Descrição</th>
              <th scope="col" className="px-4 py-3">Criado por</th>
              <th scope="col" className="px-4 py-3">Última atualização</th>
              <th scope="col" className="px-4 py-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {reports.map((report) => (
              <tr key={report.id} className="transition-colors hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-500">{report.id}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-blue-700">{report.name}</span>
                    {report.createdWithAi && (
                      <span role="status" className="inline-flex items-center gap-1 rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800">
                        <AutoAwesomeIcon className="text-sm" />Criado com IA
                      </span>
                    )}
                  </div>
                </td>
                <td className="max-w-sm px-4 py-3 text-xs leading-5 text-slate-600">{report.description}</td>
                <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-700">{report.author}</td>
                <td className="whitespace-nowrap px-4 py-3 text-xs tabular-nums text-slate-500">{report.updatedAt}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <Button variant="icon" aria-label={`Executar relatório ${report.id}`} onClick={() => onAction('executar', report)} className="text-blue-700">
                      <PlayArrowIcon />
                    </Button>
                    <Button variant="icon" aria-label={`Editar relatório ${report.id}`} onClick={() => onAction('editar', report)} className="text-slate-500">
                      <EditIcon />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-sm text-slate-500">
                  Nenhum relatório encontrado para essa pesquisa.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
