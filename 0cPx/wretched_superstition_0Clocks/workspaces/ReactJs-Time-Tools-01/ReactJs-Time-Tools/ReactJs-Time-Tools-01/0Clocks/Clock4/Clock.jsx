import { useState } from "react"

const Clock = () => {
  // const [currentTime, setCurrentTime] = useState(new Date())
  // const [currentTimeZone, setCurrentTimeZone] = useState(0)

  // const [currentTime, setCurrentTime] = useState({ time: new Date(), zone: 0 })

  const [currentTimeAndZone, setCurrentTimeAndZone] = useState({ time: new Date(), zone: 0, zoneTimer: 0 })
  const timeZoneArr = ['America/Tortola', 'Asia/Amman', 'America/Tortola']

  // const updateTime = () => setCurrentTime(time => new Date())
  // const updateZone = () => setCurrentTimeZone(zone => zone >= 2 ? 0 : ++zone)
  const updateCurrentTimeAndZone = () => setCurrentTimeAndZone({
    time: new Date(),
    zone: currentTimeAndZone.zoneTimer == 50 ? currentTimeAndZone.zone > 2 ? 0 : currentTimeAndZone.zone++ : currentTimeAndZone.zone,
    zoneTimer: currentTimeAndZone.zoneTimer > 1000 ? 0 : currentTimeAndZone.zoneTimer++,
  }
  )

  const TimeFormating = ({ time, zone }) => '' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], hour: "2-digit", hour12: true }).substring(0, 2) + ':' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], minute: "2-digit" }) + ':' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], second: '2-digit' }) + '.' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], fractionalSecondDigits: 1 }) + ' ' +
    time.toLocaleTimeString('en-US', { timeZone: timeZoneArr[currentTimeAndZone.zone], hour: "2-digit", hour12: true }).substring(3)

  setInterval(updateCurrentTimeAndZone, 100)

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
        <h3>{timeZoneArr[currentTimeAndZone.zone]} : <TimeFormating time={currentTimeAndZone.time} zone={timeZoneArr[currentTimeAndZone.zone]} /></h3>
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
