import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import * as authApi from '@/services/auth'
import { ApiError } from '@/services/apiClient'

const registerSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter at least 2 characters').max(30, 'Keep it under 30 characters'),
    email: z.string().trim().min(1, 'Email is required').email('Enter a valid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    password_confirm: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.password_confirm, {
    message: 'Passwords do not match',
    path: ['password_confirm'],
  })

type RegisterFormValues = z.infer<typeof registerSchema>

const FORM_FIELDS: (keyof RegisterFormValues)[] = ['name', 'email', 'password', 'password_confirm']

export default function RegisterPage() {
  const navigate = useNavigate()
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) })

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null)
    try {
      await authApi.register(values)
      navigate('/app', { replace: true })
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.errors).length > 0) {
        let mappedAny = false
        for (const field of FORM_FIELDS) {
          const fieldErrors = err.errors[field]
          if (Array.isArray(fieldErrors) && fieldErrors.length > 0) {
            setError(field, { message: String(fieldErrors[0]) })
            mappedAny = true
          }
        }
        if (!mappedAny) setFormError(err.message)
      } else {
        setFormError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
      }
    }
  })

  return (
    <GlassCard className="p-0">
      <CardHeader className="pb-2 text-center">
        <CardTitle className="text-xl">Create your account</CardTitle>
        <CardDescription>Start practicing spoken English with an AI coach.</CardDescription>
      </CardHeader>
      <CardContent className="pt-4">
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">What should we call you?</Label>
            <Input id="name" placeholder="e.g. Priya" autoFocus {...register('name')} />
            {errors.name && <p className="text-xs text-status-critical">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
            {errors.email && <p className="text-xs text-status-critical">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" {...register('password')} />
            {errors.password && <p className="text-xs text-status-critical">{errors.password.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password_confirm">Confirm password</Label>
            <Input
              id="password_confirm"
              type="password"
              placeholder="••••••••"
              {...register('password_confirm')}
            />
            {errors.password_confirm && (
              <p className="text-xs text-status-critical">{errors.password_confirm.message}</p>
            )}
          </div>

          {formError && <p className="text-xs text-status-critical">{formError}</p>}

          <Button type="submit" className="w-full gap-2" disabled={isSubmitting}>
            Create account <ArrowRight className="size-4" />
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-primary hover:underline">
              Log in
            </Link>
          </p>
        </form>
      </CardContent>
    </GlassCard>
  )
}
