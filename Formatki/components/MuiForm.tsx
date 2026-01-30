'use client'

import { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormLabel,
  FormControlLabel,
  Checkbox,
  FormGroup,
  Button,
  Paper,
  Rating,
  Stack
} from '@mui/material'
// ThemeProvider jest już w ThemeRegistry w app/mui/page.tsx

export default function MuiForm() {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    satisfaction: '',
    positives: [] as string[],
    comment: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (e: any) => {
    const { value } = e.target
    setFormData(prev => ({ ...prev, subject: value }))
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

  const handleRatingChange = (_event: React.SyntheticEvent, newValue: number | null) => {
    if (newValue !== null) {
      setFormData(prev => ({ ...prev, satisfaction: newValue.toString() }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Formularz Material UI:', formData)
    alert('Formularz został wysłany! (Sprawdź konsolę)')
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #f5f5f5, #e0e0e0)',
        py: 6,
        px: 2
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={8}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 3
          }}
        >
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            Ankieta Satysfakcji Studenta
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Wersja Material UI
          </Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
            <Stack spacing={4}>
              {/* Imię */}
              <TextField
                label="Imię (opcjonalne)"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                fullWidth
                variant="outlined"
                placeholder="Wprowadź swoje imię"
              />

              {/* Przedmiot */}
              <FormControl fullWidth required>
                <InputLabel>Przedmiot</InputLabel>
                <Select
                  name="subject"
                  value={formData.subject}
                  onChange={handleSelectChange}
                  label="Przedmiot"
                >
                  <MenuItem value="">Wybierz przedmiot</MenuItem>
                  <MenuItem value="matematyka">Matematyka</MenuItem>
                  <MenuItem value="fizyka">Fizyka</MenuItem>
                  <MenuItem value="informatyka">Informatyka</MenuItem>
                  <MenuItem value="angielski">Angielski</MenuItem>
                </Select>
              </FormControl>

              {/* Poziom satysfakcji */}
              <Box>
                <FormLabel component="legend" required>
                  Poziom satysfakcji
                </FormLabel>
                <Box sx={{ mt: 2 }}>
                  <Rating
                    name="satisfaction"
                    value={formData.satisfaction ? parseInt(formData.satisfaction) : 0}
                    onChange={handleRatingChange}
                    size="large"
                    max={5}
                  />
                </Box>
              </Box>

              {/* Co było super? */}
              <Box>
                <FormLabel component="legend">Co było super?</FormLabel>
                <FormGroup sx={{ mt: 2 }}>
                  {[
                    { id: 'wykładowca', label: 'Wykładowca' },
                    { id: 'materiały', label: 'Materiały' },
                    { id: 'atmosfera', label: 'Atmosfera' }
                  ].map((item) => (
                    <FormControlLabel
                      key={item.id}
                      control={
                        <Checkbox
                          value={item.id}
                          checked={formData.positives.includes(item.id)}
                          onChange={handleCheckboxChange}
                        />
                      }
                      label={item.label}
                    />
                  ))}
                </FormGroup>
              </Box>

              {/* Komentarz */}
              <TextField
                label="Komentarz"
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                fullWidth
                multiline
                rows={5}
                variant="outlined"
                placeholder="Podziel się swoimi przemyśleniami..."
              />

              {/* Przycisk Wyślij */}
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: 'bold'
                }}
              >
                Wyślij
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}
