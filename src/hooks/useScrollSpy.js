import { useEffect, useState } from 'react'

export function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState('')
  const key = ids.join('|')

  useEffect(() => {
    const sectionIds = key.split('|')
    let frame = null

    const update = () => {
      frame = null
      const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 320)
      let current = ''

      sectionIds.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= marker) current = id
      })

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8
      if (atBottom) current = sectionIds.at(-1)

      setActiveId(current)
    }

    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [key])

  return activeId
}
