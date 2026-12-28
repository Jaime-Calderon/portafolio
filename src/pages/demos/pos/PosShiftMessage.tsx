import { CheckCheck, MessageCircle } from 'lucide-react'
import { posDemoData } from '../../../content/index.ts'
import { useFormatters } from '../../../hooks/useFormatters.ts'
import { useContent } from '../../../i18n/useLanguage.ts'
import { cn } from '../../../lib/cn.ts'
import { paymentMethods, type ShiftCut } from './pos-model.ts'

/** El resumen que recibe por WhatsApp quien es dueño al cerrar el turno. */
export function PosShiftMessage({
  cut,
  counted,
  difference,
}: {
  cut: ShiftCut
  counted: number
  /** Ya con texto: "Cuadra", "Faltan $20"… */
  difference: string
}) {
  const t = useContent().demos.apps.pos
  const { money, number } = useFormatters()
  const { openingCash, shift } = posDemoData
  const { totals, methods, cashIn, cashOut, netTotal, expected, averageTicket, perGuest } = cut

  // Los * de WhatsApp se muestran en negritas.
  const whatsappLines: { text: string; bold?: boolean; gap?: boolean }[] = [
    { text: t.whatsappHeader, bold: true },
    { text: t.openedAt(t.openingTime, t.openedBy, money(openingCash)) },
    { text: `${t.netTotal}: ${money(netTotal)}`, bold: true, gap: true },
    { text: `${t.sales}: ${money(totals.sales)} · ${t.tips}: ${money(totals.tips)}` },
    { text: paymentMethods.map((method) => `${t.methods[method]}: ${money(methods[method])}`).join(' · ') },
    { text: t.whatsappOrders(totals.orders, shift.cancelled, money(averageTicket)) },
    { text: `${t.discounts}: ${money(shift.discounts)}` },
    { text: `${t.guests}: ${number(totals.guests)} (${t.perGuest(money(perGuest))})` },
    { text: t.drawerTitle, bold: true, gap: true },
    { text: `${t.openingCash}: ${money(openingCash)} · ${t.cashSales}: ${money(methods.cash)}` },
    { text: `${t.cashIn}: ${money(cashIn)} · ${t.cashOut}: ${money(cashOut)}` },
    {
      text: `${t.expectedCash}: ${money(expected)} · ${t.countedCash}: ${money(counted)}`,
    },
    { text: `${t.difference}: ${difference}`, bold: true },
    { text: t.movementsTitle, bold: true, gap: true },
    ...cut.movements.map((item) => ({
      text: `• ${t.movementTypes[item.type]} ${money(item.amount)}: ${item.concept} (${item.by})`,
    })),
  ]

  return (
    <>
      <h4 className="flex items-center gap-2 font-semibold text-ink">
        <MessageCircle aria-hidden="true" className="size-4 text-emerald-600 dark:text-emerald-400" />
        {t.whatsappTitle}
      </h4>
      <div className="mt-3 rounded-2xl bg-surface-muted p-3">
        <div className="max-w-sm rounded-2xl rounded-tl-sm bg-emerald-50 px-3.5 py-3 text-[0.8rem] leading-relaxed text-emerald-950 shadow-sm motion-safe:animate-fade-up dark:bg-emerald-950/60 dark:text-emerald-50">
          {whatsappLines.map((line, index) => (
            <p key={index} className={cn(line.gap && 'mt-2', line.bold && 'font-bold')}>
              {line.text}
            </p>
          ))}
          <p className="mt-1 flex justify-end text-emerald-700 dark:text-emerald-300">
            <CheckCheck aria-hidden="true" className="size-4" />
          </p>
        </div>
      </div>
    </>
  )
}
