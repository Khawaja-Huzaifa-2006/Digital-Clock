let format = "12";

const h_Time = document.getElementById("hours")
const m_Time = document.getElementById("minutes")
const s_Time = document.getElementById("seconds")
const AmPm = document.getElementById("am_Pm")

function updateClock() {
  const current = new Date()
  let h = current.getHours()
  let m = current.getMinutes()
  let s = current.getSeconds()
  let ampm = ""

  if (format === "12") {
    if (h >= 12) {
      ampm = "PM"
    } else {
      ampm = "AM"
    }

    h = h % 12
    if (h === 0) {
      h = 12
    }
  }

  if (h < 10) {
    h_Time.innerHTML = "0" + h
  } else {
    h_Time.innerHTML = h
  }

  if (m < 10) {
    m_Time.innerHTML = "0" + m
  } else {
    m_Time.innerHTML = m
  }

  if (s < 10) {
    s_Time.innerHTML = "0" + s
  } else {
    s_Time.innerHTML = s
  }

  if (format === "12") {
    AmPm.innerHTML = ampm
  } else {
    AmPm.innerHTML = ""
  }
  setInterval(updateClock, 1000)
}

function setFormat(AP) {
  format = AP
  updateClock()
}

updateClock()