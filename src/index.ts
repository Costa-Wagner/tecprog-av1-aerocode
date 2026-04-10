// ============================================================
// index.ts — Ponto de entrada do sistema Aerocode
// ============================================================
// Este é o primeiro arquivo executado quando o sistema inicia.
// Sua única responsabilidade é chamar o menu principal da CLI.
// ============================================================

import { iniciarSistema } from './cli/menu';
import { execSync } from 'child_process';

if (process.platform === 'win32') {
  execSync('chcp 65001', { stdio: 'ignore' });
}

iniciarSistema();
