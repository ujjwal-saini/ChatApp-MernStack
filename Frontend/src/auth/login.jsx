import React, { Fragment } from 'react'
import { useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useContext } from 'react';
import { ChatContext } from '../globalChanges/contextApi/context';


function Login() {
    const [loginInfo, setLoginInfo] = useState({ name: "", email: "", password: "" });
    const { API } = useContext(ChatContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("first",loginInfo)
        axios.post(`${API}/login`, loginInfo).then((d) => {
            if (d.status === 201) {
                toast.success("success");
            }
        }).catch((err) => {
            toast.error(err);
        })
    }

    return (
        <Fragment>
            <div className='container-fluid d-flex justify-content-center align-items-center vh-100'>
                <div className='card shadow p-4 ' style={{ width: "400px" }}>
                    <h1 className='text-center mt-3 fw-bold text-info'>Login to Chat App</h1>
                    <form className='my-4' onSubmit={handleSubmit}>
                        <div className='mb-3'>
                            <label className='form-label'>Name</label>
                            <input type="text" className='form-control' onChange={(e) => { setLoginInfo({ ...loginInfo, name: e.target.value }) }} />
                        </div>
                        <div className='mb-3'>
                            <label className='form-label'>Email</label>
                            <input type="text" className='form-control' onChange={(e) => { setLoginInfo({ ...loginInfo, email: e.target.value }) }} />
                        </div>
                        <div className=''>
                            <label className='form-label'>Password</label>
                            <input type="password" className='form-control' onChange={(e) => { setLoginInfo({ ...loginInfo, password: e.target.value }) }} />
                        </div>
                        <label className='mb-3 text-primary cursor-pointer text-end w-100' >forget password</label>
                        <button className='btn btn-primary w-100'>Login</button>
                    </form>


                </div>
            </div>

        </Fragment>
    )
}

export default Login