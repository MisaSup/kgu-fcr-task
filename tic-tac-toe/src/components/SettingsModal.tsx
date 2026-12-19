import { useEffect } from 'react';
import { Button, Group, Modal, NumberInput, Stack, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { useMediaQuery } from '@mantine/hooks';
import { z } from 'zod';
import type { PlayerNames } from '../lib/types';

const settingsSchema = z.object({
  playerX: z.string().trim().min(1, 'Введите имя первого игрока'),
  playerO: z.string().trim().min(1, 'Введите имя второго игрока'),
  totalRounds: z
    .number({ error: 'Введите число раундов (1, 3 или 5)' })
    .int('Число раундов должно быть целым')
    .refine((value) => value === 1 || value === 3 || value === 5, {
      message: 'Допустимо нечётное число раундов: 1, 3 или 5',
    }),
});

interface SettingsModalProps {
  opened: boolean;
  onClose: () => void;
  playerNames: PlayerNames;
  totalRounds: number;
  onSave: (playerNames: PlayerNames, totalRounds: number) => void;
}

export default function SettingsModal({
  opened,
  onClose,
  playerNames,
  totalRounds,
  onSave,
}: SettingsModalProps) {
  const isMobile = useMediaQuery('(max-width: 50em)');

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
      playerX: playerNames.X,
      playerO: playerNames.O,
      totalRounds,
    },
    validate: schemaResolver(settingsSchema, { sync: true }),
  });

  useEffect(() => {
    if (opened) {
      form.setValues({
        playerX: playerNames.X,
        playerO: playerNames.O,
        totalRounds,
      });
      form.clearErrors();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, playerNames.X, playerNames.O, totalRounds]);

  const handleSubmit = form.onSubmit((values) => {
    onSave(
      {
        X: values.playerX.trim(),
        O: values.playerO.trim(),
      },
      values.totalRounds,
    );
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
            <Button type="submit">Сохранить и начать</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
