import { useState } from "react"

const Clock2 = () => {
    // let time = new Date().toLocaleTimeString()

    const [currentTime, setCurrentTime] = useState(new Date())
    // const [currentTimeZone, setCurrentTimeZone] = useState(true)

    const updateTime = () => {
        setCurrentTime(time => new Date())
        // setCurrentTime(time => new Date().setTimezoneOffset(-180))
        // const time = new Date().setTimezoneOffset(-180)
        // setCurrentTime(time => new Date().setTimezoneOffset(currentTimeZone ? -180: 0))
    }
    
    const updateTimeZone = () => setCurrentTimeZone => timeZone => setCurrentTimeZone(!timeZone)

    setInterval(updateTime, 100)
    // setInterval(updateTimeZone, 1000)
    return (
        <>
            <h2>{currentTime.getHours()}:{currentTime.getMinutes()}:{currentTime.getSeconds()}:{currentTime.getMilliseconds()} </h2>
            <h2>
                {currentTime.getHours() < 10 ?
                    "0" + currentTime.getHours() :
                    currentTime.getHours() < 13 ? currentTime.getHours() : currentTime.getHours() < 21 ? "0" + currentTime.getHours() - 12 : currentTime.getHours() - 12}
                :{currentTime.getMinutes()}
                :{currentTime.getSeconds()}
                :{currentTime.getMilliseconds()}
                : {currentTime.getHours() < 12 ? "AM" : "PM"}
            </h2>
        </>
    )
}
export default Clock2