import { 
  ChevronDown, 
  User, 
  Settings, 
  LogOut, 
  Edit, 
  Trash2, 
  Copy, 
  Share, 
  Download,
  Filter,
  SortAsc,
  SortDesc,
  Calendar,
  Clock,
  Star,
  Heart,
  Bookmark
} from 'lucide-react'
import Dropdown from './Dropdown'

const DropdownControls = () => {
  const userMenuItems = [
    {
      id: 'profile',
      label: 'View Profile',
      icon: <User className="w-4 h-4 text-blue-600" />,
      onClick: () => console.log('Profile clicked')
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <Settings className="w-4 h-4 text-gray-600" />,
      onClick: () => console.log('Settings clicked')
    },
    {
      id: 'divider-1',
      divider: true
    },
    {
      id: 'logout',
      label: 'Sign Out',
      icon: <LogOut className="w-4 h-4 text-red-600" />,
      onClick: () => console.log('Logout clicked')
    }
  ]

  const contextMenuItems = [
    {
      id: 'edit',
      label: 'Edit',
      icon: <Edit className="w-4 h-4 text-blue-600" />,
      onClick: () => console.log('Edit clicked')
    },
    {
      id: 'copy',
      label: 'Copy',
      icon: <Copy className="w-4 h-4 text-gray-600" />,
      onClick: () => console.log('Copy clicked')
    },
    {
      id: 'share',
      label: 'Share',
      icon: <Share className="w-4 h-4 text-green-600" />,
      submenu: [
        {
          id: 'share-email',
          label: 'Email',
          onClick: () => console.log('Share via email')
        },
        {
          id: 'share-link',
          label: 'Copy Link',
          onClick: () => console.log('Copy link')
        },
        {
          id: 'share-social',
          label: 'Social Media',
          onClick: () => console.log('Share on social')
        }
      ]
    },
    {
      id: 'download',
      label: 'Download',
      icon: <Download className="w-4 h-4 text-purple-600" />,
      onClick: () => console.log('Download clicked')
    },
    {
      id: 'divider-2',
      divider: true
    },
    {
      id: 'delete',
      label: 'Delete',
      icon: <Trash2 className="w-4 h-4 text-red-600" />,
      onClick: () => console.log('Delete clicked')
    }
  ]

  const filterMenuItems = [
    {
      id: 'sort',
      label: 'Sort By',
      icon: <Filter className="w-4 h-4 text-gray-600" />,
      submenu: [
        {
          id: 'sort-name-asc',
          label: 'Name (A-Z)',
          icon: <SortAsc className="w-4 h-4" />,
          onClick: () => console.log('Sort by name ascending')
        },
        {
          id: 'sort-name-desc',
          label: 'Name (Z-A)',
          icon: <SortDesc className="w-4 h-4" />,
          onClick: () => console.log('Sort by name descending')
        },
        {
          id: 'sort-date',
          label: 'Date Modified',
          icon: <Calendar className="w-4 h-4" />,
          onClick: () => console.log('Sort by date')
        }
      ]
    },
    {
      id: 'filter-favorites',
      label: 'Show Favorites Only',
      icon: <Star className="w-4 h-4 text-yellow-500" />,
      onClick: () => console.log('Filter favorites')
    },
    {
      id: 'filter-recent',
      label: 'Recent Items',
      icon: <Clock className="w-4 h-4 text-blue-500" />,
      onClick: () => console.log('Filter recent')
    }
  ]

  const quickActionsItems = [
    {
      id: 'favorite',
      label: 'Add to Favorites',
      icon: <Heart className="w-4 h-4 text-red-500" />,
      onClick: () => console.log('Add to favorites')
    },
    {
      id: 'bookmark',
      label: 'Bookmark',
      icon: <Bookmark className="w-4 h-4 text-blue-500" />,
      onClick: () => console.log('Bookmark item')
    },
    {
      id: 'share-quick',
      label: 'Quick Share',
      icon: <Share className="w-4 h-4 text-green-500" />,
      onClick: () => console.log('Quick share')
    }
  ]

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 shadow-sm mb-8">
      <div className="flex items-center gap-3 mb-6">
        <ChevronDown className="w-6 h-6 text-indigo-600" />
        <h2 className="text-2xl font-bold text-gray-800">
          Dropdown Controls
        </h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">User Menu</h3>
          
          <div className="space-y-3">
            <Dropdown
              trigger={
                <div className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-gray-800">John Doe</div>
                    <div className="text-sm text-gray-600">john@example.com</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </div>
              }
              items={userMenuItems}
              position="bottom-start"
              animation="scale"
              size="md"
            />

            <Dropdown
              trigger={
                <button className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
                  <span className="font-medium">Account Menu</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
              }
              items={userMenuItems}
              position="bottom-start"
              animation="slide-down"
              theme="glass"
            />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Context Menu</h3>
          
          <div className="space-y-3">
            <Dropdown
              trigger={
                <button className="w-full p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
                  Right-click Actions
                </button>
              }
              items={contextMenuItems}
              position="bottom-start"
              animation="fade"
              size="lg"
            />

            <Dropdown
              trigger={
                <button className="w-full flex items-center gap-2 p-3 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors">
                  <Settings className="w-4 h-4 text-gray-600" />
                  <span>More Actions</span>
                  <ChevronDown className="w-4 h-4 text-gray-500 ml-auto" />
                </button>
              }
              items={contextMenuItems}
              position="bottom-end"
              animation="bounce"
              theme="bordered"
            />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Filter Menu</h3>
          
          <div className="space-y-3">
            <Dropdown
              trigger={
                <button className="w-full flex items-center gap-2 p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
                  <Filter className="w-4 h-4 text-gray-600" />
                  <span>Filter & Sort</span>
                  <ChevronDown className="w-4 h-4 text-gray-500 ml-auto" />
                </button>
              }
              items={filterMenuItems}
              position="bottom-start"
              animation="slide-down"
              size="md"
            />

            <Dropdown
              trigger={
                <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg cursor-pointer hover:bg-yellow-100">
                  <Filter className="w-4 h-4 text-yellow-600" />
                  <span className="text-yellow-800 font-medium">Advanced Filters</span>
                </div>
              }
              items={filterMenuItems}
              triggerType="hover"
              position="bottom-start"
              animation="slide-up"
              theme="filled"
            />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-4">Quick Actions</h3>
          
          <div className="space-y-3">
            <Dropdown
              trigger={
                <button className="w-full p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  Quick Actions
                </button>
              }
              items={quickActionsItems}
              position="bottom-end"
              animation="scale"
              size="sm"
            />

            <Dropdown
              trigger={
                <div className="flex items-center gap-2 p-3 bg-purple-100 border border-purple-200 rounded-lg cursor-pointer hover:bg-purple-200">
                  <Star className="w-4 h-4 text-purple-600" />
                  <span className="text-purple-800 font-medium">Hover Menu</span>
                </div>
              }
              items={quickActionsItems}
              triggerType="hover"
              position="top-start"
              animation="slide-left"
              theme="minimal"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gradient-to-r from-violet-50 to-purple-50 rounded-lg p-4 border border-violet-200">
        <div className="flex items-center gap-2 mb-2">
          <Settings className="w-5 h-5 text-violet-600" />
          <h4 className="font-medium text-violet-900">Dropdown Features</h4>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-violet-600 font-medium">Triggers:</span>
            <div className="text-violet-800">Click, Hover, Focus, Manual</div>
          </div>
          <div>
            <span className="text-violet-600 font-medium">Animations:</span>
            <div className="text-violet-800">7 smooth animation types</div>
          </div>
          <div>
            <span className="text-violet-600 font-medium">Positions:</span>
            <div className="text-violet-800">8 positioning options</div>
          </div>
          <div>
            <span className="text-violet-600 font-medium">Features:</span>
            <div className="text-violet-800">Submenus, Icons, Dividers</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DropdownControls