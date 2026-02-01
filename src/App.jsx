import React, { Component } from 'react';
import './App.css'

class App extends Component {
  render() {
    return (
            <div id='container'>
              <div id='popup'>
                <div id='popupwindow'>
                <div id='loginHeader'>LOGIN</div>
                <div id='signIn'></div>
              </div></div>
              <div id='header'>
                <img className='logo' src="/logo.png" alt=""/>
                <div className='headerText'><span>Job</span> Portal</div>
                <img className='signinlogo' src="/user.png"  alt=""/>
                <div className='sigintext'>Sign In</div>
              </div>
              <div id='content'>
                <h3 style={{color: 'green', fontfamily :'Arial'}}>
                  INDIA'S #1 JOB PORTAL PLATFORM
                </h3>
                <h1 style={{ fontfamily :'monospace'}}>Your  Job Search Ends Here</h1>
                <input type="text" placeholder="     Search for Jobs" className='input'/>
                <img
        src="searchicon.png" 
        alt="Search"
        style={{
          position: 'absolute',
          top: '35%',
          left: '10px',
          transform: 'translateY(-50%)',
          width: '20px',
          height: '20px',
        }}
      /> 
      <input type="text" placeholder="        location" className='input'/>
      <img
        src="location.png" 
        alt="Search"
        style={{
          position: 'absolute',
          top: '35%',
          left: '15%',
          transform: 'translateY(-50%)',
          width: '20px',
          height: '20px',
        }}
      /> 
      <button style={{width: '180px',height: '45px' ,backgroundColor:'green' ,color:'white'}}> Search Jobs</button>
              </div>
              <img className='socialmedia' src='facebook.png'/>
              <img className='socialmedia' src='linkedin.png'/>
              <img className='socialmedia' src='twitter.png'/>
              <div id='footer'><h5>copyright @2025,all rights reserved </h5></div>
              
            </div >
        );
  }
}

export default App;