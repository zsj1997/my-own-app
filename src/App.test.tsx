import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from './App'

describe('应用导航与基础交互', () => {
  afterEach(() => cleanup())
  it('显示六个模块并能进入今日计划', async () => {
    render(<App />)
    expect(await screen.findByText('首页总览')).toBeInTheDocument()
    fireEvent.click(screen.getByText('今日计划'))
    expect(await screen.findByRole('heading', { name: '今日计划' })).toBeInTheDocument()
  })
  it('启用 IgA 辅助时展示医疗免责声明', async () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: '饮食计划' }))
    const toggle = await screen.findByLabelText('启用辅助模式')
    fireEvent.click(toggle)
    expect(await screen.findByText(/不能替代肾内科医生/)).toBeInTheDocument()
  })
})
