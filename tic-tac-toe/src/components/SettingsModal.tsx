import { Modal, Button, TextInput, NumberInput, Stack } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'
import { useForm, schemaResolver } from '@mantine/form'
import { z } from 'zod'
import type { Settings } from '../lib/types'

const name = z.string().trim().min(1, 'Введите имя')
const schema = z.object({
  X: name,
  O: name,
  rounds: z.number().refine(n => [1, 3, 5].includes(n), 'Выберите 1, 3 или 5 раундов'),
})

type Props = {
  opened: boolean
  close: () => void
  settings: Settings
  start: (settings: Settings) => void
}

export function SettingsModal({ opened, close, settings, start }: Props) {
  const mobile = useMediaQuery('(max-width: 36em)')
  const form = useForm({ initialValues: settings, validate: schemaResolver(schema) })

  return (
    <Modal opened={opened} onClose={close} fullScreen={mobile} title="Настройки матча">
      <form onSubmit={form.onSubmit(values => {
        start(schema.parse(values))
        close()
      })}>
        <Stack>
          <TextInput label="Игрок 1 (X)" {...form.getInputProps('X')} />
          <TextInput label="Игрок 2 (O)" {...form.getInputProps('O')} />
          <NumberInput label="Раунды" description="1, 3 или 5" {...form.getInputProps('rounds')} />
          <Button type="submit">Начать матч</Button>
        </Stack>
      </form>
    </Modal>
  )
}
