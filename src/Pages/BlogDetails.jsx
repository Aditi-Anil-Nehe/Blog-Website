import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import useBlog from '../hook/useBlog'

const BlogDetails = () => {

  const [b_details,setB_Details]=useParams()
  const{ID} = useParams()
  const {getBlogById}=useBlog()

  function fetchData(){
    const getData = getBlogById(ID)
    setB_Details(getData)
  }

  useEffect(()=>{
    fetchData()
  },[])
  return (
    <div>
      <h1>blog Details</h1>
      {b_details ?(
        <><h1>{b_details.title}</h1>
        <p className='lead'>{b_details.details}</p></>
      ):(<h2>No such Blog</h2>)}
    </div>
  )
}

export default BlogDetails
