import React from 'react'
import { useNavigate } from 'react-router-dom'

/*function sidebar({ toggleDarkMode, darkMode }) {

  const navigate = useNavigate();
  
  return (
    <div className='m-3'>
        <div className='d-flex flex-column gap-3'> 
            <img className='logo-text' src="/assets/Instagram_Logo.png" alt = ""/>
            <div className="sidebar-text d-flex align-items-center p-2 rounded hover-effect" onClick={toggleDarkMode}>
              <i className={`bi ${darkMode ? "bi-sun" : "bi-moon"} me-3`}></i>
              {darkMode ? "Light Mode" : "Dark Mode"}
            </div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-house-door"></i>Home</div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-search"></i>Search</div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-compass"></i>Explore</div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-play-btn-fill"></i>Reels</div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-send"></i>Messages</div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-heart-fill"></i>Notifications</div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-plus-square"></i>Create</div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect' onClick={() => navigate('/profile')}><i className="bi bi-person-circle"></i>Profile</div>
        </div>
        <div className='position-fixed bottom-0 d-flex flex-column gap-3 mb-3'>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-threads"></i>Threads</div>
            <div className='sidebar-text d-flex align-items-center p-2 rounded hover-effect'><i className="bi bi-list"></i>More</div>
        </div>
    </div>
  )
}*/

function sidebar({ toggleDarkMode, darkMode }) {
  const navigate = useNavigate();

  /*function SidebarItem({ icon, label, onClick }) {
    return (
      <div className="sidebar-item d-flex align-items-center mb-3" onClick={onClick}>
        <i className={`bi ${icon} fs-5 me-3`}></i>
        <span>{label}</span>
      </div>
    );
  }*/

    function SidebarItem({ icon, label, onClick }) {
      return (
        <div className="sidebar-item d-flex align-items-center" onClick={onClick}>
          <i className={`bi ${icon} sidebar-icon`}></i>
          <span className="sidebar-label">{label}</span>
        </div>
      );
    }

  return (
    <div className="sidebar-container d-flex flex-column justify-content-between vh-100 p-4">
      
      <div>
        <img className="logo-text mb-4" src="/assets/Instagram_Logo.png" alt="Instagram" />

        <div className="sidebar-menu">
          <SidebarItem icon={darkMode ? "bi-sun" : "bi-moon"} label={darkMode ? "Light Mode" : "Dark Mode"} onClick={toggleDarkMode}/>
          <SidebarItem icon="bi-house-door" label="Home" />
          <SidebarItem icon="bi-search" label="Search" />
          <SidebarItem icon="bi-compass" label="Explore" />
          <SidebarItem icon="bi-play-btn-fill" label="Reels" />
          <SidebarItem icon="bi-send" label="Messages" />
          <SidebarItem icon="bi-heart" label="Notifications" />
          <SidebarItem icon="bi-plus-square" label="Create" />
          <SidebarItem icon="bi-person-circle" label="Profile" onClick={() => navigate('/profile')} />
        </div>
      </div>

      <div className="sidebar-bottom">
        <SidebarItem icon="bi-threads" label="Threads" />
        <SidebarItem icon="bi-list" label="More" />
      </div>

    </div>
  )
}

export default sidebar