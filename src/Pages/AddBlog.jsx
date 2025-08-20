import React, { useState } from 'react'
import useBlog from '../hook/useBlog'
import { toast, ToastContainer } from 'react-toastify'

const AddBlog = () => {
  const [blogsTitle,setBlogTitle]= useBlog()
  const [description,setDescription]=useBlog()
  const {addNewBlog}= useBlog()

  function handleSubmit(event){
    event.preventDefault()
    const payload = {
      id: Date.now(),
      title: blogTitle,
      description:description
    }
    addNewBlog(payload)
    toast("Blog Added Successfully....")
  }
  return (
    <>
      <div className='container'>
        <h2>Add New Blog</h2>
        <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label for="blogTitle" className="form-label">
            Blag Title
          </label>
          <input
            type="text"
            className="form-control"
            id="blogTitle"
            onChange={(e)=>setBlogTitle(e.target.value)}
          />
          
        </div>
        <div className="mb-3">
          <label for="blogDescription" className="form-label">
            Description
          </label>
          <input
            type="text"
            className="form-control"
            id="blogDescription"
            onChange={(e)=>setDescription(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>

      </div>
       <ToastContainer />
    </>
  )
}

export default AddBlog
