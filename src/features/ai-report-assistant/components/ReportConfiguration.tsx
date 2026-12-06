import { useState } from 'react'
import { Dropdown, Input } from '@/components'

const fields = ['Cliente', 'Número do pedido', 'Data do pedido', 'Valor total']

export function ReportConfiguration() {
  const [selectedFields, setSelectedFields] = useState(fields)
  const toggleField = (field: string) => {
    setSelectedFields((current) =>
      current.includes(field) ? current.filter((item) => item !== field) : [...current, field],
    )
  }

  return (
    <section aria-labelledby="configuration-title" className="flex flex-col gap-4 rounded-md border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <h2 id="configuration-title" className="font-semibold">2. Interpretação da IA</h2>
      </div>
      <p role="note" className="rounded border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600">
        A IA entendeu que você quer consultar dados de faturamento. Conectou sua busca à tabela de Pedidos de Venda. Você pode ajustar os filtros abaixo antes de continuar.
      </p>

      <Dropdown
        label="Fonte de dados"
        options={[
          'Pedidos de Venda (Gestão Comercial)',
          'Notas Fiscais de Saída (Faturamento)',
          'Orçamentos Comerciais',
        ]}
      />

      <fieldset className="rounded border border-slate-200 bg-slate-50 p-3">
        <legend className="px-1 text-xs font-bold text-slate-600">Colunas selecionadas</legend>
        <div className="grid grid-cols-2 gap-2">
          {fields.map((field) => (
            <label key={field} className="flex items-center gap-2 text-xs text-slate-700">
              <Input type="checkbox" checked={selectedFields.includes(field)} onChange={() => toggleField(field)} />
              {field}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Dropdown density="compact" label="Data do pedido" options={['Últimos 30 dias', 'Últimos 60 dias', 'Últimos 90 dias', 'Mês atual']} />
        <Dropdown density="compact" label="Situação" options={['Todos', 'Faturados', 'Em aberto']} />
        <Dropdown density="compact" label="Agrupamento" options={['Cliente', 'Vendedor', 'Empresa / Filial']} />
      </div>
    </section>
  )
}
