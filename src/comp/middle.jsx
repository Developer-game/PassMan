import js from '@eslint/js';
import React from 'react'
import { useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import './middle.css'

import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
const middle = () => {
  const ref = useRef()
  const passref = useRef()
  const [data, setdata] = useState({ "appname": "", "email": "", "password": "", "id": "", "updated": "" })
  const [data2, setdata2] = useState([])
  const [visibleId, setVisibleId] = useState(null);

  const [edit, setedit] = useState({ "appname": "", "email": "", "password": "", "id": "", "updated": "" })
  const [showEdit, setShowEdit] = useState(false);





  useEffect(() => {
    let storeddata = localStorage.getItem("passdata")
    // localStorage.setItem("passdata", JSON.stringify([{ "appname": "Abdullah", "email": "dasda", "password": "32334", "id": "223222qwe", "updated": "2027" }]))
    if (storeddata) {
      setdata2(JSON.parse(storeddata))
    }
  }, [])

  const changeeye = () => {
    if (ref.current.src.includes("hide.png")) {
      ref.current.src = "show.png"
      passref.current.type = "text"
    }
    else if (ref.current.src.includes("show.png")) {
      ref.current.src = "hide.png"
      ref.current.width = 46
      ref.current.height = 46
      if (window.innerWidth < 640) {
        ref.current.width = 50
        ref.current.height = 40
      }
      passref.current.type = "password"
    }
  }

  const handleChange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value, id: uuidv4(), updated: DateTime() })
  }
  const DateTime = () => {

    const now = new Date();
    return `${now.toLocaleDateString()} ${now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  };

  const handleSubmit = (e) => {
    if (data.appname === "" || data.email === "" || data.password === "") {
      alert("Please fill all the fields")
      return
    }
    else if (data.password.length < 4) {
      alert("Password must be at least 4 characters long")
      return
    }
    else if (!data.email.includes("@") || data.email.length < 3) {
      alert("Please enter a valid email")
      return
    }
    else {
      setdata2([...data2, data])
      localStorage.setItem("passdata", JSON.stringify([...data2, data]))
      setdata({ "appname": "", "email": "", "password": "" })

    }
    toast.success("Password saved successfully !!!")
  }
  const delpass = (e) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete the password of ${e.appname}?`);
    if (!confirmDelete) {
      return; // Exit if the user cancels the deletion
    }
    const updatedData = data2.filter(item => item.id !== e.id);
    setdata2(updatedData);
    localStorage.setItem("passdata", JSON.stringify(updatedData));
    toast.warn("Password delete successfully !!!")
  }
  const copypass = (e) => {
    navigator.clipboard.writeText(e.password)
    toast.info("Password copied to clipboard");

  }
  const passedit = (e) => {
    const updatedData = data2.filter(item => item.id === e.id);
    setedit(updatedData[0]);
    setShowEdit(true);
  }
  const handleEditChange = (e) => {
    setedit({ ...edit, [e.target.name]: e.target.value, updated: DateTime() })
  }
  const handleEditSubmit = (e) => {

    if (edit.appname === "" || edit.email === "" || edit.password === "") {
      alert("Please fill all the fields to update the password")
      return
    }
    else {
      e.preventDefault();
      const updatedData = data2.map(item => item.id === edit.id ? edit : item);
      setdata2(updatedData);
      localStorage.setItem("passdata", JSON.stringify(updatedData));
      toast.success("Password updated successfully !!!");
      setedit({ "appname": "", "email": "", "password": "", "id": "", "updated": "" })
      setShowEdit(false);
    }
  }
  const addfirst = () => {
    window.scroll({ top: 50, behavior: 'smooth' });
  }

  return (

    <div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
        toastStyle={{
          backgroundColor: "#1E1B4B",   // dark indigo
          color: "#FFFFFF",
          borderRadius: "10px",
        }}
        progressStyle={{
          background: "#6366F1",        // single indigo color

        }}
      />

      <div className={`${showEdit ? "blur-sm pointer-events-none" : ""}`}>

        <div className="flex justify-center items-center mt-12">
          <div className=" border-indigo-700/50">
            <div className="flex items-center justify-center ">
              <span className='text-white font-extrabold text-3xl'> &lt; </span>
              <h1 className="text-2xl font-bold text-indigo-700 text-center">PassMan</h1>
              <span className="text-white font-extrabold text-3xl "> /&gt; </span>
            </div>
            <p className="text-gray-300 mb-6 text-center">Your secure password manager</p>

            <div className="middle flex-col gap-4 sm:w-[600px]   ">
              <input type="text" className='w-full border border-indigo-700/50 rounded-md p-2 bg-indigo-800 text-white font-bold' placeholder='Enter the app name or links' onChange={handleChange} value={data.appname} name='appname' />
              <div className='flex sm:flex-row flex-col gap-3 mt-3 h-[42px] '>
                <input type="text" className='sm:w-1/2 w-full border border-indigo-700/50 rounded-md p-2  font-bold' placeholder='Enter your email' onChange={handleChange} value={data.email} name='email' />
                <div className='flex sm:w-1/2 w-full border border-indigo-700/50 bg-white rounded-md  font-bold'>
                  <input type="text" className='w-[100%] h-[100%] p-2 rounded-md ' placeholder='Enter your password' onChange={handleChange} ref={passref} value={data.password} name='password' />
                  <span className=" cursor-pointer flex justify-center items-center ">
                    <img src="show.png" ref={ref} width="50px" height="40px" className='rounded-md sm:h-[41px] sm:w-[60px]' alt="" onClick={changeeye} />
                  </span>
                </div>

              </div>
            </div>
          </div>

        </div>
        <div className="bg-indigo-700 hover:bg-indigo-600 text-white  font-bold py-2 px-4 rounded-md w-[190px] h-10 mx-auto mt-20 sm:mt-8 flex justify-center items-center cursor-pointer">
          <button className="flex justify-center items-center" onClick={handleSubmit}>
            <div className="mr-3 mt-2 "><lord-icon
              src="https://cdn.lordicon.com/lzsupfwm.json"
              trigger="hover"
              stroke="bold"
              width="100"
              height="100"
              colors="primary:#6c16c7,secondary:#4f1091,tertiary:#d1faf0"
            >
            </lord-icon>
            </div>
            Save Password</button>

        </div>



        {/* added */}

        <div className=" p-6">
          <h1 className="mb-6 text-2xl font-extrabold text-white">
            Saved Passwords
          </h1>

          {data2.length === 0 && (
            <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
              <div className="rounded-2xl bg-slate-900 p-8 shadow-xl ring-1 ring-indigo-500/30">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600/20">
                  <span className="text-2xl text-indigo-800">🔐</span>
                </div>

                <h2 className="text-lg font-semibold text-white">
                  No passwords yet
                </h2>

                <p className="mt-2 max-w-xs text-sm text-slate-400">
                  Your vault is empty. Add your first password and keep everything
                  secure in one place.
                </p>

                <button onClick={addfirst} className="mt-5 rounded-xl bg-indigo-700 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-500">
                  Add your first password
                </button>
              </div>
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data2.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-900 p-5 shadow-lg ring-1 ring-white/5 transition hover:ring-indigo-500/40"
              >
                {/* Service */}
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-medium text-indigo-400">
                    {item.appname}
                  </h2>
                  <lord-icon
                    onClick={() => delpass(item)}
                    className="cursor-pointer"
                    src="https://cdn.lordicon.com/sxhqklqh.json"
                    trigger="hover"
                    stroke="medium"
                    colors="primary:#ffffff,secondary:#0a2e5c,tertiary:#110a5c"
                    width="10"
                    height="10"
                  >
                  </lord-icon>
                </div>

                {/* Username */}
                <p className="mt-1 text-sm text-slate-300">
                  {item.email}
                </p>

                {/* Password */}
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-sm text-white">
                    {visibleId === item.id ? item.password : "•".repeat(item.password.length)}
                  </span>

                  <button
                    onClick={() =>
                      setVisibleId(visibleId === item.id ? null : item.id)
                    }
                    className="rounded-lg bg-indigo-800 px-3 py-1 text-xs font-medium text-white hover:bg-indigo-600"
                  >
                    {visibleId === item.id ? "Hide" : "View"}
                  </button>
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span>Updated at {item.updated}</span>
                  <div className="flex gap-3">
                    <button className="" >
                      <lord-icon
                        onClick={() => { copypass(item) }}
                        src="https://cdn.lordicon.com/xuoapdes.json"
                        trigger="hover"
                        colors="primary:#0a2e5c"
                        width="15"
                        height="15"
                      >
                      </lord-icon>

                    </button>
                    <button className="">
                      <lord-icon
                        onClick={() => passedit(item)}
                        src="https://cdn.lordicon.com/cbtlerlm.json"
                        trigger="hover"
                        stroke="bold"
                        state="hover-line"
                        colors="primary:#ffffff,secondary:#1b1091,tertiary:#d1faf0,quaternary:#1b1091,quinary:#1b1091"
                        width="15"
                        height="15"
                      >
                      </lord-icon>
                    </button>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>

      {
        showEdit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">

            {/* background overlay */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowEdit(false)} />

            <div className="w-[400px] relative z-10 mx-auto mb-10 mt-10 bg-indigo-600 py-4 px-5 rounded-lg flex flex-col gap-1 justify-center items-center">
              <div className="flex justify-end items-center w-full gap-24 ">
                <h2 className='text-white font-3xl font-bold mb-4 mt-1'>Edit Password</h2>
                <lord-icon
                  src="https://cdn.lordicon.com/ebyacdql.json"
                  trigger="hover"
                  colors="primary:#ffffff"
                  width="10"
                  height="10"
                  className='cursor-pointer mb-4'
                  onClick={() => setShowEdit(false)}
                >
                </lord-icon>
              </div>
              <input type="text" className='w-full border border-indigo-700/50 rounded-md p-2 bg-indigo-800 text-white font-bold' placeholder='Enter the app name' value={edit.appname} name='appname' onChange={handleEditChange} />
              <div className="flex gap-4 h-[40px]">
                <input type="text" className='w-1/2 border border-indigo-700/50 rounded-md p-2 font-bold' placeholder='Enter the email' value={edit.email} name='email' onChange={handleEditChange} />
                <input type="text" className='w-1/2 border border-indigo-700/50 rounded-md p-2 font-bold' placeholder='Enter the password' value={edit.password} name='password' onChange={handleEditChange} />
              </div>
              <button className='bg-indigo-800 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-2xl mt-2' onClick={handleEditSubmit}>Save now</button>

            </div>
          </div>
        )
      }
    </div>

  )
}

export default middle
