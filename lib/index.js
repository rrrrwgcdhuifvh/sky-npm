#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ASCII Banner
const banner = `
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║          ███████╗██╗  ██╗██╗   ██╗    ███╗   ██╗██████╗ ║
║          ██╔════╝██║ ██╔╝╚██╗ ██╔╝    ████╗  ██║██╔══██╗║
║          ███████╗█████╔╝  ╚████╔╝     ██╔██╗ ██║██████╔╝║
║          ╚════██║██╔═██╗   ╚██╔╝      ██║╚██╗██║██╔═══╝ ║
║          ███████║██║  ██╗   ██║       ██║ ╚████║██║     ║
║          ╚══════╝╚═╝  ╚═╝   ╚═╝       ╚═╝  ╚═══╝╚═╝     ║
║                                                            ║
║        🚀 WhatsApp Bot Framework v1.0.0                   ║
║        Optimized for Termux, VPS & Pterodactyl          ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
`;

async function initializeBot() {
  console.clear();
  console.log(banner);
  
  console.log('\n┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓');
  console.log('┃  $ INITIALIZING BOT...                   ┃');
  
  // Simulate loading
  await simulateLoading('LOADING MODULES', 3000);
  console.log('┃  $ LOADING MODULES... ████████████ 100%┃');
  
  await simulateLoading('ESTABLISHING CONNECTION', 2000);
  console.log('┃  $ ESTABLISHING CONNECTION...            ┃');
  
  console.log('┃  ╔════════════════════════════════╗   ┃');
  console.log('┃  ║    [ bot whatsapp ]              ║   ┃');
  console.log('┃  ║    Version 1.0.0                ║   ┃');
  console.log('┃  ╚════════════════════════════════╝   ┃');
  console.log('┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫');
  console.log('┃  🔑 PAIRING CODE                     ┃');
  console.log('┃  ┌──────────────────────┐            ┃');
  console.log('┃  │  > [GENERATING...] <  │            ┃');
  console.log('┃  └──────────────────────┘            ┃');
  console.log('┃  ⚠ WAITING FOR SCAN...              ┃');
  console.log('┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛\n');
  
  // Start the bot
  try {
    const { SkyBot } = await import('./bot.js');
    const bot = new SkyBot();
    await bot.start();
  } catch (error) {
    console.error('❌ Error starting bot:', error.message);
    process.exit(1);
  }
}

function simulateLoading(text, duration) {
  return new Promise(resolve => setTimeout(resolve, duration));
}

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\n[!] Bot stopped by user');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n\n[!] Bot terminated');
  process.exit(0);
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

initializeBot().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
