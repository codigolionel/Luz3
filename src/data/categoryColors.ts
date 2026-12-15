const categoryButtonColors: Record<string, string> = {
  Tortas: "bg-[#f38b66] hover:bg-[#f6a486]",
  Cupcakes: "bg-lilac hover:bg-[#ecd9f8]",
  Popcakes: "bg-[#f8b2cc] hover:bg-[#fac7d9]",
  "Oreos Bañadas": "bg-[#9fb64a] hover:bg-[#b3c671]",
  "Ice Pop": "bg-[#7eb6ab] hover:bg-[#9ac7be]",
};

export const getCategoryButtonColors = (category: string) =>
  categoryButtonColors[category] ?? categoryButtonColors.Cupcakes;
