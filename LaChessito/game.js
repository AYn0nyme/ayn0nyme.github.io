function pieceTheme(piece) {
	return 'pieces/'+piece.toLowerCase()+'.png';
}

const statusBot = document.getElementById("status-bot");
const statusPlayer = document.getElementById("status-player");
const moveSound = new Audio("./move.mp3");
const checkSound = new Audio("./check.mp3");
const mateSound = new Audio("./mate.mp3");
let board = null;
const game = Chess();

function makeBotMove() {
	const move = tonnetto.getBestMove(1);
	tonnetto.applyMove(move);
	let thingybro = move.slice(0, 2); thingybro += "-"; thingybro += move.slice(2)
	board.move(thingybro)
	game.load(tonnetto.getFen());
	if(game.in_check()) {
		statusBot.textContent = "Ay brah you in check.";
		checkSound.play();
	}
	else if(game.in_checkmate()) {
		statusBot.textContent = "Cry cry dummy.";
		mateSound.play();
	} else if(game.in_draw()) {
		statusBot.textContent = "Woopsies i stalemate";
	} else {
		statusBot.textContent = "";
		moveSound.play();
	}
	statusPlayer.textContent = "";
}

function onDragStart (source, piece, position, orientation) {
  // do not pick up pieces if the game is over
  if (game.game_over()) return false

  // only pick up pieces for the side to move
  if ((game.turn() === 'w' && piece.search(/^b/) !== -1) || (game.turn() === 'b' && piece.search(/^w/) !== -1)) {
    return false
  }
}

function onDrop (source, target) {
  // see if the move is legal
  var move = game.move({
    from: source,
    to: target,
    promotion: 'q' // NOTE: always promote to a queen for simplicity
  })

  // illegal move
  if (move === null) return 'snapback'
	tonnetto.setFen(game.fen());
  updateStatus()
}

// update the board position after the piece snap
// for castling, en passant, pawn promotion
function onSnapEnd () {
  board.position(game.fen())
}

function updateStatus () {
  var status = ''

  var moveColor = 'White'
  if (game.turn() === 'b') {
    moveColor = 'Black'
  }

  // checkmate?
  if (game.in_checkmate()) {
		mateSound.play();
		statusPlayer.textContent = "Echec et mat";
    status = 'Game over, ' + moveColor + ' is in checkmate.'
  }

  // draw?
  else if (game.in_draw()) {
		mateSound.play();
		statusPlayer.textContent = "Egalite";
  }

  // game still on
  else {

    // check?
    if (game.in_check()) {
			checkSound.play();
			statusPlayer.textContent = "Echec";
    }
		if (moveColor == "Black") {
			if(!game.in_check()) moveSound.play();
			setTimeout(makeBotMove, 1000)
		}
	}

	statusBot.textContent = "";

}

const url = window.location;
const username = url.search.split("=")[1];
board = Chessboard("board", {
	position: "start",
	showNotation: false,
	draggable: true,
	pieceTheme,
	onDragStart,
	onDrop,
	onSnapEnd,
});

nick.textContent = username;
