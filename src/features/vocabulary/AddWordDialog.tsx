import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useAddWord } from '@/hooks/useVocabulary'
import { ApiError } from '@/services/apiClient'

const wordSchema = z.object({
  word: z.string().trim().min(1, 'Required'),
})

type WordFormValues = z.infer<typeof wordSchema>

export function AddWordDialog() {
  const [open, setOpen] = useState(false)
  const addWord = useAddWord()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<WordFormValues>({ resolver: zodResolver(wordSchema) })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await addWord.mutateAsync(values.word)
      toast.success(`"${values.word}" added to your vocabulary`)
      reset()
      setOpen(false)
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        toast.error(`"${values.word}" is already in your vocabulary`)
      } else {
        toast.error(err instanceof ApiError ? err.message : 'Could not add that word right now.')
      }
    }
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-1.5">
          <Plus className="size-4" /> Add word
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a vocabulary word</DialogTitle>
          <DialogDescription>
            We'll look up the meaning, Hindi translation, and an example sentence for you.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="word">Word</Label>
            <Input id="word" placeholder="e.g. meticulous" autoFocus {...register('word')} />
            {errors.word && <p className="text-xs text-status-critical">{errors.word.message}</p>}
          </div>
          <DialogFooter>
            <Button type="submit" disabled={addWord.isPending}>
              {addWord.isPending ? 'Adding…' : 'Add word'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
