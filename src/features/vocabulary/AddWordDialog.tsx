import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import * as vocabularyService from '@/services/vocabulary'

const wordSchema = z.object({
  word: z.string().trim().min(1, 'Required'),
  hindiMeaning: z.string().trim().min(1, 'Required'),
  englishMeaning: z.string().trim().min(1, 'Required'),
  exampleSentence: z.string().trim().optional(),
})

type WordFormValues = z.infer<typeof wordSchema>

export function AddWordDialog() {
  const [open, setOpen] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<WordFormValues>({ resolver: zodResolver(wordSchema) })

  const onSubmit = handleSubmit(async (values) => {
    await vocabularyService.addWord({
      word: values.word,
      hindiMeaning: values.hindiMeaning,
      englishMeaning: values.englishMeaning,
      exampleSentence: values.exampleSentence ?? '',
      sourceFeature: 'manual',
    })
    toast.success(`"${values.word}" added to your vocabulary`)
    reset()
    setOpen(false)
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
          <DialogDescription>Add a word you want to practice and remember.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="word">Word</Label>
            <Input id="word" placeholder="e.g. meticulous" {...register('word')} />
            {errors.word && <p className="text-xs text-status-critical">{errors.word.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="englishMeaning">English meaning</Label>
              <Input
                id="englishMeaning"
                placeholder="Very careful and precise"
                {...register('englishMeaning')}
              />
              {errors.englishMeaning && (
                <p className="text-xs text-status-critical">{errors.englishMeaning.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="hindiMeaning">Hindi meaning</Label>
              <Input id="hindiMeaning" placeholder="सावधानीपूर्वक" {...register('hindiMeaning')} />
              {errors.hindiMeaning && (
                <p className="text-xs text-status-critical">{errors.hindiMeaning.message}</p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="exampleSentence">Example sentence (optional)</Label>
            <Textarea
              id="exampleSentence"
              placeholder="She is meticulous about her work."
              {...register('exampleSentence')}
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isSubmitting}>
              Add word
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
