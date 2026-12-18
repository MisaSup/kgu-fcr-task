import { Button, Modal, NumberInput, Stack, TextInput } from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useMediaQuery } from "@mantine/hooks";
import { z } from "zod";
import type { Settings } from "../lib/types";

const schema = z.object({
  xName: z.string().trim().min(1, "Введите имя игрока"),
  oName: z.string().trim().min(1, "Введите имя игрока"),
  rounds: z.union([z.literal(1), z.literal(3), z.literal(5)], {
    error: "Введите 1, 3 или 5",
  }),
});

interface Props {
  opened: boolean;
  settings: Settings;
  onClose: () => void;
  onSubmit: (settings: Settings) => void;
}

export default function SettingsModal({ opened, settings, onClose, onSubmit }: Props) {
  const fullScreen = useMediaQuery("(max-width: 40em)");
  const form = useForm({
    initialValues: { ...settings, rounds: settings.rounds as number | string },
    validate: schemaResolver(schema, { sync: true }),
  });

  return (
    <Modal opened={opened} onClose={onClose} title="Настройки матча" fullScreen={fullScreen}>
      <form onSubmit={form.onSubmit((values) => onSubmit(schema.parse(values)))}>
        <Stack>
          <TextInput label="Имя игрока 1 (X)" {...form.getInputProps("xName")} />
          <TextInput label="Имя игрока 2 (O)" {...form.getInputProps("oName")} />
          <NumberInput label="Число раундов" description="1, 3 или 5"
            allowDecimal={false} {...form.getInputProps("rounds")} />
          <Button type="submit">Начать матч</Button>
        </Stack>
      </form>
    </Modal>
  );
}
