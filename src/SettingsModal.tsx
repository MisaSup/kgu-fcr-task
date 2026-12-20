import { Button, Modal, NumberInput, Stack, TextInput } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { schemaResolver, useForm } from "@mantine/form";
import { z } from "zod";
import { useGameStore } from "./store";
const name = z.string().trim().min(1, "Введите имя");
const schema = z.object({
  X: name,
  O: name,
  rounds: z
    .number()
    .refine((n) => [1, 3, 5].includes(n), "Допустимо 1, 3 или 5"),
});
export function SettingsModal({
  opened,
  close,
}: {
  opened: boolean;
  close: () => void;
}) {
  const small = useMediaQuery("(max-width: 40em)");
  const settings = useGameStore((s) => s.settings);
  const start = useGameStore((s) => s.start);
  const form = useForm({
    initialValues: settings,
    validate: schemaResolver(schema),
  });
  return (
    <Modal
      title="Настройки матча"
      opened={opened}
      onClose={close}
      fullScreen={small}
    >
      <form
        onSubmit={form.onSubmit((values) => {
          start(schema.parse(values));
          close();
        })}
      >
        <Stack>
          <TextInput label="Игрок X" {...form.getInputProps("X")} />
          <TextInput label="Игрок O" {...form.getInputProps("O")} />
          <NumberInput label="Раунды" {...form.getInputProps("rounds")} />
          <Button type="submit">Начать матч</Button>
        </Stack>
      </form>
    </Modal>
  );
}
