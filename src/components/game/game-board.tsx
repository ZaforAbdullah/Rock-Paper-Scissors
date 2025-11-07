import type { GameChoice, GameMode } from '@/types/game'
import { ChoiceButton } from './choice-button'
import { cn } from '@/lib/utils'

interface GameBoardProps {
  gameMode: GameMode
  onChoiceSelect: (choice: GameChoice) => void
}

// Layout maps: maps each choice to its Tailwind positioning classes
const classicLayout: Record<GameChoice, string> = {
  paper: 'absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4',
  rock: 'absolute bottom-0 left-8 translate-y-4',
  scissors: 'absolute bottom-0 right-8 translate-y-4',
  spock: '', // not used in classic
  lizard: '', // not used in classic
}

const bonusLayout: Record<GameChoice, string> = {
  scissors: 'absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4',
  spock: 'absolute top-12 right-0 translate-x-4',
  paper: 'absolute bottom-12 right-4',
  rock: 'absolute bottom-12 left-4',
  lizard: 'absolute top-12 left-0 -translate-x-4',
}

export const GameBoard = ({ gameMode, onChoiceSelect }: GameBoardProps) => {
  const isBonus = gameMode === 'bonus'
  const layout = isBonus ? bonusLayout : classicLayout

  return (
    <div className="flex flex-1 items-center justify-center py-8">
      <div
        className={cn(
          'relative bg-contain bg-center bg-no-repeat',
          isBonus
            ? 'h-80 w-80 bg-pentagon sm:h-96 sm:w-96'
            : 'h-72 w-72 bg-triangle sm:h-80 sm:w-80'
        )}
      >
        {Object.entries(layout).map(([choice, className]) =>
          className ? (
            <div key={choice} className={className}>
              <ChoiceButton
                choice={choice as GameChoice}
                onClick={() => onChoiceSelect(choice as GameChoice)}
              />
            </div>
          ) : null
        )}
      </div>
    </div>
  )
}
