import { Badge, Button, Divider, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Board from './Board';
import SettingsModal from './SettingsModal';
import styles from './Game.module.css';
import { calculateStatus, getPlayerName } from '../lib/calculateStatus';
import { useGameStore } from '../store/gameStore';

const Game = () => {
    const history = useGameStore((state) => state.history);
    const currentMove = useGameStore((state) => state.currentMove);
    const settings = useGameStore((state) => state.settings);
    const scores = useGameStore((state) => state.scores);
    const round = useGameStore((state) => state.round);
    const roundResult = useGameStore((state) => state.roundResult);
    const matchWinner = useGameStore((state) => state.matchWinner);
    const play = useGameStore((state) => state.play);
    const jumpTo = useGameStore((state) => state.jumpTo);
    const startNextRound = useGameStore((state) => state.startNextRound);
    const newMatch = useGameStore((state) => state.newMatch);

    const [settingsOpened, { open: openSettings, close: closeSettings }] = useDisclosure(false);

    const xIsNext = currentMove % 2 === 0;
    const squares = history[currentMove];
    const status = calculateStatus({ squares, xIsNext, settings, roundResult });
    const isRoundFinished = roundResult !== null;

    return (
        <main className={styles.game}>
            <Group justify="space-between" align="center">
                <Title order={1}>Крестики-нолики</Title>
                <Button variant="light" onClick={openSettings}>
                    Настройки
                </Button>
            </Group>

            <Paper withBorder p="md" radius="md">
                <Group justify="space-between" align="center">
                    <div>
                        <Text size="sm" c="dimmed">
                            {settings.playerXName} (X)
                        </Text>
                        <Text fw={700} size="xl">
                            {scores.X}
                        </Text>
                    </div>
                    <Badge size="lg" variant="light">
                        Раунд {round} из {settings.rounds}
                    </Badge>
                    <div className={styles.scoreRight}>
                        <Text size="sm" c="dimmed">
                            {settings.playerOName} (O)
                        </Text>
                        <Text fw={700} size="xl">
                            {scores.O}
                        </Text>
                    </div>
                </Group>
            </Paper>

            <Text fw={600} ta="center">
                {status}
            </Text>

            <div className={styles.boardArea}>
                <Board
                    xIsNext={xIsNext}
                    squares={squares}
                    onPlay={play}
                    disabled={isRoundFinished}
                />
            </div>

            {matchWinner ? (
                <Stack gap="xs" align="center">
                    <Text fw={700}>
                        Матч выиграл(а) {getPlayerName(settings, matchWinner)}!
                    </Text>
                    <Button onClick={newMatch}>Новый матч</Button>
                </Stack>
            ) : isRoundFinished ? (
                <Button onClick={startNextRound} fullWidth>
                    {roundResult === 'draw' ? 'Переиграть раунд' : 'Следующий раунд'}
                </Button>
            ) : null}

            <Divider label="История ходов" labelPosition="center" />

            <ul className={styles.movesList}>
                {history.map((_entry, move) => (
                    <li key={move}>
                        <Button
                            variant={move === currentMove ? 'filled' : 'subtle'}
                            size="xs"
                            onClick={() => jumpTo(move)}
                        >
                            {move === 0 ? 'К началу' : `Ход #${move}`}
                        </Button>
                    </li>
                ))}
            </ul>

            <SettingsModal opened={settingsOpened} onClose={closeSettings} />
        </main>
    );
};

export default Game;
