
export default function timeFormet(minutes) {

    const hours = Math.floor(minutes /60 );
    const minutsReminder = minutes % 60
  return (
    `${hours}h ${minutsReminder}m`
  )
}
