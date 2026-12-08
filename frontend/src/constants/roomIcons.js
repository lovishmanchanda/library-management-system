// the icon of a space, chosen by its type. The rooms have no picture in the database
export const getRoomIcon = (resource) => {
  const type = resource.type.toLowerCase()

  if (type.includes("seminar") || type.includes("projector")) {
    return "presentation"
  }
  if (type.includes("discussion") || type.includes("research")) {
    return "message"
  }
  if (type.includes("community")) {
    return "users"
  }
  if (type.includes("computer")) {
    return "monitor"
  }
  if (type.includes("carrel") || type.includes("pod")) {
    return "lamp"
  }
  if (type.includes("study")) {
    return "book"
  }
  return "library"
}
