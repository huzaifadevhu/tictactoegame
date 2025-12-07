from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

class TicTacToe:
    def __init__(self):
        self.board = [['' for _ in range(3)] for _ in range(3)]
        self.current_player = 'X'
        self.winner = None
        self.game_over = False
    
    def make_move(self, row, col):
        if self.board[row][col] == '' and not self.game_over:
            self.board[row][col] = self.current_player
            self.check_winner()
            self.check_draw()
            if not self.game_over:
                self.switch_player()
            return True
        return False
    
    def switch_player(self):
        self.current_player = 'O' if self.current_player == 'X' else 'X'
    
    def check_winner(self):
        # Check rows
        for row in range(3):
            if self.board[row][0] == self.board[row][1] == self.board[row][2] != '':
                self.winner = self.board[row][0]
                self.game_over = True
                return
        
        # Check columns
        for col in range(3):
            if self.board[0][col] == self.board[1][col] == self.board[2][col] != '':
                self.winner = self.board[0][col]
                self.game_over = True
                return
        
        # Check diagonals
        if self.board[0][0] == self.board[1][1] == self.board[2][2] != '':
            self.winner = self.board[0][0]
            self.game_over = True
            return
        
        if self.board[0][2] == self.board[1][1] == self.board[2][0] != '':
            self.winner = self.board[0][2]
            self.game_over = True
            return
    
    def check_draw(self):
        if not self.winner and all(self.board[row][col] != '' for row in range(3) for col in range(3)):
            self.game_over = True
    
    def reset_game(self):
        self.__init__()

# Global game instance
game = TicTacToe()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/move', methods=['POST'])
def make_move():
    global game
    data = request.get_json()
    row = data['row']
    col = data['col']
    
    success = game.make_move(row, col)
    
    return jsonify({
        'success': success,
        'board': game.board,
        'current_player': game.current_player,
        'winner': game.winner,
        'game_over': game.game_over
    })

@app.route('/reset', methods=['POST'])
def reset():
    global game
    game.reset_game()
    return jsonify({
        'board': game.board,
        'current_player': game.current_player,
        'winner': game.winner,
        'game_over': game.game_over
    })

if __name__ == '__main__':
    app.run(debug=True)