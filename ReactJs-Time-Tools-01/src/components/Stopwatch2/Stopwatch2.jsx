import { useState } from "react";
import './Stopwatch2.css'

const Stopwatch2 = () => {
    const [timer, setTimer] = useState(null);
    const [startTime, setStartTime] = useState(0);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [displayTimer, setDisplayTimer] = useState('00:00:00:00')

    const start = () => true && (console.log("is 0: ", isRunning) || true) &&
        !isRunning && (console.log("is 1: ", isRunning) || true) &&
        (setStartTime(startTime => Date.now() - elapsedTime) || true) && (console.log("is 2: ", isRunning) || true) &&
        setTimer(timer => setInterval(update, 3000)) && (console.log("is 3: ", isRunning) || true) &&
        (isRunning = true) && console.log("is 4: ", isRunning)

    const stop = () => isRunning && (clearInterval(timer) || true) && ((elapsedTime = Date.now() - startTime) || true) && (setIsRunning(isRunning => false) || true) && console.log("is: ", isRunning)

    const reset = () => true &&
        (timer = clearInterval(timer)) &&
        (startTime = 0) &&
        (elapsedTime = 0) &&
        (isRunning = false) &&
        (setDisplayTimer(displayTimer => "00:00:00:00"))

    const update = () => {
        // const currentTime = Date.now()
        // setElapsedTime(elapsedTime => currentTime - startTime)
        setElapsedTime(elapsedTime => Date.now() - startTime)

        let hours = String(Math.floor(elapsedTime / (1000 * 60 * 60))).padStart(2, "0")
        let minutes = String(Math.floor(elapsedTime / (1000 * 60) % 60)).padStart(2, "0")
        let seconds = String(Math.floor(elapsedTime / 1000 % 60)).padStart(2, "0")
        let milliseconds = String(Math.floor(elapsedTime % 1000 / 10)).padStart(2, "0")

        setDisplayTimer(displayTimer => `${hours}:${minutes}:${seconds}:${milliseconds}`)
    }

    const Header1 = () => <h2 className="" id="h2">Stop Watch</h2>
    const Displayer = () => <div id="displayer">{displayTimer}</div>
    const Controls = () => <div id="controls">
        <button id="startBtn" onClick={() => start()}>start</button>
        <button id="stopBtn" onClick={() => stop()}>stop</button>
        <button id="resetBtn" onClick={() => reset()}>reset</button>
    </div>


    return (
        <>
            <Header1 />
            <div id="container">
                <Displayer />
                <Controls />
            </div>
        </>
    )
}
export default Stopwatch2

/**


*/