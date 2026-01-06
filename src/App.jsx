import React from "react";
import Profiles from "./Profile/Profiles";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Frontend from './Profile/Frontend'
import Ui from './Profile/Ui'
import Digital from './Profile/Digital'
import UiApproach from './Ui.jsx/pages/Approach'
import UiContact from "./Ui.jsx/pages/Contact"
import UiCredentials from './Ui.jsx/pages/Credentials'
import UiWork from './Ui.jsx/pages/Swork'
import UiLayout from './Ui.jsx/Components/UiLayout'
import CoderLayoout from './Frontend/Components/CoderLayout'
import MyStack from './Frontend/pages/MyStack'
import Project from './Frontend/pages/Project'
import Certified from './Frontend/pages/Certified'
import Talk from './Frontend/pages/Contact'
import DigitalLayout from './Digital/Components/DigitalLayout'
import Contact from './Digital/pages/Contact'
import About from './Digital/pages/About'
import Marketing from './Digital/pages/Marketing'

function App() {
 return(
 <BrowserRouter>
      <Routes>

        {/* ENTRY PAGE */}
        <Route path="/" element={<Profiles />} />

        {/* ROLE PAGES */}
        <Route path="/frontend" element={<Frontend />} />
        <Route path="/ui" element={<Ui/>} />
        <Route path="/digital" element={<Digital />} />

        <Route path="/ui" element={<UiLayout />}>
          <Route path="approach" element={<UiApproach />} />
          <Route path="work" element={<UiWork />} />
          <Route path="credentials" element={<UiCredentials />} />
          <Route path="contact" element={<UiContact />} />
        </Route>
          
          <Route path="/frontend" element={<CoderLayoout />}>
          <Route path="mystack" element={<MyStack />} />
          <Route path="project" element={<Project />} />
          <Route path="certified" element={<Certified/>} />
          <Route path="talk" element={<Talk />} />
        </Route>

        <Route path="/digital" element={<DigitalLayout/>}>
          <Route path="contact" element={<Contact />} />
          <Route path="about" element={<About />} />
          <Route path="marketing" element={<Marketing />} />
        </Route>




        

      </Routes>
    </BrowserRouter>
 )
}

export default App;