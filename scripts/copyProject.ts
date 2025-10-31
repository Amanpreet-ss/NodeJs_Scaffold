import fs from 'fs-extra';
import path from 'path';
import { createInterface } from 'readline';
import { exec } from 'child_process';
import fg from 'fast-glob';

const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
});

const DEFAULT_REPO = 'https://github.com/Amanpreet-ss/NodeJs_Scaffold.git';

function runCommand(cmd: string, cwd?: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const p = exec(cmd, { cwd }, (err, stdout, stderr) => {
            if (err) return reject(err);
            if (stdout) process.stdout.write(stdout);
            if (stderr) process.stderr.write(stderr);
            resolve();
        });
        p.stdout?.pipe(process.stdout);
        p.stderr?.pipe(process.stderr);
    });
}

async function getIgnorePatterns(repoDir: string): Promise<string[]> {
    const gitignorePath = path.join(repoDir, '.gitignore');
    try {
        const content = await fs.readFile(gitignorePath, 'utf8');
        return content
            .split('\n')
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith('#'))
            .map((pattern) => pattern.replace(/^\//, ''));
    } catch (error) {
        console.warn('No .gitignore file found in cloned repo, proceeding without exclusions');
        return [];
    }
}

async function removeIgnoredFiles(targetDir: string, patterns: string[]) {
    if (!patterns.length) return;
    for (const pattern of patterns) {
        try {
            const matches = await fg(pattern, { cwd: targetDir, dot: true, onlyFiles: false, absolute: true });
            for (const match of matches) {
                await fs.remove(match);
                const rel = path.relative(targetDir, match);
                console.log(`Removed ignored: ${rel}`);
            }
        } catch (err) {
            console.warn(`Failed to process pattern '${pattern}':`, (err as any).message || err);
        }
    }
}

async function cloneAndPrepareRepo(repoUrl: string, targetDir: string) {
    try {
        // Ensure parent target dir exists, but don't try to create the drive root (e.g. "D:\")
        const parentDir = path.dirname(targetDir);
        const root = path.parse(targetDir).root;
        if (parentDir && parentDir !== root) {
            await fs.ensureDir(parentDir);
        }

        if (await fs.pathExists(targetDir)) {
            const files = await fs.readdir(targetDir);
            if (files.length > 0) {
                throw new Error(`Target directory '${targetDir}' already exists and is not empty.`);
            }
        }

        console.log(`Cloning ${repoUrl} into ${targetDir} ...`);
        await runCommand(`git clone --depth 1 ${repoUrl} "${targetDir}"`);

        const gitFolder = path.join(targetDir, '.git');
        if (await fs.pathExists(gitFolder)) {
            await fs.remove(gitFolder);
            console.log('Removed .git folder from cloned repo');
        }

        const ignorePatterns = await getIgnorePatterns(targetDir);
        console.log('Ignore patterns found:', ignorePatterns);
        await removeIgnoredFiles(targetDir, ignorePatterns);

        console.log('\nRepository cloned and cleaned successfully!');
        console.log(`Target: ${targetDir}`);
    } catch (error: any) {
        console.error('Error cloning/preparing repo:', error.message || error);
        throw error;
    }
}

rl.question('Enter target directory path: ', async (targetDirInput) => {
    try {
        const targetDir = path.resolve(targetDirInput || '.');
        console.log(`\nCloning project into: ${targetDir}\n`);

        await cloneAndPrepareRepo(DEFAULT_REPO, targetDir);
    } catch (err) {
        console.error(err);
    } finally {
        rl.close();
    }
});
