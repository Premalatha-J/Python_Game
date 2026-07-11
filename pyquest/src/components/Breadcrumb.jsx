export default function Breadcrumb({ items }) {
  return (
    <p className="text-sm text-slate-400">
      {items.map((item, index) => (
        <span key={item}>
          {item}
          {index < items.length - 1 && ' › '}
        </span>
      ))}
    </p>
  )
}
