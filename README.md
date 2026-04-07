# 🌌 Virtual Cosmos
### *A place for digital explorers to meet, talk, and discover.*

[**Live Demo ✨**](https://virtual-cosmos-demo-link.com)

**Virtual Cosmos** isn't just a grid of pixels—it's a high-fidelity playground where I've experimented with real-time social dynamics. Think of it as a digital lounge where your identity is as unique as a robot avatar and your voice only carries to those you're standing next to.

---

## 👋 The Experience

Imagine stepping into a vast, glowing void. You aren't alone, but you aren't overwhelmed either. Here's what it feels like to be an "Explorer":

### 🤖 Your Digital Twin
Before you even step foot in the cosmos, you get to choose your nickname. I've hooked this up to the **Dicebear Bottts API**, so every name generates a one-of-a-kind robot avatar. It's your signature look in this world.

### 🤫 The Magic of Proximity
In most chat apps, everyone talks in one big, noisy room. Here, things are more... human. As you wander through the space, you'll see a "Proximity Bubble" around your explorer. When you get close to someone else, a private, ephemeral connection is made. Only then can you start chatting in the sleek sidebar. It's about spontaneous, local interaction.

### ✨ A Living World
The cosmos feels alive. You'll see "Homing Rings" pulsing under your feet, icons showing who's online, and real-time typing indicators that let you know when a nearby friend is about to say something.

---

## 🛠️ The "Under the Hood" Stuff

I built this with a focus on **latencies so low they're invisible**. Here’s the tech stack I chose to make that happen:

*   **Frontend**: React 18 & Vite for a snappy UI.
*   **The Engine**: PixiJS v8. I chose this for the game canvas because it handles thousands of objects with ease while keeping the visuals buttery smooth (60fps).
*   **The Pulse**: Socket.IO. Every movement and message is synchronized across all clients in under 50ms.
*   **Styling**: Tailwind CSS for a professional, dark-mode aesthetic that fits the "cosmic" theme.

---

## 🚀 Getting Your Own Cosmos Ready

Want to try it out? I've made the setup as simple as possible.

### 1. Grab the code
```bash
git clone [repo-url]
cd cosmos
```

### 2. Install everything
I've made a helper script to install dependencies for both the "brain" (server) and the "face" (client) in one go:
```bash
npm run install:all
```

### 3. Flip the switch
I've set up a single command to get everything running at once:
```bash
npm run dev
```
Wait a few seconds, head to `http://localhost:5173`, and you're officially a digital explorer.

---

## 🏗️ How I Built It
I wanted to keep the code as clean as the UI. 
- **Movement**: Throttled to 30ms to save your network while keeping the visuals crisp.
- **Architecture**: I used custom React hooks (`useMovement`, `useProximity`) to keep the "game logic" separate from the "rendering logic". 

*Built with passion for my **Spring 2026 Internship Evaluation**.*
