'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface HistoryItem {
  id: number
  type: 'input' | 'system'
  text: string
}

const RESPONSE = 'your input will not be taken into account, clear? [y/n]'

export default function TerminalInput() {
  const [inputValue, setInputValue]       = useState('')
  const [history, setHistory]             = useState<HistoryItem[]>([])
  const [awaitingClear, setAwaitingClear] = useState(false)
  const [clearing, setClearing]           = useState(false)
  const [responseText, setResponseText]   = useState('')
  const [isTyping, setIsTyping]           = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const idRef    = useRef(0)

  // Character-by-character response typewriter
  useEffect(() => {
    if (!isTyping) return
    let idx = 0
    setResponseText('')
    const iv = setInterval(() => {
      idx++
      setResponseText(RESPONSE.slice(0, idx))
      if (idx >= RESPONSE.length) {
        clearInterval(iv)
        setIsTyping(false)
        setAwaitingClear(true)
      }
    }, 18)
    return () => clearInterval(iv)
  }, [isTyping])

  const handleSubmit = useCallback(() => {
    const val = inputValue.trim()
    setInputValue('')

    if (awaitingClear) {
      setHistory(prev => [...prev, { id: ++idRef.current, type: 'input', text: val }])
      setResponseText('')
      setAwaitingClear(false)

      if (val.toLowerCase() === 'y') {
        setClearing(true)
        setTimeout(() => {
          setHistory([])
          setClearing(false)
        }, 700)
      } else {
        setTimeout(() => {
          setHistory(prev => [...prev, { id: ++idRef.current, type: 'system', text: 'you really thought that would stop us.' }])
          setTimeout(() => {
            setClearing(true)
            setTimeout(() => {
              setHistory([])
              setClearing(false)
            }, 700)
          }, 1200)
        }, 120)
      }
      return
    }

    if (!val) return
    setHistory(prev => [...prev, { id: ++idRef.current, type: 'input', text: val }])
    setIsTyping(true)
  }, [inputValue, awaitingClear])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') { e.preventDefault(); handleSubmit() }
  }

  return (
    <div className="mt-5 cursor-text select-none" onClick={() => inputRef.current?.focus()}>

      {/* Hidden real input */}
      <input
        ref={inputRef}
        value={inputValue}
        onChange={e => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="sr-only"
        autoFocus
        spellCheck={false}
        autoComplete="off"
      />

      {/* History + response — fades out together on clear */}
      <motion.div
        animate={
          clearing
            ? { opacity: 0, y: -10, filter: 'blur(6px)' }
            : { opacity: 1, y: 0,   filter: 'blur(0px)' }
        }
        transition={{ duration: 0.55, ease: 'easeIn' }}
      >
        <AnimatePresence>
          {history.map((item) => (
            <motion.p
              key={item.id}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.18 }}
              className="text-xs mb-1"
            >
              {item.type === 'input' ? (
                <>
                  <span className="text-phosphor/50">~/seto</span>
                  <span className="text-ash-muted"> $ </span>
                  <span className="text-ash-dim">{item.text}</span>
                </>
              ) : (
                <span className="text-ash-muted pl-4">{'>'} {item.text}</span>
              )}
            </motion.p>
          ))}
        </AnimatePresence>

        {/* Typing response */}
        {responseText && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-ash-muted mb-1 pl-4"
          >
            {'>'} {responseText}
            {isTyping && <span className="text-ash animate-blink ml-0.5">█</span>}
          </motion.p>
        )}
      </motion.div>

      {/* Active input prompt */}
      {!clearing && !isTyping && (
        <motion.p
          key={awaitingClear ? 'yn-prompt' : 'main-prompt'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="text-xs"
        >
          <span className="text-phosphor/50">~/seto</span>
          <span className="text-ash-muted"> $ </span>
          <span className="text-ash-dim">{inputValue}</span>
          <span className="text-ash animate-blink">█</span>
        </motion.p>
      )}
    </div>
  )
}
