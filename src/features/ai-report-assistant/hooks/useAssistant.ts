import { useState } from 'react'
import type { AssistantState } from '@/features/ai-report-assistant/types'

export function useAssistant() {
  const [prompt, setPrompt] = useState("")
  const [state, setState] = useState<AssistantState>('initial')
  const [reportName, setReportName] = useState('Pedidos de Venda por Cliente — Últimos 30 dias')

  function generateReport() {
    const normalized = prompt.trim().toLocaleLowerCase('pt-BR')
    if (normalized.length < 10) {
      setState('uninterpretable')
      return
    }
    if (['folha', 'salário', 'controladoria restrita'].some((term) => normalized.includes(term))) {
      setState('forbidden')
      return
    }
    setState('loading')
    window.setTimeout(() => setState('success'), 650)
  }

  return {
    prompt,
    setPrompt,
    state,
    setState,
    reportName,
    setReportName,
    generateReport,
  }
}
