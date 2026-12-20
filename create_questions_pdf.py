from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.units import mm

output = r"output/pdf/team_clarification_questions.pdf"

questions = [
    "How long should each quiz round last?",
    "Should Round 2 allow only two attempts per question?",
    "What should happen after a team gives two incorrect answers to the same Round 2 question?",
    "Should there be a cooldown period between incorrect attempts?",
    "What should be the final score calculation across all three rounds?",
    "What should be the exact buzzer rules for Round 3?",
    "Should participants use the quiz website, a video call, or both?",
]

doc = SimpleDocTemplate(
    output,
    pagesize=A4,
    rightMargin=22 * mm,
    leftMargin=22 * mm,
    topMargin=24 * mm,
    bottomMargin=22 * mm,
    title="Team Clarification Questions",
    author="Tech Quiz Project",
)

styles = getSampleStyleSheet()
title = ParagraphStyle(
    "Title", parent=styles["Title"], fontName="Helvetica-Bold",
    fontSize=19, leading=24, alignment=TA_CENTER,
    textColor=colors.HexColor("#17324D"), spaceAfter=18,
)
question = ParagraphStyle(
    "Question", parent=styles["BodyText"], fontName="Helvetica",
    fontSize=12, leading=18, textColor=colors.HexColor("#222222"),
    leftIndent=4 * mm, firstLineIndent=-4 * mm, spaceAfter=13,
)

story = [Paragraph("Questions for Team Clarification", title), Spacer(1, 3 * mm)]
for index, text in enumerate(questions, 1):
    story.append(Paragraph(f"{index}. {text}", question))

doc.build(story)
print(output)
