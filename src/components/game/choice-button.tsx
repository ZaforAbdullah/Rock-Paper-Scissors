import type { GameChoice } from '@/types/game'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import iconRock from '@/icon/icon-rock.svg'
import iconPaper from '@/icon/icon-paper.svg'
import iconScissors from '@/icon/icon-scissors.svg'
import iconLizard from '@/icon/icon-lizard.svg'
import iconSpock from '@/icon/icon-spock.svg'

interface ChoiceButtonProps {
  choice: GameChoice
  onClick?: () => void
  disabled?: boolean
  className?: string
}

const choiceIcons: Record<GameChoice, string> = {
  rock: iconRock,
  paper: iconPaper,
  scissors: iconScissors,
  lizard: iconLizard,
  spock: iconSpock,
}

export const ChoiceButton = ({
  choice,
  onClick,
  disabled,
  className,
}: ChoiceButtonProps) => {
  return (
    <Button
      variant="choice"
      onClick={onClick}
      disabled={disabled}
      aria-label={`Select ${choice}`}
      className={cn(
        `choice-button-${choice}`,
        disabled
          ? 'cursor-not-allowed opacity-50 hover:scale-100'
          : 'hover:scale-105',
        className
      )}
    >
      <div className="choice-inner">
        <img
          src={choiceIcons[choice]}
          alt={`${choice} icon`}
          className="h-8 w-8 object-contain sm:h-12 sm:w-12"
        />
      </div>
    </Button>
  )
}
