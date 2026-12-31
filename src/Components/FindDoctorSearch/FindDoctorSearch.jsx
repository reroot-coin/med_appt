import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./FindDoctorSearch.css";
import DoctorCard from "../DoctorCard/DoctorCard";

const initSpeciality = [
  "Dentist",
  "Gynecologist/obstetrician",
  "General Physician",
  "Dermatologist",
  "Ear-nose-throat (ent) Specialist",
  "Homeopath",
  "Ayurveda",
];

const FindDoctorSearch = () => {
  const [searchParams] = useSearchParams();
  const [doctorResultHidden, setDoctorResultHidden] = useState(true);
  const [searchDoctor, setSearchDoctor] = useState("");
  const [specialities, setSpecialities] = useState(initSpeciality);
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [isSearched, setIsSearched] = useState(false);

  const getDoctorsDetails = () => {
    fetch("https://api.npoint.io/9a5543d36f1460da2f63")
      .then(res => res.json())
      .then((data) => {
        if (searchParams.get("speciality")) {
          const filtered = data.filter(
            (doctor) =>
              doctor.speciality.toLowerCase() ===
              searchParams.get("speciality").toLowerCase(),
          );
          console.log(searchDoctor);
          setFilteredDoctors(filtered);
          setIsSearched(true);
          window.reload();
        } else {
          setFilteredDoctors([]);
          setIsSearched(false);
        }
        setDoctors(data);
      })
      .catch((err) => console.log(err));
  };

  const navigate = useNavigate();
  const handleDoctorSelect = (speciality) => {
    setSearchDoctor(speciality);
    setDoctorResultHidden(true);
    navigate(`/home?speciality=${speciality}`);
    window.location.reload();
  };

  useEffect(() => {
    getDoctorsDetails();
    // const authtoken = sessionStorage.getItem("auth-token");
    // if (!authtoken) {
    //     navigate("/login");
    // }
  }, [searchParams]);

  return (
    <div className="searchpage-container">
      <div className="finddoctor">
        <center>
          <h1>Find a Doctor and Consult instantly</h1>
          <div
            className="home-search-container"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div className="doctor-search-box">
              <input
                type="text"
                className="search-doctor-input-box"
                placeholder="Search doctors, clinics, hospitals, etc."
                onFocus={() => setDoctorResultHidden(false)}
                onBlur={() => setDoctorResultHidden(true)}
                value={searchDoctor}
                onChange={(e) => setSearchDoctor(e.target.value)}
              />

              <div className="findiconimg">
                <img
                  className="findIcon"
                  //    src={Process.env.PUBLIC_URL + "/images/search.svg"}
                  alt=""
                />
              </div>
              <div
                className="search-doctor-input-results"
                hidden={doctorResultHidden}
              >
                {specialities.map((speciality) => (
                  <div
                    className="search-doctor-result-item"
                    key={speciality}
                    onMouseDown={() => handleDoctorSelect(speciality)}
                  >
                    <span>
                      <img
                        //   src={process.env.PUBLIC_URL + "/images/search.svg"}
                        alt=""
                        style={{ height: "10px", width: "10px" }}
                        width="12"
                      />
                    </span>
                    <span>{speciality}</span>
                    <span>SPECIALITY</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="search-results-container">
            {isSearched ? (
              <center>
                <h2>{filteredDoctors.length} doctors available in</h2>
                <h3>
                  Book appointment with minimum walt-time & verified doctor
                  details
                </h3>
                {filteredDoctors.length > 0 ? (
                  filteredDoctors.map((doctor) => (
                    <DoctorCard className="" key={doctor.name} {...doctor} />
                  ))
                ) : (
                  <p>No Doctors found.</p>
                )}
              </center>
            ) : (
              ""
            )}
          </div>
        </center>
      </div>
    </div>
  );
};

export default FindDoctorSearch;
