import React from 'react'
import Card from './components/card'

const App = () => {

  const profileCards = [
    {
      profilePic: "https://randomuser.me/api/portraits/men/1.jpg",
      name: "John Carter",
      role: "Frontend Developer"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/women/2.jpg",
      name: "Emily Stone",
      role: "UI/UX Designer"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/men/3.jpg",
      name: "Michael Brown",
      role: "Backend Developer"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/women/4.jpg",
      name: "Sophia Wilson",
      role: "Product Manager"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/men/5.jpg",
      name: "Daniel Lee",
      role: "DevOps Engineer"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/women/6.jpg",
      name: "Olivia Martinez",
      role: "QA Engineer"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/men/7.jpg",
      name: "James Anderson",
      role: "Mobile App Developer"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/women/8.jpg",
      name: "Ava Thompson",
      role: "Data Analyst"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/men/9.jpg",
      name: "William Harris",
      role: "Software Architect"
    },
    {
      profilePic: "https://randomuser.me/api/portraits/women/10.jpg",
      name: "Isabella Clark",
      role: "Technical Writer"
    }
  ];

  return (
    <div className='parent'>
      {profileCards.map(function (elem) {
        console.log(elem)
        return <Card profilepic={elem.profilePic} name={elem.name} role={elem.role} />
      })}
    </div>
  )
}

export default App