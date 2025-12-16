'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const contactSchema = z.object({
  name: z.string().min(2, 'Imię musi mieć minimum 2 znaki'),
  email: z.string().email('Nieprawidłowy adres email'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Wybierz temat'),
  message: z.string().min(10, 'Wiadomość musi mieć minimum 10 znaków'),
  rodo: z.boolean().refine((val) => val === true, {
    message: 'Musisz zaakceptować zgodę RODO',
  }),
})

type ContactFormData = z.infer<typeof contactSchema>

// Formspree endpoint - zastąp swoim endpoint URL
// Zarejestruj się na https://formspree.io i otrzymaj swój endpoint
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'YOUR_FORMSPREE_ENDPOINT'

export function ContactFormFormspree() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      rodo: false,
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          subject: data.subject,
          message: data.message,
          _subject: `Nowe zapytanie: ${data.subject}`,
        }),
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Input
          {...register('name')}
          placeholder="Imię i nazwisko"
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && (
          <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <Input
          {...register('email')}
          type="email"
          placeholder="Email"
          className={errors.email ? 'border-red-500' : ''}
        />
        {errors.email && (
          <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Input
          {...register('phone')}
          type="tel"
          placeholder="Telefon (opcjonalnie)"
        />
      </div>

      <div>
        <select
          {...register('subject')}
          className={`w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ${
            errors.subject ? 'border-red-500' : ''
          }`}
        >
          <option value="">Wybierz temat</option>
          <option value="naglosnienie">Nagłośnienie</option>
          <option value="oswietlenie">Oświetlenie</option>
          <option value="produkcja">Produkcja wydarzeń</option>
          <option value="sceny">Sceny / Estrady</option>
          <option value="multimedia">Multimedia</option>
          <option value="inne">Inne</option>
        </select>
        {errors.subject && (
          <p className="text-sm text-red-500 mt-1">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <Textarea
          {...register('message')}
          placeholder="Wiadomość"
          rows={6}
          className={errors.message ? 'border-red-500' : ''}
        />
        {errors.message && (
          <p className="text-sm text-red-500 mt-1">{errors.message.message}</p>
        )}
      </div>

      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          {...register('rodo')}
          className="mt-1"
          id="rodo"
        />
        <label htmlFor="rodo" className="text-sm text-muted-foreground">
          Wyrażam zgodę na przetwarzanie danych osobowych zgodnie z{' '}
          <a href="/polityka-prywatnosci" className="text-primary underline">
            polityką prywatności
          </a>
        </label>
      </div>
      {errors.rodo && (
        <p className="text-sm text-red-500">{errors.rodo.message}</p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Wysyłanie...' : 'Wyślij'}
      </Button>

      {submitStatus === 'success' && (
        <p className="text-sm text-green-500 text-center">
          Wiadomość została wysłana! Skontaktujemy się wkrótce.
        </p>
      )}

      {submitStatus === 'error' && (
        <p className="text-sm text-red-500 text-center">
          Wystąpił błąd. Spróbuj ponownie później.
        </p>
      )}
    </form>
  )
}

