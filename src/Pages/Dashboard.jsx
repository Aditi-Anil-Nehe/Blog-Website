import React, { useEffect, useState } from 'react';
import useBlog from '../hook/useBlog';
import { ToastContainer } from 'react-toastify';

const Dashboard = () => {
    const[blogs,setBlog]=useState();
    const{getBlogs, deleteBlog }=useBlog();

    function fetchData(){
        const getBlogsLocal = setBlog()
        setBlogs(getBlogsLocal);
    }

    useEffect(()=>{
        fetchData();
    },{})

    function handleDelete(ID){
      const msg = deleteBlog(ID)
      if(msg){
        toast(msg)
      }else{
        toast('can not be delete')
      }
      fetchData()
    }
  return (
    <>
    <div>
      DASHBOARD
      <h1>List of Blog</h1>
      {blogs.length > 0 ? (
        <>
          <table class="table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Blag Title</th>
                <th scope="col">ACtion</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((b, index) => (
                <tr keys={index}>
                  <th scope="row">{index + 1}</th>

                  <td>
                    <Link to={`/${b.id}`}>{b.title}</Link>
                  </td>

                  <td>
                    <button className="btn btn-success">
                      <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={()=>handleDelete(b.id)}
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <p>No blog yet</p>
      )}
    </div>
    <ToastContainer />
    </>
  )
}

export default Dashboard
