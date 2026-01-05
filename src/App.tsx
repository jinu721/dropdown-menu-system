import DropdownProvider from './contexts/DropdownContext'
import DropdownControls from './components/DropdownControls'
import DropdownShowcase from './components/DropdownShowcase'
import MenuPatterns from './components/MenuPatterns'
import InteractiveDemo from './components/InteractiveDemo'

function App() {
  return (
    <DropdownProvider>
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              Dropdown & Menu Interaction System
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Explore sophisticated dropdown menus, context menus, navigation systems, and interactive menu patterns with smooth animations and intuitive user experiences
            </p>
            
            <DropdownControls />
          </header>
          
          <div className="grid gap-8">
            <DropdownShowcase />
            <MenuPatterns />
            <InteractiveDemo />
          </div>
        </div>
      </div>
    </DropdownProvider>
  )
}

export default App