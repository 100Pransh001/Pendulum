# Inverted Cart Pendulum RL Simulator

## Overview
An interactive physics simulation demonstrating an inverted cart pendulum system with both manual control and reinforcement learning-based autonomous balancing. Users can attempt to manually balance the pendulum or watch an RL agent learn to maintain equilibrium while dealing with environmental disturbances.

## Recent Changes
- **2025-10-30**: Initial project setup with complete frontend implementation
  - Created data schemas for simulation state and physics configuration
  - Built interactive canvas-based simulation with real-time physics rendering
  - Implemented manual and auto (RL) control modes with mode switcher
  - Added earthquake and wind environmental effects with toggle controls
  - Created training metrics display showing epochs and correction rounds
  - Implemented physics data panel with real-time metrics
  - Added dark/light theme support with theme toggle

## Project Architecture

### Frontend Structure
- **Pages**:
  - `home.tsx`: Main simulation page with all controls and visualization
  
- **Components**:
  - `simulation-canvas.tsx`: HTML5 Canvas rendering of cart, pendulum, and environmental effects
  - `physics-metrics.tsx`: Real-time display of cart position, pole angle, velocities
  - `training-metrics.tsx`: RL training progress with epoch counter and correction rounds
  - `mode-toggle.tsx`: Dark/light theme switcher
  
### Data Models (`shared/schema.ts`)
- `SimulationState`: Current state of the simulation including positions, velocities, mode, and environmental toggles
- `PhysicsConfig`: Physics parameters like gravity, mass, pole length, damping
- `Action`: Force actions applied to the cart with timestamps

### Physics Implementation
- **Inverted Pendulum Dynamics**: Uses classical mechanics equations with:
  - Gravity: 9.81 m/s²
  - Cart mass: 1.0 kg
  - Pole mass: 0.1 kg
  - Pole length: 1.0 m
  - Damping: 0.1 (pole angular), 0.5 (cart linear)
  
- **Control Systems**:
  - Manual: User applies discrete left/right forces via buttons
  - Auto (RL): Q-learning algorithm with state discretization and exploration-exploitation strategy
  
- **Environmental Disturbances**:
  - Earthquake: Sinusoidal base shaking with visual indicators
  - Wind: Constant directional force with animated icons

### Features
- ✅ Interactive canvas simulation with optimized 60fps rendering (single persistent animation loop)
- ✅ Manual control mode with directional buttons
- ✅ Auto RL mode with Q-learning algorithm (`lib/q-learning.ts`)
  - State space discretization for cart position, velocity, pole angle, and angular velocity
  - Epsilon-greedy exploration with decay (0.3 → 0 over time)
  - Reward function based on pole angle and cart position
  - Real-time learning with Q-value updates
- ✅ Earthquake toggle with base shaking effect
- ✅ Wind toggle with directional controls
- ✅ Real-time physics metrics display
- ✅ Training metrics with epoch counter (tracks 50-epoch correction rounds)
- ✅ Balance status indicator
- ✅ Reset functionality (clears Q-table for fresh learning)
- ✅ Dark/light theme support
- ✅ Responsive design for desktop and tablet

## User Preferences
- Clean, scientific visualization aesthetic
- Material Design principles with focus on functionality
- Real-time data clarity is prioritized
- Smooth animations and visual feedback for all interactions

## Completed Implementation
- ✅ Q-learning RL algorithm with discretized state space
- ✅ Backend API for simulation state storage (optional persistence)
- ✅ Real-time training visualization with epoch tracking
- ✅ Physics simulation with damping and environmental effects
- ✅ All design guidelines followed (proper button sizing, gap utilities)
- ✅ Optimized canvas rendering with single animation loop

## Potential Enhancements
1. Deep Q-Network (DQN) with TensorFlow.js for continuous state space
2. Training history graphs and performance charts
3. Save/load functionality for trained Q-tables
4. Additional environmental challenges (variable gravity, obstacles)
5. Multi-agent comparison (different RL algorithms side-by-side)
