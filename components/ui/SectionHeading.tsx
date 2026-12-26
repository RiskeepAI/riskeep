/* Cabecera de sección, igual en todas las páginas: centrada */
export default function SectionHeading({ title, sub, id }: { title: string; sub?: string; id?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
      <h2 id={id} className="section-title">{title}</h2>
      {sub && <p className="lead mt-4">{sub}</p>}
    </div>
  )
}
