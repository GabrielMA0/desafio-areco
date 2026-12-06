import { Fragment } from 'react'
import { ChevronRightIcon } from '@/components/Icons'

type BreadcrumbItem = {
  label: string
  href?: string
}

type BreadcrumbProps = {
  items: readonly BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-xs">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1

          return (
            <Fragment key={`${item.label}-${index}`}>
              <li
                aria-current={isCurrent ? 'page' : undefined}
                className={isCurrent ? 'font-semibold text-blue-700' : undefined}
              >
                {isCurrent || !item.href
                  ? item.label
                  : <a href={item.href} className="text-slate-500 hover:text-blue-700 hover:underline">{item.label}</a>}
              </li>
              {!isCurrent && (
                <li aria-hidden="true">
                  <ChevronRightIcon className="text-sm text-slate-400" />
                </li>
              )}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
