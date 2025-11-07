import type { GameMode } from '@/types/game'
import logoClassic from '@/icon/logo.svg'
import logoBonus from '@/icon/logo-bonus.svg'

interface ScoreHeaderProps {
  score: number
  gameMode: GameMode
}

export const ScoreHeader = ({ score, gameMode }: ScoreHeaderProps) => {
  return (
    <header className="mx-auto flex max-w-2xl items-center justify-between rounded-lg border-2 border-neutral-header-outline p-4 sm:p-6">
      <div className="flex items-center">
        <img
          src={gameMode === 'classic' ? logoClassic : logoBonus}
          alt={`Rock Paper Scissors${gameMode === 'bonus' ? ' Lizard Spock' : ''}`}
          className="h-12 object-contain sm:h-16"
        />
      </div>

      <div className="min-w-[80px] rounded-lg bg-white px-6 py-3 text-center">
        <div className="text-xs font-semibold uppercase tracking-wider text-neutral-score-text sm:text-sm">
          Score
        </div>
        <div className="text-3xl font-bold leading-none text-neutral-dark-text sm:text-4xl">
          {score}
        </div>
      </div>
    </header>
  )
}
