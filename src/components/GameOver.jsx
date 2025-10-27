import GameState from "./GameState";

function GameOver ({ gameState }) {
    switch (gameState){
      case GameState.inProgress:
        return <></>;
        case GameState.playerOWins:
            return <div className="game-over">Nuliukai Laimėjo!!!</div>

        case GameState.playerXWins:
            return <div className="game-over">Iksiukai Laimėjo!!!</div> 

            case GameState.draw:
            return <div className="game-over">Lygiosios!!!</div>
        default:
            return <></>
    }
}

export default GameOver ;