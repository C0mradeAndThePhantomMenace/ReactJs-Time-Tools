import { useState } from "react";

const Stopwatch = () => {
    const [currentTimer, setCurrentTimer] = useState(0);
    const [currentTimerIsRunning, setcurrentTimerIsRunning] = useState(true);
    const [timeStart, setTimeStart] = useState(new Date())

    const updateTimer = () => {
        currentTimerIsRunning && setCurrentTimer(currentTimer => currentTimer + 1)
        new Date()
    }


    const formatTime = (miliseconds) => {
        const minutes = Math.floor(miliseconds / 60000)
            .toString()
            .padStart(2, "0");
        const seconds = Math.floor((miliseconds / 1000) % 60)
            .toString()
            .padStart(2, "0");
        const milliseconds = (miliseconds % 1000).toString().padStart(3, "0");

        return { minutes, seconds, milliseconds };
    }

    const convertNumberToTime = (miliseconds) => miliseconds ?
        `${Math.floor((miliseconds / 60000) % 60)}:${Math.floor((miliseconds / 1000) % 60)}:${((miliseconds / 100) % 10)}`
        : 0

    const ToTime = ({ miliseconds }) => <h4>{convertNumberToTime(miliseconds)}</h4>
    // setInterval(updateTimer, 1000)

    setInterval(updateTimer)

    return (
        <>
            <h2>Stopwatch</h2>
            <div>
                <h3>
                    {Math.floor(currentTimer / 1000).toString().padStart(3, "0")}
                </h3>
                <ToTime miliseconds={currentTimer} />

                <button onClick={() => { setTimer(timer => timer.isRunning = true); console.log("xxx") }}>Start</button>
                <button onClick={() => { setTimer(timer => timer.isRunning = false); console.log("xxx") }}>Stop</button>
                <button onClick={() => setCurrentTimer(0)}>Reset</button>

            </div>
        </>
    )
}
export default Stopwatch

/**
 * 
.toString().padStart(3, "0")
    const [currentTimer, setCurrentTimer] = useState(0);
    const [isRunning, setIsRunning] = useState(true);
    const [timer, setTimer] = useState({ currentCount: 0, isRunning: true })

    const updateTimer = () => {
        // isRunning && setCurrentTimer(currentTimer => currentTimer + 1)
        isRunning && setTimer(timer => timer.currentCount++)
    }

    // setInterval(updateTimer, 100)
    setInterval(updateTimer)



<h2>
    {("0" + Math.floor((currentTimer / 60000) % 60)).slice(-2)}:
    {("0" + Math.floor((currentTimer / 1000) % 60)).slice(-2)}:
    {("0" + ((currentTimer / 10) % 100)).slice(-2)}
    {currentTimer}
</h2>

<div>
    <button onClick={() => { setTimer(timer => timer.isRunning = true); console.log("xxx") }}>Start</button>
    <button onClick={() => { setTimer(timer => timer.isRunning = false); console.log("xxx") }}>Stop</button>
    <button onClick={() => setCurrentTimer(0)}>Reset</button>
    <button onClick={() => setTimer({ currentCount: 0, isRunning: false })}>Reset</button>
</div>
 
 */