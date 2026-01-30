import MuiForm from '@/components/MuiForm'
import ThemeRegistry from '@/lib/ThemeRegistry'
import Link from 'next/link'
import { Button } from '@mui/material'

export default function MuiPage() {
  return (
    <ThemeRegistry>
      <div style={{ position: 'fixed', top: '1rem', left: '1rem', zIndex: 1000 }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <Button variant="outlined" startIcon={<span>←</span>}>
            Powrót
          </Button>
        </Link>
      </div>
      <MuiForm />
    </ThemeRegistry>
  )
}
