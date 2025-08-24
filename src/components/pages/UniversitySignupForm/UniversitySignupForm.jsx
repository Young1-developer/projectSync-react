import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './UniversitySignupForm.css'


function UniversitySignupForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    user: {
      first_name: '',
      last_name: '',
      gender: '',
      email: '',
      password: '',
    },
    university: {
      university_name: '',
      primary_domain: '',
      logo: null,
    },
    subaccount: {
      bank_code: '',
      account_number: '',
    },
    confirmpassword: '',
    termsCondition: false
  });
  
  const handleChange = (e, section = null) => {
    const { name, value, type, checked, files } = e.target;
  
    if (section) {
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [name]: type === 'checkbox' ? checked : (files ? files[0] : value)
        }
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : (files ? files[0] : value)
      }));
    }
  };
  
  const convertToFormData = (data) => {
    const formData = new FormData();
  
    Object.entries(data).forEach(([sectionKey, sectionValue]) => {
      if (typeof sectionValue === 'object' && !(sectionValue instanceof File)) {
        Object.entries(sectionValue).forEach(([key, value]) => {
          formData.append(`${sectionKey}.${key}`, value);
        });
      } else {
        formData.append(sectionKey, sectionValue);
      }
    });
  
    return formData;
  };
  
  const nextStep = () => {
    if (step === 1) {
      // Validate university fields
      if (
        formData.university.university_name &&
        formData.university.primary_domain &&
        formData.university.logo
      ) {
        setStep(step + 1);
      } else {
        alert("Please fill all university details first.");
      }
    } else if (step === 2) {
      // ✅ Check if passwords match
      if (formData.user.password !== formData.confirmpassword) {
        alert("Passwords do not match.");
        return; // Stop here, don't move to next step
      }
  
      // You can add more validation for user fields here if needed
      setStep(step + 1); // Go to step 3
    }
  };
  

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const payload = convertToFormData(formData);
  
    try {
      const res = await fetch('http://your-backend.com/api/initiate-payment/', {
        method: 'POST',
        body: payload
      });
  
      const data = await res.json();
  
      if (res.ok && data.payment_url) {
        window.location.href = data.payment_url;
      } else {
        alert("Failed to initiate payment: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong during payment init.");
    }
  };
  
  return (
    <div className="container w-50 mt-5 mb-5">
      <div className='mt-4 text-center'>
      <p>Create university and then admin information</p>
      </div>
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <>
            <h3>About the University</h3>
            <div className="mb-3">
              <label className="form-label">University Name <span className='star'>*</span></label>
              <input type="text" className="form-control" name="university_name" value={formData.university.university_name} onChange= {(e) => handleChange(e,'university')} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Primary Domain <span className='star'>*</span></label>
              <input type="text" className="form-control" name="primary_domain" value={formData.university.primary_domain} onChange={(e) => handleChange(e,'university')} required />
              <div className='mb-2 mt-2 bg-gradient p-3'>
               {`https://${formData.university.primary_domain}.projectsync.com`}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">University Logo <span className='star'>*</span></label>
              <input type="file" className="form-control" name="logo" onChange= {(e) => handleChange(e,'university')} required />
            </div>
            <button type="button" className="btn btn-primary" onClick={nextStep}>Next</button>
          </>
        )}

        {step === 2 && (
          <>
            <h3>About You</h3>
            <div className='d-flex justify-content-between'>
            <div className="mb-3 me-2 w-50">
              <label className="form-label">First Name</label>
              <input type="text" className="form-control" name="first_name" value={formData.user.first_name} onChange= {(e) => handleChange(e,'user')} required />
            </div>
            <div className="mb-3 w-50">
              <label className="form-label">Last Name</label>
              <input type="text" className="form-control" name="last_name" value={formData.user.last_name} onChange= {(e) => handleChange(e,'user')} required />
            </div>
            </div>
            <div className='d-flex justify-content-between'>
            <div className="mb-3 me-2 w-50">
              <label className="form-label">Gender</label>
              <select className="form-control" name="gender" value={formData.user.gender} onChange={(e)=> handleChange(e, 'user')} required>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
        
            <div className="mb-3 w-50 me-2">
              <label className="form-label">Creator Email <span className='star'>*</span></label>
              <input type="email" className="form-control" name="email" value={formData.user.email} onChange={(e) => handleChange(e,'user')} required />
            </div>
            </div>

           
           
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input type="password" className="form-control" name="password" value={formData.user.password} onChange= {(e) => handleChange(e,'user')} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input type="password" className="form-control" name="confirmpassword" value={formData.confirmpassword} onChange={handleChange} required />
            </div>
           
        <button type='button' className='btn btn-primary' onClick={nextStep} >Next</button>
          </>
        )}

        {step === 3 && (
           <>
           <h3>Sub Account</h3>
           <div className='d-flex justify-content-between'>
           <div className="mb-3 me-2 w-50">
             <label className="form-label">Bank Code</label>
             <input type="text" className="form-control" name="bankcode" value={formData.subaccount.bank_code} onChange={(e)=> handleChange(e,'subaccount')} required />
           </div>
           <div className="mb-3 w-50">
             <label className="form-label">Account Number</label>
             <input type="text" className="form-control" name="account_number" value={formData.subaccount.account_number} onChange={(e)=> handleChange(e, 'subaccount')} required />
           </div>
           </div>
    
           <div className='mb-3'>
             <input type="checkbox" 
             name='termsCondition'
             value={formData.termsCondition}
             onChange={handleChange}
             /> agreed with our <Link>terms</Link> and <Link>conditions</Link>
           </div>
            <div className="d-flex justify-content-between">
              <button type="button" className="btn btn-secondary" onClick={prevStep}>Previous</button>
              <button type="submit" className="btn btn-success">Submit</button>
            </div>
          </>

        )}
      </form>
    </div>
  );
}

export default UniversitySignupForm;

