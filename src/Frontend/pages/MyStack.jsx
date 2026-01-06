import React from "react";
import AboutMe from "../About/AboutMe";
import AboutWork from "../About/AboutWork";
import Services from '../About/Services'
import Footer from '../Footer/Footer'

function MyStack() {
    return(
        <div>
            <AboutMe></AboutMe>
            <AboutWork></AboutWork>
            <Services></Services>
            <Footer></Footer>
        </div>
    )
}

export default MyStack;