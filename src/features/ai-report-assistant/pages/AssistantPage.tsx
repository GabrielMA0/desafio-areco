import { useState } from 'react'
import { AutoAwesomeIcon, PendingActionsIcon } from '@/components/Icons'
import { Breadcrumb, Header, Sidebar } from '@/components'
import { useAssistant } from '@/features/ai-report-assistant/hooks/useAssistant'
import { ApproveDialog } from '@/features/ai-report-assistant/components/ApproveDialog'
import { AssistantStatus } from '@/features/ai-report-assistant/components/AssistantStatus'
import { PreviewTable } from '@/features/ai-report-assistant/components/PreviewTable'
import { PromptForm } from '@/features/ai-report-assistant/components/PromptForm'
import { ReportConfiguration } from '@/features/ai-report-assistant/components/ReportConfiguration'

export function AssistantPage() {
  const { prompt, setPrompt, state, setState, reportName, setReportName, generateReport } = useAssistant()
  const [isApprovalOpen, setIsApprovalOpen] = useState(false)

  function saveReport() {
    setIsApprovalOpen(false)
    setState('saved')
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <Header />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="flex min-w-0 flex-1 flex-col gap-4 p-4 md:gap-5 md:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumb items={[
              { label: 'Núcleo do Sistema', href: '#' },
              { label: 'Relatórios Avançados', href: '/' },
              { label: 'Criar relatório com IA' },
            ]} />
          </div>

          <header className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-slate-200 bg-white px-4 py-4 md:px-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded border border-blue-200 bg-blue-50 text-blue-700">
                <AutoAwesomeIcon className="text-2xl" />
              </span>
              <div>
                <h1 className="text-xl font-semibold text-blue-800">Assistente de Relatórios com IA</h1>
                <p className="text-xs text-slate-600">Módulos liberados para <strong>Ana Paula</strong>:  Gestão Comercial, Pedidos de Venda e Faturamento.</p>
              </div>
            </div>
            <span role="status" className="inline-flex items-center gap-2 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-900">
              <PendingActionsIcon className="text-base" />Revisão humana obrigatória antes de salvar
            </span>
          </header>

          <PromptForm prompt={prompt} onPromptChange={setPrompt} onGenerate={generateReport} />
          <AssistantStatus state={state} onBackToReports={() => { window.location.href = '/' }} />

          {state === 'success' && (
            <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-12">
              <div className="xl:col-span-5">
                <ReportConfiguration />
              </div>
              <div className="xl:col-span-7">
                <PreviewTable onApprove={() => setIsApprovalOpen(true)} />
              </div>
            </div>
          )}
        </main>
      </div>
      {isApprovalOpen && (
        <ApproveDialog
          reportName={reportName}
          onNameChange={setReportName}
          onClose={() => setIsApprovalOpen(false)}
          onConfirm={saveReport}
        />
      )}
    </div>
  )
}
