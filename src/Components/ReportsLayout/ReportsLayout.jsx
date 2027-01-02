import React, { useState } from "react";
import Popup from "reactjs-popup";
import "./ReportsLayout.css";

const ReportsLayout = () => {
  const [showModal, setShowModal] = useState(false);
  const doctorData = JSON.parse(localStorage.getItem("doctorData"));
  const doctorDataArray = [doctorData];

  return (
    <center>
      <div className="reports-details-container">
        <h1>Reports</h1>
        <table>
          <thead>
            <tr>
              <td>Serial Number</td>
              <td>Doctor Name</td>
              <td>Doctor Speciality</td>
              <td>View Report</td>
              <td>Download Report</td>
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
                    <Popup
                      trigger={<button>View Report</button>}
                      modal
                      open={showModal}
                      onClose={() => setShowModal(false)}
                    >
                      {(close) => (
                        <div className="reports-modal-container">
                          <h2>Report Details</h2>
                          <p>
                            <b>Doctor Name:</b> {doc.name}
                          </p>
                          <p>
                            <b>Speciality:</b> {doc.speciality}
                          </p>
                          <p>
                            <b>Report:</b> {doc?.report}
                          </p>
                          <button onClick={close}>Close</button>
                        </div>
                      )}
                    </Popup>
                  </td>
                  <td>
                    <a
                      href="/patient_report.pdf"
                      target="_blank"
                    >
                      <button>Download Report </button>
                    </a>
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

export default ReportsLayout;
