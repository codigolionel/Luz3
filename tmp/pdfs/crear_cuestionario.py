from pathlib import Path
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from pypdf import PdfReader

out = Path("output/pdf")
out.mkdir(parents=True, exist_ok=True)
pdf = out / "Cuestionario-para-Romina-Luz-de-Rosa.pdf"
ink = HexColor("#3A2A55")
rose = HexColor("#973859")
styles = {
    "title": ParagraphStyle("title", fontName="Times-Roman", fontSize=27, leading=31, textColor=ink, spaceAfter=12),
    "intro": ParagraphStyle("intro", fontName="Helvetica", fontSize=10.5, leading=15, textColor=ink, spaceAfter=14),
    "q": ParagraphStyle("q", fontName="Helvetica-Bold", fontSize=11.2, leading=15, textColor=rose, spaceAfter=5),
    "body": ParagraphStyle("body", fontName="Helvetica", fontSize=10.2, leading=14.5, textColor=ink, spaceAfter=5),
    "why": ParagraphStyle("why", fontName="Helvetica-Oblique", fontSize=9.1, leading=12.5, textColor=HexColor("#62536D"), spaceAfter=13),
}
items = [
("Productos y sabores",
 "¿Qué vendés hoy? Indicá tortas y otros dulces, sabores, rellenos, coberturas y qué se puede personalizar. ¿Trabajás solo por encargo o también tenés productos listos?",
 "Para mostrar una oferta real y explicar qué puede elegir cada cliente."),
("Tamaños y porciones",
 "¿Qué tamaños ofrecés y para cuántas personas rinde cada uno? ¿Hay un pedido mínimo para cupcakes, cake pops u otros dulces?",
 "Para ayudar a elegir la cantidad adecuada y evitar consultas incompletas."),
("Tu especialidad y tus clientes",
 "¿Qué te piden más y para qué festejos? ¿Qué sentís que distingue tu trabajo? Contanos brevemente cómo empezaste y si querés mencionar alguna formación.",
 "Para presentar tu historia y tus especialidades con tus propias palabras."),
("Anticipación y reserva",
 "¿Cuántos días antes hay que pedir una torta simple y una personalizada? ¿Qué datos necesitás para cotizar? ¿Cuándo queda confirmada una fecha?",
 "Para explicar cómo reservar y publicar plazos que puedas cumplir."),
("Precios y pagos",
 "¿De qué depende el precio y qué extras se cobran aparte? ¿Querés publicar precios orientativos o cotizar cada pedido? ¿Qué medios de pago aceptás, cuánto pedís de seña y cuándo se paga el saldo? ¿La seña congela el precio?",
 "Para que el cliente entienda el presupuesto y cómo confirmar su pedido."),
("Cambios y cancelaciones",
 "¿Hasta cuándo se puede cambiar diseño, fecha o cantidad? ¿Qué pasa con la seña si se cancela? ¿Por qué canal recibís consultas o reclamos sobre un pedido?",
 "Para comunicar tus condiciones y evitar malentendidos."),
("Retiro y entregas",
 "¿Se retira en Aguaribay 2678, Ituzaingó? ¿Hay que coordinar antes? Si hacés envíos, ¿a qué zonas, cómo se cobra y quién los realiza? ¿Qué cuidados de traslado y conservación indicás?",
 "Para que cada pedido llegue bien y la información de entrega sea clara."),
("Atención y contacto",
 "¿Qué días y horarios atendés mensajes y entregás pedidos? Confirmá WhatsApp +54 9 11 2541 9191, email B_romina2024@hotmail.com e Instagram @luz_de_rosa_pasteleria. Mandanos el enlace correcto de Facebook y de Google Maps si tenés ficha. ¿Qué dirección querés hacer pública?",
 "Para publicar datos correctos y saber cuándo y dónde encontrarte."),
("Ingredientes y restricciones",
 "¿Ofrecés opciones sin TACC, veganas, sin lactosa u otras? ¿Qué podés garantizar según tus ingredientes y tu forma de elaboración? ¿Es correcto decir “sin conservantes”? Si tenés formación en manipulación o habilitación que quieras mencionar, contanos cuál.",
 "Para responder con precisión y evitar prometer características no confirmadas."),
("Fotos y testimonios",
 "¿Podés enviarnos una foto tuya y fotos o videos de trabajos reales, indicando qué producto muestran? ¿Qué imágenes actuales de la web son tuyas y cuáles habría que reemplazar? ¿Tenés reseñas o mensajes de clientes con permiso para publicarlos?",
 "Para mostrar tu trabajo real y usar testimonios e imágenes con autorización."),
("Fechas especiales y promociones",
 "¿En qué fechas recibís más pedidos? ¿Ofrecés mesas dulces o combos? Si es así, ¿qué incluyen y para cuántas personas? ¿Hay promociones vigentes y hasta cuándo?",
 "Para informar propuestas disponibles sin publicar ofertas vencidas."),
("Qué te gustaría conseguir",
 "¿Qué productos o pedidos querés impulsar? ¿Buscás más consultas, más reservas o clientes de una zona particular? ¿Hay algo que prefieras no ofrecer ni publicar?",
 "Para que la web represente tu negocio y atraiga los pedidos que te sirven."),
]

def footer(canvas, doc):
    canvas.setStrokeColor(HexColor("#D8E9E7"))
    canvas.line(46, 45, A4[0]-46, 45)
    canvas.setFillColor(HexColor("#62536D"))
    canvas.setFont("Helvetica", 8)
    canvas.drawString(46, 31, "LUZ DE ROSA  /  Datos para completar la web")
    canvas.drawRightString(A4[0]-46, 31, f"{doc.page} / 2")

story = []
for page in range(2):
    if page:
        story.append(PageBreak())
    story.append(Paragraph("Romina, completemos tu web" if page == 0 else "Atención, confianza y próximos pasos", styles["title"]))
    intro = ("Queremos que la web cuente lo que realmente ofrecés y ayude a tus clientes a pedir. "
             "Podés responder por número en un mensaje o audio. Si algo no aplica o todavía no está definido, indicalo así.") if page == 0 else (
             "Con estos últimos datos podremos completar la información práctica y elegir el material que mejor represente tu trabajo.")
    story.append(Paragraph(intro, styles["intro"]))
    for i in range(page*6, page*6+6):
        title, question, why = items[i]
        story.append(KeepTogether([
            Paragraph(f"{i+1:02d}  {title}", styles["q"]),
            Paragraph(question, styles["body"]),
            Paragraph("Lo pedimos para " + why[5:].lower() if why.startswith("Para ") else why, styles["why"]),
        ]))
doc = SimpleDocTemplate(str(pdf), pagesize=A4, rightMargin=46, leftMargin=46, topMargin=43, bottomMargin=59)
doc.build(story, onFirstPage=footer, onLaterPages=footer)
d = PdfReader(pdf)
assert len(d.pages) == 2, f"Se esperaban 2 páginas, hay {len(d.pages)}"
print(f"PDF creado, {len(d.pages)} páginas: {pdf.resolve()}")
