import React, { useEffect, useState } from 'react'
import {Link, useSearchParams } from 'react-router-dom'



const UpdateSupervisor = () => {


    const params = useSearchParams();
    const id = params.id


    const [supuervisor, setSupervisor] = useState({
      name:'Musa Ibrahim',
      email:'musa@gmail.com',
      phone:'123490214-23',
      gender:'male',
      password:'12345'

    })
    useEffect(() =>{
      fetch(`supuervisor/api/${id}`)
      .then((response) => response.json())
      .then((data) => setSupervisor(data))
      .catch((err) => console.log("Error in fetching supuervisor data", err))
    },[id])


  return (
    <div className='container-sm mt-5 w-50'>
     <div className='mt-3 text-light d-flex justify-content-between'>
      <Link className='btn btn-primary' to='/coordinator'>
      <i className='bi bi-arrow-bar-left'></i> back to dashboard
      </Link>
      <h3>Update supuervisor info</h3>
     </div>

     <form>
      <div className='d-flex justify-content-between mt-5'>
      <div className='mb-3 w-50 me-2'>
        <label htmlFor="fullname">fullname</label>
     <input type="text" name="fullname" value={supuervisor.name} className='form-control'/>
    </div>
    
    <div className='mb-3 w-50 me-2'>
      <label htmlFor="email">Email</label>
     <input type="email" name='email' value={supuervisor.email} className='form-control'/>
    </div>

      </div>

      <div className='d-flex justify-content-between'>
      <div className='mb-3 w-50 me-2'>
        <label htmlFor="gender">Gender</label>
      <select className='form-control' name='gender' value={supuervisor.gender}>
       <option value=''>Select Gender</option>
       <option value='male'>Male</option>
       <option value='female'>Female</option>
      </select>
    </div>

    <div className='mb-3 w-50 me-2'>
      <label htmlFor="phone">Email</label>
     <input type="text" name='phone' value={supuervisor.phone} className='form-control'/>
    </div>

      </div>
      <div className='d-flex justify-content-between '>

      <div className='mb-3 w-50 me-2'>
      <label htmlFor="department">Department</label>
     <input type="text" name='department' value={supuervisor.department} className='form-control'/>
    </div>

    <div className='mb-3 w-50 me-2'>
      <label htmlFor="password">change password</label>
     <input type="text" name='password' value={supuervisor.password} className='form-control'/>
    </div>
    
      </div>

      
    <div className='mb-3'>
     <button type="submit" className='btn btn-primary'>
      Update
     </button>
    </div>
     </form>
    </div>
  )
}

export default UpdateSupervisor