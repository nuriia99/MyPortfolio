export function SectionHeading({ id, number, children }) {
  return (
    <h2 id={id} className="section-heading">
      <span className="text-red-400 dark:text-red-500">{number}.</span>
      {children}
    </h2>
  )
}
