document.addEventListener('DOMContentLoaded', () => {

    // =================================================================
    // --- DATA GAME ---
    // =================================================================
    const boardData = [
        { name: "Mulai", type: "corner" },
        { name: "Komplek Candi", type: "property", group: "Brown", price: 60, rent: 2, rentMonopoly: 4 },
        { name: "Dana Umum", type: "community-chest" },
        { name: "Komplek Candi", type: "property", group: "Brown", price: 60, rent: 4, rentMonopoly: 8 },
        { name: "Pajak Jalan", type: "tax", cost: 200 },
        { name: "Stasiun Gambir", type: "station", price: 200 },
        { name: "Komplek Monas", type: "property", group: "LightBlue", price: 100, rent: 6, rentMonopoly: 12 },
        { name: "Kesempatan", type: "chance" },
        { name: "Komplek Monas", type: "property", group: "LightBlue", price: 100, rent: 6, rentMonopoly: 12 },
        { name: "Komplek Monas", type: "property", group: "LightBlue", price: 120, rent: 8, rentMonopoly: 16 },
        { name: "Penjara", type: "corner" },
        { name: "Jalan Thamrin", type: "property", group: "Pink", price: 140, rent: 10, rentMonopoly: 20 },
        { name: "Perusahaan Listrik", type: "utility", price: 150 },
        { name: "Jalan Thamrin", type: "property", group: "Pink", price: 140, rent: 10, rentMonopoly: 20 },
        { name: "Jalan Thamrin", type: "property", group: "Pink", price: 160, rent: 12, rentMonopoly: 24 },
        { name: "Stasiun Senen", type: "station", price: 200 },
        { name: "Kawasan SCBD", type: "property", group: "Orange", price: 180, rent: 14, rentMonopoly: 28 },
        { name: "Dana Umum", type: "community-chest" },
        { name: "Kawasan SCBD", type: "property", group: "Orange", price: 180, rent: 14, rentMonopoly: 28 },
        { name: "Kawasan SCBD", type: "property", group: "Orange", price: 200, rent: 16, rentMonopoly: 32 },
        { name: "Parkir Bebas", type: "corner" },
        { name: "Jalan Gatot Subroto", type: "property", group: "Red", price: 220, rent: 18, rentMonopoly: 36 },
        { name: "Kesempatan", type: "chance" },
        { name: "Jalan Gatot Subroto", type: "property", group: "Red", price: 220, rent: 18, rentMonopoly: 36 },
        { name: "Jalan Gatot Subroto", type: "property", group: "Red", price: 240, rent: 20, rentMonopoly: 40 },
        { name: "Stasiun Balapan", type: "station", price: 200 },
        { name: "Pantai Indah Kapuk", type: "property", group: "Yellow", price: 260, rent: 22, rentMonopoly: 44 },
        { name: "Pantai Indah Kapuk", type: "property", group: "Yellow", price: 260, rent: 22, rentMonopoly: 44 },
        { name: "Perusahaan Air", type: "utility", price: 150 },
        { name: "Pantai Indah Kapuk", type: "property", group: "Yellow", price: 280, rent: 24, rentMonopoly: 48 },
        { name: "Masuk Penjara", type: "go-to-jail" },
        { name: "Kawasan Menteng", type: "property", group: "Green", price: 300, rent: 26, rentMonopoly: 52 },
        { name: "Kawasan Menteng", type: "property", group: "Green", price: 300, rent: 26, rentMonopoly: 52 },
        { name: "Dana Umum", type: "community-chest" },
        { name: "Kawasan Menteng", type: "property", group: "Green", price: 320, rent: 28, rentMonopoly: 56 },
        { name: "Stasiun Tugu", type: "station", price: 200 },
        { name: "Kesempatan", type: "chance" },
        { name: "Braga, Bandung", type: "property", group: "DarkBlue", price: 350, rent: 35, rentMonopoly: 70 },
        { name: "Pajak Istimewa", type: "tax", cost: 100 },
        { name: "Malioboro, Yogya", type: "property", group: "DarkBlue", price: 400, rent: 50, rentMonopoly: 100 },
    ];
    
    const chanceCards = [
        { text: "Maju ke Start. Ambil Gaji.", action: (player) => { player.position = 0; player.money += 200; logMessage("Maju ke Start!"); } },
        { text: "Bank membayar Anda deviden $50.", action: (player) => player.money += 50 },
        { text: "Bayar pajak sekolah sebesar $150.", action: (player) => player.money -= 150 },
        { text: "Pergi ke Penjara. Jangan lewati Start.", action: (player) => { player.position = 10; player.inJail = true; logMessage("Masuk Penjara!"); } },
        { text: "Anda menang undian, dapat $100.", action: (player) => player.money += 100 },
    ];
    const communityChestCards = [
        { text: "Kesalahan bank. Anda dapat $200.", action: (player) => player.money += 200 },
        { text: "Bayar tagihan rumah sakit $100.", action: (player) => player.money -= 100 },
        { text: "Dari penjualan saham, Anda dapat $50.", action: (player) => player.money += 50 },
        { text: "Dapat hadiah kedua kontes kecantikan, $10.", action: (player) => player.money += 10 },
        { text: "Warisan $100.", action: (player) => player.money += 100 },
    ];

    const gameState = {
        players: [
            { name: "Pemain 1", money: 1500, position: 0, tokenColor: "#ff4136", inJail: false, properties: [] },
            { name: "Pemain 2", money: 1500, position: 0, tokenColor: "#0074d9", inJail: false, properties: [] }
        ],
        currentPlayerIndex: 0,
        boardSize: 40,
    };

    // --- ELEMEN DOM ---
    const boardElement = document.getElementById('game-board');
    const rollDiceBtn = document.getElementById('roll-dice-btn');
    const die1Element = document.getElementById('die-1');
    const die2Element = document.getElementById('die-2');
    const gameLog = document.getElementById('game-log');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalText = document.getElementById('modal-text');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    // =================================================================
    // --- FUNGSI TAMPILAN (UI FUNCTIONS) ---
    // =================================================================

    function drawBoard() {
        boardElement.innerHTML = '';
        boardData.forEach((tileData, index) => {
            const tile = document.createElement('div');
            tile.classList.add('tile');
            tile.dataset.index = index;
            if (index < 10) { tile.style.gridRow = '1'; tile.style.gridColumn = `${11 - index}`; } 
            else if (index < 20) { tile.style.gridRow = `${index - 9}`; tile.style.gridColumn = '11'; } 
            else if (index < 30) { tile.style.gridRow = '11'; tile.style.gridColumn = `${31 - index}`; } 
            else { tile.style.gridRow = `${41 - index}`; tile.style.gridColumn = '1'; }
            if (index === 0) { tile.style.gridArea = '1 / 11 / 2 / 12'; tile.classList.add('corner'); }
            if (index === 10) { tile.style.gridArea = '1 / 1 / 2 / 2'; tile.classList.add('corner'); }
            if (index === 20) { tile.style.gridArea = '11 / 1 / 12 / 2'; tile.classList.add('corner'); }
            if (index === 30) { tile.style.gridArea = '11 / 11 / 12 / 12'; tile.classList.add('corner'); }
            let content = '';
            if (tileData.type === 'property') { content += `<div class="color-bar" style="background-color:${tileData.group}"></div>`; }
            content += `<div class="tile-name">${tileData.name}</div>`;
            if (tileData.price) { content += `<div class="tile-price">$${tileData.price}</div>`; }
            tile.innerHTML = content;
            boardElement.appendChild(tile);
        });
        const centerArea = document.createElement('div');
        centerArea.id = 'center-area';
        centerArea.innerHTML = '<h2>MONOPOLI</h2>';
        boardElement.appendChild(centerArea);
        drawPlayerTokens();
    }

    function drawPlayerTokens() {
        document.querySelectorAll('.player-token').forEach(token => token.remove());
        gameState.players.forEach((player, index) => {
            const token = document.createElement('div');
            token.id = `player-${index}-token`;
            token.classList.add('player-token');
            token.style.backgroundColor = player.tokenColor;
            token.innerText = index + 1;
            const tileElement = document.querySelector(`.tile[data-index='${player.position}']`);
            if (tileElement) {
                const rect = tileElement.getBoundingClientRect();
                const boardRect = boardElement.getBoundingClientRect();
                token.style.left = `${rect.left - boardRect.left + (rect.width / 4) + (index * 10)}px`;
                token.style.top = `${rect.top - boardRect.top + (rect.height / 4)}px`;
                boardElement.appendChild(token);
            }
        });
    }

    function updatePlayerInfo() {
        gameState.players.forEach((player, index) => {
            document.getElementById(`player-${index}-name`).innerText = player.name;
            document.getElementById(`player-${index}-money`).innerText = player.money.toLocaleString();
            const playerDisplay = document.getElementById(`player-${index}-display`);
            playerDisplay.classList.toggle('active', index === gameState.currentPlayerIndex);
        });
        document.getElementById('current-player-name').innerText = gameState.players[gameState.currentPlayerIndex].name;
    }

    function updateBoardOwnership() {
        document.querySelectorAll('.owner-indicator').forEach(ind => ind.remove());
        document.querySelectorAll('.tile.monopoly').forEach(t => t.classList.remove('monopoly'));

        const propertyGroups = {};
        boardData.forEach((tile, i) => {
            if (tile.group) {
                if (!propertyGroups[tile.group]) propertyGroups[tile.group] = [];
                propertyGroups[tile.group].push(i);
            }
        });

        boardData.forEach((tile, index) => {
            if (tile.owner !== null) {
                const owner = gameState.players[tile.owner];
                const tileElement = document.querySelector(`.tile[data-index='${index}']`);
                const indicator = document.createElement('div');
                indicator.classList.add('owner-indicator');
                indicator.style.backgroundColor = owner.tokenColor;
                indicator.title = `Dimiliki oleh: ${owner.name}`;
                if(tileElement) tileElement.appendChild(indicator);
            }
        });

        for (const group in propertyGroups) {
            const groupTiles = propertyGroups[group];
            const firstTileOwner = boardData[groupTiles[0]].owner;
            if (firstTileOwner !== null) {
                const isMonopoly = groupTiles.every(tileIndex => boardData[tileIndex].owner === firstTileOwner);
                if (isMonopoly) {
                    groupTiles.forEach(tileIndex => {
                        document.querySelector(`.tile[data-index='${tileIndex}']`).classList.add('monopoly');
                    });
                }
            }
        }
    }

    function showModal(title, text) {
        modalTitle.innerText = title;
        modalText.innerText = text;
        modalOverlay.classList.remove('hidden');
    }

    // =================================================================
    // --- FUNGSI LOGIKA GAME ---
    // =================================================================

    function logMessage(message) {
        const li = document.createElement('li');
        li.innerText = message;
        gameLog.prepend(li);
    }

    function calculateRent(tile, ownerIndex) {
        const owner = gameState.players[ownerIndex];
        if (tile.type === "property") {
            const groupTiles = boardData.filter(t => t.group === tile.group);
            const isMonopoly = groupTiles.every(t => t.owner === ownerIndex);
            return isMonopoly ? tile.rentMonopoly : tile.rent;
        }
        // Nanti bisa ditambahkan logika sewa stasiun & utilitas
        return tile.rent || 0;
    }

    function drawCard(cardType) {
        const player = gameState.players[gameState.currentPlayerIndex];
        const cardDeck = cardType === 'chance' ? chanceCards : communityChestCards;
        const card = cardDeck[Math.floor(Math.random() * cardDeck.length)];

        showModal(cardType === 'chance' ? 'Kartu Kesempatan' : 'Dana Umum', card.text);
        logMessage(`${player.name} menarik kartu: ${card.text}`);
        card.action(player);
        
        // Perbarui UI setelah aksi kartu
        updatePlayerInfo();
        drawPlayerTokens();
    }

    function handleLanding() {
        const player = gameState.players[gameState.currentPlayerIndex];
        const landedTile = boardData[player.position];
        logMessage(`${player.name} mendarat di ${landedTile.name}.`);

        const isOwnable = landedTile.type === 'property' || landedTile.type === 'station' || landedTile.type === 'utility';

        if (isOwnable && landedTile.owner === null) {
            if (player.money >= landedTile.price) {
                setTimeout(() => {
                    const wantToBuy = confirm(`Apakah Anda ingin membeli ${landedTile.name} seharga $${landedTile.price}?`);
                    if (wantToBuy) {
                        player.money -= landedTile.price;
                        landedTile.owner = gameState.currentPlayerIndex;
                        player.properties.push(player.position);
                        logMessage(`${player.name} telah membeli ${landedTile.name}!`);
                        updateBoardOwnership();
                        updatePlayerInfo();
                    }
                }, 100);
            }
        } else if (isOwnable && landedTile.owner !== null && landedTile.owner !== gameState.currentPlayerIndex) {
            const ownerIndex = landedTile.owner;
            const owner = gameState.players[ownerIndex];
            const rentAmount = calculateRent(landedTile, ownerIndex);
            logMessage(`${landedTile.name} dimiliki oleh ${owner.name}. ${player.name} harus membayar sewa $${rentAmount}.`);
            player.money -= rentAmount;
            owner.money += rentAmount;
            logMessage(`${player.name} membayar $${rentAmount} ke ${owner.name}.`);
            if (player.money < 0) { logMessage(`GAME OVER! ${player.name} telah bangkrut.`); }
            updatePlayerInfo();
        } else if (landedTile.type === 'chance' || landedTile.type === 'community-chest') {
            drawCard(landedTile.type);
        } else if (landedTile.type === 'tax') {
            logMessage(`Bayar Pajak sebesar $${landedTile.cost}`);
            player.money -= landedTile.cost;
            updatePlayerInfo();
        } else if (landedTile.type === 'go-to-jail') {
            logMessage("Masuk Penjara!");
            player.position = 10;
            player.inJail = true;
            drawPlayerTokens();
        }
    }

    function nextTurn() {
        gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
        updatePlayerInfo();
        rollDiceBtn.disabled = false;
        logMessage(`--- Sekarang giliran ${gameState.players[gameState.currentPlayerIndex].name} ---`);
    }

    function handleRollDice() {
        rollDiceBtn.disabled = true;
        const player = gameState.players[gameState.currentPlayerIndex];
        if (player.inJail) {
            logMessage(`${player.name} ada di penjara. Coba lempar double untuk keluar.`);
            // Sederhanakan: untuk sekarang, pemain bisa langsung keluar di giliran berikutnya
            player.inJail = false;
        }

        const roll1 = Math.floor(Math.random() * 6) + 1;
        const roll2 = Math.floor(Math.random() * 6) + 1;
        const totalRoll = roll1 + roll2;
        die1Element.innerText = roll1;
        die2Element.innerText = roll2;
        logMessage(`${player.name} melempar dadu: ${roll1} + ${roll2} = ${totalRoll}`);
        
        const oldPosition = player.position;
        player.position = (player.position + totalRoll) % gameState.boardSize;
        if (player.position < oldPosition) { player.money += 200; logMessage(`${player.name} melewati Mulai dan mendapatkan $200!`); }
        
        drawPlayerTokens();
        
        setTimeout(() => {
            handleLanding();
            if (roll1 !== roll2) {
                setTimeout(nextTurn, 2000);
            } else {
                logMessage(`${player.name} dapat double! Boleh melempar lagi.`);
                rollDiceBtn.disabled = false;
            }
        }, 600);
    }
    
    // =================================================================
    // --- INISIALISASI GAME ---
    // =================================================================
    function initGame() {
        boardData.forEach(tile => {
            if (tile.price) tile.owner = null;
        });
        logMessage("Selamat datang di Monopoli Web!");
        drawBoard();
        updatePlayerInfo();
        updateBoardOwnership();
        logMessage(`--- Giliran pertama: ${gameState.players[0].name} ---`);
    }

    rollDiceBtn.addEventListener('click', handleRollDice);
    modalCloseBtn.addEventListener('click', () => modalOverlay.classList.add('hidden'));

    initGame();
});