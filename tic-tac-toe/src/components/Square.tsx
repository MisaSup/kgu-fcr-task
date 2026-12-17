import { UnstyledButton } from '@mantine/core'
import type { SquareValue } from '../lib/types'
import styles from './Square.module.css'

type Props = { value: SquareValue; index: number; onClick: () => void }

export function Square({ value, index, onClick }: Props) {
  return (
    <UnstyledButton className={styles.square} data-mark={value}
      aria-label={`Клетка ${index + 1}, ${value ?? 'пусто'}`} onClick={onClick}>
      {value}
    </UnstyledButton>
  )
}
