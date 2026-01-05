import { useState, useRef, useEffect, ReactNode, cloneElement, isValidElement } from 'react'
import { ChevronDown } from 'lucide-react'
import { useDropdownContext, DropdownAnimation, DropdownTrigger, DropdownPosition, DropdownSize, DropdownTheme } from '../contexts/DropdownContext'

interface DropdownItem {
  id: string
  label: ReactNode
  icon?: ReactNode
  disabled?: boolean
  divider?: boolean
  onClick?: () => void
  submenu?: DropdownItem[]
}

interface DropdownProps {
  trigger: ReactNode
  items: DropdownItem[]
  animation?: DropdownAnimation
  triggerType?: DropdownTrigger
  position?: DropdownPosition
  size?: DropdownSize
  theme?: DropdownTheme
  disabled?: boolean
  className?: string
  onItemClick?: (item: DropdownItem) => void
}

const Dropdown = ({
  trigger,
  items,
  animation,
  triggerType,
  position,
  size,
  theme,
  disabled = false,
  className = '',
  onItemClick
}: DropdownProps) => {
  const {
    defaultAnimation,
    defaultTrigger,
    defaultPosition,
    defaultSize,
    defaultTheme,
    animationDuration,
    closeOnClick,
    showBackdrop,
    hoverDelay
  } = useDropdownContext()

  const [isOpen, setIsOpen] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [hoveredSubmenu, setHoveredSubmenu] = useState<string | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const hoverTimeoutRef = useRef<NodeJS.Timeout>()

  const finalAnimation = animation || defaultAnimation
  const finalTrigger = triggerType || defaultTrigger
  const finalPosition = position || defaultPosition
  const finalSize = size || defaultSize
  const finalTheme = theme || defaultTheme

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        closeDropdown()
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        closeDropdown()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  const openDropdown = () => {
    if (disabled) return
    setIsOpen(true)
    setIsExiting(false)
  }

  const closeDropdown = () => {
    setIsExiting(true)
    setTimeout(() => {
      setIsOpen(false)
      setIsExiting(false)
      setHoveredSubmenu(null)
    }, animationDuration)
  }

  const handleTriggerClick = () => {
    if (finalTrigger === 'click') {
      if (isOpen) {
        closeDropdown()
      } else {
        openDropdown()
      }
    }
  }

  const handleTriggerMouseEnter = () => {
    if (finalTrigger === 'hover') {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
      hoverTimeoutRef.current = setTimeout(openDropdown, hoverDelay)
    }
  }

  const handleTriggerMouseLeave = () => {
    if (finalTrigger === 'hover') {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current)
      }
      hoverTimeoutRef.current = setTimeout(closeDropdown, hoverDelay)
    }
  }

  const handleItemClick = (item: DropdownItem) => {
    if (item.disabled) return
    
    item.onClick?.()
    onItemClick?.(item)
    
    if (closeOnClick && !item.submenu) {
      closeDropdown()
    }
  }

  const getPositionClasses = () => {
    switch (finalPosition) {
      case 'bottom-start':
        return 'top-full left-0 mt-2'
      case 'bottom-end':
        return 'top-full right-0 mt-2'
      case 'top-start':
        return 'bottom-full left-0 mb-2'
      case 'top-end':
        return 'bottom-full right-0 mb-2'
      case 'left-start':
        return 'right-full top-0 mr-2'
      case 'left-end':
        return 'right-full bottom-0 mr-2'
      case 'right-start':
        return 'left-full top-0 ml-2'
      case 'right-end':
        return 'left-full bottom-0 ml-2'
      default:
        return 'top-full left-0 mt-2'
    }
  }

  const getSizeClasses = () => {
    switch (finalSize) {
      case 'sm':
        return 'min-w-32 text-sm'
      case 'md':
        return 'min-w-48 text-base'
      case 'lg':
        return 'min-w-64 text-base'
      case 'xl':
        return 'min-w-80 text-lg'
      default:
        return 'min-w-48 text-base'
    }
  }

  const getThemeClasses = () => {
    switch (finalTheme) {
      case 'minimal':
        return 'bg-white border border-gray-100 shadow-sm'
      case 'bordered':
        return 'bg-white border-2 border-gray-200 shadow-md'
      case 'filled':
        return 'bg-gray-50 border border-gray-200 shadow-lg'
      case 'glass':
        return 'bg-white/80 backdrop-blur-sm border border-white/20 shadow-xl'
      default:
        return 'bg-white border border-gray-200 shadow-lg'
    }
  }

  const getAnimationClasses = () => {
    if (isExiting) {
      switch (finalAnimation) {
        case 'fade':
          return 'animate-dropdown-fade-out'
        case 'scale':
          return 'animate-dropdown-scale-out'
        case 'slide-down':
          return 'animate-dropdown-slide-up'
        case 'slide-up':
          return 'animate-dropdown-slide-down'
        case 'slide-left':
          return 'animate-dropdown-slide-right'
        case 'slide-right':
          return 'animate-dropdown-slide-left'
        case 'bounce':
          return 'animate-menu-bounce-out'
        default:
          return 'animate-dropdown-fade-out'
      }
    }

    switch (finalAnimation) {
      case 'fade':
        return 'animate-dropdown-fade-in'
      case 'scale':
        return 'animate-dropdown-scale-in'
      case 'slide-down':
        return 'animate-dropdown-slide-down'
      case 'slide-up':
        return 'animate-dropdown-slide-up'
      case 'slide-left':
        return 'animate-dropdown-slide-left'
      case 'slide-right':
        return 'animate-dropdown-slide-right'
      case 'bounce':
        return 'animate-menu-bounce-in'
      default:
        return 'animate-dropdown-scale-in'
    }
  }

  const enhancedTrigger = isValidElement(trigger)
    ? cloneElement(trigger, {
        onClick: handleTriggerClick,
        onMouseEnter: handleTriggerMouseEnter,
        onMouseLeave: handleTriggerMouseLeave,
        className: `${trigger.props.className || ''} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`,
        'aria-expanded': isOpen,
        'aria-haspopup': true
      })
    : (
        <button
          onClick={handleTriggerClick}
          onMouseEnter={handleTriggerMouseEnter}
          onMouseLeave={handleTriggerMouseLeave}
          disabled={disabled}
          className={`flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
          aria-expanded={isOpen}
          aria-haspopup={true}
        >
          {trigger}
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      )

  return (
    <div ref={dropdownRef} className="relative inline-block">
      {enhancedTrigger}
      
      {/* Backdrop */}
      {isOpen && showBackdrop && (
        <div
          className={`fixed inset-0 z-40 ${
            isExiting ? 'animate-backdrop-fade-out' : 'animate-backdrop-fade-in'
          }`}
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }}
          onClick={closeDropdown}
        />
      )}
      
      {/* Dropdown Content */}
      {isOpen && (
        <div
          ref={contentRef}
          className={`
            absolute z-50 py-1 rounded-lg
            ${getPositionClasses()}
            ${getSizeClasses()}
            ${getThemeClasses()}
            ${getAnimationClasses()}
          `}
          style={{ animationDuration: `${animationDuration}ms` }}
          onMouseEnter={() => finalTrigger === 'hover' && hoverTimeoutRef.current && clearTimeout(hoverTimeoutRef.current)}
          onMouseLeave={() => finalTrigger === 'hover' && handleTriggerMouseLeave()}
        >
          {items.map((item, index) => (
            <div key={item.id || index}>
              {item.divider ? (
                <div className="my-1 border-t border-gray-200" />
              ) : (
                <div
                  className="relative"
                  onMouseEnter={() => item.submenu && setHoveredSubmenu(item.id)}
                  onMouseLeave={() => item.submenu && setHoveredSubmenu(null)}
                >
                  <button
                    onClick={() => handleItemClick(item)}
                    disabled={item.disabled}
                    className={`
                      w-full flex items-center gap-3 px-4 py-2 text-left transition-colors
                      ${item.disabled 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                      }
                      ${item.submenu ? 'justify-between' : ''}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      {item.icon && (
                        <div className="flex-shrink-0">
                          {item.icon}
                        </div>
                      )}
                      <span>{item.label}</span>
                    </div>
                    
                    {item.submenu && (
                      <ChevronDown className="w-4 h-4 -rotate-90" />
                    )}
                  </button>
                  
                  {/* Submenu */}
                  {item.submenu && hoveredSubmenu === item.id && (
                    <div
                      className={`
                        absolute left-full top-0 ml-1 py-1 rounded-lg z-10
                        ${getSizeClasses()}
                        ${getThemeClasses()}
                        animate-submenu-slide-in
                      `}
                    >
                      {item.submenu.map((subItem, subIndex) => (
                        <button
                          key={subItem.id || subIndex}
                          onClick={() => handleItemClick(subItem)}
                          disabled={subItem.disabled}
                          className={`
                            w-full flex items-center gap-3 px-4 py-2 text-left transition-colors
                            ${subItem.disabled 
                              ? 'text-gray-400 cursor-not-allowed' 
                              : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                            }
                          `}
                        >
                          {subItem.icon && (
                            <div className="flex-shrink-0">
                              {subItem.icon}
                            </div>
                          )}
                          <span>{subItem.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Dropdown