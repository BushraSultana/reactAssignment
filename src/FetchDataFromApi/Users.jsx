import React, { useEffect, useState } from 'react'

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then(response => response.json())
      .then(data => {
        console.log(data.users);
        setUsers(data.users);
      })
      .catch(error => console.log(error))
  }, []);

  return (
    <>
      <h2>Users List</h2>

      {users.map(user => (
        <p key={user.id}>
          {user.firstName} - Age: {user.age}
        </p>
      ))}

    </>
  )
}

export default Users