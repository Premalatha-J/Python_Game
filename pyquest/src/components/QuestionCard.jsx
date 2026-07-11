export default function QuestionCard({ question }) {
  return (
    <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
      <p className="text-lg font-semibold text-white sm:text-xl">{question.question}</p>
      {question.code && (
        <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-950 p-4 text-left font-mono text-sm text-emerald-300">
          <code>{question.code}</code>
        </pre>
      )}
    </div>
  )
}
