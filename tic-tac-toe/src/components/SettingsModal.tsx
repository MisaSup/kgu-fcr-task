import { useEffect } from 'react';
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
import type { MatchSettings } from '../lib/types';

const settingsSchema = z.object({
  playerX: z.string().trim().min(1, 'Введите имя игрока 1 (X)'),
  playerO: z.string().trim().min(1, 'Введите имя игрока 2 (O)'),
  totalRounds: z
    .number({ message: 'Введите число раундов' })
    .int('Число раундов должно быть целым')
    .min(1, 'Минимум 1 раунд')
    .max(5, 'Максимум 5 раундов')
    .refine((value) => value % 2 === 1, {
      message: 'Число раундов должно быть нечётным (1, 3 или 5)',
    }),
});

interface SettingsModalProps {
  opened: boolean;
  onClose: () => void;
  initialValues: MatchSettings;
  onSave: (values: MatchSettings) => void;
}

export default function SettingsModal({
  opened,
  onClose,
  initialValues,
  onSave,
}: SettingsModalProps) {
  const isMobile = useMediaQuery('(max-width: 50em)');

  const form = useForm<MatchSettings>({
    mode: 'uncontrolled',
    initialValues,
    validate: schemaResolver(settingsSchema),
  });

  useEffect(() => {
    if (opened) {
      form.setValues(initialValues);
      form.clearErrors();
    }
  }, [opened, initialValues.playerX, initialValues.playerO, initialValues.totalRounds]);

  const handleSubmit = form.onSubmit((values) => {
    onSave(values);
    onClose();
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Настройки матча"
      fullScreen={isMobile}
    >
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <TextInput
            label="Игрок 1 (X)"
            placeholder="Введите имя"
            key={form.key('playerX')}
            {...form.getInputProps('playerX')}
          />
          <TextInput
            label="Игрок 2 (O)"
            placeholder="Введите имя"
            key={form.key('playerO')}
            {...form.getInputProps('playerO')}
          />
          <NumberInput
            label="Число раундов (1, 3 или 5)"
            min={1}
            max={5}
            allowDecimal={false}
            key={form.key('totalRounds')}
            {...form.getInputProps('totalRounds')}
          />
          <Group justify="flex-end" mt="sm">
            <Button variant="default" type="button" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit">Сохранить и начать матч</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
