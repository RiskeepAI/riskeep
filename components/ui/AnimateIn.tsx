/* Antes hacía aparecer cada bloque al bajar. Ahora el contenido está ahí desde
   el principio; se conserva como simple contenedor. */
export default function AnimateIn({ children, className }: {
  children: React.ReactNode; className?: string; delay?: number; immediate?: boolean; animation?: string
}) {
  return <div className={className}>{children}</div>
}
