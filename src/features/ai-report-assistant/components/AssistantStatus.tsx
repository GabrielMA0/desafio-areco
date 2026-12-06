import {
  CheckCircleIcon,
  GppMaybeIcon,
  HourglassEmptyIcon,
  ProgressActivityIcon,
  QueryStatsIcon,
  SyncIcon,
  WarningIcon,
} from '@/components/Icons'
import { Button } from '@/components'
import type { AssistantState } from '@/features/ai-report-assistant/types'

type AssistantStatusProps = {
  state: AssistantState
  onBackToReports: () => void
}

export function AssistantStatus({ state, onBackToReports }: AssistantStatusProps) {
  if (state === 'success') return null

  if (state === 'initial') {
    return (
      <section className="rounded-md border border-slate-200 bg-white p-8 text-center">
        <QueryStatsIcon className="text-4xl text-blue-700" />
        <h2 className="mt-2 text-base font-semibold">Descreva o relatório acima para iniciar</h2>
        <p className="mx-auto mt-1 max-w-xl text-sm text-slate-600">
          A IA irá identificar fontes de dados autorizadas, sugerir colunas, filtros e agrupamentos editáveis e exibir uma prévia antes de qualquer gravação.
        </p>
      </section>
    )
  }

  if (state === 'loading') {
    return (
      <section role="status" className="rounded-md border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <ProgressActivityIcon className="animate-spin text-2xl text-blue-700" />
          <div>
            <h2 className="font-semibold text-blue-800">Interpretando solicitação e validando permissões...</h2>
            <p className="text-xs text-slate-500">Nenhuma alteração foi gravada no banco de dados.</p>
          </div>
        </div>
        <div className="mt-4 grid gap-2 border-t border-slate-200 pt-3 text-xs text-emerald-700 sm:grid-cols-3">
          <span className="flex items-center gap-1"><CheckCircleIcon className="text-base" />Permissões verificadas</span>
          <span className="flex items-center gap-1 text-blue-700"><SyncIcon className="text-base" />Mapeando colunas e filtros</span>
          <span className="flex items-center gap-1 text-slate-500"><HourglassEmptyIcon className="text-base" />Gerando prévia</span>
        </div>
      </section>
    )
  }

  if (state === 'uninterpretable') {
    return (
      <div role="alert" className="flex items-start gap-3 rounded-md border border-amber-300 bg-amber-50 px-4 py-4 text-amber-950">
        <WarningIcon className="shrink-0 text-2xl" />
        <div>
          <h2 className="font-semibold">Não foi possível interpretar a solicitação com segurança</h2>
          <p className="mt-1 text-sm">O pedido está genérico ou ambíguo. Especifique o módulo, o período e os campos esperados, ou escolha uma sugestão acima.</p>
        </div>
      </div>
    )
  }

  if (state === 'forbidden') {
    return (
      <div role="alert" className="flex items-start gap-3 rounded-md border border-red-300 bg-red-50 px-4 py-4 text-red-900">
        <GppMaybeIcon className="shrink-0 text-2xl" />
        <div>
          <h2 className="font-semibold">Fonte de dados indisponível por falta de permissão</h2>
          <p className="mt-1 text-sm">A solicitação referencia dados confidenciais fora dos módulos autorizados. A consulta não foi executada.</p>
        </div>
      </div>
    )
  }

  return (
    <div role="status" className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-emerald-300 bg-emerald-50 px-4 py-4 text-emerald-900">
      <div className="flex items-start gap-3">
        <CheckCircleIcon className="shrink-0 text-2xl" />
        <div>
          <h2 className="font-semibold">Relatório aprovado e salvo com sucesso (REL-0148)</h2>
          <p className="mt-1 text-sm">Registro de auditoria #AUD-2026-8841 gravado para Ana Paula · Origem: Assistente de IA com revisão humana.</p>
        </div>
      </div>
      <Button variant="success" onClick={onBackToReports}>
        Voltar para Relatórios Avançados
      </Button>
    </div>
  )
}
