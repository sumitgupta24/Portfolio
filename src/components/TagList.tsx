export function TagList({
  items,
  label = 'Technologies',
}: {
  items: readonly string[]
  label?: string
}) {
  return (
    <ul className="tag-list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
