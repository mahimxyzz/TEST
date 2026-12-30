import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config/index';
import { db } from '../database/connection';

export interface Theme {
    id: string;
    name: string;
    mode: 'dark' | 'light';
    blurb: string;
    bg: string;
    surface: string;
    accent: string;
    text: string;
}

const KEY = 'settings:nova:theme';

export const themes: Theme[] = JSON.parse(
    fs.readFileSync(path.join(config.paths.frontendPublicDir, 'nova/themes.json'), 'utf8')
);

export function isTheme(id: string): boolean {
    return themes.some((t) => t.id === id);
}

export async function getPanelTheme(): Promise<string> {
    const row = await db.queryOne<{ value: string }>('SELECT value FROM settings WHERE `key` = ?', [KEY]);
    return row && isTheme(row.value) ? row.value : themes[0].id;
}

export async function setPanelTheme(id: string): Promise<void> {
    if (!isTheme(id)) throw new Error('Unknown theme.');
    const row = await db.queryOne('SELECT id FROM settings WHERE `key` = ?', [KEY]);
    if (row) {
        await db.execute('UPDATE settings SET value = ? WHERE `key` = ?', [id, KEY]);
    } else {
        await db.execute('INSERT INTO settings (`key`, value) VALUES (?, ?)', [KEY, id]);
    }
}
