import { useMemo, useState } from 'react'
import { initialReports } from '@/features/reports/data/reports'
import type { Report } from '@/features/reports/types'

export function useReports() {
  const [reports, setReports] = useState(initialReports)
  const [query, setQuery] = useState('')

  const filteredReports = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR')
    if (!normalizedQuery) return reports

    return reports.filter((report) =>
      [report.id, report.name, report.description, report.author]
        .join(' ')
        .toLocaleLowerCase('pt-BR')
        .includes(normalizedQuery),
    )
  }, [query, reports])

  function addReport(name: string, description: string) {
    const report: Report = {
      id: `REL-${String(Date.now()).slice(-4)}`,
      name,
      description,
      author: 'Ana Paula',
      updatedAt: new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short',
      }).format(new Date()),
    }
    setReports((currentReports) => [report, ...currentReports])
  }

  return { reports: filteredReports, query, setQuery, addReport }
}
