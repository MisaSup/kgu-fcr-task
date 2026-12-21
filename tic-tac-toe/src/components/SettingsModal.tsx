import { Button, Group, Modal, NumberInput, Stack, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { useMediaQuery } from '@mantine/hooks';
import { z } from 'zod';
import type { MatchSettings } from '../lib/types';

const settingsSchema = z.object({
  player1Name: z.string().trim().min(1, 'Введите имя игрока 1'),
  player2Name: z.string().trim().min(1, 'Введите имя игрока 2'),
  totalRounds: z
    .number({ error: 'Укажите число раундов' })
    .int('Число раундов должно быть целым')
    .min(1, 'Минимум 1 раунд')
    .max(5, 'Максимум 5 раундов')
    .refine(
      (value) => value % 2 === 1,
      'Число раундов должно быть нечётным (1, 3 или 5)',
    ),
});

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
  const isMobile = useMediaQuery('(max-width: 50em)');

  const form = useForm<MatchSettings>({
    mode: 'controlled',
    initialValues,
    validate: schemaResolver(settingsSchema, { sync: true }),
  });

  const handleClose = () => {
    form.setValues(initialValues);
    form.clearErrors();
    onClose();
  };

  const handleFormSubmit = form.onSubmit((values) => {
    form.setInitialValues(values);
    onSubmit(values);
    onClose();
  });

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      title="Настройки матча"
      fullScreen={isMobile}
      centered
    >
      <form onSubmit={handleFormSubmit}>
        <Stack gap="md">
          <TextInput
            label="Игрок 1 (X)"
            placeholder="Введите имя"
            {...form.getInputProps('player1Name')}
          />

          <TextInput
            label="Игрок 2 (O)"
            placeholder="Введите имя"
            {...form.getInputProps('player2Name')}
          />

          <NumberInput
            label="Количество раундов (1, 3 или 5)"
            placeholder="Например, 3"
            allowDecimal={false}
            clampBehavior="none"
            {...form.getInputProps('totalRounds')}
          />

          <Group justify="flex-end" mt="xs">
            <Button variant="default" type="button" onClick={handleClose}>
              Отмена
            </Button>
            <Button type="submit">Сохранить и начать матч</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
