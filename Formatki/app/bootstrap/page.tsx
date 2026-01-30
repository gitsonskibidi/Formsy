'use client'

import BootstrapForm from '@/components/BootstrapForm'
import Link from 'next/link'

export default function BootstrapPage() {
  return (
    <>
      <div style={{ position: 'fixed', top: '1rem', left: '1rem', zIndex: 1000 }}>
        <Link
          href="/"
          className="btn btn-outline-secondary"
          style={{ textDecoration: 'none' }}
        >
          ← Powrót
        </Link>
      </div>
      <BootstrapForm />
    </>
  )
}
