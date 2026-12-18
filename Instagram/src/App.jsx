// import React, { useState, useEffect } from 'react'
// import Sidebar from './Sidebar'
// import Feed from './Feed'
// import Suggestions from './Suggestions'

// function App() {

//   const [darkMode, setDarkMode] = useState(() => {
//     const savedTheme = localStorage.getItem("darkMode");
//     return savedTheme === "true";
//   });

//   useEffect(() => {
//     localStorage.setItem("darkMode", darkMode);
//   }, [darkMode]);

//   return (
//     <div className={darkMode ? "dark-mode d-flex min-vh-100" : "d-flex min-vh-100"}>

//       <div className="border-end p-3" style={{ width: "20%" }}>
//         <Sidebar toggleDarkMode={() => setDarkMode(!darkMode)} darkMode={darkMode} />
//       </div>

//       <div className="flex-grow-1 d-flex justify-content-center">
//         <div style={{ width: "500px" }}>
//           <Feed />
//         </div>
//       </div>

//       <div className="border-start d-none d-lg-block p-3" style={{ width: "30%" }}>
//         <Suggestions />
//       </div>

//     </div>
//   )
// }

// export default App

// import React, { useState, useEffect } from 'react'
// import Sidebar from './Sidebar'
// import Suggestions from './Suggestions'
// import { Outlet } from 'react-router-dom'

// function App() {

//   const [darkMode, setDarkMode] = useState(() => {
//     const saved = localStorage.getItem("darkMode")
//     return saved === "true"
//   })

//   useEffect(() => {
//     localStorage.setItem("darkMode", darkMode)
//   }, [darkMode])

//   return (
//     <div className={darkMode ? "dark-mode d-flex vh-100" : "d-flex vh-100"}>

//       <div className="w-20">
//         <Sidebar toggleDarkMode={() => setDarkMode(!darkMode)} darkMode={darkMode}/>
//       </div>

//       <div className="w-50">
//         <Outlet />
//       </div>

//       <div className="w-30">
//         <Suggestions/>
//       </div>

//     </div>
//   )
// }

// export default App

import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Suggestions from "./Suggestions";

function App() {

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved === "true";
  });

  const location = useLocation();

  const hideSidebar =
    location.pathname.startsWith("/story") ||
    location.pathname.startsWith("/profile");


  /* ADD THE DARK MODE BODY EFFECT HERE */
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);


  /* Save theme in localStorage */
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);


  return (
    <div className="app-layout d-flex">

      {!hideSidebar && (
        <div className="w-20">
          <Sidebar
            toggleDarkMode={() => setDarkMode(!darkMode)}
            darkMode={darkMode}
          />
        </div>
      )}

      <div className={hideSidebar ? "w-100 d-flex justify-content-center" : "flex-grow-1 d-flex justify-content-center"}>
        <div className="feed-wrapper">
          <Outlet />
        </div>
      </div>

      {!hideSidebar && (
        <div className="w-30">
          <Suggestions />
        </div>
      )}

    </div>
  );
}

export default App;