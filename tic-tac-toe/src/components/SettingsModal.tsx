import { useEffect } from "react";
import {
  Button,
  Modal,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMediaQuery } from "@mantine/hooks";
import { z } from "zod";
import type { GameConfig } from "./Game";

const schema = z.object({
  player1: z.string().trim().min(1, "Введите имя игрока 1"),
  player2: z.string().trim().min(1, "Введите имя игрока 2"),
  totalRounds: z.union([z.literal(1), z.literal(3), z.literal(5)], {
    error: "Только 1, 3 или 5",
  }),
});

type FormValues = {
  player1: string;
  player2: string;
  totalRounds: number;
};

type SettingsModalProps = {
  opened: boolean;
  onClose: () => void;
  initialConfig: GameConfig;
  onSave: (config: GameConfig) => void;
};

export const SettingsModal = ({
  opened,
  onClose,
  initialConfig,
  onSave,
}: SettingsModalProps) => {
  const isMobile = useMediaQuery("(max-width: 600px)");

  const form = useForm<FormValues>({
    initialValues: {
      player1: initialConfig.player1,
      player2: initialConfig.player2,
      totalRounds: initialConfig.totalRounds,
    },
    validate: (values) => {
      const result = schema.safeParse(values);
      if (result.success) return {};

      const errors: Partial<Record<keyof FormValues, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormValues;
        if (key && !errors[key]) {
          errors[key] = issue.message;
        }
      }
      return errors;
    },
  });

  useEffect(() => {
    if (opened) {
      form.setValues({
        player1: initialConfig.player1,
        player2: initialConfig.player2,
        totalRounds: initialConfig.totalRounds,
      });
      form.clearErrors();
    }
  }, [opened, initialConfig]);

  const handleSubmit = form.onSubmit((values) => {
    const parsed = schema.parse(values);
    onSave({
      player1: parsed.player1,
      player2: parsed.player2,
      totalRounds: parsed.totalRounds,
    });
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Настройки игры"
      fullScreen={isMobile}
    >
      <form onSubmit={handleSubmit}>
        <Stack>
          <TextInput
            label="Имя игрока 1 (X)"
            placeholder="Введите имя"
            {...form.getInputProps("player1")}
          />
          <TextInput
            label="Имя игрока 2 (O)"
            placeholder="Введите имя"
            {...form.getInputProps("player2")}
          />
          <NumberInput
            label="Число раундов"
            description="Только нечётное: 1, 3 или 5"
            min={1}
            max={5}
            step={2}
            {...form.getInputProps("totalRounds")}
          />
          <Button type="submit">Сохранить</Button>
        </Stack>
      </form>
    </Modal>
  );
};