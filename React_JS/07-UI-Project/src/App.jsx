
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
// import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      img : 'https://img.magnific.com/premium-photo/byoung-professional-working-laptop-cafe_605022-67242.jpg?semt=ais_hybrid&w=740&q=80',
      intro : '',
      color : 'royalblue',
      tag : 'Satisfied'
    },
    {
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_PSWprmuTsOj2ZmhiTD9b_3HYD3zjXkHP7iYlfLvspV-sUeqlR8zESdQ&s=10',
      intro : '',
      color : 'lightseagreen',
      tag : 'Underserved'
    },
    {
      img : 'https://images.pexels.com/photos/12902868/pexels-photo-12902868.jpeg',
      intro : '',
      color : 'orange',
      tag : 'Underbanked'
    },
    {
      img : 'https://s3.us-west-2.amazonaws.com/images.unsplash.com/small/unsplash-premium-photos-production/premium_photo-1661769159995-f3af0089875f',
      intro : '',
      color : 'pink',
      tag : 'UnWanted'
    },
    {
      img : 'https://img.magnific.com/free-photo/close-up-smiley-woman-working-laptop_23-2149300651.jpg?semt=ais_hybrid&w=740&q=80',
      intro : '',
      color : 'black',
      tag : 'Success'
    }
  ]
  return (
    <div>
      <Section1 users = {users} />
      <Section2/>
    </div>
  )
}

export default App
