import { useRef, useState } from 'react'
import { useContent } from '../../../i18n/useLanguage.ts'
import type { DemoScreenProps } from '../demo-shared.ts'
import { ProductionBoard } from './ProductionBoard.tsx'
import { ProductionDatabases } from './ProductionDatabases.tsx'
import { ProductionMeeting } from './ProductionMeeting.tsx'
import { initialLots, initialTasks, PURCHASING_AREA } from './production-model.ts'
import type { BoardStatus, HistoryEvent, TaskItem } from './production-model.ts'
import { ProductionTasks } from './ProductionTasks.tsx'
import { ProductionTracking } from './ProductionTracking.tsx'
import { ProductionWarehouse } from './ProductionWarehouse.tsx'

/** Pedido y área con los que abre el seguimiento: una etapa que el taller puede cerrar de inmediato. */
const DEFAULT_ORDER = 2
const DEFAULT_ROLE = 3

/**
 * Demo del sistema de seguimiento de producción (un taller de muebles de madera ficticio):
 * tablero con estados, etapas por área, almacén por lotes, bases de datos, juntas y pendientes.
 * Todo comparte el mismo estado: pedir material en el almacén crea un pendiente para Compras,
 * y los materiales de las bases de datos salen del almacén.
 */
export function ProductionDemo({ step, goTo }: DemoScreenProps) {
  const t = useContent().demos.apps.production
  const nextTaskId = useRef(0)
  // ─── Estado: pedidos ───
  const [stages, setStages] = useState(() => t.orders.map((order) => order.stage))
  const [pauses, setPauses] = useState<(number | null)[]>(() =>
    t.orders.map((order) => (order.status === 'paused' ? (order.pauseReason ?? 0) : null)),
  )
  const [history, setHistory] = useState<HistoryEvent[][]>(() => t.orders.map(() => []))
  const [selected, setSelected] = useState(DEFAULT_ORDER)
  const [role, setRole] = useState(DEFAULT_ROLE)
  // ─── Estado: almacén y bases de datos ───
  const [lots, setLots] = useState(() => initialLots(t))
  const [requested, setRequested] = useState(() => t.materials.map(() => false))
  const [extraRows, setExtraRows] = useState<string[][]>(() => t.databases.map(() => []))
  // ─── Estado: junta y pendientes ───
  const [absent, setAbsent] = useState<number[]>(() => [...t.initialAbsent])
  const [covered, setCovered] = useState(() => t.agenda.map(() => false))
  const [agreements, setAgreements] = useState<string[]>([])
  const [tasks, setTasks] = useState<TaskItem[]>(() => initialTasks(t))
  const [meetingClosed, setMeetingClosed] = useState(false)

  // ─── Ayudas para cambiar el estado ───
  const statusOf = (index: number): BoardStatus => {
    if ((stages[index] ?? 0) >= t.stages.length) return 'delivered'
    if ((pauses[index] ?? null) !== null) return 'paused'
    const base = t.orders[index]?.status ?? 'onTrack'
    // Si venía en pausa y se reanuda, ya perdió días: queda en riesgo.
    return base === 'paused' ? 'atRisk' : base
  }

  const addEvent = (index: number, event: HistoryEvent) =>
    setHistory((list) => list.map((events, position) => (position === index ? [...events, event] : events)))

  const newTaskId = () => {
    nextTaskId.current += 1
    return `new-${nextTaskId.current}`
  }

  // ─── Pantalla de cada paso ───
  if (step === 1) {
    return (
      <ProductionTracking
        stages={stages}
        pauses={pauses}
        history={history}
        statusOf={statusOf}
        selected={selected}
        role={role}
        onSelect={setSelected}
        onRole={setRole}
        onComplete={(index) => {
          const stage = stages[index] ?? 0
          setStages((list) => list.map((value, position) => (position === index ? value + 1 : value)))
          addEvent(index, { kind: 'completed', stage, area: role })
        }}
        onPause={(index, reason) => {
          setPauses((list) => list.map((value, position) => (position === index ? reason : value)))
          addEvent(index, { kind: 'paused', area: role, reason })
        }}
        onResume={(index) => {
          setPauses((list) => list.map((value, position) => (position === index ? null : value)))
          addEvent(index, { kind: 'resumed', area: role })
        }}
      />
    )
  }

  if (step === 2) {
    return (
      <ProductionWarehouse
        lots={lots}
        requested={requested}
        onUse={(material, quantities) =>
          setLots((list) => list.map((value, position) => (position === material ? quantities : value)))
        }
        onRequest={(material) => {
          setRequested((list) => list.map((value, position) => (position === material ? true : value)))
          setTasks((list) => [
            ...list,
            { id: newTaskId(), material, area: PURCHASING_AREA, dueIndex: 0, done: false },
          ])
        }}
        onReset={() => {
          setLots(initialLots(t))
          setRequested(t.materials.map(() => false))
          setTasks((list) => list.filter((task) => task.material === undefined || task.done))
        }}
      />
    )
  }

  if (step === 3) {
    return (
      <ProductionDatabases
        lots={lots}
        extraRows={extraRows}
        onAddRecord={(table, name) =>
          setExtraRows((list) => list.map((rows, position) => (position === table ? [...rows, name] : rows)))
        }
      />
    )
  }

  if (step === 4) {
    return (
      <ProductionMeeting
        absent={absent}
        covered={covered}
        agreements={agreements}
        tasks={tasks}
        onToggleAbsent={(area) =>
          setAbsent((list) => (list.includes(area) ? list.filter((value) => value !== area) : [...list, area]))
        }
        onToggleCovered={(index) =>
          setCovered((list) => list.map((value, position) => (position === index ? !value : value)))
        }
        onAddAgreement={(text) => setAgreements((list) => [...list, text])}
      />
    )
  }

  if (step === 5) {
    return (
      <ProductionTasks
        tasks={tasks}
        meetingClosed={meetingClosed}
        onToggle={(id) =>
          setTasks((list) => list.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
        }
        onReassign={(id, area) =>
          setTasks((list) => list.map((task) => (task.id === id ? { ...task, area } : task)))
        }
        onAdd={(text, area, dueIndex) =>
          setTasks((list) => [...list, { id: newTaskId(), text, area, dueIndex, done: false }])
        }
        onCloseMeeting={() => setMeetingClosed(true)}
      />
    )
  }

  return (
    <ProductionBoard
      stages={stages}
      statusOf={statusOf}
      selected={selected}
      onOpen={(index) => {
        setSelected(index)
        goTo(1)
      }}
    />
  )
}
