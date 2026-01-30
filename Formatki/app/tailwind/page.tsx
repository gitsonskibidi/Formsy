import TailwindForm from '@/components/TailwindForm'
import Link from 'next/link'

export default function TailwindPage() {
  return (
    <div>
      <div className="fixed top-4 left-4 z-10">
        <Link
          href="/"
          className="bg-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow text-gray-700 font-medium flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Powrót
        </Link>
      </div>
      <TailwindForm />
    </div>
  )
}
