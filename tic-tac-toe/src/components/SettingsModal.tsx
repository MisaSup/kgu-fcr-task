import { Button, Group, Modal, NumberInput, Stack, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { useMediaQuery } from '@mantine/hooks';
import { z } from 'zod';
import type { MatchSettings } from '../lib/types';

const settingsSchema = z.object({
  playerX: z.string().trim().min(1, 'Введите имя игрока 1'),
  playerO: z.string().trim().min(1, 'Введите имя игрока 2'),
  totalRounds: z
    .number({ error: 'Укажите нечётное число раундов (1, 3 или 5)' })
    .int('Число раундов должно быть целым')
    .min(1, 'Минимум 1 раунд')
    .max(5, 'Максимум 5 раундов')
    .refine(
      (value) => value % 2 === 1,
      'Число раундов должно быть нечётным (1, 3 или 5)',
    ),
});

interface SettingsFormProps {
  initialValues: MatchSettings;
  onClose: () => void;
  onSubmit: (values: MatchSettings) => void;
}

function SettingsForm({
  initialValues,
  onClose,
  onSubmit,
}: SettingsFormProps) {
  const form = useForm<MatchSettings>({
    mode: 'uncontrolled',
    initialValues,
    validate: schemaResolver(settingsSchema),
  });

  const handleSubmit = form.onSubmit((values) => {
    onSubmit({
      playerX: values.playerX.trim(),
      playerO: values.playerO.trim(),
      totalRounds: values.totalRounds,
    });
    onClose();
  });

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="md">
        <TextInput
          label="Имя игрока 1 (X)"
          placeholder="Игрок 1"
          key={form.key('playerX')}
          {...form.getInputProps('playerX')}
        />
        <TextInput
          label="Имя игрока 2 (O)"
          placeholder="Игрок 2"
          key={form.key('playerO')}
          {...form.getInputProps('playerO')}
        />
        <NumberInput
          label="Число раундов (1, 3 или 5)"
          description="Допустимо только нечётное число: 1, 3 или 5"
          allowDecimal={false}
          key={form.key('totalRounds')}
          {...form.getInputProps('totalRounds')}
        />
        <Group justify="flex-end" mt="xs">
          <Button variant="default" type="button" onClick={onClose}>
            Отмена
          </Button>
          <Button type="submit">Начать матч</Button>
        </Group>
      </Stack>
    </form>
  );
}

interface SettingsModalProps {
  opened: boolean;
  onClose: () => void;
  initialValues: MatchSettings;
  onSubmit: (values: MatchSettings) => void;
}

export default function SettingsModal({
  opened,
  onClose,
  initialValues,
  onSubmit,
}: SettingsModalProps) {
  const isMobile = useMediaQuery('(max-width: 40em)');

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Настройки матча"
      fullScreen={Boolean(isMobile)}
      centered
    >
      {opened && (
        <SettingsForm
          initialValues={initialValues}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  );
}
