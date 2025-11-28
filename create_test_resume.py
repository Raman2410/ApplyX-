from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.enums import TA_CENTER, TA_LEFT

# Create PDF
pdf_file = "d:/AllProjects/jobtracker/test_resume.pdf"
doc = SimpleDocTemplate(pdf_file, pagesize=letter)
story = []
styles = getSampleStyleSheet()

# Custom styles
title_style = ParagraphStyle(
    'CustomTitle',
    parent=styles['Heading1'],
    fontSize=24,
    textColor='#1E3A8A',
    spaceAfter=12,
    alignment=TA_CENTER
)

heading_style = ParagraphStyle(
    'CustomHeading',
    parent=styles['Heading2'],
    fontSize=14,
    textColor='#1E3A8A',
    spaceAfter=6,
    spaceBefore=12
)

# Content
story.append(Paragraph("TEST USER", title_style))
story.append(Paragraph("Software Engineer", styles['Normal']))
story.append(Paragraph("test@example.com | (555) 123-4567 | San Francisco, CA", styles['Normal']))
story.append(Spacer(1, 0.2*inch))

story.append(Paragraph("PROFESSIONAL SUMMARY", heading_style))
story.append(Paragraph(
    "Experienced software engineer with 5+ years of experience in full-stack development. "
    "Proficient in JavaScript, React, Node.js, and MongoDB. Passionate about building "
    "scalable web applications and delivering high-quality code.",
    styles['Normal']
))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("EXPERIENCE", heading_style))
story.append(Paragraph("<b>Software Engineer</b> - Tech Company (2020-Present)", styles['Normal']))
story.append(Paragraph(
    "• Developed and maintained web applications using React and Node.js<br/>"
    "• Collaborated with cross-functional teams to deliver high-quality software<br/>"
    "• Implemented RESTful APIs and database schemas<br/>"
    "• Improved application performance by 40% through optimization",
    styles['Normal']
))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("EDUCATION", heading_style))
story.append(Paragraph("<b>Bachelor of Science in Computer Science</b>", styles['Normal']))
story.append(Paragraph("University of California, 2019", styles['Normal']))
story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("SKILLS", heading_style))
story.append(Paragraph(
    "• <b>Languages:</b> JavaScript, TypeScript, Python, Java<br/>"
    "• <b>Frontend:</b> React, Vue.js, HTML5, CSS3, Tailwind CSS<br/>"
    "• <b>Backend:</b> Node.js, Express, Django, Spring Boot<br/>"
    "• <b>Databases:</b> MongoDB, PostgreSQL, MySQL, Redis<br/>"
    "• <b>Tools:</b> Git, Docker, AWS, Jenkins, Jira",
    styles['Normal']
))

# Build PDF
doc.build(story)
print(f"PDF created successfully: {pdf_file}")
