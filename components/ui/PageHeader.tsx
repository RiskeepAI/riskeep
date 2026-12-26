import Tejado from '@/components/noche/Tejado'

/* Cabecera de las páginas interiores: el cielo y el tejado de la portada */
export default function PageHeader({ title, sub, children }: {
  title: string; sub: string; children?: React.ReactNode
}) {
  return (
    <header className="bg-sky pt-14 sm:pt-20">
      <div className="wrap text-center">
        <h1 className="page-title mx-auto max-w-4xl">{title}</h1>
        <p className="lead mx-auto mt-5 max-w-2xl">{sub}</p>
        {children && <div className="mt-8 flex flex-col items-center gap-3">{children}</div>}
      </div>
      <Tejado className="mt-8" />
    </header>
  )
}
