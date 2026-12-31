import React, { use, useEffect, useState } from "react";
import './Notification.css';
import Navbar from '../Navbar/Navbar';


const Notification = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState('');
    const [doctorData, setDoctorData] =useState(null);
    const [appointments, setAppointments] = useState([]);
    
    useEffect(()=>{
        const storedUsername = sessionStorage.getItem('email');
        const storedDoctorData = JSON.parse(localStorage.getItem('doctorData'));
        const storedAppointmentData = JSON.parse(localStorage.getItem(storedDoctorData?.name))

        if(storedUsername){
            setIsLoggedIn(true);
            setUsername(storedUsername);
        }

        if(storedDoctorData){
            setDoctorData(storedDoctorData);
        }

        if(storedAppointmentData){
            setAppointments(storedAppointmentData);
        }
    },[]);

    return (
        <div>
      <Navbar ></Navbar>
      {children}
      {isLoggedIn && appointments.length && (
        <>
          <div className="appointment-card">
            <div className="appointment-card__content">
              <h3 className="appointment-card__title">Appointment Details</h3>
              <p className="appointment-card__message">
                <strong>Doctor:</strong> {doctorData?.name}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
    );
}

export default Notification;