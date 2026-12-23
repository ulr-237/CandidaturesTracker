// Transforme (2021, 2024) en "2021 – 2024", et (2025, null) en "2025 – en cours"
export function formaterPeriode(debut, fin) {
  // null = pas d'année de fin : la formation ou l'expérience est toujours en cours
  if (fin === null) {
    return `${debut} – en cours`
  }
  return `${debut} – ${fin}`
}