# Retro Top-Down Shooter Game

A classic retro-style top-down shooter game built with HTML5 Canvas and vanilla JavaScript. Battle waves of enemies, progress through levels, and compete for high scores!

## 🎮 Game Features

- **Retro Aesthetic**: Classic green-on-black terminal styling with scanline effects
- **Smooth Gameplay**: 60fps action with responsive controls
- **Multiple Enemy Types**: Basic, Fast, and Tank enemies with different behaviors
- **Progressive Difficulty**: Waves and levels that increase in challenge
- **Score System**: Points, high scores, and level progression
- **Particle Effects**: Explosions and hit effects for visual feedback

## 🕹️ Controls

- **Movement**: WASD or Arrow Keys
- **Aim**: Mouse movement
- **Shoot**: Left mouse click
- **Pause**: P or ESC
- **Restart**: R (when game over)

## 🎯 How to Play

1. Start the game and click "START GAME"
2. Use WASD or arrow keys to move your character
3. Move the mouse to aim your weapon
4. Left-click to shoot at enemies
5. Survive waves of enemies to progress through levels
6. Defeat all enemies in a wave to advance
7. Complete 3 waves to reach the next level

## 🏆 Scoring System

- **Basic Enemy**: 100 points
- **Fast Enemy**: 200 points
- **Tank Enemy**: 500 points
- **Wave Completion**: 100 × level points
- **Level Completion**: 500 × level points + 25 health

## 🛠️ Technical Details

- **Engine**: HTML5 Canvas with vanilla JavaScript
- **Architecture**: Object-oriented design with separate classes for game entities
- **Performance**: Optimized collision detection and particle systems
- **Persistence**: LocalStorage for high score tracking
- **Responsive**: Works on desktop and mobile browsers

## 📁 Project Structure

```
retro-shooter/
├── shooter-game.html    # Main game HTML file
├── shooter-game.css     # Game styling and UI
├── shooter-game.js      # Game engine and logic
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## 🚀 Running the Game

Simply open `shooter-game.html` in your web browser. No build process or dependencies required!

## 🎨 Game Classes

- **Game**: Main game controller and state management
- **Player**: Player character with movement and shooting
- **Enemy**: Different enemy types with AI behavior
- **Bullet**: Projectile physics and collision detection
- **Particle**: Visual effects system

## 🔧 Development

This game is built entirely with vanilla JavaScript, HTML, and CSS. To modify:

1. Edit `shooter-game.js` for game logic changes
2. Edit `shooter-game.css` for visual changes
3. Edit `shooter-game.html` for UI structure changes

## 📝 Future Enhancements

Potential features for future versions:
- Sound effects and background music
- Power-ups and weapon upgrades
- Boss battles
- More enemy types and behaviors
- Achievement system
- Multiplayer support

## 🎯 Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

This project is open source and available for educational and entertainment purposes.

---

**Created with ❤️ using HTML5 Canvas and JavaScript**