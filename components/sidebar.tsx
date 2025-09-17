// components/sidebar.tsx

import type React from "react"

type SidebarProps = {}

const Sidebar: React.FC<SidebarProps> = () => {
  return (
    <aside>
      {/* Sidebar content goes here */}
      <h2>Sidebar</h2>
      <ul>
        <li>Link 1</li>
        <li>Link 2</li>
        <li>Link 3</li>
      </ul>
    </aside>
  )
}

export default Sidebar
