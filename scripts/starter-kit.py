"""Builds public/downloads/sme-compliance-starter-kit.pdf.

Run from the repo root:  pip install reportlab && python scripts/starter-kit.py
Edit the text here, then commit both this file and the PDF.
"""
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import CondPageBreak, Image, ListFlowable, ListItem, Paragraph, SimpleDocTemplate, Spacer

NAVY, RED, GREY = HexColor("#173a57"), HexColor("#c02b31"), HexColor("#475569")
REVIEWED = "December 2026"
OUT = "public/downloads/sme-compliance-starter-kit.pdf"

def style(name, **kw):
    base = dict(fontName="Helvetica", fontSize=10.5, leading=15, textColor=HexColor("#1a1a1a"), spaceAfter=6)
    return ParagraphStyle(name, **{**base, **kw})

TITLE = style("title", fontName="Helvetica-Bold", fontSize=24, leading=29, textColor=NAVY)
H2 = style("h2", fontName="Helvetica-Bold", fontSize=13.5, leading=18, textColor=NAVY, spaceBefore=12)
BODY = style("body")
APPLIES = style("applies", textColor=GREY)
SMALL = style("small", fontSize=8.5, leading=12, textColor=GREY)

SECTIONS = [
    ("CAC: Corporate Affairs Commission", "Every registered company.", [
        "Store your Certificate of Incorporation and status report safely.",
        "Maintain statutory registers (members, directors, persons with significant control, charges).",
        "File your annual return on time each year.",
        "Notify CAC of changes to directors, registered address or share capital.",
    ]),
    ("NRS: Nigeria Revenue Service (formerly FIRS)", "Every company. Reliefs depend on size and sector.", [
        "Confirm your Tax ID, which replaces the old TIN.",
        "File Companies Income Tax returns each year. Small companies may qualify for a 0% rate, "
        "subject to turnover and asset limits; professional services firms are generally excluded.",
        "Check your VAT position. VAT-registered businesses file monthly, by the 21st. Qualifying "
        "small businesses are relieved of some VAT duties.",
        "Keep accounting records that support every return.",
    ]),
    ("PAYE: State Internal Revenue Service", "Every employer.", [
        "Register as an employer with the relevant state tax authority.",
        "Deduct personal income tax from pay and remit it each month.",
        "File the employer's annual returns.",
    ]),
    ("NSITF: Employees' Compensation Scheme", "Employers with staff.", [
        "Register your company with NSITF.",
        "Remit 1% of monthly payroll.",
        "Keep evidence of remittance for compliance certificates and bids.",
    ]),
    ("PENCOM: Contributory Pension Scheme",
     "PenCom generally applies the scheme to employers with 3 or more employees; the Pension Reform "
     "Act 2014 refers to 15. Confirm your position.", [
        "Register under the scheme and ensure each eligible employee has a Retirement Savings Account.",
        "Remit employer and employee contributions monthly.",
        "Obtain your Pension Clearance Certificate, often required for tenders.",
    ]),
    ("ITF: Industrial Training Fund", "Employers meeting the staff or turnover threshold.", [
        "Register with the ITF.",
        "Contribute 1% of annual payroll by the annual deadline.",
        "Obtain your ITF Compliance Certificate for procurement.",
    ]),
    ("SCUML: Special Control Unit Against Money Laundering",
     "Designated non-financial businesses and professions, such as consultancies, real estate firms "
     "and dealers in high-value goods.", [
        "Determine whether your business is covered.",
        "Register with SCUML where required.",
        "Put customer due diligence, reporting and record-keeping in place.",
    ]),
    ("NDPC: data protection",
     "Any business handling personal data, under the Nigeria Data Protection Act 2023 and the GAID 2025.", [
        "Record what personal data you hold, why, and on what lawful basis.",
        "Publish a privacy notice and secure the data.",
        "Prepare a breach response plan.",
        "Check whether you must register with the NDPC or file compliance returns.",
    ]),
]

def footer(canvas, doc):
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(GREY)
    canvas.drawString(54, 30, "twinkleandblinks.com  |  info@twinkleandblinks.com  |  +234 806 313 3133")
    canvas.drawRightString(A4[0] - 54, 30, str(doc.page))

story = [
    Image("public/logo-transparent.png", width=180, height=180 * 218 / 900, hAlign="LEFT"),
    Spacer(1, 18),
    Paragraph("SME Compliance Starter Kit", TITLE),
    Paragraph(f"A first-year checklist for a newly registered company in Nigeria. Last reviewed {REVIEWED}.", APPLIES),
    Paragraph("Work through each section, tick what you have done and flag what you have not. Thresholds, "
              "rates and deadlines change, and your duties depend on your sector, size and structure.", BODY),
]
for title, applies, items in SECTIONS:
    story += [
        CondPageBreak(130),
        Paragraph(title, H2),
        Paragraph(f"Applies to: {applies}", APPLIES),
        ListFlowable([ListItem(Paragraph(i, BODY), value="o") for i in items],
                     bulletType="bullet", bulletColor=RED, leftIndent=14),
    ]
story += [
    CondPageBreak(130),
    Paragraph("Not sure where you stand?", H2),
    Paragraph('We will map your obligations, tell you what is urgent and give you a clear plan. '
              '<link href="https://twinkleandblinks.com/book" color="#235076">Book a free consultation</link>.', BODY),
    Spacer(1, 10),
    Paragraph("This document is general educational guidance, not legal or tax advice. Confirm current "
              "obligations with the relevant authority or a qualified adviser before acting.", SMALL),
]

SimpleDocTemplate(OUT, pagesize=A4, leftMargin=54, rightMargin=54, topMargin=48, bottomMargin=54,
                  title="SME Compliance Starter Kit", author="Twinkle and Blink Services",
                  lang="en-NG").build(story, onFirstPage=footer, onLaterPages=footer)
