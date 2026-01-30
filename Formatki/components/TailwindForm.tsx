'use client'

import { useState } from 'react'

export default function TailwindForm() {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    satisfaction: '',
    positives: [] as string[],
    comment: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target
    setFormData(prev => ({
      ...prev,
      positives: checked
        ? [...prev.positives, value]
        : prev.positives.filter(item => item !== value)
    }))
  }

  const handleStarClick = (rating: string) => {
    setFormData(prev => ({ ...prev, satisfaction: rating }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Formularz Tailwind:', formData)
    alert('Formularz został wysłany! (Sprawdź konsolę)')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Ankieta Satysfakcji Studenta
            </h1>
            <p className="text-gray-600">
              Wersja Tailwind CSS
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Imię */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Imię <span className="text-gray-400">(opcjonalne)</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none"
                placeholder="Wprowadź swoje imię"
              />
            </div>

            {/* Przedmiot */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                Przedmiot <span className="text-red-500">*</span>
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none bg-white"
              >
                <option value="">Wybierz przedmiot</option>
                <option value="matematyka">Matematyka</option>
                <option value="fizyka">Fizyka</option>
                <option value="informatyka">Informatyka</option>
                <option value="angielski">Angielski</option>
              </select>
            </div>

            {/* Poziom satysfakcji */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Poziom satysfakcji <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2 flex-wrap">
                {['1', '2', '3', '4', '5'].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => handleStarClick(rating)}
                    className={`px-6 py-3 rounded-lg font-medium transition-all ${
                      formData.satisfaction === rating
                        ? 'bg-cyan-500 text-white shadow-md transform scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    } focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2`}
                  >
                    {rating} ⭐
                  </button>
                ))}
              </div>
            </div>

            {/* Co było super? */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Co było super?
              </label>
              <div className="space-y-3">
                {[
                  { id: 'wykładowca', label: 'Wykładowca' },
                  { id: 'materiały', label: 'Materiały' },
                  { id: 'atmosfera', label: 'Atmosfera' }
                ].map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      value={item.id}
                      checked={formData.positives.includes(item.id)}
                      onChange={handleCheckboxChange}
                      className="w-5 h-5 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500 focus:ring-2"
                    />
                    <span className="ml-3 text-gray-700">{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Komentarz */}
            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
                Komentarz
              </label>
              <textarea
                id="comment"
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all outline-none resize-none"
                placeholder="Podziel się swoimi przemyśleniami..."
              />
            </div>

            {/* Przycisk Wyślij */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-cyan-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Wyślij
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
