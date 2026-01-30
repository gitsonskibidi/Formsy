import 'bootstrap/dist/css/bootstrap.min.css'
import './bootstrap-override.css'

export default function BootstrapLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
