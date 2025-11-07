import { motion } from 'framer-motion'
import type { GameChoice, GameResult } from '@/types/game'
import { ChoiceButton } from './choice-button'
import { Button } from '@/components/ui/button'

interface GameResultProps {
  playerChoice: GameChoice
  computerChoice: GameChoice
  result: GameResult
  onPlayAgain: () => void
}

export const GameResultComponent = ({
  playerChoice,
  computerChoice,
  result,
  onPlayAgain,
}: GameResultProps) => {
  const resultText = {
    win: 'You Win',
    lose: 'You Lose',
    draw: 'Draw',
  }

  const resultColor = {
    win: 'text-green-400',
    lose: 'text-red-400',
    draw: 'text-yellow-400',
  }

  return (
    <motion.div
      className="flex flex-1 flex-col items-center justify-center space-y-8 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Choices Display */}
      <div className="flex w-full max-w-2xl items-center justify-center gap-8 sm:gap-16">
        {/* Player Choice */}
        <div className="flex flex-col items-center space-y-4">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 20,
              delay: 0.2,
            }}
          >
            <ChoiceButton choice={playerChoice} disabled />
          </motion.div>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider sm:text-base">
              You Picked
            </p>
          </div>
        </div>

        {/* VS Divider */}
        <div className="text-2xl font-bold opacity-50 sm:text-4xl">VS</div>

        {/* Computer Choice */}
        <div className="flex flex-col items-center space-y-4">
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 20,
              delay: 0.5,
            }}
          >
            <ChoiceButton choice={computerChoice} disabled />
          </motion.div>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider sm:text-base">
              The House Picked
            </p>
          </div>
        </div>
      </div>

      {/* Result Display */}
      <motion.div
        className="space-y-4 text-center"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <h2 className={`text-4xl font-bold sm:text-5xl ${resultColor[result]}`}>
          {resultText[result]}
        </h2>

        <Button onClick={onPlayAgain} className="mt-4" size="lg">
          Play Again
        </Button>
      </motion.div>
    </motion.div>
  )
}
