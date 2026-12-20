import {
  Button,
  Group,
  Modal,
  NumberInput,
  Stack,
  TextInput,
  Title,
} from '@mantine/core'
import { schemaResolver, useForm } from '@mantine/form'
import { useMediaQuery } from '@mantine/hooks'
import { z } from 'zod'
import type { MatchSettings } from '../lib/types'

const settingsSchema = z.object({
  player1: z.string().trim().min(1, 'Введите имя игрока 1'),
  player2: z.string().trim().min(1, 'Введите имя игрока 2'),
  rounds: z
    .number({ error: 'Укажите число раундов' })
    .int('Число раундов должно быть целым')
    .refine((value) => value === 1 || value === 3 || value === 5, {
      error: 'Число раундов должно быть нечётным: 1, 3 или 5',
    }),
})

interface SettingsModalProps {
  opened: boolean
  title: string
  initialValues: MatchSettings
  onClose: () => void
  onSubmit: (values: MatchSettings) => void
}

export default function SettingsModal({
  opened,
  title,
  initialValues,
  onClose,
  onSubmit,
}: SettingsModalProps) {
  const isNarrowScreen = useMediaQuery('(max-width: 48em)')
  const form = useForm<MatchSettings>({
    initialValues,
    validate: schemaResolver(settingsSchema, { sync: true }),
  })

  const handleSubmit = form.onSubmit((values) => {
    onSubmit({
      player1: values.player1.trim(),
      player2: values.player2.trim(),
      rounds: values.rounds,
    })
  })

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      fullScreen={isNarrowScreen ?? false}
      centered
      title={<Title order={3}>{title}</Title>}
    >
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <TextInput
            label="Имя игрока 1"
            description="Играет за X"
            placeholder="Введите имя"
            {...form.getInputProps('player1')}
          />
          <TextInput
            label="Имя игрока 2"
            description="Играет за O"
            placeholder="Введите имя"
            {...form.getInputProps('player2')}
          />
          <NumberInput
            label="Число раундов"
            description="Только нечётное: 1, 3 или 5"
            min={1}
            max={5}
            step={2}
            allowDecimal={false}
            {...form.getInputProps('rounds')}
          />
          <Group justify="flex-end" mt="sm">
            <Button variant="default" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit">Начать матч</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  )
}
