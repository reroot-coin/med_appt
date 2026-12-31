import React, { useState } from "react";

const AppointementForm = ({ name, speciality, experience, ratings, onSubmit }) => {
  const [patientName, setPatientName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ patientName, phoneNumber, date });
    setPatientName("");
    setPhoneNumber("");
    setDate("");
  };

  return (
    <div>
      <center>
        <div className="doctor-card-details">
          <div className="doctor-card-detail-name">{name}</div>
          <div className="doctor-card-detail-speciality">{speciality}</div>
          <div className="doctor-card-detail-experience">{experience}</div>
          <div className="docor-card-detail-ratings">{ratings}</div>
        </div>
      </center>
      <form onSubmit={handleSubmit}>
        <div className="appointment-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={patientName}
              required
              onChange={(e) => setPatientName(e.target.value)}
              className=""
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number:</label>
            <input
              type="tel"
              name="phone"
              id="phone"
              value={phoneNumber}
              required
              onChange={(e) => setPhoneNumber(e.target.value)}
              className=""
            />
          </div>
          <div className="form-group">
            <label htmlFor="date">Date of Appointment:</label>
            <input
              type="date"
              name="date"
              id="date"
              value={date}
              required
              onChange={(e) => setDate(e.target.value)}
              className=""
            />
          </div>

          <button type="submit">Book Now</button>
        </div>
      </form>
    </div>
  );
};

export default AppointementForm;
