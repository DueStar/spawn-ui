import { TextSizeControl } from '@spawn-ui/react'
import React, { useEffect, useState } from 'react'
import { STEPS, applyStep, keyStep, readStep } from '../lib/textStep'

const store = () => { try { return window.localStorage } catch { return undefined } }

/** The top bar's − 100% + : spawn's one text size, for the whole site (docs redesign, Task 2) */
export default function TopControls({ en }: { en: boolean }) {
  const [step, setStep] = useState(100)
  useEffect(() => { const s = store(); setStep(s ? readStep(s) : 100) }, [])
  const go = (v: number) => { setStep(v); applyStep(document.documentElement, v, store()) }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const v = keyStep(e, step)
      if (v === null) return
      e.preventDefault()
      go(v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step])
  return (
    <TextSizeControl
      step={step}
      steps={STEPS.map(v => ({ value: v, label: `${v}%` }))}
      onStep={go}
      labels={en ? { smaller: 'Smaller text', larger: 'Larger text', menu: 'Text size' } : { smaller: '글자 작게', larger: '글자 크게', menu: '글자 크기' }}
    />
  )
}
