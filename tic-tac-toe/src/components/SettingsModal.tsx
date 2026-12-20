import {
  Button,
  Group,
  Modal,
  NumberInput,
  Stack,
  TextInput,
} from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { useMediaQuery } from '@mantine/hooks';
import { z } from 'zod';
import type { Player } from '../lib/types';

const settingsSchema = z.object({
  player1: z.string().trim().min(1, 'Имя игрока 1 не может быть пустым'),
  player2: z.string().trim().min(1, 'Имя игрока 2 не может быть пустым'),
  rounds: z
    .number({ error: 'Укажите число раундов' })
    .int('Число раундов должно быть целым')
    .refine((val) => val === 1 || val === 3 || val === 5, {
      message: 'Число раундов должно быть нечётным: 1, 3 или 5',
    }),
});

interface SettingsFormValues {
  player1: string;
  player2: string;
  rounds: number;
}

interface SettingsModalProps {
  opened: boolean;
  onClose: () => void;
  initialNames: Record<Player, string>;
  initialRounds: number;
  onSave: (settings: {
    playerNames: Record<Player, string>;
    totalRounds: number;
  }) => void;
}

export function SettingsModal({
  opened,
  onClose,
  initialNames,
  initialRounds,
  onSave,
}: SettingsModalProps) {
  const isMobile = useMediaQuery('(max-width: 48em)');

  const form = useForm<SettingsFormValues>({
    mode: 'uncontrolled',
    initialValues: {
      player1: initialNames.X,
      player2: initialNames.O,
      rounds: initialRounds,
    },
    validate: schemaResolver(settingsSchema),
  });

  const handleSubmit = form.onSubmit((values) => {
    onSave({
      playerNames: {
        X: values.player1.trim(),
        O: values.player2.trim(),
      },
      totalRounds: values.rounds,
    });
    onClose();
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Настройки матча"
      fullScreen={Boolean(isMobile)}
    >
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <TextInput
            label="Имя игрока 1 (X)"
            placeholder="Например, Мария"
            key={form.key('player1')}
            {...form.getInputProps('player1')}
          />
          <TextInput
            label="Имя игрока 2 (O)"
            placeholder="Например, Соперник"
            key={form.key('player2')}
            {...form.getInputProps('player2')}
          />
          <NumberInput
            label="Количество раундов (1, 3 или 5)"
            min={1}
            max={5}
            step={1}
            allowDecimal={false}
            key={form.key('rounds')}
            {...form.getInputProps('rounds')}
          />
          <Group justify="flex-end" mt="sm">
            <Button variant="default" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit">Сохранить и начать</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
