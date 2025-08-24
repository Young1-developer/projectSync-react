import React from 'react'
import { 
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider
} from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.css';

// files import (public files)
import Navlayout from './components/Layout/Navlayout'
import Home from './components/pages/Home/Home'

// Coordinator // Admin
import DashboardHome from './components/pages/Admin/DashboardHome';
import ProjectCoordinatorDashboard from './components/pages/Coordinator/Dashboard/ProjectCoordinatorDashboard';
import UniversitySignupForm from './components/pages/UniversitySignupForm/UniversitySignupForm';
import UpdateStudent from './components/pages/Coordinator/UpdateStudent/UpdateStudent';
import LoginPage from './components/pages/Login/LoginPage';
import StudentRegister from './components/pages/Login/StudentRegister';

// Supervisor files import
import SupervisorDashboard from './components/pages/Supervisor/Dashboard/SupervisorDashboard';
import UpdateSupervisor from './components/pages/Coordinator/UpdateSupervisor/UpdateSupervisor';
// student files import
import StudentDashboard from './components/pages/Student/Dashboard/StudentDashboard';
import GroupInfoDashboard from './components/pages/Student/GroupInfoDashboard/GroupInfoDashboard';
import StudentNotifications from './components/pages/Student/StudentNotifications/StudentNotifications';
import StudentChat from './components/pages/Student/StudentChat/StudentChat';
import StudentProfileSettings from './components/pages/Student/StudentProfileSettings/StudentProfileSettings';



const router = createBrowserRouter(createRoutesFromElements(
  <Route>
     <Route path='/' end element={<Navlayout />} >
    <Route index element={<Home/>} />
  </Route>
  <Route path='admin' element= {<DashboardHome />} />
  <Route path='coordinator' element={<ProjectCoordinatorDashboard />} />
  <Route path='account/university-registration' element={<UniversitySignupForm />} />
  <Route path='coordinator/update-student/:id' element={<UpdateStudent />}/>
  <Route path='coordinator/update-supervisor/:id' element={<UpdateSupervisor/>} />
  <Route path='login' element={<LoginPage />} />
  <Route path='studentregister' element={<StudentRegister />} />
  <Route path='supervisor' element={<SupervisorDashboard/>} />

  <Route path='student'>
  <Route index element={<StudentDashboard />} />
  <Route path='groupinfoDashboard' element={<GroupInfoDashboard />} />
  <Route path='notifications' element={<StudentNotifications /> } />
  <Route path='studentchat' element={<StudentChat /> } />
  <Route path='studentprofile' element={<StudentProfileSettings />} />
  </Route>
  </Route>
 
))

const App = () => {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App