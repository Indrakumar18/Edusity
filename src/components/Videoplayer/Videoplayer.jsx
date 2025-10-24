import React, { useRef } from "react";
import './Videoplayer.css'
import Video from '../../assets/video.mp4'

function Player({playState,setPlayState }) {

    const player = useRef(null)

    const closePlayer = (e) => {
        if(e.target === player.current){
            setPlayState(false)
        }
    }
    return (
        <div className={`player ${playState?'' :"hide"}`} ref={player}
            onClick={closePlayer}>
            <video src={Video} autoPlay muted controls />

        </div>
    )
}

export default Player;