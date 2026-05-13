"use client"

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function PremiumLoader() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    let isPageLoaded = document.readyState === 'complete'
    let minimumTimeElapsed = false

    const hideWhenReady = () => {
      if (isPageLoaded && minimumTimeElapsed) {
        setIsVisible(false)
      }
    }

    const minimumTimer = window.setTimeout(() => {
      minimumTimeElapsed = true
      hideWhenReady()
    }, 1700)

    const handlePageLoad = () => {
      isPageLoaded = true
      hideWhenReady()
    }

    window.addEventListener('load', handlePageLoad)
    hideWhenReady()

    return () => {
      window.clearTimeout(minimumTimer)
      window.removeEventListener('load', handlePageLoad)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] grid place-items-center overflow-hidden bg-[#070707]"
          aria-label="Loading experience"
          role="status"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,191,126,0.2),transparent_40%),radial-gradient(circle_at_70%_80%,rgba(138,168,199,0.14),transparent_38%)]" />

          <motion.div
            animate={{ scale: [1, 1.015, 1], opacity: [0.9, 1, 0.9] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex flex-col items-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 7.2, ease: 'linear', repeat: Infinity }}
              className="relative h-24 w-24 rounded-full bg-[conic-gradient(from_0deg,rgba(245,191,126,0.08),rgba(245,191,126,0.75),rgba(245,191,126,0.08))] p-[1px]"
            >
              <div className="relative flex h-full w-full items-center justify-center rounded-full border border-amber-200/35 bg-black/85">
                <span className="font-serif text-4xl text-amber-100">A</span>

                <motion.span
                  animate={{ x: ['-220%', '220%'] }}
                  transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute h-[1px] w-10 bg-gradient-to-r from-transparent via-amber-200 to-transparent"
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0.3, y: 8 }}
              animate={{ opacity: [0.45, 1, 0.45], y: [8, 0, 8] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-7 font-serif text-lg tracking-[0.22em] text-amber-100/90"
            >
              CURATING YOUR EVENING
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-2 text-xs uppercase tracking-[0.34em] text-slate-300"
            >
              Please wait
            </motion.p>
          </motion.div>

          <motion.div
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-14 left-1/2 h-[2px] w-44 -translate-x-1/2 overflow-hidden rounded-full bg-white/10"
          >
            <motion.span
              animate={{ x: ['-70%', '140%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-full w-20 bg-gradient-to-r from-transparent via-amber-200 to-transparent"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
