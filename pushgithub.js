#!/usr/bin/env node
// pushgithub.js - Automatisches Git Push-Skript für nebawebseite

const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

// Farben für Terminal-Ausgabe
const colors = {
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
    reset: '\x1b[0m'
};

// Projekt-Pfad
const PROJECT_PATH = '/home/chrys/ausgithup/nebawebseite';
const GIT_REPO = 'https://github.com/yahneba9-ux/nebawebseite.git';

// Hilfsfunktion für farbige Ausgabe
function log(message, color = colors.reset) {
    console.log(`${color}${message}${colors.reset}`);
}

// Git-Befehl ausführen
function runCommand(command, cwd = PROJECT_PATH) {
    return new Promise((resolve, reject) => {
        log(`💻 Ausführen: ${command}`, colors.cyan);
        
        exec(command, { cwd }, (error, stdout, stderr) => {
            if (error) {
                log(`❌ Fehler: ${error.message}`, colors.red);
                if (stderr) log(stderr, colors.red);
                reject(error);
                return;
            }
            
            if (stdout) console.log(stdout);
            if (stderr && !stderr.includes('warning')) {
                log(stderr, colors.yellow);
            }
            
            resolve(stdout);
        });
    });
}

// Hauptfunktion
async function autoPush() {
    log('🚀 Starte automatischen Git Push für nebawebseite...', colors.green);
    log(`📁 Projektpfad: ${PROJECT_PATH}`, colors.cyan);
    
    try {
        // 1. Prüfen ob .git Ordner existiert
        const gitPath = path.join(PROJECT_PATH, '.git');
        if (!fs.existsSync(gitPath)) {
            log('⚠️  .git Ordner nicht gefunden. Initialisiere Repository...', colors.yellow);
            await runCommand('git init');
            await runCommand(`git remote add origin ${GIT_REPO}`);
        }
        
        // 2. Aktuellen Status prüfen
        log('📊 Prüfe Git Status...', colors.cyan);
        await runCommand('git status');
        
        // 3. Alle Änderungen hinzufügen
        log('📁 Füge alle Änderungen hinzu...', colors.cyan);
        await runCommand('git add .');
        
        // 4. Commit mit Zeitstempel erstellen
        const timestamp = new Date().toISOString()
            .replace(/T/, ' ')
            .replace(/\..+/, '');
        const commitMessage = `Auto-update: ${timestamp}`;
        
        log(`💾 Erstelle Commit: "${commitMessage}"`, colors.cyan);
        await runCommand(`git commit -m "${commitMessage}"`);
        
        // 5. Aktuellen Branch ermitteln
        const branchOutput = await runCommand('git branch --show-current');
        const currentBranch = branchOutput.trim() || 'main';
        
        // 6. Pushen
        log(`⬆️  Pushe zu GitHub (${currentBranch})...`, colors.cyan);
        await runCommand(`git push -u origin ${currentBranch}`);
        
        log('✅ Erfolgreich zu GitHub gepusht!', colors.green);
        log(`🌐 Repository: ${GIT_REPO}`, colors.cyan);
        
        // 7. Optional: Next.js build
        log('🔨 Prüfe ob Next.js build nötig ist...', colors.cyan);
        if (fs.existsSync(path.join(PROJECT_PATH, 'package.json'))) {
            const packageJson = JSON.parse(
                fs.readFileSync(path.join(PROJECT_PATH, 'package.json'), 'utf8')
            );
            
            if (packageJson.scripts && packageJson.scripts.build) {
                log('🏗️  Starte Next.js build...', colors.cyan);
                await runCommand('bun run build');
            }
        }
        
        // 8. Finaler Status
        log('\n📈 Finaler Status:', colors.green);
        await runCommand('git log --oneline -3');
        
    } catch (error) {
        log(`�️  Fehler beim automatischen Push: ${error.message}`, colors.red);
        log('🔄 Versuche Alternative: Force Push...', colors.yellow);
        
        try {
            await runCommand('git push --force-with-lease');
            log('✅ Force Push erfolgreich!', colors.green);
        } catch (forceError) {
            log('❌ Auch Force Push fehlgeschlagen.', colors.red);
            log('ℹ️  Tipp: Manuell prüfen mit:', colors.cyan);
            log('     cd /home/chrys/ausgithup/nebawebseite', colors.cyan);
            log('     git status', colors.cyan);
            process.exit(1);
        }
    }
}

// 9. Mit Bun starten
if (require.main === module) {
    // Prüfen ob Bun installiert ist
    exec('which bun', (error) => {
        if (error) {
            log('⚠️  Bun nicht gefunden. Installiere zuerst:', colors.yellow);
            log('    curl -fsSL https://bun.sh/install | bash', colors.cyan);
            log('    Oder nutze Node.js: node pushgithub.js', colors.cyan);
            process.exit(1);
        }
        
        autoPush().catch(error => {
            log(`❌ Unerwarteter Fehler: ${error}`, colors.red);
            process.exit(1);
        });
    });
}