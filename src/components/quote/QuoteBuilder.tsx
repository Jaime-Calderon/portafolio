import { Check, ChevronDown, Plus, X } from 'lucide-react'
import { useId, useRef, useState, type ReactNode } from 'react'
import { pricing, type PricedFocus, type QuoteDomain, type QuoteFocus, type QuoteWish } from '../../content/index.ts'
import { useMediaQuery } from '../../hooks/useMediaQuery.ts'
import { useContent } from '../../i18n/useLanguage.ts'
import { cn } from '../../lib/cn.ts'
import { Button } from '../ui/Button.tsx'
import { FieldError, inputClasses, OptionCard, TextField } from './form-fields.tsx'
import { MonthlyNotice } from './MonthlyNotice.tsx'
import {
  addWish,
  emptyWish,
  focusOrder,
  isFocusAvailable,
  platformOrder,
  pricedFocusOrder,
  removeWish,
  toggleExtra,
  toggleFocus,
  togglePlatform,
  toggleUser,
  userOrder,
  wishLimits,
  type Change,
  type Selection,
} from './quote-model.ts'

const domainOrder: readonly QuoteDomain[] = ['basic', 'own']

type ColumnId = 'platform' | 'focus' | 'functions'

/** Al desplegar algo se cierra lo de arriba y todo sube: cuida que lo que se tocó siga a la vista. */
const keepInView = (element: HTMLElement) =>
  requestAnimationFrame(() => element.scrollIntoView({ block: 'nearest' }))

interface QuoteBuilderProps {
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
export function QuoteBuilder({ id, selection, hasMonthly, errors, draft, onDraft, onChange }: QuoteBuilderProps) {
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
        <Column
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
        </Column>

        {/* ─── 2. Enfoque ─── */}
        <Column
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
        </Column>

        {/* ─── 3. Funciones ─── */}
        <Column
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
        </Column>
      </div>

      <WishBox id={id} selection={selection} draft={draft} onDraft={onDraft} onChange={set} />

      {/* Siempre presente (vacío) para que los lectores de pantalla anuncien el aviso. */}
      <output className="mt-5 block empty:mt-0">{hasMonthly && <MonthlyNotice />}</output>
    </div>
  )
}

// ─── Columna ───

function Column({
  number,
  title,
  hint,
  chosen,
  locked = false,
  collapsible,
  isOpen,
  onOpen,
  children,
}: {
  number: number
  title: string
  hint: string
  /** Lo que ya eligió, para leerlo con la columna cerrada. */
  chosen: string
  /** Qué falta elegir para activarla, o false si ya se puede usar. */
  locked?: string | false
  /** En pantallas angostas se abre y se cierra; en las anchas siempre está abierta. */
  collapsible: boolean
  isOpen: boolean
  onOpen: (isOpen: boolean) => void
  children: ReactNode
}) {
  const id = useId()
  const isLocked = locked !== false
  const isClosed = collapsible && (!isOpen || isLocked)

  const heading = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          'grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-300',
          isLocked ? 'bg-surface-muted text-muted' : 'bg-brand text-white',
        )}
      >
        {number}
      </span>
      <span id={`${id}-title`} className="grow">
        {title}
      </span>
    </>
  )

  return (
    <fieldset
      disabled={isLocked}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-hint`}
      className={cn(
        'relative min-w-0 rounded-3xl border p-5 transition-colors duration-300',
        isLocked ? 'border-dashed border-line-strong' : 'border-line bg-surface',
      )}
    >
      <h4 className="text-lg font-bold text-ink">
        {collapsible ? (
          <button
            type="button"
            aria-expanded={!isClosed}
            aria-controls={`${id}-panel`}
            onClick={(event) => {
              onOpen(!isOpen)
              keepInView(event.currentTarget)
            }}
            // Cerrada, se puede tocar toda la tarjeta y no solo el título.
            className={cn(
              'flex w-full items-center gap-3 rounded-xl text-left',
              isClosed && 'after:absolute after:inset-0 after:rounded-3xl',
            )}
          >
            {heading}
            {!isLocked && <Chevron isOpen={isOpen} />}
          </button>
        ) : (
          <span className="flex items-center gap-3">{heading}</span>
        )}
      </h4>
      <p
        id={`${id}-hint`}
        className={cn('mt-2 text-sm', isLocked || (isClosed && chosen) ? 'font-semibold text-accent' : 'text-muted')}
      >
        {locked || (isClosed && chosen) || hint}
      </p>
      <div
        id={`${id}-panel`}
        hidden={isClosed}
        className={cn('mt-4 grid gap-2.5 transition-opacity duration-300', isLocked && 'opacity-45')}
      >
        {children}
      </div>
    </fieldset>
  )
}

function Chevron({ isOpen }: { isOpen: boolean }) {
  return (
    <ChevronDown
      aria-hidden="true"
      className={cn('size-5 shrink-0 text-muted transition-transform duration-300', isOpen && 'rotate-180')}
    />
  )
}

/** Un enfoque desplegable: lo que ya incluye y los extras que se le pueden agregar. */
function FunctionGroup({
  id,
  focus,
  selection,
  isOpen,
  onOpen,
  onToggle,
}: {
  id: string
  focus: PricedFocus
  selection: Selection
  isOpen: boolean
  onOpen: (isOpen: boolean) => void
  onToggle: (extra: Selection['extras'][number]) => void
}) {
  const { focuses, functions: t } = useContent().quote.project
  const titleId = `${id}-functions-${focus}`
  const { extras } = pricing.focuses[focus]
  const chosen = extras.filter((extra) => selection.extras.includes(extra.id)).length
  const status = chosen > 0 ? t.chosen(chosen) : extras.length > 0 ? t.available(extras.length) : t.complete

  return (
    <div
      className={cn(
        'min-w-0 overflow-hidden rounded-2xl border transition-colors motion-safe:animate-fade-up',
        isOpen ? 'border-accent/50' : 'border-line',
      )}
    >
      <h5>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`${titleId}-panel`}
          onClick={(event) => {
            onOpen(!isOpen)
            keepInView(event.currentTarget)
          }}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition-colors -outline-offset-2 hover:bg-surface-muted/60"
        >
          <span className="min-w-0 grow">
            <span id={titleId} className="block text-sm font-bold text-ink">
              {focuses.options[focus]}
            </span>
            <span className={cn('mt-0.5 block text-xs', chosen > 0 ? 'font-semibold text-accent' : 'text-muted')}>
              {status}
            </span>
          </span>
          <Chevron isOpen={isOpen} />
        </button>
      </h5>

      <fieldset
        id={`${titleId}-panel`}
        hidden={!isOpen}
        aria-labelledby={titleId}
        className="min-w-0 px-4 pt-1 pb-4 motion-safe:animate-fade-up"
      >
        {focus === 'loyalty' && (
          <p className="mb-3 text-sm text-muted">
            {t.loyaltyNote[selection.users.includes('clients') ? 'clients' : 'business']}
          </p>
        )}
        <p className="text-xs font-semibold text-muted">{t.includedLabel}</p>
        <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5">
          {t.included[focus].map((item) => (
            <li key={item} className="flex items-center gap-1.5 text-sm font-medium text-ink-soft">
              <Check aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={3} />
              {item}
            </li>
          ))}
        </ul>
        {extras.length > 0 && (
          <>
            <p className="mt-4 text-xs font-semibold text-muted">{t.extrasLabel}</p>
            <div className="mt-2 grid gap-2">
              {extras.map((extra) => (
                <OptionCard
                  key={extra.id}
                  type="checkbox"
                  name={`${id}-extras`}
                  label={t.extras[extra.id]}
                  checked={selection.extras.includes(extra.id)}
                  onToggle={() => onToggle(extra.id)}
                />
              ))}
            </div>
          </>
        )}
      </fieldset>
    </div>
  )
}

// ─── ¿No encuentras lo que buscas? ───

function WishBox({
  id,
  selection,
  draft,
  onDraft,
  onChange,
}: {
  id: string
  selection: Selection
  draft: QuoteWish
  onDraft: (draft: QuoteWish) => void
  onChange: (selection: Selection) => void
}) {
  const { wishes: t, focuses } = useContent().quote.project
  const sectionRef = useRef<HTMLElement>(null)
  const isFull = selection.wishes.length >= wishLimits.count

  /** Tras agregar o quitar, el foco sigue en esta caja aunque el botón ya no exista. */
  const keepFocus = () =>
    requestAnimationFrame(() => {
      const input = document.getElementById(`${id}-wish`)
      ;(input ?? sectionRef.current)?.focus()
    })

  const add = () => {
    if (draft.text.trim()) {
      onChange(addWish(selection, draft))
      onDraft(emptyWish)
    }
    keepFocus()
  }

  return (
    <section
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby={`${id}-wish-title`}
      className="mt-5 rounded-3xl border border-line bg-surface p-5 outline-none"
    >
      <h4 id={`${id}-wish-title`} className="text-lg font-bold text-ink">
        {t.title}
      </h4>
      <p className="mt-1 text-sm text-muted">{isFull ? t.full : t.hint}</p>

      {!isFull && (
        <div className="mt-4 grid items-end gap-3 @2xl:grid-cols-[minmax(0,1fr)_16rem_auto]">
          <div>
            <label htmlFor={`${id}-wish`} className="text-sm font-semibold text-ink-soft">
              {t.label}
            </label>
            <input
              id={`${id}-wish`}
              type="text"
              value={draft.text}
              placeholder={t.placeholder}
              maxLength={wishLimits.text}
              onChange={(event) => onDraft({ ...draft, text: event.target.value })}
              // Enter agrega la función en lugar de pasar al siguiente paso.
              onKeyDown={(event) => {
                if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
                event.preventDefault()
                add()
              }}
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor={`${id}-wish-focus`} className="text-sm font-semibold text-ink-soft">
              {t.focusLabel}
            </label>
            <select
              id={`${id}-wish-focus`}
              value={draft.focus}
              onChange={(event) => {
                const focus = pricedFocusOrder.find((item) => item === event.target.value) ?? 'none'
                onDraft({ ...draft, focus })
              }}
              className={cn(inputClasses, 'h-12.5 py-0 *:bg-surface')}
            >
              <option value="none">{t.focusNone}</option>
              {pricedFocusOrder.map((focus) => (
                <option key={focus} value={focus}>
                  {focuses.options[focus]}
                </option>
              ))}
            </select>
          </div>
          <Button variant="secondary" className="h-12.5" onClick={add}>
            <Plus aria-hidden="true" className="size-4" />
            {t.add}
          </Button>
        </div>
      )}

      {selection.wishes.length > 0 && (
        <ul aria-label={t.listLabel} className="mt-4 flex flex-wrap gap-2">
          {selection.wishes.map((wish, index) => (
            <li
              key={`${index}-${wish.text}`}
              className="flex max-w-full items-center gap-2 rounded-2xl border border-dashed border-line-strong py-1 pr-1 pl-4 text-sm font-medium text-ink motion-safe:animate-pop"
            >
              <span className="min-w-0 break-words">
                {wish.text}
                {wish.focus !== 'none' && (
                  <span className="font-normal text-muted"> · {focuses.options[wish.focus]}</span>
                )}
              </span>
              <button
                type="button"
                aria-label={t.remove(wish.text)}
                onClick={() => {
                  onChange(removeWish(selection, index))
                  keepFocus()
                }}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent-soft-ink"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <output className="sr-only">{selection.wishes.map((wish) => wish.text).join(', ')}</output>
    </section>
  )
}
