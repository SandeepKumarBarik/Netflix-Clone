import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {

  const { id } = useParams();
  const navigate = useNavigate()

  const [apiData, setApiData] = useState({
    name:"",
    key:"",
    published_at:"",
    type:"",
  })

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMzA3ZDY1ZWRhNjk2ZTZjY2VmNWQ1NzZlNmJjMzUzOSIsIm5iZiI6MTc4MjQ3MTU1OC4yNTUsInN1YiI6IjZhM2U1Yjg2NGIzYmJmNDU1ZDRlOGI0NyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.cMQnKWw2M94LfuQlIK6A18bOE2MxUjeR8yv5oRtWI20'
  }
};

useEffect(()=>{
  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results[0]))
  .catch(err => console.error(err));
},[])
// useEffect(() => {
//   console.log("Movie ID:", id);

//   fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
//     .then(res => res.json())
//     .then(res => {
//       console.log("API Response:", res);

//       if (res.results && res.results.length > 0) {
//         setApiData(res.results[0]);
//       } else {
//         console.log("No videos found!");
//       }
//     })
//     .catch(err => console.error(err));
// }, [id]);


  return (
    <div className='player'>
        <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-2)}}/>
        <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`}
        title='trailer' frameBorder='0' allowFullScreen></iframe>
        <div className="player-info">
          <p>{apiData.published_at.slice(0,10)}</p>
          <p>{apiData.name}</p>
          <p>{apiData.type}</p>
        </div>
    </div>
  )
}

export default Player