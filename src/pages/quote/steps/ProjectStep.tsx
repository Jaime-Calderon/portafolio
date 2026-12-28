import { useState } from 'react'
import type { QuoteDomain, QuoteFocus, QuoteWish } from '../../../content/index.ts'
import { useMediaQuery } from '../../../hooks/useMediaQuery.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { FieldError, OptionCard, TextField } from '../form-fields.tsx'
import { MonthlyNotice } from '../MonthlyNotice.tsx'
import {
  focusOrder,
  isFocusAvailable,
  platformOrder,
  toggleExtra,
  toggleFocus,
  togglePlatform,
  toggleUser,
  userOrder,
  wishLimits,
  type Change,
  type Selection,
} from '../quote-model.ts'
import { FunctionGroup } from './FunctionGroup.tsx'
import { ProjectColumn } from './ProjectColumn.tsx'
import { WishBox } from './WishBox.tsx'

const domainOrder: readonly QuoteDomain[] = ['basic', 'own']

type ColumnId = 'platform' | 'focus' | 'functions'

interface ProjectStepProps {
  /** Prefijo de los ids: el formulario manda el foco a `${id}-platform`, `-focus` u `-other`. */
  id: string
  selection: Selection
  hasMonthly: boolean
  errors: { platform?: string; focus?: string; other?: string }
  /** Función que se está escribiendo; al avanzar de paso también se agrega. */
  draft: QuoteWish
  onDraft: (draft: QuoteWish) => void
  onChange: (change: Change) => void
}

/** El proyecto: quién la usa, las tres columnas y la función que falte. */
export function ProjectStep({ id, selection, hasMonthly, errors, draft, onDraft, onChange }: ProjectStepProps) {
  const t = useContent().quote.project
  const { users, platforms, domain, focuses, functions } = t
  const listNames = (names: string[]) => names.join(', ')
  /** Cambios que no quitan nada más. */
  const set = (next: Selection) => onChange({ selection: next, removed: null })

  // En pantallas angostas las columnas van una sobre otra: se despliegan de una en una.
  const isStacked = !useMediaQuery('(min-width: 64rem)')
  const [openColumn, setOpenColumn] = useState<ColumnId | null>(selection.platforms.length === 0 ? 'platform' : null)
  /** La columna donde falta algo siempre está abierta, para que el aviso se vea. */
  const errorColumn = errors.platform ? 'platform' : errors.focus || errors.other ? 'focus' : null
  const columnProps = (column: ColumnId) => ({
    collapsible: isStacked,
    isOpen: openColumn === column || errorColumn === column,
    onOpen: (isOpen: boolean) => setOpenColumn(isOpen ? column : null),
  })

  // Solo un enfoque desplegado a la vez, para que la columna no crezca sin fin.
  const [openFocus, setOpenFocus] = useState<QuoteFocus | null>(
    selection.focuses.length === 1 ? (selection.focuses[0] ?? null) : null,
  )

  /** Al elegir un enfoque se despliegan sus funciones. */
  const chooseFocus = (focus: QuoteFocus) => {
    const change = toggleFocus(selection, focus)
    onChange(change)
    if (change.selection.focuses.includes(focus)) setOpenFocus(focus)
  }

  // Una columna con algo elegido no se bloquea, aunque se quite lo que la activó.
  const focusLocked = selection.platforms.length === 0 && selection.focuses.length === 0
  const functionsLocked = selection.focuses.length === 0

  return (
    <div className="@container">
      {/* ─── Quién la usa ─── */}
      <fieldset aria-labelledby={`${id}-users-title`} className="min-w-0">
        <h4 id={`${id}-users-title`} className="text-lg font-bold text-ink">
          {users.title}
        </h4>
        <div className="mt-3 grid gap-3 @2xl:grid-cols-3">
          <OptionCard
            type="checkbox"
            name={`${id}-users`}
            label={users.owner.label}
            hint={users.owner.hint}
            checked
            locked
            onToggle={() => {}}
          />
          {userOrder.map((user) => (
            <OptionCard
              key={user}
              type="checkbox"
              name={`${id}-users`}
              label={users.options[user].label}
              hint={users.options[user].hint}
              checked={selection.users.includes(user)}
              onToggle={() => onChange(toggleUser(selection, user))}
            />
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid items-start gap-3 lg:grid-cols-3 lg:gap-5">
        {/* ─── 1. Plataforma ─── */}
        <ProjectColumn
          {...columnProps('platform')}
          number={1}
          title={platforms.title}
          hint={platforms.hint}
          chosen={listNames(selection.platforms.map((platform) => platforms.options[platform]))}
        >
          {platformOrder.map((platform, index) => {
            const checked = selection.platforms.includes(platform)
            return (
              <div key={platform}>
                <OptionCard
                  type="checkbox"
                  id={index === 0 ? `${id}-platform` : undefined}
                  name={`${id}-platform`}
                  label={platforms.options[platform]}
                  checked={checked}
                  onToggle={() => onChange(togglePlatform(selection, platform))}
                  describedBy={errors.platform ? `${id}-platform-error` : undefined}
                />
                {platform === 'web' && checked && (
                  <fieldset
                    aria-label={domain.title}
                    className="mt-2 ml-5 grid min-w-0 gap-2 border-l-2 border-accent/30 pl-3 motion-safe:animate-fade-up"
                  >
                    {domainOrder.map((option) => (
                      <OptionCard
                        key={option}
                        type="radio"
                        name={`${id}-domain`}
                        label={domain.options[option].label}
                        hint={<span className="break-words">{domain.options[option].hint}</span>}
                        checked={selection.domain === option}
                        onToggle={() => set({ ...selection, domain: option })}
                      />
                    ))}
                  </fieldset>
                )}
              </div>
            )
          })}
          <FieldError id={`${id}-platform-error`} message={errors.platform} />
        </ProjectColumn>

        {/* ─── 2. Enfoque ─── */}
        <ProjectColumn
          {...columnProps('focus')}
          number={2}
          title={focuses.title}
          hint={focuses.hint}
          chosen={listNames(selection.focuses.map((focus) => focuses.options[focus]))}
          locked={focusLocked && focuses.locked}
        >
          {focusOrder.map((focus, index) => {
            const available = isFocusAvailable(focus, selection.users)
            const checked = selection.focuses.includes(focus)
            return (
              <div key={focus}>
                <OptionCard
                  type="checkbox"
                  id={index === 0 ? `${id}-focus` : undefined}
                  name={`${id}-focus`}
                  label={focuses.options[focus]}
                  hint={available ? undefined : focuses.needsClients}
                  checked={checked}
                  locked={!available}
                  onToggle={() => chooseFocus(focus)}
                  describedBy={errors.focus ? `${id}-focus-error` : undefined}
                />
                {focus === 'other' && checked && (
                  <div className="mt-3 motion-safe:animate-fade-up">
                    <TextField
                      id={`${id}-other`}
                      label={focuses.other.label}
                      placeholder={focuses.other.placeholder}
                      value={selection.other}
                      maxLength={wishLimits.text}
                      onChange={(other) => set({ ...selection, other })}
                      error={errors.other}
                    />
                  </div>
                )}
              </div>
            )
          })}
          <FieldError id={`${id}-focus-error`} message={errors.focus} />
        </ProjectColumn>

        {/* ─── 3. Funciones ─── */}
        <ProjectColumn
          {...columnProps('functions')}
          number={3}
          title={functions.title}
          hint={functions.hint}
          chosen={selection.extras.length > 0 ? functions.chosen(selection.extras.length) : ''}
          locked={functionsLocked && functions.locked}
        >
          {functionsLocked &&
            [0, 1, 2].map((row) => (
              <span key={row} aria-hidden="true" className="h-11.5 rounded-2xl border border-line bg-surface-muted/40" />
            ))}
          {selection.focuses.map((focus) =>
            focus === 'other' ? (
              <div
                key={focus}
                className="rounded-2xl border border-line px-4 py-3 motion-safe:animate-fade-up"
              >
                <h5 className="text-sm font-bold text-ink">{focuses.options.other}</h5>
                <p className="mt-0.5 text-xs text-muted">{functions.otherNote}</p>
              </div>
            ) : (
              <FunctionGroup
                key={focus}
                id={id}
                focus={focus}
                selection={selection}
                isOpen={openFocus === focus}
                onOpen={(isOpen) => setOpenFocus(isOpen ? focus : null)}
                onToggle={(extra) => set(toggleExtra(selection, extra))}
              />
            ),
          )}
        </ProjectColumn>
      </div>

      <WishBox id={id} selection={selection} draft={draft} onDraft={onDraft} onChange={set} />

      {/* Siempre presente (vacío) para que los lectores de pantalla anuncien el aviso. */}
      <output className="mt-5 block empty:mt-0">{hasMonthly && <MonthlyNotice />}</output>
    </div>
  )
}
