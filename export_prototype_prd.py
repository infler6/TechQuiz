from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, ListFlowable, ListItem
from xml.sax.saxutils import escape

source = Path('prototype-prd.md')
target = Path('output/pdf/tech_quiz_prototype_prd.pdf')
target.parent.mkdir(parents=True, exist_ok=True)
styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name='PRDTitle', parent=styles['Title'], fontSize=19, leading=24, textColor=colors.HexColor('#17324d'), spaceAfter=12))
styles.add(ParagraphStyle(name='PRDHeading', parent=styles['Heading2'], fontSize=12, leading=16, spaceBefore=13, spaceAfter=6, textColor=colors.HexColor('#17324d')))
styles.add(ParagraphStyle(name='PRDBody', parent=styles['BodyText'], fontSize=9.5, leading=14, spaceAfter=7))
styles.add(ParagraphStyle(name='PRDBullet', parent=styles['PRDBody'], leftIndent=14, firstLineIndent=-10, spaceAfter=4))
story=[]
for line in source.read_text(encoding='utf-8').splitlines():
    if not line.strip():
        continue
    if line.startswith('# '):
        story.append(Paragraph(escape(line[2:]), styles['PRDTitle']))
    elif line.startswith('## '):
        story.append(Paragraph(escape(line[3:]), styles['PRDHeading']))
    elif line.startswith('- '):
        story.append(Paragraph('&#8226; ' + escape(line[2:]), styles['PRDBullet']))
    elif len(line)>2 and line[0].isdigit() and '. ' in line[:4]:
        story.append(Paragraph(escape(line), styles['PRDBullet']))
    else:
        story.append(Paragraph(escape(line), styles['PRDBody']))

def footer(canvas, doc):
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(colors.grey)
    canvas.drawRightString(A4[0]-42, 30, f'Prototype PRD | {doc.page}')

SimpleDocTemplate(str(target), pagesize=A4, leftMargin=42, rightMargin=42, topMargin=42, bottomMargin=48, title='Tech Quiz Prototype PRD').build(story, onFirstPage=footer, onLaterPages=footer)
print(target)
