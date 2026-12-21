import { Button, Group, Modal, NumberInput, Stack, TextInput } from '@mantine/core';
import { schemaResolver, useForm } from '@mantine/form';
import { useMediaQuery } from '@mantine/hooks';
import { useEffect } from 'react';
import { z } from 'zod';
import { useGameStore } from '../store/gameStore';

const settingsSchema = z.object({
    playerXName: z.string().trim().min(1, 'Введите имя игрока 1'),
    playerOName: z.string().trim().min(1, 'Введите имя игрока 2'),
    rounds: z.union([z.literal(1), z.literal(3), z.literal(5)], {
        error: 'Число раундов должно быть нечётным: 1, 3 или 5',
    }),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

type SettingsModalProps = {
    opened: boolean;
    onClose: () => void;
};

const SettingsModal = ({ opened, onClose }: SettingsModalProps) => {
    const settings = useGameStore((state) => state.settings);
    const startMatch = useGameStore((state) => state.startMatch);
    const isNarrow = useMediaQuery('(max-width: 600px)');

    const form = useForm<SettingsFormValues>({
        initialValues: { ...settings },
        validate: schemaResolver(settingsSchema),
    });

    useEffect(() => {
        if (opened) {
            form.setValues({ ...settings });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [opened, settings]);

    const handleSubmit = (values: SettingsFormValues) => {
        startMatch({
            playerXName: values.playerXName,
            playerOName: values.playerOName,
            rounds: values.rounds,
        });
        onClose();
    };

    return (
        <Modal
            opened={opened}
            onClose={onClose}
            title="Настройки матча"
            fullScreen={isNarrow ?? false}
            centered
        >
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack gap="md">
                    <TextInput
                        label="Имя игрока 1 (X)"
                        placeholder="Например, Ксения"
                        {...form.getInputProps('playerXName')}
                    />
                    <TextInput
                        label="Имя игрока 2 (O)"
                        placeholder="Например, Алексей"
                        {...form.getInputProps('playerOName')}
                    />
                    <NumberInput
                        label="Число раундов"
                        description="Только нечётное число: 1, 3 или 5"
                        min={1}
                        max={5}
                        allowDecimal={false}
                        {...form.getInputProps('rounds')}
                    />
                    <Group justify="flex-end" gap="sm">
                        <Button variant="default" onClick={onClose}>
                            Отмена
                        </Button>
                        <Button type="submit">Начать матч</Button>
                    </Group>
                </Stack>
            </form>
        </Modal>
    );
};

export default SettingsModal;
