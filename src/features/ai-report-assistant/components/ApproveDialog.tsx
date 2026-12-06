import { CloseIcon } from '@/components/Icons'
import { Button, Input } from '@/components'

type ApproveDialogProps = {
  reportName: string
  onNameChange: (name: string) => void
  onClose: () => void
  onConfirm: () => void
}

export function ApproveDialog({ reportName, onNameChange, onClose, onConfirm }: ApproveDialogProps) {
  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/40 p-4" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section role="dialog" aria-modal="true" aria-labelledby="approve-title" aria-describedby="approve-description" className="surface-enter w-full max-w-lg overflow-hidden rounded-md border border-slate-200 bg-white text-slate-900 shadow-lg">
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <h2 id="approve-title" className="font-semibold text-blue-800">Confirmar aprovação e gravação do relatório</h2>
            <p id="approve-description" className="mt-1 text-xs text-slate-500">Revise o nome e confirme a inclusão no módulo Relatórios Avançados.</p>
          </div>
          <Button variant="icon" aria-label="Fechar janela" onClick={onClose} className="text-slate-500">
            <CloseIcon className="text-lg" />
          </Button>
        </header>
        <div className="space-y-4 px-5 py-4">
          <label className="flex flex-col gap-1 text-sm font-semibold">
            Nome do relatório
            <Input value={reportName} onChange={(event) => onNameChange(event.target.value)} />
          </label>
          <div className="rounded border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-bold">Registro de auditoria previsto</p>
            <p className="mt-1 text-xs text-slate-600">Usuário: Ana Paula · Módulo: Gestão Comercial · Origem: Assistente de IA aprovado manualmente.</p>
          </div>
        </div>
        <footer className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3">
          <Button onClick={onClose}>Voltar e revisar</Button>
          <Button variant="primary" disabled={!reportName.trim()} onClick={onConfirm}>Confirmar e salvar</Button>
        </footer>
      </section>
    </div>
  )
}
