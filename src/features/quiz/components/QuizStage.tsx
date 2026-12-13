import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { GuidedMascot } from '../../../components/shared/GuidedMascot'
import { validateAnswer } from '../../../game/engine'
import type { AnswerId, BatteryProduct, QuizQuestion, SubmittedAnswer } from '../../../game/types'
import { AnswerOption } from './AnswerOption'
import { AnswerFeedback } from './AnswerFeedback'
import { QuizCountdown } from './QuizCountdown'
import { QuestionText } from './QuestionText'

export function QuizStage({ battery, question, submittedAnswers, assets, onSubmit, onRetry, onReplay }: { battery: BatteryProduct; question: QuizQuestion; submittedAnswers: SubmittedAnswer[]; assets: { background: string }; onSubmit: (answer: SubmittedAnswer) => void; onRetry: () => void; onReplay: () => void }) {
  const [selected, setSelected] = useState<AnswerId | null>(null)
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const [showCorrectResult, setShowCorrectResult] = useState(false)
  const [countdown, setCountdown] = useState<number | null>(3)
  const panel = useRef<HTMLDivElement>(null)
  const submitted = submittedAnswers.find((item) => item.questionId === question.id)

  useEffect(() => { setSelected(null); setFeedback(null); setShowCorrectResult(false) }, [question.id])
  useEffect(() => {
    if (countdown === null) return
    const timer = window.setTimeout(() => setCountdown((current) => current === 1 ? null : (current ?? 1) - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [countdown])
  useLayoutEffect(() => {
    if (!panel.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => gsap.fromTo('.quiz-panel', { y: 18, autoAlpha: 0, scale: 0.985 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.48, ease: 'power3.out' }), panel)
    return () => ctx.revert()
  }, [question.id])
  useEffect(() => {
    if (feedback !== true) return
    const timer = window.setTimeout(() => setShowCorrectResult(true), 3000)
    return () => window.clearTimeout(timer)
  }, [feedback])
  const retry = () => {
    setSelected(null)
    setFeedback(null)
    setShowCorrectResult(false)
    onRetry()
  }

  const submit = (answerId: AnswerId) => {
    if (countdown !== null || submitted || feedback !== null) return
    setSelected(answerId)
    const isCorrect = validateAnswer(question, answerId)
    onSubmit({ questionId: question.id, selectedAnswerId: answerId, correctAnswerId: question.correctAnswerId, isCorrect })
    setFeedback(isCorrect)
  }

  return <section className="quiz-scene" ref={panel} style={{ backgroundImage: `url(${assets.background})` }}>
    {countdown !== null && <QuizCountdown count={countdown}/>}
    <GuidedMascot className="mascot-wrap quiz-mascot-outside" bubbleClassName="welcome-guide-bubble" src="/mock-assets/mascot/mascot.png" alt="Panasonic mascot" guideText={"Ch\u1ECDn \u0111\u00E1p \u00E1n b\u1EA1n ngh\u0129 l\u00E0 \u0111\u00FAng nh\u00E9!"} />
    <div className="quiz-panel">
      <div className="quiz-question-pane">
        <div className="quiz-question"><QuestionText question={question}/></div>
        
      </div>
      <div className="quiz-answer-pane">
        <div className="answer-list">{question.options.map((option) => {
          const result = submitted
            ? option.id === question.correctAnswerId ? 'correct' as const : 'muted' as const
            : feedback !== null && option.id === question.correctAnswerId ? 'correct' as const
            : feedback !== null ? 'muted' as const
            : undefined
          const wrongSelection = feedback === false && option.id === selected
          return <AnswerOption key={option.id} option={option} selected={selected === option.id} locked={countdown !== null || feedback !== null || Boolean(submitted)} result={wrongSelection ? 'muted' : result} onSelect={submit}/>
        })}</div>
        {feedback !== null && <AnswerFeedback correct={feedback} showCorrectResult={showCorrectResult} onRetry={retry} onReplay={onReplay}/>}
      </div>
    </div>
  </section>
}
