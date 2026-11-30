import { Game } from './engine/game.ts'
import { bindKeyboard } from './input.ts'
import { ScoreBoard } from './components/score-board.ts'
import { arena } from './levels/arena.ts'
import { createRenderer } from './renderer.ts'
import {XTimer} from './components/x-timer';
import './components/game-hud';


declare global {
interface HTMLElementTagNameMap {
'score-board': ScoreBoard
}
}
const board = document.querySelector('score-board')
if (board !== null) board.value = 3

const canvas = document.querySelector<HTMLCanvasElement>('#arena')
const score = document.querySelector<HTMLElement>('#score')
const message = document.querySelector<HTMLElement>('#message')
if (canvas === null || score === null || message === null) throw new Error('Page incomplète')

const PLAYER_ID = 'p1'
const game = new Game(arena, [{ id: PLAYER_ID, name: 'Moi', color: '#61dafb' }])
const draw = createRenderer(canvas, game.snapshot)

draw(game.snapshot)
bindKeyboard(game, PLAYER_ID)

game.events.on('tick', draw)
game.events.on('start', () => {
  score.textContent = 'Score : 0'
  message.textContent = 'Flèches ou ZQSD pour tourner'
})
game.events.on('score', ({ score: value }) => {
  score.textContent = `Score : ${value}`
})
game.events.on('over', (state) => {
  const [player] = state.players
  message.textContent = `Perdu avec ${player.score} cible(s). Espace pour rejouer.`
})

window.addEventListener('keydown', (event) => {
  if (event.code === 'Space' && game.snapshot.status !== 'running') {
    event.preventDefault()
    game.start()
  }
})


const timer = document.querySelector<XTimer>('x-timer');
const startButton = document.querySelector<HTMLButtonElement>(
  '#start-game'
);

startButton?.addEventListener('click', () => {
  timer?.start();

  document.dispatchEvent(
    new CustomEvent('game:start')
  );
});


document.addEventListener('game:score', (event) => {
  const customEvent = event as CustomEvent<number>;

  if (board) {
    board.value = customEvent.detail;
  }
});


document.addEventListener('game:over', () => {
  timer?.stop();
});


document.addEventListener('hud:restart', () => {
  timer?.reset();
  board && (board.value = 0);
});

