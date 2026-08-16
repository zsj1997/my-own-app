export type Theme = 'light' | 'dark'
export type Plan = { id: string; date: string; title: string; category: string; priority: '高'|'中'|'低'; completed: boolean; note?: string }
export type Memo = { id: string; text: string; archived: boolean; createdAt: string }
export type Project = { id: string; name: string; status: '进行中'|'已归档'; description?: string }
export type DevTask = { id: string; projectId: string; title: string; status: '待开始'|'进行中'|'已完成'; priority: '高'|'中'|'低' }
export type Issue = { id: string; projectId: string; title: string; status: '未解决'|'已解决'; blocker?: string; solution?: string }
export type WorkLog = { id: string; date: string; projectId: string; done: string; next: string }
export type Meal = { id: string; date: string; mealType: '早餐'|'午餐'|'晚餐'|'加餐'; name: string; amount?: string; sodium?: number; protein?: number }
export type WaterLog = { id: string; date: string; amount: number }
export type Game = { id: string; name: string; platform?: string; status: '想玩'|'游玩中'|'搁置'|'已完成'; minutes: number; progress?: string; rating?: number; note?: string }
export type PlayLog = { id: string; gameId: string; date: string; minutes: number; note?: string }
export type HealthProfile = { enabled: boolean; sodiumGoal?: number; proteinGoal?: number; fluidGoal?: number; potassiumGoal?: number; phosphorusGoal?: number; effectiveDate?: string; note?: string }
export type Settings = { id: 'app'; theme: Theme; lastBackup?: string; homeSummary: boolean; health: HealthProfile }
export type Recipe = { id: string; name: string; mealType: string; ingredients: string; steps: string; sodium?: number; protein?: number; premise: string; warning: string; source: string; reviewedAt: string }
export const id = () => crypto.randomUUID()
export const today = () => new Date().toISOString().slice(0, 10)
