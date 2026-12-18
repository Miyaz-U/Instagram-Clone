import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import ViewStory from './ViewStory.jsx'
import Profile from './Profile.jsx'
import Feed from './Feed.jsx'

// const router = createBrowserRouter(
//   [
//     {
//       path: '/',
//       element: <App/>
//     },
//     {
//       path: '/story/:id/:tot',
//       element: <ViewStory/>
//     },
//     {
//       path: '/profile',
//       element: <Profile/>
//     }
//   ]
// )

const router = createBrowserRouter([
  {
    path: '/',
    element: <App/>,
    children: [
      {
        path: '/',
        element: <Feed/>
      },
      {
        path: '/profile',
        element: <Profile/>
      },
      {
        path: '/story/:id/:tot',
        element: <ViewStory/>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router = {router}/>

)
