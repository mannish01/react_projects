import React from "react";
import { useState } from "react";
//! React Form
const App = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    notification: "",
    country: "India",
    streetAddress: "",
    state: "",
    city: "",
    candidates: false,
    comments: false,
    offers: false,
  });
  function changeHandler(event) {
    const { name, type, checked, value } = event.target;
    setFormData((prevFormData) => {
      return {
        ...prevFormData,
        // [event.target.name]: event.target.value,
        [name]: type === "checkbox" ? checked : value,
      };
    });
  }
  function submitHandler(event) {
    event.preventDefault();
    console.log("Finally printing the value of form data");
    console.log(formData);
  }
  return (
    <div className="wrapper">
      <form onSubmit={submitHandler}>
        <label htmlFor="firstName">First Name</label>
        <input
          placeholder="Manish"
          type="text"
          name="firstName"
          id="firstName"
          onChange={changeHandler}
          value={formData.firstName}
        />
        <br />
        <label htmlFor="lastName">Last Name</label>
        <input
          placeholder="kumar"
          type="text"
          name="lastName"
          id="lastName"
          onChange={changeHandler}
          value={formData.lastName}
        />
        <br />
        <label htmlFor="email"> Email </label>
        <input
          placeholder="abc@gmail.com"
          type="email"
          name="email"
          id="email"
          onChange={changeHandler}
          value={formData.email}
        />
        <label htmlFor="country">Country</label>
        <select name="country" id="country" onChange={changeHandler}>
          <option checked={formData.country === "India"}>India</option>
          <option checked={formData.country === "Usa"}>Usa</option>
          <option checked={formData.country === "Australia"}>Australia</option>
        </select>
        <label htmlFor="streetAddress"> Street Address </label>
        <input
          placeholder="1243 sitamarhi"
          type="text"
          name="streetAddress"
          id="streetAddress"
          onChange={changeHandler}
          value={formData.streetAddress}
        />
        <label htmlFor="city"> City</label>
        <input
          placeholder="sitamarhi"
          type="text"
          name="city"
          id="city"
          onChange={changeHandler}
          value={formData.city}
        />
        <label htmlFor="state">State / Province</label>
        <input
          placeholder="Bihar"
          type="text"
          name="state"
          id="state"
          onChange={changeHandler}
          value={formData.state}
        />
        <label htmlFor="postal">ZIP / Postal code</label>
        <input
          id="postal"
          name="postal"
          value={formData.postal}
          placeholder="848211"
          type="number"
        />
        <fieldset>
          <legend>By Email</legend>
          <div className="singleCheckBox">
            <input
              id="comments"
              name="comments"
              type="checkbox"
              onChange={changeHandler}
              value={formData.comments}
            />
            <div>
              <label htmlFor="comments">Comments</label>
              <p>Get notified when someone post a comment on a posting</p>
            </div>
          </div>
          <div className="singleCheckBox">
            <input
              id="candidates"
              name="candidates"
              type="checkbox"
              onChange={changeHandler}
              value={formData.candidates}
            />
            <div>
              <label htmlFor="candidates">Candidates</label>
              <p>Get notified when a candidate applies for a job</p>
            </div>
          </div>
          <div className="singleCheckBox">
            <input
              id="offers"
              name="offers"
              type="checkbox"
              onChange={changeHandler}
              value={formData.offers}
            />
            <div>
              <label htmlFor="offers">Offers</label>
              <p>Get notified when candidate accepts or rejects an offer</p>
            </div>
          </div>
        </fieldset>
        <fieldset>
          <div>
            <legend>Push notification</legend>
            <p>These are delivered via sms to your mobile phone</p>
          </div>
          <div className="singleCheckBox">
            <input
              type="radio"
              name="notification"
              value="Everything"
              onChange={changeHandler}
              id="everything"
            />
            <label htmlFor="everything"> Everything</label>
          </div>
          <div className="singleCheckBox">
            <input
              type="radio"
              name="notification"
              value="Same as Email"
              onChange={changeHandler}
              id="sameAsEmail"
            />
            <label htmlFor="sameAsEmail">Same as Email</label>
          </div>
          <div className="singleCheckBox">
            <input
              type="radio"
              name="notification"
              value="No push notification"
              onChange={changeHandler}
              id="noPush"
            />
            <label htmlFor="noPush">No push notification</label>
          </div>
        </fieldset>
        <button>Save</button>
      </form>
    </div>
  );
};

export default App;

// ?HW(09/10/2025) ==> Create a form with different field and do every input manage their state and make a beautiful form .....
