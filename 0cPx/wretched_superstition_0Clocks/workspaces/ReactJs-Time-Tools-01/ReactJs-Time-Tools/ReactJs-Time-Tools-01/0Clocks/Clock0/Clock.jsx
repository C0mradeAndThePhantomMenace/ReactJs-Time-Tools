import { useState } from "react"

const Clock = () => {
  // const [currentTime, setCurrentTime] = useState(new Date())
  // const [currentTimeZone, setCurrentTimeZone] = useState(0)

  // const [currentTime, setCurrentTime] = useState({ time: new Date(), zone: 0 })

  const [currentTimeAndZone, setCurrentTimeAndZone] = useState({ time: new Date(), zone: 0, zoneTimer: 0 })
  const timeZoneArr = ['America/Tortola', 'Asia/Amman', 'America/Tortola']

  // const updateTime = () => setCurrentTime(time => new Date())
  // const updateZone = () => setCurrentTimeZone(zone => zone >= 2 ? 0 : ++zone)
  const updateCurrentTimeAndZone = () => {
    // console.log(currentTimeAndZone)
    let tempTimeAndZone = { ...currentTimeAndZone }
    // tempTimeAndZone.zone = tempTimeAndZone.zoneTimer == 50 ? tempTimeAndZone.zone > 2 ? 0 : tempTimeAndZone.zone++ : tempTimeAndZone.zone
    // tempTimeAndZone.zoneTimer = tempTimeAndZone.zoneTimer >= 1000 ? 0 : tempTimeAndZone.zoneTimer++
    // console.log(tempTimeAndZone)
    // tempTimeAndZone.zoneTimer = tempTimeAndZone.zoneTimer++
    // tempTimeAndZone.zone = tempTimeAndZone.zone++
    
    (tempTimeAndZone.time = new Date()) &&
    (tempTimeAndZone.zoneTimer = tempTimeAndZone.zoneTimer >= 5 ? 0 : tempTimeAndZone.zoneTimer++) &&
    (tempTimeAndZone.zone = tempTimeAndZone.zoneTimer == 3 ? tempTimeAndZone.zone > 2 ? 0 : tempTimeAndZone.zone++ : tempTimeAndZone.zone) &&
    (setCurrentTimeAndZone(timeAndZone => ({ ...tempTimeAndZone }))) &&
    (true) 

    // tempTimeAndZone.zoneTimer % 10 == 1 && console.log('xyz') //(tempTimeAndZone.zone = tempTimeAndZone.zone > 1 ? 0 : tempTimeAndZone.zone++)
    // console.log(tempTimeAndZone.zoneTimer % 10 == 1)
    
    
    // tempTimeAndZone.zoneTimer++
    // tempTimeAndZone.zoneTimer % 10 == 1 && console.log('xyz') //(tempTimeAndZone.zone = tempTimeAndZone.zone > 1 ? 0 : tempTimeAndZone.zone++)
    // tempTimeAndZone.time = new Date()
    // console.log(tempTimeAndZone.zoneTimer % 10 == 1)
    
    // console.log("zone: ", tempTimeAndZone.zone)
    // console.log("zone++: ", tempTimeAndZone.zone > 2 ? 0 : tempTimeAndZone.zone++)
    // console.log("zoneTimer: ", tempTimeAndZone.zoneTimer)

    
  }

  const TimeFormating = ({ time, zone, zoneTimer }) => '' +
    'timeZoneArr: ' + timeZoneArr[currentTimeAndZone.zone] + ' | ' + 'zone: ' + currentTimeAndZone.zone + ' | ' +
    'zoneTimer: ' + zoneTimer + ' | ' + ' zone: ' + zone + ' | ' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], hour: "2-digit", hour12: true }).substring(0, 2) + ':' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], minute: "2-digit" }) + ':' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], second: '2-digit' }) + '.' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], fractionalSecondDigits: 1 }) + ' ' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], hour: "2-digit", hour12: true }).substring(3)

  setInterval(updateCurrentTimeAndZone, 2000)

  // console.log('currentTimeAndZone:', currentTimeAndZone)

  return (
    <>
      <h2>Clock will come soon...</h2>
      <div style={{ textAlign: 'center', border: '3px solid black' }}>
        <h3>Clock ...</h3>
        <img
          src="/images/icons8-clock-cloud-favicons/web/icons8-clock-cloud-512.png" alt=""
          style={{ width: '5%', height: '5%' }}
        />
        <hr />
        {/* <h3>{timeZoneArr[currentTimeAndZone.zone]} : <TimeFormating time={currentTimeAndZone.time} zone={currentTimeAndZone.zone} zoneTimer={[currentTimeAndZone.zoneTimer]} /></h3> */}
        <h3><TimeFormating time={currentTimeAndZone.time} zone={currentTimeAndZone.zone} zoneTimer={[currentTimeAndZone.zoneTimer]} /></h3>
        <h3>{currentTimeAndZone.zoneTimer} : {currentTimeAndZone.zone}</h3>
        <hr />
        <h3>Asia/Amman (Locale) Time: {(currentTimeAndZone.time).toLocaleTimeString()}</h3>
        <h3>Asia/Jakarta Time: {(currentTimeAndZone.time).toLocaleTimeString('en-US', { timeZone: 'Asia/Jakarta' })}</h3>
        <h3>America/Tortola Time: {(currentTimeAndZone.time).toLocaleTimeString('en-US', { timeZone: 'America/Tortola' })}</h3>
      </div>
    </>
  )
}
export default Clock

// const meridiem = (currentTime) => currentTime.substring(currentTime.indexOf('M') + -1)
// `${meridiem(time.toLocaleTimeString('en-US', { hour12: true }))}`

// setInterval(updateTimeZone, 1000)

// (function myFunc() {
//   // Beginning of function
//   console.log(greeting);
// })();


// const TimeFormating = ({ time }) => `
//   ${time.toLocaleTimeString('en-US', { hour: "2-digit", hour12: true }).substring(0, 2)}:
//   ${time.toLocaleTimeString('en-US', { minute: "2-digit" })}:
//   ${time.toLocaleTimeString('en-US', { second: '2-digit' })}.
//   ${time.toLocaleTimeString('en-US', { fractionalSecondDigits: 1 })}
//   ${ "" + time.toLocaleTimeString('en-US', { hour: "2-digit", hour12: true }).substring(3)}
//   `


// <hr />
// <h3>{currentTime.toLocaleTimeString('en-US', { hour: "2-digit", minute: "2-digit", second: '2-digit', fractionalSecondDigits: 1, hour12: true })}</h3>
// <h3>{currentTime.toLocaleTimeString('en-US', { hour: "2-digit", minute: "2-digit", second: '2-digit', fractionalSecondDigits: 1, hour12: false })}</h3>
// <h3>{currentTime.toLocaleTimeString('en-US', { hour12: true })}</h3>
// <h3>{currentTime.toLocaleTimeString('en-US', { hour12: false })}</h3>
// <hr />
// <h3>hour: {currentTime.toLocaleTimeString('en-US', { hour: "2-digit", hour12: true })}</h3>
// <h3>hour: {currentTime.toLocaleTimeString('en-US', { hour: "2-digit", hour12: true }).substring(0, 2)}</h3>
// <h3>hour: {currentTime.toLocaleTimeString('en-US', { hour: "2-digit", hour12: false })}</h3>
// <hr />
// <h3>minute: {currentTime.toLocaleTimeString('en-US', { minute: "2-digit" })}</h3>
// <h3>second: {currentTime.toLocaleTimeString('en-US', { second: '2-digit' })}</h3>
// <h3>fractionalSecondDigits: {currentTime.toLocaleTimeString('en-US', { fractionalSecondDigits: 2 })}</h3>
// <h3>meridiem: {currentTime.toLocaleTimeString('en-US', { hour: "2-digit", hour12: true }).substring(3)}</h3>
// {/* <h3>meridiem: {meridiem(currentTime.toLocaleTimeString('en-US', { hour12: true }))}</h3> */}
