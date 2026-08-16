import { afterEach, describe, expect, it } from 'vitest'
import { db, exportBackup, restoreBackup } from './db'
import type { Settings } from './types'
describe('本地数据与备份', () => { afterEach(async()=>db.delete()); it('保存计划并导出、恢复完整备份', async()=>{ await db.open(); await db.plans.add({id:'p1',date:'2026-08-16',title:'完成原型',category:'工作',priority:'高',completed:false}); const settings:Settings={id:'app',theme:'light',homeSummary:true,health:{enabled:false}}; await db.settings.put(settings); const backup=await exportBackup(); await db.plans.clear(); await restoreBackup(backup); expect((await db.plans.get('p1'))?.title).toBe('完成原型'); expect((await db.settings.get('app'))?.theme).toBe('light') }); it('拒绝无效备份', async()=>{ await expect(restoreBackup({})).rejects.toThrow('备份文件格式不正确') }) })
