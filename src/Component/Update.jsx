// import React from 'react'

// const Update = () => {
//   return (
//     <div>Update</div>
//   )
// }

// export default Updateimport React, { useState } from "react";
import React ,{useState} from "react";
import axios from "axios"
import { useLocation, useNavigate  } from "react-router-dom";

const Update = () => {
  const [book, setBook] = useState({
    title: "",
    desc: "",
    price: null,
    cover: "",
  });

  const navigate = useNavigate()
  const location = useLocation()
  
  
  // console.log(location.pathname.split("/")[2]);
  const id = location.pathname.split("/")[2]
  const handleChange = (e) => {
    setBook((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  // console.log(book);

  const handleClick = async (e) => {
    e.preventDefault();
    try {
      await axios.put("http://localhost:8800/books/"+id, book);
      navigate("/")
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="form">
      <h1>Update</h1>
      <input
        type="text"
        placeholder="title"
        onChange={handleChange}
        name="title"
      />
      <input
        type="text"
        placeholder="desc"
        onChange={handleChange}
        name="desc"
      />
      <input
        type="number"
        placeholder="price"
        onChange={handleChange}
        name="price"
      />
      <input
        type="text"
        placeholder="cover"
        onChange={handleChange}
        name="cover"
      />
      <button onClick={handleClick} className="formButton">Submit</button>
    </div>
  );
};

export default Update;
