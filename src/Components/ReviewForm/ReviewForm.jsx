import React, { useState } from "react";
import Popup from "reactjs-popup";
import "./ReviewForm.css";
import GiveReviews from "./GiveReviews";

const ReviewForm = () => {
  const doctorData = JSON.parse(localStorage.getItem("doctorData"));
  const doctorDataArray = [doctorData]; // Wrap the object in an array
  const [review, setReview] = useState("");
  const [showModal, SetShowModal] = useState(false);
  console.log(doctorData);
  return (
    <center>
      <div className="reviews-details-container">
        <h1>Reviews</h1>
        <table>
          <thead>
            <tr>
              <td>Serial Number</td>
              <td>Doctor Name</td>
              <td>Doctor Speciality</td>
              <td>Provide feedback</td>
              <td>Review Given</td>
            </tr>
          </thead>
          <tbody>
            {doctorDataArray && doctorDataArray.length > 0 ? (
              doctorDataArray.map((doc, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{doc.name}</td>
                  <td>{doc.speciality}</td>
                  <td>
                    <button>Click Here</button>
                  </td>
                  <td>
                    <Popup
                      trigger={
                        <button className="give-review-button">
                          Give Review
                        </button>
                      }
                      modal
                      open={showModal}
                      onClose={() => setShowModal(false)}
                    >
                      {(close) => (
                        <div className="give-review-form-container">
                          <GiveReviews />
                        </div>
                      )}
                    </Popup>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No appointments available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </center>
  );
};

export default ReviewForm;
