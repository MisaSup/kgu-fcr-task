import { useEffect } from 'react';
import { Button, Group, Modal, NumberInput, Stack, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { useMediaQuery } from '@mantine/hooks';
import { z } from 'zod';
import type { MatchSettings } from '../lib/types';

const settingsSchema = z.object({
  playerXName: z.string().trim().min(1, 'Введите имя игрока 1'),
  playerOName: z.string().trim().min(1, 'Введите имя игрока 2'),
  totalRounds: z
    .number({ message: 'Укажите число раундов (1, 3 или 5)' })
    .int('Число раундов должно быть целым')
    .min(1, 'Минимум 1 раунд')
    .max(5, 'Максимум 5 раундов')
    .refine((value) => value % 2 === 1, {
      message: 'Число раундов должно быть нечётным (1, 3 или 5)',
    }),
});

interface SettingsModalProps {
  opened: boolean;
  initialValues: MatchSettings;
  onClose: () => void;
  onSubmit: (values: MatchSettings) => void;
}

export function SettingsModal({
  opened,
  initialValues,
  onClose,
  onSubmit,
}: SettingsModalProps) {
  const isMobile = useMediaQuery('(max-width: 48em)');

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, initialValues]);

  const handleFormSubmit = form.onSubmit((values) => {
    onSubmit({
      playerXName: values.playerXName.trim(),
      playerOName: values.playerOName.trim(),
      totalRounds: values.totalRounds,
    });
    onClose();
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Настройки матча"
      fullScreen={isMobile}
      centered
    >
      <form onSubmit={handleFormSubmit}>
        <Stack gap="md">
          <TextInput
            label="Имя игрока 1 (X)"
            placeholder="Например, Анна"
            key={form.key('playerXName')}
            {...form.getInputProps('playerXName')}
          />

          <TextInput
            label="Имя игрока 2 (O)"
            placeholder="Например, Борис"
            key={form.key('playerOName')}
            {...form.getInputProps('playerOName')}
          />

          <NumberInput
            label="Количество раундов"
            description="Допустимы только нечётные значения: 1, 3 или 5"
            min={1}
            max={5}
            step={1}
            allowDecimal={false}
            key={form.key('totalRounds')}
            {...form.getInputProps('totalRounds')}
          />

          <Group justify="flex-end" mt="xs">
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
