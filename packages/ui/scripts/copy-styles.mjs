import { cpSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
cpSync(resolve(__dirname, '../src/styles.css'), resolve(__dirname, '../dist/styles.css'));
console.log('Copied styles.css');
