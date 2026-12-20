from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from PIL import Image

source = r"C:\Users\infle\AppData\Local\Temp\codex-clipboard-14185c16-6278-49fe-bc38-7e16606e17b0.png"
output = r"output\pdf\prd_clarification_questions_image.pdf"

image = Image.open(source)
width, height = image.size
page_width, page_height = width, height

pdf = canvas.Canvas(output, pagesize=(page_width, page_height))
pdf.drawImage(ImageReader(image), 0, 0, width=page_width, height=page_height)
pdf.showPage()
pdf.save()
print(output)
