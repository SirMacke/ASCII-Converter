#!/usr/bin/env node
import { main } from './main.js';

// The reader is allowed to stop early, as in "| head" or on quitting less.
process.stdout.on('error', (error: NodeJS.ErrnoException) => {
  if (error.code === 'EPIPE') process.exit(0);
  throw error;
});

process.exitCode = await main(process.argv.slice(2));
