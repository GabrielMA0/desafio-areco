import { ReportsPage } from '@/features/reports'
import { AssistantPage } from '@/features/ai-report-assistant'

export default function App() {
  const isAssistantPage = window.location.pathname.startsWith('/assistente-ia')
  return isAssistantPage ? <AssistantPage /> : <ReportsPage />
}
