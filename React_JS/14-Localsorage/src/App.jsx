import React from 'react'

const App = () => {

    // // localStorage.setItem('user', 'Piyush');
    // const user = localStorage('user');
    // console.log(user);

    // localStorage.setItem('age', '20');
    // const age = localStorage.getItem('age');
    // console.log(age);

    localStorage.removeItem('user');

    const user = {
    username: 'Sarthak',
    age: 18,
    city: 'Bhopal'
  }

  localStorage.setItem('user', JSON.stringify(user))
  const usera = JSON.parse(localStorage.getItem('user'))

  console.log(usera);

  return (
    <div>
      App
    </div>
  )
}

export default App
