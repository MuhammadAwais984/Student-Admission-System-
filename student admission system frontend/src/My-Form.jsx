import React, { useState } from "react";
import "./App.css";
import axios from "axios";

export default function MyFoam() {
  const [firstName, setfirstName] = useState("");
  const [lastName, setlastName] = useState("");
  const [age, setAge] = useState("");
  const [class_, setClass] = useState("");
  const [subject, setSubject] = useState("");
  const [phoneNumber, setphoneNumber] = useState("");
  const [fatherName, setfatherName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !firstName ||
      !lastName ||
      !age ||
      !class_ ||
      !subject ||
      !phoneNumber ||
      !fatherName
    ) {
      alert("Please fill in all fields");
      return;
    }
    if (isNaN(age) || age <= 0) {
      alert("Please enter a valid age");
      return;
    }
    if (isNaN(phoneNumber) || phoneNumber.length !== 11) {
      alert("Please enter a valid phoneNumber number");
      return;
    }
    try {
      axios.post("http://localhost:3000/student", {
        firstName,
        lastName,
        fatherName,
        age,
        class_,
        subject,
        phoneNumber,
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred while submitting the form. Please try again.");
    }
  };
  const handleReset = () => {
    setfirstName("");
    setlastName("");
    setAge("");
    setClass("");
    setSubject("");
    setphoneNumber("");
    setfatherName("");
  };

  return (
    <div className="container2">
      <div className="card">
        {submitted ? (
          <div className="success-screen">
            <div className="success-msg">✅ Form submitted successfully!</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form">
            <label>
              First Name:<br></br>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setfirstName(e.target.value)}
                placeholder="Enter Your First Name"
              />
            </label>
            <br />
            <label>
              Last Name:<br></br>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setlastName(e.target.value)}
                placeholder="Enter Your Last Name"
              />
            </label>
            <br />
            <label>
              Father Name:<br></br>
              <input
                type="text"
                value={fatherName}
                onChange={(e) => setfatherName(e.target.value)}
                placeholder="Enter Father Name"
              />
            </label>
            <br />
            <label>
              Age:<br></br>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter your age"
              />
            </label>
            <br />
            <label>
              Class:<br></br>
              <input
                type="text"
                value={class_}
                onChange={(e) => setClass(e.target.value)}
                placeholder="Enter class"
              />
            </label>
            <br />
            <label>
              Subject:<br></br>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Enter subject"
              />
            </label>
            <br />
            <label>
              Contact Number:<br></br>
              <input
                type="text"
                value={phoneNumber}
                onChange={(e) => setphoneNumber(e.target.value)}
                maxLength={11}
                placeholder="XXXX-XXXXXXX"
              />
            </label>
            <br />
            <div className="btn">
              <button type="submit">Submit</button>
              <button type="button" onClick={handleReset}>
                Reset
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
