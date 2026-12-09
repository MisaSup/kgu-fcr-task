import { Button, Card, Container, Group, Image, Stack, Text, Title } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import { useCart } from "../../feature/cart/model/useCart";
import classes from "./CartPage.module.css";

export function CartPage() {
  const { cart, isLoading, remove } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <Container size="sm" py="xl">
      <Title order={2} mb="lg">
        Корзина
      </Title>

      {isLoading && <Text>Загрузка…</Text>}

      {!isLoading && cart.length === 0 && <Text c="dimmed">В корзине пока пусто</Text>}

      <Stack gap="sm">
        {cart.map((item) => (
          <Card key={item.id} withBorder padding="md" radius="md">
            <Group wrap="nowrap">
              <Image src={item.image} alt={item.title} h={48} w={48} fit="contain" />
              <div className={classes.info}>
                <Text fw={500}>{item.title}</Text>
                <Text size="sm" c="dimmed">
                  {item.price} ₽
                </Text>
              </div>
              <Button
                variant="subtle"
                color="red"
                leftSection={<IconTrash size={16} />}
                onClick={() => remove(item)}
              >
                Удалить
              </Button>
            </Group>
          </Card>
        ))}
      </Stack>

      {cart.length > 0 && (
        <Group justify="space-between" mt="xl">
          <Text fw={500}>Итого</Text>
          <Text fw={700}>{total} ₽</Text>
        </Group>
      )}
    </Container>
  );
}
