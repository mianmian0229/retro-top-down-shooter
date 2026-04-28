# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Git Workflow Requirements

**CRITICAL: All changes must be committed to Git with clean commit messages and pushed to GitHub immediately.**

- After every meaningful change or feature addition, you MUST:
  1. `git add .` - Stage all modified files
  2. `git commit -m "descriptive commit message"` - Commit with clear message
  3. `git push` - Push to GitHub repository

- **Commit Message Guidelines:**
  - Use present tense: "Add enemy AI system" not "Added enemy AI system"
  - Be specific and descriptive
  - Include what was changed and why if relevant
  - Examples: "feat: Add boss battle system", "fix: Resolve collision detection bug", "style: Update retro UI colors"

- **Never leave uncommitted work** - This ensures we can always revert changes and maintain project history

## Project Overview

This is a retro-style top-down shooter game built with vanilla HTML5 Canvas, CSS, and JavaScript. The game features wave-based enemy spawning, multiple enemy types, progressive difficulty, and a complete UI system with menus and score tracking.

## Development Commands

### Running the Game
- **Open in browser**: Simply open `shooter-game.html` in any modern web browser
- **Development server**: No build process required - pure client-side implementation
- **Testing**: Manual testing by playing the game in browser

### Code Structure
The project follows a single-page application architecture with three main files:

1. **shooter-game.html** - Main HTML structure with game screens and UI elements
2. **shooter-game.css** - Retro styling with green-on-black terminal aesthetic
3. **shooter-game.js** - Complete game engine with object-oriented design

### Key Architecture Components

#### Game Engine Classes
- **Game**: Main controller managing game state, screens, and game loop
- **Player**: Character entity with movement, shooting, and health systems
- **Enemy**: Base enemy class with three variants (basic, fast, tank)
- **Bullet**: Projectile system for player and enemy weapons
- **Particle**: Visual effects system for explosions and impacts

#### Game Systems
- **Screen Management**: Menu, game, pause, game over, high scores, controls
- **Input Handling**: Keyboard (WASD/arrows) for movement, mouse for aiming/shooting
- **Collision Detection**: Circle-based collision system for all game entities
- **Wave System**: Progressive enemy spawning with increasing difficulty
- **Score System**: Points, high scores with localStorage persistence
- **Level Progression**: 3 waves per level with boss encounters every 5th level

#### State Management
- **Game States**: mainMenu → gameScreen ↔ pauseMenu → gameOverScreen
- **Persistence**: High scores saved to localStorage
- **Entity Management**: Object pooling for bullets and particles

### File Organization
```
retro-top-down-shooter/
├── shooter-game.html    # HTML structure and UI screens
├── shooter-game.css     # Retro styling and animations
├── shooter-game.js      # Complete game engine (2300+ lines)
├── README.md           # Project documentation
├── CLAUDE.md          # This file
└── .gitignore         # Git configuration
```

### Modification Guidelines

#### Adding New Features
1. **New Enemy Types**: Extend Enemy class in shooter-game.js, add to spawn logic
2. **Power-ups**: Create new entity class, add spawn logic, implement effects
3. **Weapons**: Extend Player class with weapon system, modify shooting logic
4. **Visual Effects**: Add to Particle class or create new effect systems

#### Performance Considerations
- Use object pooling for frequently created/destroyed entities
- Optimize collision detection with spatial partitioning for large enemy counts
- Minimize canvas state changes in render loop
- Use requestAnimationFrame for smooth 60fps gameplay

#### Browser Compatibility
- Target modern browsers (Chrome 60+, Firefox 55+, Safari 12+, Edge 79+)
- No external dependencies or build tools required
- Pure vanilla JavaScript with HTML5 Canvas API

### Testing Strategy
- **Manual Testing**: Play through different game scenarios
- **Edge Cases**: Test boundary conditions, rapid input, performance with many entities
- **Cross-browser**: Verify functionality across target browsers
- **Mobile**: Test touch controls if implemented

### Deployment
- **GitHub Pages**: Can be deployed directly from repository
- **Static Hosting**: Any static file hosting service
- **Local Development**: Open HTML file directly in browser

This codebase represents a complete, production-ready browser game with professional architecture patterns and can be extended with additional features while maintaining code quality and performance.