import { createContext, useContext, useState, ReactNode } from 'react'

export type DropdownAnimation = 'fade' | 'scale' | 'slide-down' | 'slide-up' | 'slide-left' | 'slide-right' | 'bounce'
export type DropdownTrigger = 'click' | 'hover' | 'focus' | 'manual'
export type DropdownPosition = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end'
export type DropdownSize = 'sm' | 'md' | 'lg' | 'xl'
export type DropdownTheme = 'default' | 'minimal' | 'bordered' | 'filled' | 'glass'

interface DropdownContextType {
  defaultAnimation: DropdownAnimation
  setDefaultAnimation: (animation: DropdownAnimation) => void
  defaultTrigger: DropdownTrigger
  setDefaultTrigger: (trigger: DropdownTrigger) => void
  defaultPosition: DropdownPosition
  setDefaultPosition: (position: DropdownPosition) => void
  defaultSize: DropdownSize
  setDefaultSize: (size: DropdownSize) => void
  defaultTheme: DropdownTheme
  setDefaultTheme: (theme: DropdownTheme) => void
  animationDuration: number
  setAnimationDuration: (duration: number) => void
  closeOnClick: boolean
  setCloseOnClick: (close: boolean) => void
  showBackdrop: boolean
  setShowBackdrop: (show: boolean) => void
  hoverDelay: number
  setHoverDelay: (delay: number) => void
}

const DropdownContext = createContext<DropdownContextType | undefined>(undefined)

export const useDropdownContext = () => {
  const context = useContext(DropdownContext)
  if (context === undefined) {
    throw new Error('useDropdownContext must be used within a DropdownProvider')
  }
  return context
}

interface DropdownProviderProps {
  children: ReactNode
}

const DropdownProvider = ({ children }: DropdownProviderProps) => {
  const [defaultAnimation, setDefaultAnimation] = useState<DropdownAnimation>('scale')
  const [defaultTrigger, setDefaultTrigger] = useState<DropdownTrigger>('click')
  const [defaultPosition, setDefaultPosition] = useState<DropdownPosition>('bottom-start')
  const [defaultSize, setDefaultSize] = useState<DropdownSize>('md')
  const [defaultTheme, setDefaultTheme] = useState<DropdownTheme>('default')
  const [animationDuration, setAnimationDuration] = useState(200)
  const [closeOnClick, setCloseOnClick] = useState(true)
  const [showBackdrop, setShowBackdrop] = useState(false)
  const [hoverDelay, setHoverDelay] = useState(300)

  return (
    <DropdownContext.Provider value={{
      defaultAnimation,
      setDefaultAnimation,
      defaultTrigger,
      setDefaultTrigger,
      defaultPosition,
      setDefaultPosition,
      defaultSize,
      setDefaultSize,
      defaultTheme,
      setDefaultTheme,
      animationDuration,
      setAnimationDuration,
      closeOnClick,
      setCloseOnClick,
      showBackdrop,
      setShowBackdrop,
      hoverDelay,
      setHoverDelay,
    }}>
      {children}
    </DropdownContext.Provider>
  )
}

export default DropdownProvider