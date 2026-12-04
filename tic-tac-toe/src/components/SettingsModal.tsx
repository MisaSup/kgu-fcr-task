import { Button, Group, Modal, NumberInput, Stack, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { useMediaQuery } from '@mantine/hooks';
import { z } from 'zod';
import type { GameSettings } from '../lib/types';

const settingsSchema = z.object({
  playerX: z.string().trim().min(1, 'Введите имя первого игрока'),
  playerO: z.string().trim().min(1, 'Введите имя второго игрока'),
  totalRounds: z
    .number({ error: 'Укажите количество раундов' })
    .int('Введите целое число')
    .refine((value) => value === 1 || value === 3 || value === 5, {
      message: 'Допустимо только нечётное число раундов: 1, 3 или 5',
    }),
});

type SettingsModalProps = {
  opened: boolean;
  onClose: () => void;
  initialSettings: GameSettings;
  onSave: (settings: GameSettings) => void;
};

export function SettingsModal({
  opened,
  onClose,
  initialSettings,
  onSave,
}: SettingsModalProps) {
  const isMobile = useMediaQuery('(max-width: 48em)');

  const form = useForm<GameSettings>({
    initialValues: initialSettings,
    validate: schemaResolver(settingsSchema, { sync: true }),
  });

  function handleClose() {
    form.setValues(initialSettings);
    form.clearErrors();
    onClose();
  }

  function handleSubmit(values: GameSettings) {
    const cleaned: GameSettings = {
      playerX: values.playerX.trim(),
      playerO: values.playerO.trim(),
      totalRounds: values.totalRounds,
    };
    form.setValues(cleaned);
    onSave(cleaned);
    onClose();
  }

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Настройки матча"
      fullScreen={isMobile}
      centered
    >
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput
            label="Имя игрока 1 (X)"
            placeholder="Игрок 1"
            {...form.getInputProps('playerX')}
          />

          <TextInput
            label="Имя игрока 2 (O)"
            placeholder="Игрок 2"
            {...form.getInputProps('playerO')}
          />

          <NumberInput
            label="Количество раундов"
            description="Нечётное число: 1, 3 или 5"
            placeholder="3"
            allowDecimal={false}
            clampBehavior="none"
            {...form.getInputProps('totalRounds')}
          />

          <Group justify="flex-end" mt="xs">
            <Button variant="default" onClick={handleClose}>
              Отмена
            </Button>
            <Button type="submit">Применить</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
