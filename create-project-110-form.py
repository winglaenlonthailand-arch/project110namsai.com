from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.pdfgen import canvas
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.lib.units import mm
from reportlab.pdfbase.acroform import AcroForm
import os

OUT = "public/documents/project-110-expression-of-interest.pdf"
os.makedirs(os.path.dirname(OUT), exist_ok=True)

W, H = A4
NAVY = colors.HexColor("#172332")
GOLD = colors.HexColor("#B99A59")
GREY = colors.HexColor("#667085")
LIGHT = colors.HexColor("#E5E7EB")
WHITE = colors.white

c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle("PROJECT 110 - Private Expression of Interest Form")
c.setAuthor("PROJECT 110 - Mountain Sanctuary Estate")
form = c.acroForm

def header(page, subtitle):
    c.setFillColor(NAVY)
    c.rect(0, H-48*mm, W, 48*mm, fill=1, stroke=0)
    c.setFillColor(WHITE)
    c.setFont("Helvetica-Bold", 23)
    c.drawString(20*mm, H-20*mm, "PROJECT 110")
    c.setFillColor(GOLD)
    c.setFont("Helvetica-Bold", 12)
    c.drawString(20*mm, H-29*mm, "MOUNTAIN SANCTUARY ESTATE")
    c.setFillColor(WHITE)
    c.setFont("Helvetica", 9)
    c.drawString(20*mm, H-38*mm, subtitle)
    c.setFillColor(GREY)
    c.setFont("Helvetica", 8)
    c.drawString(20*mm, 12*mm, "PRIVATE & CONFIDENTIAL  |  PROJECT 110")
    c.drawRightString(W-20*mm, 12*mm, f"{page} / 3")

def section(title, y):
    c.setFillColor(NAVY)
    c.setFont("Helvetica-Bold", 11)
    c.drawString(20*mm, y, title.upper())
    c.setStrokeColor(GOLD)
    c.setLineWidth(1)
    c.line(20*mm, y-3*mm, W-20*mm, y-3*mm)
    return y-12*mm

def field(label, name, x, y, width, height=9*mm, multiline=False):
    c.setFillColor(GREY)
    c.setFont("Helvetica", 8)
    c.drawString(x, y+height+2*mm, label)
    form.textfield(
        name=name,
        tooltip=label,
        x=x, y=y, width=width, height=height,
        borderWidth=0.7,
        borderColor=LIGHT,
        fillColor=colors.white,
        textColor=NAVY,
        forceBorder=True,
        fontName="Helvetica",
        fontSize=9,
        fieldFlags="multiline" if multiline else ""
    )

def check(label, name, x, y):
    form.checkbox(
        name=name, tooltip=label, x=x, y=y-1*mm,
        size=4*mm, buttonStyle="check",
        borderWidth=0.8, borderColor=GREY,
        fillColor=WHITE, textColor=NAVY,
        checked=False, forceBorder=True
    )
    c.setFillColor(NAVY)
    c.setFont("Helvetica", 8)
    c.drawString(x+6*mm, y, label)

def footer_note(text, y):
    c.setFillColor(GREY)
    c.setFont("Helvetica-Oblique", 8)
    c.drawString(20*mm, y, text)

# PAGE 1
header(1, "PRIVATE EXPRESSION OF INTEREST FORM")
c.setFillColor(NAVY)
c.setFont("Helvetica-Bold", 16)
c.drawString(20*mm, H-61*mm, "A First Step Towards a Life of Belonging")
c.setFillColor(GREY)
c.setFont("Helvetica", 9)
c.drawString(20*mm, H-69*mm, "Thank you for your interest in our community. Please complete this form.")

y = H-86*mm
y = section("01 — Personal Information", y)
field("Full Name", "full_name", 20*mm, y-9*mm, 170*mm)
y -= 23*mm
field("Preferred Name", "preferred_name", 20*mm, y-9*mm, 78*mm)
field("Date of Birth", "date_of_birth", 112*mm, y-9*mm, 78*mm)
y -= 23*mm
field("Nationality", "nationality", 20*mm, y-9*mm, 78*mm)
field("Country of Residence", "country_of_residence", 112*mm, y-9*mm, 78*mm)

y -= 27*mm
y = section("02 — Contact Information", y)
field("Email Address", "email", 20*mm, y-9*mm, 170*mm)
y -= 23*mm
field("Telephone / WhatsApp (including country code)", "telephone", 20*mm, y-9*mm, 170*mm)
y -= 23*mm
c.setFillColor(GREY)
c.setFont("Helvetica", 8)
c.drawString(20*mm, y, "Preferred Contact Method")
check("Email", "contact_email", 20*mm, y-10*mm)
check("Telephone", "contact_phone", 65*mm, y-10*mm)
check("WhatsApp", "contact_whatsapp", 120*mm, y-10*mm)
y -= 24*mm
c.drawString(20*mm, y, "Preferred Language")
check("English", "language_english", 20*mm, y-10*mm)
check("Other", "language_other", 65*mm, y-10*mm)
field("Please specify", "language_specify", 100*mm, y-15*mm, 90*mm, 8*mm)

c.showPage()

# PAGE 2
header(2, "YOUR INTEREST & LIFESTYLE")
y = H-65*mm
y = section("03 — Your Interest in PROJECT 110", y)
field("What interests you most about PROJECT 110?", "interest", 20*mm, y-25*mm, 170*mm, 20*mm, True)
y -= 40*mm
field("Why are you considering this lifestyle?", "reason", 20*mm, y-25*mm, 170*mm, 20*mm, True)
y -= 40*mm
c.setFillColor(GREY)
c.setFont("Helvetica", 8)
c.drawString(20*mm, y, "When are you considering joining the project?")
check("Within 1 year", "joining_1_year", 20*mm, y-10*mm)
check("Within 2–3 years", "joining_2_3_years", 75*mm, y-10*mm)
check("Exploring future options", "joining_future", 140*mm, y-10*mm)
y -= 25*mm
c.drawString(20*mm, y, "Are you enquiring for:")
check("Myself", "enquiry_self", 20*mm, y-10*mm)
check("Myself and my partner", "enquiry_partner", 75*mm, y-10*mm)
check("On behalf of someone else", "enquiry_other", 145*mm, y-10*mm)

y -= 28*mm
y = section("04 — Lifestyle & Support Expectations", y)
field("What kind of daily lifestyle do you prefer?", "daily_lifestyle", 20*mm, y-23*mm, 170*mm, 18*mm, True)
y -= 38*mm
field("What level of everyday assistance do you expect to need?", "support_expectation", 20*mm, y-23*mm, 170*mm, 18*mm, True)
y -= 38*mm
field("What are the most important things you expect from a community?", "community_expectation", 20*mm, y-23*mm, 170*mm, 18*mm, True)

c.showPage()

# PAGE 3
header(3, "ADDITIONAL INFORMATION & DECLARATION")
y = H-65*mm
y = section("05 — Additional Information", y)
field("Questions or special requests", "questions", 20*mm, y-30*mm, 170*mm, 25*mm, True)
y -= 46*mm
field("Anything else you would like us to know?", "additional_information", 20*mm, y-30*mm, 170*mm, 25*mm, True)

y -= 48*mm
y = section("06 — Declaration & Consent", y)
check("I confirm that the information provided is accurate to the best of my knowledge.",
      "confirm_accurate", 20*mm, y)
y -= 12*mm
check("I agree to be contacted by the PROJECT 110 team regarding my enquiry.",
      "consent_contact", 20*mm, y)
y -= 12*mm
check("I understand that this form does not constitute an offer, contract, reservation or financial commitment.",
      "understand_nonbinding", 20*mm, y)
y -= 22*mm
field("Full Name (Electronic Signature)", "signature_name", 20*mm, y-9*mm, 105*mm)
field("Date", "signature_date", 135*mm, y-9*mm, 55*mm)

y -= 27*mm
c.setFillColor(NAVY)
c.setFont("Helvetica-Bold", 11)
c.drawString(20*mm, y, "PROJECT 110 — MOUNTAIN SANCTUARY ESTATE")
y -= 7*mm
c.setFillColor(GOLD)
c.setFont("Helvetica-Bold", 9)
c.drawString(20*mm, y, "Remote in Nature. Connected to the City.")
y -= 8*mm
c.setFillColor(GREY)
c.setFont("Helvetica", 8)
c.drawString(20*mm, y, "Email: project110.community@gmail.com")
c.drawString(20*mm, y-5*mm, "Location: Fai Kaeo, Phu Phiang, Nan, Thailand")

c.save()
print("PDF created:", os.path.abspath(OUT))
