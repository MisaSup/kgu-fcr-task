import { calculateWinner } from './calculateWinner';
import type { MatchSettings, Player, RoundResult, Squares } from './types';

export const getPlayerName = (settings: MatchSettings, player: Player): string => {
    return player === 'X' ? settings.playerXName : settings.playerOName;
};

type StatusParams = {
    squares: Squares;
    xIsNext: boolean;
    settings: MatchSettings;
    roundResult: RoundResult | null;
};

export const calculateStatus = ({
    squares,
    xIsNext,
    settings,
    roundResult,
}: StatusParams): string => {
    if (roundResult === 'draw') {
        return 'Ничья в раунде — он переигрывается';
    }

    if (roundResult) {
        return `Раунд выиграл(а) ${getPlayerName(settings, roundResult)} (${roundResult})`;
    }

    const winner = calculateWinner(squares);

    if (winner) {
        return `Победитель: ${getPlayerName(settings, winner)} (${winner})`;
    }

    if (squares.every(Boolean)) {
        return 'Ничья';
    }

    const player: Player = xIsNext ? 'X' : 'O';

    return `Следующий ход: ${getPlayerName(settings, player)} (${player})`;
};
