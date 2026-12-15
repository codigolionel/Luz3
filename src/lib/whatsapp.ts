export function whatsappLink(question = "¿Te puedo hacer una consulta?") {
  return `https://wa.me/5491125419191?text=${encodeURIComponent(`¡Hola! ${question}`)}`;
}

export function reservationLink(title: string) {
  return whatsappLink(`¿Cómo puedo reservar “${title}”?`);
}
