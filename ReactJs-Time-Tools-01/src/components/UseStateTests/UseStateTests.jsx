import { useEffect, useState } from "react"

const UseStateTests = () => {
    const [x, setX] = useState(0)
    const [y, setY] = useState(0)
    const [z, setZ] = useState(0)

    const updateX = () => { console.log("xxx: ", x + 1); setX(x => x + 1); }
    const updateY = () => { console.log("yyy: ", y + 1); setY(y => y + 1); }
    const updateZ = () => { console.log("zzz: ", z + 1); setZ(z => z + 1); }

    useEffect(() => {
        setInterval(updateX, 1000)
        setInterval(updateY, 1000)
        setInterval(updateZ, 1000)
        setInterval(console.log(x, y, z), 1000)
    }, [])
    return (
        <>

            <hr />
            <h2>useState Test</h2>

            <button onClick={() => updateX()}>x {x}</button>
            <button onClick={() => updateY()}>y {y}</button>
            <button onClick={() => updateZ()}>z {z}</button>

            <button onClick={() => setCurrentTimer(0)}>Reset</button>
        </>
    )
}
export default UseStateTests