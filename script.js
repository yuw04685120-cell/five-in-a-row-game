// 游戏状态管理类
class FiveInARowGame {
    constructor() {
        this.boardSize = 15; // 15x15的棋盘
        this.board = []; // 棋盘状态数组
        this.currentPlayer = 'black'; // 当前玩家：black或white
        this.gameOver = false; // 游戏是否结束
        this.winner = null; // 获胜者
        this.init();
    }

    // 初始化游戏
    init() {
        // 初始化棋盘状态
        this.board = Array(this.boardSize).fill().map(() => 
            Array(this.boardSize).fill(null)
        );
        this.currentPlayer = 'black';
        this.gameOver = false;
        this.winner = null;
        this.renderBoard();
        this.updateUI();
    }

    // 渲染棋盘
    renderBoard() {
        const boardElement = document.getElementById('game-board');
        boardElement.innerHTML = '';

        // 创建棋盘行和单元格
        for (let row = 0; row < this.boardSize; row++) {
            const rowElement = document.createElement('div');
            rowElement.className = 'board-row';

            for (let col = 0; col < this.boardSize; col++) {
                const cellElement = document.createElement('div');
                cellElement.className = 'board-cell';
                cellElement.dataset.row = row;
                cellElement.dataset.col = col;
                
                // 添加点击事件监听器
                cellElement.addEventListener('click', () => this.handleCellClick(row, col));
                
                // 如果该位置有棋子，渲染棋子
                if (this.board[row][col]) {
                    const pieceElement = document.createElement('div');
                    pieceElement.className = `piece ${this.board[row][col]}`;
                    cellElement.appendChild(pieceElement);
                }
                
                rowElement.appendChild(cellElement);
            }
            boardElement.appendChild(rowElement);
        }
    }

    // 处理单元格点击
    handleCellClick(row, col) {
        // 如果游戏已结束或该位置已有棋子，则忽略点击
        if (this.gameOver || this.board[row][col]) {
            return;
        }

        // 在当前玩家位置放置棋子
        this.board[row][col] = this.currentPlayer;
        
        // 检查是否获胜
        if (this.checkWin(row, col)) {
            this.gameOver = true;
            this.winner = this.currentPlayer;
        }

        // 切换玩家
        this.currentPlayer = this.currentPlayer === 'black' ? 'white' : 'black';
        
        // 更新UI
        this.renderBoard();
        this.updateUI();
    }

    // 检查是否获胜
    checkWin(row, col) {
        const directions = [
            [0, 1],   // 水平
            [1, 0],   // 垂直
            [1, 1],   // 对角线（右下）
            [1, -1]   // 对角线（左下）
        ];

        const player = this.board[row][col];

        for (const [dx, dy] of directions) {
            let count = 1; // 当前位置已经有一个棋子

            // 正向检查
            for (let i = 1; i <= 4; i++) {
                const newRow = row + dx * i;
                const newCol = col + dy * i;
                
                if (this.isValidPosition(newRow, newCol) && 
                    this.board[newRow][newCol] === player) {
                    count++;
                } else {
                    break;
                }
            }

            // 反向检查
            for (let i = 1; i <= 4; i++) {
                const newRow = row - dx * i;
                const newCol = col - dy * i;
                
                if (this.isValidPosition(newRow, newCol) && 
                    this.board[newRow][newCol] === player) {
                    count++;
                } else {
                    break;
                }
            }

            // 如果连续5个或更多棋子，则获胜
            if (count >= 5) {
                return true;
            }
        }

        return false;
    }

    // 检查位置是否有效
    isValidPosition(row, col) {
        return row >= 0 && row < this.boardSize && col >= 0 && col < this.boardSize;
    }

    // 更新UI显示
    updateUI() {
        const currentPlayerElement = document.getElementById('current-player');
        const gameStatusElement = document.getElementById('game-status');

        // 更新当前玩家显示
        currentPlayerElement.textContent = this.currentPlayer === 'black' ? '黑棋' : '白棋';
        currentPlayerElement.style.color = this.currentPlayer === 'black' ? '#000' : '#666';

        // 更新游戏状态
        if (this.gameOver) {
            const winnerText = this.winner === 'black' ? '黑棋' : '白棋';
            gameStatusElement.textContent = `${winnerText}获胜！`;
            gameStatusElement.className = 'game-status win';
        } else {
            gameStatusElement.textContent = '游戏进行中';
            gameStatusElement.className = 'game-status';
        }
    }

    // 重置游戏
    reset() {
        this.init();
    }
}

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    const game = new FiveInARowGame();

    // 添加重新开始按钮事件监听器
    const resetBtn = document.getElementById('reset-btn');
    resetBtn.addEventListener('click', () => {
        game.reset();
    });
});