import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock3, GraduationCap, RotateCcw, Sparkles, Target, Trophy } from 'lucide-react'
import areasData from '../data/coar/areas.json'
import topicsData from '../data/coar/topics.json'
import questionsData from '../data/coar/questions.json'
import studentsData from '../data/coar/students.json'
import type { CoarState, QuizQuestion } from '../types'
import { calculateQuizResult } from '../services/demoRules'
import { getCoarState, resetCoarDemo, saveCoarAttempt } from '../services/coarDemoService'
import { DemoNote } from '../components/DemoNote'
import { DemoHeader } from '../components/DemoHeader'

const questions = questionsData as QuizQuestion[]
const areas = areasData
const topics = topicsData

export function CoarDemoPage() {
  const [demoState, setDemoState] = useState<CoarState>(() => getCoarState())
  const [selectedArea, setSelectedArea] = useState(areas[0].id)
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [screen, setScreen] = useState<'home' | 'quiz' | 'result'>('home')
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [questionIndex, setQuestionIndex] = useState(0)
  const [lastResult, setLastResult] = useState<{ correct: number; total: number; score: number } | null>(null)

  const visibleTopics = useMemo(() => topics.filter((topic) => topic.areaId === selectedArea), [selectedArea])
  const averageScore = demoState.attempts.length
    ? Math.round(demoState.attempts.reduce((sum, attempt) => sum + attempt.score, 0) / demoState.attempts.length)
    : 0

  function startQuiz(topicId?: string) {
    const selectedQuestions = topicId ? questions.filter((question) => question.topicId === topicId) : questions
    setQuizQuestions(selectedQuestions)
    setAnswers({})
    setQuestionIndex(0)
    setSelectedTopic(topicId ?? null)
    setScreen('quiz')
  }

  function finishQuiz() {
    const result = calculateQuizResult(quizQuestions, answers)
    const topicIds = quizQuestions.map((question) => question.topicId)
    const attempt = { id: `attempt-${Date.now()}`, date: new Date().toISOString(), ...result }
    const next = saveCoarAttempt(attempt, topicIds)
    setDemoState(next)
    setLastResult(result)
    setScreen('result')
  }

  function restoreDemo() {
    if (!window.confirm('¿Restaurar el progreso ficticio de COAR en este navegador?')) return
    setDemoState(resetCoarDemo())
    setScreen('home')
    setAnswers({})
  }

  const question = quizQuestions[questionIndex]

  return (
    <div className="demo-page demo-page--coar page-shell">
      <DemoHeader number="01" title="APP COAR" description="Demostración web interactiva de la aplicación móvil." onReset={restoreDemo} />
      <DemoNote />
      <div className="coar-app">
        <aside className="coar-rail">
          <div className="coar-brand"><span>c</span><div>COAR<span>ACADEMIA DEMO</span></div></div>
          <p className="coar-rail__label">ESPACIO DE ESTUDIO</p>
          <div className="coar-rail__active"><BookOpen size={16} /> Resumen</div>
          <div className="coar-rail__muted"><Target size={16} /> Mis áreas</div>
          <div className="coar-rail__muted"><Trophy size={16} /> Mis resultados</div>
          <div className="coar-rail__student"><span>{studentsData[0].avatar}</span><div>{studentsData[0].name}<small>Acceso de invitado</small></div></div>
        </aside>
        <main className="coar-main">
          {screen === 'home' && <>
            <div className="coar-welcome"><div><p className="eyebrow">ESPACIO DE APRENDIZAJE · MODO INVITADO</p><h2>¡Hola, estudiante! <span>✦</span></h2><p>Un paso a la vez. Elige un área o empieza una evaluación breve.</p></div><div className="coar-welcome__badge"><GraduationCap size={24} /><span>RUTA<br />COAR</span></div></div>
            <div className="coar-stats"><article><span>Evaluaciones</span><strong>{demoState.attempts.length.toString().padStart(2, '0')}</strong><small>Completadas en este navegador</small></article><article><span>Promedio simulado</span><strong>{demoState.attempts.length ? `${averageScore}/20` : '—'}</strong><small>Se calcula con tus intentos</small></article><article><span>Temas practicados</span><strong>{demoState.completedTopicIds.length.toString().padStart(2, '0')}</strong><small>De {topics.length} temas de muestra</small></article></div>
            <section className="coar-section"><div className="coar-section__heading"><div><p className="eyebrow">EXPLORA EL CONTENIDO</p><h3>Áreas de estudio</h3></div><span className="coar-count">{areas.length} áreas</span></div><div className="area-selector">{areas.map((area) => <button key={area.id} className={`area-card area-card--${area.color} ${selectedArea === area.id ? 'is-selected' : ''}`} onClick={() => { setSelectedArea(area.id); setSelectedTopic(null) }}><span>{area.short}</span><strong>{area.name}</strong><small>{area.description}</small><i>Ver temas <ArrowRight size={13} /></i></button>)}</div></section>
            <section className="coar-section coar-section--topics"><div className="coar-section__heading"><div><p className="eyebrow">{areas.find((area) => area.id === selectedArea)?.name.toUpperCase()}</p><h3>Temas disponibles</h3></div><button className="coar-quiz-link" onClick={() => startQuiz()}>Evaluación rápida <ArrowRight size={15} /></button></div><div className="topic-list">{visibleTopics.map((topic, index) => <article className="topic-row" key={topic.id}><span className="topic-row__number">0{index + 1}</span><div><h4>{topic.name}</h4><p>{topic.description}</p></div><span className={`topic-status ${demoState.completedTopicIds.includes(topic.id) ? 'topic-status--done' : ''}`}>{demoState.completedTopicIds.includes(topic.id) ? <><Check size={12} /> Practicado</> : <>{questions.filter((item) => item.topicId === topic.id).length} preg.</>}</span><button aria-label={`Practicar ${topic.name}`} onClick={() => startQuiz(topic.id)}><ArrowRight size={17} /></button></article>)}</div></section>
            {demoState.attempts.length > 0 && <section className="coar-section"><div className="coar-section__heading"><div><p className="eyebrow">TU ACTIVIDAD LOCAL</p><h3>Últimos intentos</h3></div><button className="coar-quiz-link" onClick={() => { setDemoState(resetCoarDemo()) }}>Borrar progreso <RotateCcw size={13} /></button></div><div className="attempt-list">{demoState.attempts.slice(0, 3).map((attempt) => <div key={attempt.id}><Clock3 size={15} /><span>{new Date(attempt.date).toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })}</span><b>{attempt.correct}/{attempt.total} correctas</b><strong>{attempt.score}/20</strong></div>)}</div></section>}
            <button className="coar-start-card" onClick={() => startQuiz()}><span className="coar-start-card__icon"><Sparkles size={21} /></span><span><strong>¿Lista una evaluación corta?</strong><small>6 preguntas · resultado inmediato · sin registro</small></span><i><ArrowRight size={19} /></i></button>
          </>}

          {screen === 'quiz' && question && <section className="quiz-panel">
            <div className="quiz-topline"><button className="back-link" onClick={() => setScreen('home')}><ArrowLeft size={15} /> Volver al panel</button><span>{selectedTopic ? topics.find((topic) => topic.id === selectedTopic)?.name : 'Evaluación corta'}</span><span className="quiz-clock"><Clock3 size={14} /> Sin límite de tiempo</span></div>
            <div className="quiz-progress"><span style={{ width: `${((questionIndex + 1) / quizQuestions.length) * 100}%` }} /></div>
            <div className="quiz-count">PREGUNTA <strong>{String(questionIndex + 1).padStart(2, '0')}</strong><span> / {String(quizQuestions.length).padStart(2, '0')}</span></div>
            <div className="quiz-question"><p>{question.prompt}</p><small>{areas.find((area) => area.id === question.areaId)?.name} · {topics.find((topic) => topic.id === question.topicId)?.name}</small></div>
            <div className="answer-options">{question.options.map((option) => <button key={option.id} className={answers[question.id] === option.id ? 'is-picked' : ''} onClick={() => setAnswers((current) => ({ ...current, [question.id]: option.id }))}><span>{option.id.toUpperCase()}</span>{option.text}{answers[question.id] === option.id && <Check size={17} />}</button>)}</div>
            <div className="quiz-actions"><button className="button button--outline" onClick={() => setQuestionIndex((index) => Math.max(0, index - 1))} disabled={questionIndex === 0}><ArrowLeft size={15} /> Anterior</button><span>{Object.keys(answers).length} de {quizQuestions.length} respondidas</span>{questionIndex < quizQuestions.length - 1 ? <button className="button button--primary" onClick={() => setQuestionIndex((index) => index + 1)}>Siguiente <ArrowRight size={15} /></button> : <button className="button button--primary" onClick={finishQuiz}>Ver resultado <Trophy size={15} /></button>}</div>
          </section>}

          {screen === 'result' && lastResult && <section className="result-panel"><div className="result-score"><div className="result-score__circle"><strong>{lastResult.score}</strong><span>/20</span></div><p className="eyebrow">EVALUACIÓN FINALIZADA</p><h2>{lastResult.score >= 14 ? '¡Buen trabajo!' : 'Cada práctica suma.'}</h2><p>Respondiste correctamente {lastResult.correct} de {lastResult.total} preguntas. Este resultado es una simulación.</p></div><div className="result-breakdown">{quizQuestions.map((item, index) => { const correct = answers[item.id] === item.correctOptionId; return <article key={item.id} className={correct ? 'answer-review answer-review--correct' : 'answer-review answer-review--wrong'}><span>{String(index + 1).padStart(2, '0')}</span><div><strong>{item.prompt}</strong><p>{correct ? 'Respuesta correcta.' : `Respuesta correcta: ${item.options.find((option) => option.id === item.correctOptionId)?.text}.`} {item.explanation}</p></div><i>{correct ? '✓' : '↗'}</i></article>})}</div><div className="result-actions"><button className="button button--outline" onClick={() => setScreen('home')}><ArrowLeft size={15} /> Volver al panel</button><button className="button button--primary" onClick={() => startQuiz()}>Intentar otra vez <ArrowRight size={15} /></button></div></section>}
        </main>
      </div>
    </div>
  )
}