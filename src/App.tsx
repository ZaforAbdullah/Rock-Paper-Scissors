import type { GameChoice, GameMode } from '@/types/game'
import { useGame } from '@/hooks/use-game'
import { ScoreHeader } from '@/components/game/score-header'
import { GameBoard } from '@/components/game/game-board'
import { GameResultComponent } from '@/components/game/game-result'
import { RulesModal } from '@/components/game/rules-modal'
import { GameModeToggle } from '@/components/game/game-mode-toggle'
import { motion, AnimatePresence } from 'framer-motion'

const App = () => {
  const { gameState, playRound, resetGame, switchGameMode } = useGame()

  const handleChoiceSelect = (choice: GameChoice) => {
    playRound(choice)
  }

  return (
    <div className="min-h-screen bg-radial-gradient p-4 text-white sm:p-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <ScoreHeader score={gameState.score} gameMode={gameState.gameMode} />
        </motion.div>

        {/* Main Game Area */}
        <AnimatePresence mode="wait">
          {!gameState.isPlaying ? (
            <motion.div
              key="game-board"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
            >
              <GameBoard
                gameMode={gameState.gameMode}
                onChoiceSelect={handleChoiceSelect}
              />
            </motion.div>
          ) : (
            <motion.div
              key="game-result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GameResultComponent
                playerChoice={gameState.playerChoice as GameChoice}
                computerChoice={gameState.computerChoice as GameChoice}
                result={gameState.result!}
                onPlayAgain={resetGame}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Controls */}
        <motion.footer
          className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GameModeToggle
            currentMode={gameState.gameMode}
            onModeChange={switchGameMode as (mode: GameMode) => void}
          />

          <RulesModal gameMode={gameState.gameMode} />
        </motion.footer>

        {/* Attribution */}
        <motion.div
          className="mt-8 text-center text-xs opacity-70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1 }}
        >
          By:{' '}
          <a
            href="https://github.com/ZaforAbdullah"
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-opacity hover:opacity-100"
          >
            Zafor Abdullah
          </a>
        </motion.div>
      </div>
    </div>
  )
}

export default App
