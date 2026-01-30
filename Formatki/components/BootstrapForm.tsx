'use client'

import { useState } from 'react'
// Bootstrap CSS jest importowany w app/bootstrap/layout.tsx

export default function BootstrapForm() {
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

  const handleRadioChange = (rating: string) => {
    setFormData(prev => ({ ...prev, satisfaction: rating }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Formularz Bootstrap:', formData)
    alert('Formularz został wysłany! (Sprawdź konsolę)')
  }

  return (
    <div className="bg-light py-5" style={{ minHeight: '100vh' }}>
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7">
            <div className="card shadow-sm">
              <div className="card-body p-4 p-md-5">
                <div className="mb-4">
                  <h1 className="card-title display-5 fw-bold mb-2">
                    Ankieta Satysfakcji Studenta
                  </h1>
                  <p className="text-muted">
                    Wersja Bootstrap 5
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Imię */}
                  <div className="mb-4">
                    <label htmlFor="name" className="form-label">
                      Imię <span className="text-muted">(opcjonalne)</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Wprowadź swoje imię"
                    />
                  </div>

                  {/* Przedmiot */}
                  <div className="mb-4">
                    <label htmlFor="subject" className="form-label">
                      Przedmiot <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-select"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Wybierz przedmiot</option>
                      <option value="matematyka">Matematyka</option>
                      <option value="fizyka">Fizyka</option>
                      <option value="informatyka">Informatyka</option>
                      <option value="angielski">Angielski</option>
                    </select>
                  </div>

                  {/* Poziom satysfakcji */}
                  <div className="mb-4">
                    <label className="form-label d-block mb-3">
                      Poziom satysfakcji <span className="text-danger">*</span>
                    </label>
                    <div>
                      {['1', '2', '3', '4', '5'].map((rating) => (
                        <div key={rating} className="form-check form-check-inline">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="satisfaction"
                            id={`satisfaction-${rating}`}
                            value={rating}
                            checked={formData.satisfaction === rating}
                            onChange={() => handleRadioChange(rating)}
                          />
                          <label className="form-check-label" htmlFor={`satisfaction-${rating}`}>
                            {rating} ⭐
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Co było super? */}
                  <div className="mb-4">
                    <label className="form-label d-block mb-3">
                      Co było super?
                    </label>
                    <div>
                      {[
                        { id: 'wykładowca', label: 'Wykładowca' },
                        { id: 'materiały', label: 'Materiały' },
                        { id: 'atmosfera', label: 'Atmosfera' }
                      ].map((item) => (
                        <div key={item.id} className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value={item.id}
                            id={`positive-${item.id}`}
                            checked={formData.positives.includes(item.id)}
                            onChange={handleCheckboxChange}
                          />
                          <label className="form-check-label" htmlFor={`positive-${item.id}`}>
                            {item.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Komentarz */}
                  <div className="mb-4">
                    <label htmlFor="comment" className="form-label">
                      Komentarz
                    </label>
                    <textarea
                      className="form-control"
                      id="comment"
                      name="comment"
                      value={formData.comment}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="Podziel się swoimi przemyśleniami..."
                    />
                  </div>

                  {/* Przycisk Wyślij */}
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary w-100"
                    >
                      Wyślij
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
