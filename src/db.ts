import Dexie, { type EntityTable } from 'dexie'
import type { DevTask, Game, Issue, Meal, Memo, Plan, PlayLog, Project, Settings, WaterLog, WorkLog } from './types'
export class PersonalDb extends Dexie {
  plans!: EntityTable<Plan,'id'>; memos!: EntityTable<Memo,'id'>; projects!: EntityTable<Project,'id'>; devTasks!: EntityTable<DevTask,'id'>; issues!: EntityTable<Issue,'id'>; workLogs!: EntityTable<WorkLog,'id'>; meals!: EntityTable<Meal,'id'>; waterLogs!: EntityTable<WaterLog,'id'>; games!: EntityTable<Game,'id'>; playLogs!: EntityTable<PlayLog,'id'>; settings!: EntityTable<Settings,'id'>
  constructor() { super('personal-life-app'); this.version(1).stores({ plans:'id,date,completed', memos:'id,archived', projects:'id,status', devTasks:'id,projectId,status', issues:'id,projectId,status', workLogs:'id,date,projectId', meals:'id,date,mealType', waterLogs:'id,date', games:'id,status', playLogs:'id,gameId,date', settings:'id' }) }
}
export const db = new PersonalDb()
export const backupTables = ['plans','memos','projects','devTasks','issues','workLogs','meals','waterLogs','games','playLogs','settings'] as const
export async function exportBackup() { const data: Record<string, unknown> = {}; for (const table of backupTables) data[table] = await db.table(table).toArray(); return { app:'personal-life-app', formatVersion:1, exportedAt:new Date().toISOString(), data } }
export async function restoreBackup(raw: unknown) { const b = raw as { app?:string; formatVersion?:number; data?:Record<string, unknown[]> }; if (b.app !== 'personal-life-app' || b.formatVersion !== 1 || !b.data) throw new Error('备份文件格式不正确或版本不支持'); await db.transaction('rw', db.tables, async () => { for (const table of backupTables) { await db.table(table).clear(); const rows=b.data![table] || []; if (rows.length) await db.table(table).bulkAdd(rows) } }) }
