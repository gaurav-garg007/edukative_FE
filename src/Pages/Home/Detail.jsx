import React from 'react'
import './home.css'
import { BiVideo, BiBook } from 'react-icons/bi'
import { GiTeacher} from 'react-icons/gi'
import { FaCertificate } from 'react-icons/fa'

const data = [
    {
        icon: <BiVideo size={35} />,
        count: "2000+",
        desc: "Video Courses"
    },
    {
        icon: <BiBook size={35} />,
        count: "200+",
        desc: "E-books"
    },
    {
        icon: <GiTeacher size={35} />,
        count: "50+",
        desc: "Expert teachers"
    },
    {
        icon: <FaCertificate size={35} />,
        count: "1000+",
        desc: "Certifications"
    }
]
const Detail = () => {
  return (
    <div>
        <div className="details">
                {
                    data?.map((data, index)=>{
                        return  <div key={index} className="detail_list">
                            <div className="detail_icons">
                            {data.icon}
                            </div>
                            <div>
                                <h2>{data.count}</h2>
                                <p>{data.desc}</p>
                            </div>
                        </div>
                    })
                }
        </div>
    </div>
  )
}

export default Detail