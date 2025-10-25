import {
  Menu,
  User,
  FileText,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  ClipboardList,
  Users,
} from "lucide-react"
import {
  FaHome, FaUser,
  FaBookOpen,
  FaSignOutAlt,
} from "react-icons/fa"
import { FaUsersBetweenLines } from "react-icons/fa6"
import { Link, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import "./Sidebar.css"
import logo from "../../assets/imagenes/logo-88x707-gray.png"

type SidebarItem = {
  title: string
  url?: string
  icon: React.ElementType
  children?: SidebarItem[]
}
const sidebarItems: SidebarItem[] = [
  { title: "Inicio", url: "/", icon: FaHome },
  { title: "Perfil", url: "/perfil", icon: FaUser },
  {
    title: "PEI",
    icon: FaBookOpen,
    children: [
      { title: "Ejemplo Entidad Academica", url: "/entidad-ejemplo", icon: FileText }, // <--- NUEVO ITEM
    ],
  },
  {
    title: "POA",
    icon: FaUsersBetweenLines,
    children: [
      
    ],
  },
]

interface SidebarProps {
  onLogout: () => void
  user: any
}

export function Sidebar({ onLogout, user }: SidebarProps) {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setCollapsed(true)
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const toggleGroup = (title: string) => {
    setOpenGroups((prev) => ({ ...prev, [title]: !prev[title] }))
  }

  const renderItem = (item: SidebarItem) => {
    const isActive =
      location.pathname === item.url ||
      (item.children?.some((child) => location.pathname.startsWith(child.url || "")) ?? false)

    const Icon = item.icon
    const hasChildren = item.children && item.children.length > 0
    const isOpen = openGroups[item.title]

    return (
      <div key={item.title} className="sidebar-group">
        {hasChildren ? (
          <button
            onClick={() => toggleGroup(item.title)}
            className={`sidebar-item ${isActive ? "active" : ""}`}
          >
            <Icon className="sidebar-icon" />
            {!collapsed && <span className="sidebar-label">{item.title}</span>}
            {!collapsed && (isOpen ? <ChevronUp className="sidebar-chevron" /> : <ChevronDown className="sidebar-chevron" />)}
          </button>
        ) : (
          <Link
            to={item.url!}
            className={`sidebar-item ${isActive ? "active" : ""}`}
          >
            <Icon className="sidebar-icon" />
            {!collapsed && <span className="sidebar-label">{item.title}</span>}
          </Link>
        )}

        <AnimatePresence>
          {!collapsed && isOpen && hasChildren && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="sidebar-submenu"
            >
              {item.children!.map((child) => renderItem(child))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : "expanded"}`}>
      <div className="sidebar-header">
        {!collapsed && (
          <div>
            <img src={logo} alt="Logo BloomWatch" className="sidebar-logo" />
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="sidebar-collapse-button" aria-label="Colapsar menú">
        <Menu className="sidebar-icon-menu" />
      </button>

      </div>

      <nav className="sidebar-nav">
        {sidebarItems.map((item) => renderItem(item))}
      </nav>

      <div className="sidebar-logout">
        <button onClick={onLogout} className="sidebar-logout-button">
          <FaSignOutAlt className="sidebar-icon" />
          {!collapsed && <span>Cerrar sesión</span>}
        </button>
      </div>

      <div className="sidebar-footer">
        {!collapsed && <span className="sidebar-footer-text">© UAGRM 2025 v.1.0</span>}
      </div>
    </aside>
  )
}