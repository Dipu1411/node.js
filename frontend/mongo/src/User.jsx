import React, { useState, useEffect } from 'react'
import axios from 'axios'

function User() {

  const [ formData, setFormData ] = useState({
    name: "",
    email: "",
    password: "",
    image: ""
  })

  const [ users, setUsers ] = useState([])

  const handleChange = (e) => {

    if (e.target.name === "image") {
      setFormData({ ...formData, image: e.target.files[ 0 ] })
    } else {
      setFormData({ ...formData, [ e.target.name ]: e.target.value })
    }

  }

  const getUsers = async () => {

    try {

      const res = await axios.get("http://localhost:8990/getUsers")

      setUsers(res.data)

    } catch (error) {

      console.log(error)

    }

  }

  useEffect(() => {

    getUsers()

  }, [])

  const handleSubmit = async (e) => {

    e.preventDefault()

    const data = new FormData()

    data.append("name", formData.name)
    data.append("email", formData.email)
    data.append("password", formData.password)
    data.append("image", formData.image)

    try {

      await axios.post("http://localhost:8990/insertData", data)

      alert("User Added Successfully")

      getUsers()

    } catch (error) {

      console.log(error)

    }

  }

  return (
    <div>

      <h2>User Form</h2>

      <form onSubmit={ handleSubmit }>

        <input type="text" name="name" placeholder="Name" onChange={ handleChange } />

        <input type="email" name="email" placeholder="Email" onChange={ handleChange } />

        <input type="password" name="password" placeholder="Password" onChange={ handleChange } />

        <input type="file" name="image" onChange={ handleChange } />

        <button type="submit">Submit</button>

      </form>

      <hr />

      <h2>User List</h2>

      { users.map((user, index) => (

        <div key={ index }>

          <p>Name: { user.name }</p>
          <p>Email: { user.email }</p>
          <p>Password: { user.password }</p>

          <img
            src={ `http://localhost:8990/upload/${user.image}` }
            width="120"
            alt=""
          />

          <hr />

        </div>

      )) }

    </div>
  )
}

export default User