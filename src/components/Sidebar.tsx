import {
  AccountTreeIcon,
  AnalyticsIcon,
  AssessmentIcon,
  DeployedCodeIcon,
  DescriptionIcon,
  DnsIcon,
  FolderOpenIcon,
  GroupIcon,
  InventoryIcon,
  PaymentsIcon,
  PersonIcon,
  PrecisionManufacturingIcon,
  SettingsSuggestIcon,
  StorefrontIcon,
  TableChartIcon,
  TuneIcon,
} from '@/components/Icons'

const icons = {
  account_tree: AccountTreeIcon,
  analytics: AnalyticsIcon,
  assessment: AssessmentIcon,
  deployed_code: DeployedCodeIcon,
  description: DescriptionIcon,
  dns: DnsIcon,
  folder_open: FolderOpenIcon,
  group: GroupIcon,
  inventory_2: InventoryIcon,
  payments: PaymentsIcon,
  person: PersonIcon,
  precision_manufacturing: PrecisionManufacturingIcon,
  settings_suggest: SettingsSuggestIcon,
  storefront: StorefrontIcon,
  table_chart: TableChartIcon,
  tune: TuneIcon,
}

type SidebarIcon = keyof typeof icons

const groups: { title: string; icon: SidebarIcon; items: [SidebarIcon, string][] }[] = [
  {
    title: 'Padrão',
    icon: 'folder_open',
    items: [
      ['group', 'Grupo de Usuários'],
      ['person', 'Usuários'],
      ['dns', 'Sistemas'],
    ],
  },
  {
    title: 'Núcleo do Sistema',
    icon: 'account_tree',
    items: [
      ['analytics', 'Controladoria'],
      ['inventory_2', 'Gestão de Materiais'],
      ['precision_manufacturing', 'Planejamento e Controle de Produção'],
      ['payments', 'Gestão Financeira'],
      ['storefront', 'Gestão Comercial'],
    ],
  },
  {
    title: 'Objetos de Análise',
    icon: 'tune',
    items: [
      ['table_chart', 'Tabelas'],
      ['description', 'Documentos'],
      ['assessment', 'Relatórios Avançados'],
      ['deployed_code', 'Cubos'],
      ['settings_suggest', 'Processos'],
    ],
  },
]

export function Sidebar() {
  return (
    <aside aria-label="Navegação hierárquica do ERP" className="hidden w-64 shrink-0 flex-col gap-7 border-r border-slate-200 bg-slate-50 px-3 py-5 lg:flex">
      {groups.map((group) => {
        const GroupIcon = icons[group.icon]
        return (
          <section key={group.title}>
            <h2 className="mb-2 flex items-center gap-2 px-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              <GroupIcon className="text-base" />{group.title}
            </h2>
            <ul className="ml-2.5 space-y-0.5 border-l border-slate-200 pl-2">
              {group.items.map(([icon, label]) => {
                const ItemIcon = icons[icon]
                const current = label === 'Relatórios Avançados'
                return (
                  <li key={label}>
                    <a
                      href={current ? '/' : '#'}
                      aria-current={current ? 'page' : undefined}
                      className={current ? 'sidebar-link sidebar-link-active' : 'sidebar-link'}
                    >
                      <ItemIcon className="text-base" />
                      <span>{label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </aside>
  )
}
