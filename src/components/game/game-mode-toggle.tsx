import type { GameMode } from '@/types/game'
import { Button } from '@/components/ui/button'

interface GameModeToggleProps {
  currentMode: GameMode
  onModeChange: (mode: GameMode) => void
}

const modes: readonly GameMode[] = ['classic', 'bonus']

export const GameModeToggle = ({
  currentMode,
  onModeChange,
}: GameModeToggleProps) => {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-sm font-semibold">Mode:</span>
      <div
        className="flex overflow-hidden rounded-lg border border-white/20"
        role="radiogroup"
        aria-label="Game mode"
      >
        {modes.map((mode) => (
          <Button
            key={mode}
            role="radio"
            aria-checked={currentMode === mode}
            variant={currentMode === mode ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onModeChange(mode)}
            className="rounded-none first:rounded-l-md last:rounded-r-md"
          >
            {mode.charAt(0).toUpperCase() + mode.slice(1)}
          </Button>
        ))}
      </div>
    </div>
  )
}
