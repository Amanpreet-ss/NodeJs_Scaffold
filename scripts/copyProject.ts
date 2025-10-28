import fs from 'fs-extra';
import path from 'path';
import { createInterface } from 'readline';

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
});

async function getIgnorePatterns(sourceDir: string): Promise<string[]> {
    const gitignorePath = path.join(sourceDir, '.gitignore');
    try {
        const content = await fs.readFile(gitignorePath, 'utf8');
        return content
            .split('\n')
            .map(line => line.trim())
            .filter(line => line && !line.startsWith('#'))
            .map(pattern => pattern.replace(/^\//, '')); // Remove leading slash
    } catch (error) {
        console.warn('No .gitignore file found, proceeding without exclusions');
        return [];
    }
}

async function shouldCopyFile(file: string, ignorePatterns: string[]): Promise<boolean> {
    const normalizedFile = file.replace(/\\/g, '/');
    return !ignorePatterns.some(pattern => {
        // Convert glob pattern to regex
        const regexPattern = pattern
            .replace(/\./g, '\\.')
            .replace(/\*/g, '.*')
            .replace(/\?/g, '.');
        const regex = new RegExp(`^${regexPattern}|/${regexPattern}`);
        return regex.test(normalizedFile);
    });
}

async function copyProject(sourceDir: string, targetDir: string) {
    try {
        // Get ignore patterns
        const ignorePatterns = await getIgnorePatterns(sourceDir);
        console.log('Ignore patterns:', ignorePatterns);

        // Ensure target directory exists
        await fs.ensureDir(targetDir);

        // Copy function that respects ignore patterns
        const copyRecursive = async (src: string, dest: string) => {
            const stats = await fs.stat(src);
            const relativePath = path.relative(sourceDir, src);

            if (stats.isDirectory()) {
                // Check if directory should be copied
                if (!await shouldCopyFile(relativePath, ignorePatterns)) {
                    console.log(`Skipping ignored directory: ${relativePath}`);
                    return;
                }

                // Create directory
                await fs.ensureDir(dest);

                // Read directory contents
                const files = await fs.readdir(src);

                // Recursively copy contents
                for (const file of files) {
                    await copyRecursive(
                        path.join(src, file),
                        path.join(dest, file)
                    );
                }
            } else {
                // Check if file should be copied
                if (!await shouldCopyFile(relativePath, ignorePatterns)) {
                    console.log(`Skipping ignored file: ${relativePath}`);
                    return;
                }

                // Copy file
                await fs.copy(src, dest);
                console.log(`Copied: ${relativePath}`);
            }
        };

        // Start copying from source to target
        await copyRecursive(sourceDir, targetDir);
        console.log('\nProject copied successfully!');
        console.log(`Source: ${sourceDir}`);
        console.log(`Target: ${targetDir}`);

    } catch (error) {
        console.error('Error copying project:', error);
    }
}

// Get target directory from user input
rl.question('Enter target directory path: ', async (targetDir) => {
    const sourceDir = path.resolve(__dirname, '..');
    targetDir = path.resolve(targetDir);

    console.log(`\nCopying project from: ${sourceDir}`);
    console.log(`To: ${targetDir}\n`);

    await copyProject(sourceDir, targetDir);
    rl.close();
});