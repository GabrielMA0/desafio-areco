import { AutoAwesomeIcon } from '@/components/Icons'
import { Button } from '@/components'
import { suggestions } from '../data/assistant'

type PromptFormProps = {
  prompt: string
  onPromptChange: (prompt: string) => void
  onGenerate: () => void
}

export function PromptForm({ prompt, onPromptChange, onGenerate }: PromptFormProps) {
  return (
    <section aria-labelledby="prompt-title" className="flex flex-col gap-4 rounded-md border border-slate-200 bg-white p-4 md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="prompt-title" className="text-base font-semibold text-slate-900">1. O que você deseja analisar?</h2>
      </div>
      <label className="sr-only" htmlFor="report-prompt">Descreva o relatório que deseja gerar</label>
      <textarea
        id="report-prompt"
        rows={3}
        value={prompt}
        onChange={(event) => onPromptChange(event.target.value)}
        placeholder="Ex.: Quero visualizar todos os pedidos de venda dos últimos 30 dias, agrupados por cliente..."
        className="w-full resize-y rounded border border-slate-300 bg-slate-50 px-3 py-2 text-sm leading-5 placeholder:text-slate-500 focus:bg-white"
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold text-slate-500">Sugestões:</span>
          {suggestions.map((suggestion) => (
            <Button
              key={suggestion.label}
              variant="suggestion"
              onClick={() => onPromptChange(suggestion.prompt)}
            >
              {suggestion.label}
            </Button>
          ))}
        </div>
        <Button variant="primary" onClick={onGenerate} className="shrink-0">
          <AutoAwesomeIcon className="text-lg" />Gerar relatório
        </Button>
      </div>
    </section>
  )
}
