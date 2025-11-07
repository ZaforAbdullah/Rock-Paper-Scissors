import type { GameMode } from '@/types/game'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import rulesClassic from '@/icon/image-rules.svg'
import rulesBonus from '@/icon/image-rules-bonus.svg'

interface RulesModalProps {
  gameMode: GameMode
}

const rulesImages: Record<GameMode, string> = {
  classic: rulesClassic,
  bonus: rulesBonus,
}

export const RulesModal = ({ gameMode }: RulesModalProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Rules
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="mb-4 text-center text-2xl font-bold">
            Rules
          </DialogTitle>
        </DialogHeader>
        <div className="flex justify-center">
          <img
            src={rulesImages[gameMode]}
            alt={`Rules illustration for ${gameMode} mode`}
            className="h-auto max-w-xs sm:max-w-sm md:max-w-md"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
