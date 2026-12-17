const categoryButtonColors: Record<string, string> = {
  Tortas: "bg-[#f38b66] hover:bg-[#f6a486]",
  Cupcakes: "bg-[#783ba5] hover:bg-[#623087]",
  Popcakes: "bg-[#dc6d99] hover:bg-[#c85b87]",
  "Oreos Bañadas": "bg-[#9fb64a] hover:bg-[#b3c671]",
  "Ice Pop": "bg-[#7eb6ab] hover:bg-[#9ac7be]",
};

export const getCategoryButtonColors = (category: string) =>
  `cta-gradient ${categoryButtonColors[category] ?? categoryButtonColors.Cupcakes}`;
