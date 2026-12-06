import { useState } from 'react'
import {
  ArrowDownwardIcon,
  ArrowUpwardIcon,
  RefreshIcon,
  ShieldIcon,
  UnfoldMoreIcon,
  VerifiedIcon,
} from '@/components/Icons'
import { Button } from '@/components'
import { previewRows } from '@/features/ai-report-assistant/data/assistant'
import type { PreviewRow } from '@/features/ai-report-assistant/types'

type SortKey = keyof PreviewRow
type SortDirection = 'ascending' | 'descending'
type SortState = { key: SortKey; direction: SortDirection }

export function PreviewTable({ onApprove }: { onApprove: () => void }) {
  const [refreshNote, setRefreshNote] = useState('')
  const [sort, setSort] = useState<SortState | null>(null)
  const sortedRows = sort
    ? [...previewRows].sort((first, second) => {
      const result = compareRows(first, second, sort.key)
      return sort.direction === 'ascending' ? result : -result
    })
    : previewRows

  function handleSort(key: SortKey) {
    setSort((current) => ({
      key,
      direction: current?.key === key && current.direction === 'ascending' ? 'descending' : 'ascending',
    }))
  }

  return (
    <section aria-labelledby="preview-title" className="flex flex-col gap-4 rounded-md border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h2 id="preview-title" className="font-semibold">3. Prévia do relatório</h2>
          <p className="text-xs text-slate-500">6 itens exibidos de 48 encontrados</p>
        </div>
        <div className="flex gap-2">
          <Button variant="quiet" onClick={() => setRefreshNote('Prévia atualizada agora.')}>
            <RefreshIcon className="text-base" />Atualizar prévia
          </Button>
        </div>
      </div>
      {refreshNote && <p role="status" className="text-xs text-emerald-700">{refreshNote}</p>}
      <div className="overflow-x-auto rounded border border-slate-200">
        <table className="w-full min-w-140 border-collapse text-left">
          <thead className="border-b border-slate-200 bg-slate-100 text-xs font-bold text-slate-600">
            <tr>
              <SortableHeader label="Nome do cliente" sortKey="customer" sort={sort} onSort={handleSort} />
              <SortableHeader label="Qtd. de pedidos" sortKey="orders" sort={sort} onSort={handleSort} />
              <SortableHeader label="Valor total" sortKey="total" sort={sort} onSort={handleSort} />
              <SortableHeader label="Último pedido" sortKey="lastOrder" sort={sort} onSort={handleSort} />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-xs">
            {sortedRows.map((row) => (
              <tr key={row.customer} className="hover:bg-slate-50">
                <td className="px-3 py-2.5">{row.customer}</td>
                <td className="px-3 py-2.5 text-right tabular-nums">{row.orders}</td>
                <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{row.total}</td>
                <td className="px-3 py-2.5 text-right tabular-nums text-slate-500">{row.lastOrder}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3">
        <p className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldIcon className="text-base" />Nenhuma alteração definitiva é salva sem sua aprovação explícita.
        </p>
        <Button variant="primary" onClick={onApprove}>
          <VerifiedIcon className="text-lg" />Aprovar e salvar relatório
        </Button>
      </div>
    </section>
  )
}

function SortableHeader({
  label,
  sortKey,
  sort,
  onSort,
}: {
  label: string
  sortKey: SortKey
  sort: SortState | null
  onSort: (key: SortKey) => void
}) {
  const isActive = sort?.key === sortKey
  const nextDirection = isActive && sort.direction === 'ascending' ? 'descending' : 'ascending'
  const SortIcon = isActive
    ? sort.direction === 'ascending' ? ArrowDownwardIcon  : ArrowUpwardIcon
    : UnfoldMoreIcon

  return (
    <th scope="col" aria-sort={isActive ? sort.direction : 'none'} className="whitespace-nowrap px-3 py-2">
      <div className={`flex items-center gap-1`}>
        <span>{label}</span>
        <Button
          variant="icon"
          aria-label={`Ordenar por ${label} em ordem ${nextDirection === 'ascending' ? 'crescente' : 'decrescente'}`}
          aria-pressed={isActive}
          onClick={() => onSort(sortKey)}
          className="text-slate-500"
        >
          <SortIcon className="text-sm" />
        </Button>
      </div>
    </th>
  )
}

function compareRows(first: PreviewRow, second: PreviewRow, key: SortKey) {
  switch (key) {
    case 'customer':
      return first.customer.localeCompare(second.customer, 'pt-BR', { sensitivity: 'base' })
    case 'orders':
      return first.orders - second.orders
    case 'total':
      return parseCurrency(first.total) - parseCurrency(second.total)
    case 'lastOrder':
      return parseDate(first.lastOrder) - parseDate(second.lastOrder)
  }
}

function parseCurrency(value: string) {
  return Number(value.replace('R$', '').trim().replace(/\./g, '').replace(',', '.'))
}

function parseDate(value: string) {
  const [day, month, year] = value.split('/').map(Number)
  return new Date(year, month - 1, day).getTime()
}
