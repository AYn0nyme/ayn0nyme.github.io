const openings = [
	{ name: "Défense Caro-Kann", side: "black", moves: ["e2-e4", "c7-c6", "d2-d4", "d7-d5"] },
	{ name: "Barnes: Défense du renard frit", side: 'black', moves: ["e2-e4", "f7-f6", "d2-d4", "e8-f7"] },
	{ name: "Le jeu italien", side: "white", moves: ["e2-e4", "e7-e5", "g1-f3", "b8-c6", "f1-c4"] },
	{ name: "Le Système de Londres", side: "white", moves: ['d2-d4', 'd7-d5', 'g1-f3', 'g8-f6', 'c1-f4'] }
];

function pieceTheme(piece) {
	return 'pieces/'+piece.toLowerCase()+'.png';
}

for (let i = 0; i < openings.length; i++) {
	const opening = openings[i];
	const boardDiv = document.createElement("div");
	boardDiv.id = "board-"+i;
	boardDiv.style.width = "300px";
	boards.appendChild(boardDiv)
	let openingBoard = Chessboard(boardDiv.id, {
		pieceTheme,
		orientation: opening.side,
		position: 'start',
		showNotation: false,
	});
	for(const move of opening.moves) {
		openingBoard.move(move);
	}
	const nameOfOpening = document.createElement('span');
	nameOfOpening.textContent = opening.name;
	boardDiv.appendChild(nameOfOpening);
}
