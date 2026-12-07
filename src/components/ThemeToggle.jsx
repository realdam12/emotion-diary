import { useLayoutEffect, useState } from 'react'
import Button from './Button'

const themeKey = 'movie-log-theme'

export default function ThemeToggle() {
    const [dark, setDark] = useState(() => {
        try {
            return localStorage.getItem(themeKey) === 'dark'
        } catch {
            return false
        }
    })

    useLayoutEffect(() => {
        const theme = dark ? 'dark' : 'light'
        document.documentElement.dataset.theme = theme

        try {
            localStorage.setItem(themeKey, theme)
        } catch (error) {
            console.warn('테마 설정을 저장하지 못했습니다.', error)
        }
    }, [dark])

    return (
        <div className="theme-toggle">
            <Button
                text={dark ? '라이트 모드' : '다크 모드'}
                onClick={() => setDark(current => !current)}
            />
        </div>
    )
}