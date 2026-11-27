import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super().showPage()
        super().save()

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#6B7280"))
        
        # Header (pages > 1)
        if self._pageNumber > 1:
            self.drawString(54, 755, "Etege Hotel & Catering — Digital Transformation & Web System Proposal")
            self.drawRightString(612 - 54, 755, "Confidential Client Proposal")
            self.setStrokeColor(colors.HexColor("#D1C7BD"))
            self.setLineWidth(0.5)
            self.line(54, 747, 612 - 54, 747)
            
        # Footer
        self.setStrokeColor(colors.HexColor("#D1C7BD"))
        self.setLineWidth(0.5)
        self.line(54, 45, 612 - 54, 45)
        self.drawString(54, 32, "Etege Hotel & Catering • Addis Ababa, Ethiopia • Contact: +251 911 96 67 55")
        self.drawRightString(612 - 54, 32, f"Page {self._pageNumber} of {page_count}")
        self.restoreState()

def build_pdf(filename):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    styles = getSampleStyleSheet()
    
    # Custom Palette
    c_burgundy = colors.HexColor("#5C061A")
    c_gold = colors.HexColor("#C5A059")
    c_charcoal = colors.HexColor("#1F2421")
    c_cream = colors.HexColor("#FAF8F5")
    c_border = colors.HexColor("#E5DFD7")
    c_gray = colors.HexColor("#4B5563")

    # Custom Typography Styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=c_burgundy,
        alignment=TA_LEFT,
        spaceAfter=6
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=12,
        leading=16,
        textColor=c_gold,
        alignment=TA_LEFT,
        spaceAfter=15
    )

    h1_style = ParagraphStyle(
        'SectionH1',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=19,
        textColor=c_burgundy,
        spaceBefore=14,
        spaceAfter=6
    )

    h2_style = ParagraphStyle(
        'SectionH2',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=c_charcoal,
        spaceBefore=8,
        spaceAfter=4
    )

    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=c_charcoal,
        spaceAfter=6
    )

    bullet_style = ParagraphStyle(
        'DocBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=c_charcoal,
        leftIndent=15,
        firstLineIndent=-10,
        spaceAfter=3
    )

    badge_style = ParagraphStyle(
        'Badge',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        textColor=colors.white,
        alignment=TA_CENTER
    )

    table_header = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=colors.white
    )

    table_cell = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12,
        textColor=c_charcoal
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=12,
        textColor=c_charcoal
    )

    table_cell_right = ParagraphStyle(
        'TableCellRight',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9,
        leading=12,
        textColor=c_burgundy,
        alignment=TA_RIGHT
    )

    story = []

    # --- COVER BANNER / HEADER BLOCK ---
    header_data = [
        [
            Paragraph("<b>CLIENT PROPOSAL</b>", ParagraphStyle('TopTag', fontName='Helvetica-Bold', fontSize=9, textColor=c_gold)),
            Paragraph("<b>DATE:</b> November 2026", ParagraphStyle('DateTag', fontName='Helvetica-Bold', fontSize=9, textColor=c_gray, alignment=TA_RIGHT))
        ],
        [
            Paragraph("Enterprise Hospitality & Event Management Web Platform", title_style),
            ""
        ],
        [
            Paragraph("<b>Client:</b> Etege Hotel & Catering (እቴጌ ሆቴል እና ኬተሪንግ)<br/><b>Project Scope:</b> Official Web System, Branch 2 Booking Engine, Catering Estimator, Domain & VPS Infrastructure", subtitle_style),
            ""
        ]
    ]
    t_head = Table(header_data, colWidths=[380, 124])
    t_head.setStyle(TableStyle([
        ('SPAN', (0, 1), (1, 1)),
        ('SPAN', (0, 2), (1, 2)),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ]))
    story.append(t_head)
    story.append(HRFlowable(width="100%", thickness=1.5, color=c_burgundy, spaceBefore=4, spaceAfter=14))

    # --- EXECUTIVE SUMMARY ---
    story.append(Paragraph("1. Executive Summary", h1_style))
    summary_text = (
        "Etege Hotel & Catering is an iconic Ethiopian hospitality institution blending century-old Empress Taytu "
        "heritage with contemporary luxury, banqueting, and culinary excellence. This proposal presents the complete "
        "turnkey delivery of Etege's official high-performance web platform, designed to drive direct room reservations, "
        "automate corporate and wedding catering inquiries, and deliver seamless guest onboarding through mandatory "
        "digital check-in and check-out workflows."
    )
    story.append(Paragraph(summary_text, body_style))

    # --- KEY COMMERCIAL HIGHLIGHTS BOX ---
    box_data = [
        [
            Paragraph("<b>Total Investment:</b><br/><font color='#5C061A' size='13'><b>75,000 ETB</b></font>", table_cell),
            Paragraph("<b>Payment Terms:</b><br/>Two-Stage Milestone (50% / 50%)", table_cell),
            Paragraph("<b>Domain & VPS:</b><br/>1-Year Included from Us", table_cell),
            Paragraph("<b>Room Inventory:</b><br/>Exclusively Branch 2", table_cell),
        ]
    ]
    t_box = Table(box_data, colWidths=[126, 126, 126, 126])
    t_box.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), c_cream),
        ('BOX', (0, 0), (-1, -1), 1, c_gold),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, c_border),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(t_box)
    story.append(Spacer(1, 10))

    # --- SYSTEM CAPABILITIES & SERVICES ---
    story.append(Paragraph("2. Core System Services & Capabilities", h1_style))
    story.append(Paragraph("The platform provides end-to-end operational capabilities specifically engineered for Etege Hotel & Catering:", body_style))

    services = [
        ("A. Dedicated Branch 2 Boutique Accommodation Engine", [
            "<b>Exclusively Branch 2 (Dejazmach Dej Zewdu Aba koran St):</b> Room listings are strictly locked to Etege Hotel 2, eliminating branch confusion for prospective guests.",
            "<b>Mandatory Digital Check-In Registration:</b> Captures full guest legal name, national ID/passport number, contact telephone, email, nationality/city, exact check-in date, and estimated arrival time window.",
            "<b>Mandatory Digital Check-Out Registration:</b> Captures scheduled check-out date, expected departure time window, stay purpose (Leisure, Wedding, Business, Delegation), emergency contact, and room preferences.",
            "<b>Automated Stay Calculation:</b> Automatically calculates nights stayed and transparent total rates in Ethiopian Birr (ETB).",
            "<b>Instant Multi-Channel Dispatch:</b> Generates a formalized guest booking manifest sent simultaneously via WhatsApp direct link and captured in the internal reservation database."
        ]),
        ("B. Signature Catering & Event Banqueting Estimator", [
            "<b>Interactive Catering Cost Calculator:</b> Enables wedding planners and corporate clients to estimate per-guest banquet budgets across multiple tiered menus (Royal Buffet, Traditional Mahbereseb, Executive Corporate, High Tea).",
            "<b>Event Inquiry Engine:</b> Comprehensive booking form capturing event date, venue setup, dietary preferences, and guest headcount (50 to 1,000+ attendees).",
            "<b>Beverage & Coffee Ceremony Add-ons:</b> Seamless configuration for authentic Buna ceremonies, Tej carafes, pastries, and custom bar services."
        ]),
        ("C. Bilingual Culture & Brand Experience (English & Amharic)", [
            "<b>Full Dual-Language Support:</b> Complete English and authentic Amharic (አማርኛ) translation across all pages, navigation, menu cards, and forms.",
            "<b>Brand Storytelling:</b> Showcases the historic legacy of Taytu Betul, Empress of Ethiopia, connecting heritage with five-star modern hospitality.",
            "<b>Interactive Multi-Branch Guide:</b> Clear showcase of both branches (Branch 1 Arada & Branch 2 Dej Zewdu Aba koran St) with Google Plus codes, phone numbers, and location maps."
        ]),
        ("D. Operational Security, Performance & Admin Control", [
            "<b>Direct WhatsApp & Phone Fast-Tracks:</b> Pre-configured quick-dial buttons routing directly to the hotel's verified line: <b>+251 911 96 67 55</b>.",
            "<b>Management Portal (/admin):</b> Back-office dashboard for reviewing reservations, catering leads, guest registration logs, and room inventory.",
            "<b>Zero-Downtime Global Edge Delivery:</b> Next.js static and serverless architecture providing sub-second load times on mobile devices and desktops across Ethiopia and worldwide."
        ])
    ]

    for title, points in services:
        story.append(Paragraph(title, h2_style))
        for pt in points:
            story.append(Paragraph(f"• {pt}", bullet_style))
        story.append(Spacer(1, 4))

    # --- INFRASTRUCTURE & HOSTING ARRANGEMENT ---
    story.append(Spacer(1, 6))
    story.append(Paragraph("3. Hosting, Domain & Cloud Infrastructure (Included from Us)", h1_style))
    infra_text = (
        "To ensure continuous availability, high security, and zero operational friction for Etege Hotel management, "
        "<b>all core hosting infrastructure is fully procured, configured, and managed by our engineering team for one full year (12 months):</b>"
    )
    story.append(Paragraph(infra_text, body_style))

    infra_data = [
        [
            Paragraph("<b>Infrastructure Asset</b>", table_header),
            Paragraph("<b>Technical Specifications</b>", table_header),
            Paragraph("<b>Provider & Term</b>", table_header)
        ],
        [
            Paragraph("<b>Custom Domain Name</b>", table_cell_bold),
            Paragraph("Annual top-level domain registration with DNS management, privacy protection, and automated SSL/TLS certificates.", table_cell),
            Paragraph("Included (1 Year)<br/>Provided by Us", table_cell)
        ],
        [
            Paragraph("<b>High-Performance VPS Hosting</b>", table_cell_bold),
            Paragraph("Dedicated Virtual Private Server (VPS) with high-speed SSD storage, 99.9% uptime SLA, automated daily backups, and DDoS mitigation.", table_cell),
            Paragraph("Included (1 Year)<br/>Provided by Us", table_cell)
        ],
        [
            Paragraph("<b>Global CDN & Edge Delivery</b>", table_cell_bold),
            Paragraph("Distributed Edge caching ensuring instant page loading for guests connecting from mobile networks across Addis Ababa and internationally.", table_cell),
            Paragraph("Included (1 Year)<br/>Managed by Us", table_cell)
        ],
        [
            Paragraph("<b>Maintenance & Technical Support</b>", table_cell_bold),
            Paragraph("System updates, security patches, WhatsApp channel maintenance, and telephone support for hotel administration.", table_cell),
            Paragraph("Included (1 Year)<br/>Our Technical Team", table_cell)
        ]
    ]
    t_infra = Table(infra_data, colWidths=[120, 264, 120])
    t_infra.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), c_burgundy),
        ('ALIGN', (0, 0), (-1, 0), 'LEFT'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('GRID', (0, 0), (-1, -1), 0.5, c_border),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, c_cream])
    ]))
    story.append(t_infra)

    story.append(PageBreak())

    # --- FINANCIAL PROPOSAL & PAYMENT TERMS ---
    story.append(Paragraph("4. Financial Proposal & Milestone Payment Structure", h1_style))
    story.append(Paragraph(
        "We offer a transparent, fixed-price engagement model without hidden fees. Payment is divided into two equal milestones:",
        body_style
    ))

    pricing_data = [
        [
            Paragraph("<b>Scope / Deliverable</b>", table_header),
            Paragraph("<b>Description & Milestone Milestone Criteria</b>", table_header),
            Paragraph("<b>Amount (ETB)</b>", table_header)
        ],
        [
            Paragraph("<b>Phase 1: Project Initiation & Upfront Advance</b>", table_cell_bold),
            Paragraph(
                "Payable prior to project start / before site completion.<br/>"
                "• Domain procurement & VPS environment provisioning.<br/>"
                "• Full bilingual architecture & UI styling.<br/>"
                "• Branch 2 exclusive room booking engine with check-in/out forms.<br/>"
                "• Catering cost estimator & event reservation flows.",
                table_cell
            ),
            Paragraph("<b>37,500 ETB</b><br/>(50%)", table_cell_right)
        ],
        [
            Paragraph("<b>Phase 2: Completion, Handover & Launch</b>", table_cell_bold),
            Paragraph(
                "Payable after the website is completed, approved, and launched.<br/>"
                "• Final testing on mobile and desktop browsers.<br/>"
                "• Verification of WhatsApp and telephone communication links.<br/>"
                "• Admin staff onboarding for inquiry management.<br/>"
                "• Production deployment on live domain.",
                table_cell
            ),
            Paragraph("<b>37,500 ETB</b><br/>(50%)", table_cell_right)
        ],
        [
            Paragraph("<b>1-Year Domain & VPS Hosting Package</b>", table_cell_bold),
            Paragraph("High-speed VPS hosting, custom domain registration, SSL certificates, and 12-month cloud maintenance.", table_cell),
            Paragraph("<b>INCLUDED</b><br/>(0 ETB)", table_cell_right)
        ],
        [
            Paragraph("<b>TOTAL PROJECT INVESTMENT</b>", table_cell_bold),
            Paragraph("<b>Complete Turnkey Platform + 1 Year Domain + 1 Year VPS Hosting</b>", table_cell_bold),
            Paragraph("<font color='#5C061A' size='11'><b>75,000 ETB</b></font>", table_cell_right)
        ]
    ]
    t_price = Table(pricing_data, colWidths=[140, 244, 120])
    t_price.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), c_burgundy),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('GRID', (0, 0), (-1, -1), 0.5, c_border),
        ('BACKGROUND', (0, -1), (-1, -1), c_cream),
        ('LINEBELOW', (0, -1), (-1, -1), 1.5, c_burgundy),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ]))
    story.append(t_price)

    # --- PROJECT TIMELINE & PHASING ---
    story.append(Spacer(1, 10))
    story.append(Paragraph("5. Phased Implementation Timeline", h1_style))
    
    timeline_data = [
        [
            Paragraph("<b>Stage</b>", table_header),
            Paragraph("<b>Key Milestones & Deliverables</b>", table_header),
            Paragraph("<b>Duration</b>", table_header)
        ],
        [
            Paragraph("<b>Stage 1: Kickoff & Infrastructure</b>", table_cell_bold),
            Paragraph("Deposit confirmation, domain allocation, VPS cloud server setup, content review.", table_cell),
            Paragraph("Days 1 – 3", table_cell)
        ],
        [
            Paragraph("<b>Stage 2: Core Platform & Room Engine</b>", table_cell_bold),
            Paragraph("Branch 2 room catalog, mandatory check-in/out registration forms, catering calculator.", table_cell),
            Paragraph("Days 4 – 8", table_cell)
        ],
        [
            Paragraph("<b>Stage 3: Integration & Review</b>", table_cell_bold),
            Paragraph("WhatsApp fast-track routing (+251 911 96 67 55), bilingual review, client feedback.", table_cell),
            Paragraph("Days 9 – 12", table_cell)
        ],
        [
            Paragraph("<b>Stage 4: Handover & Live Launch</b>", table_cell_bold),
            Paragraph("Final approval, final milestone payment (50%), domain pointing, staff walkthrough.", table_cell),
            Paragraph("Days 13 – 14", table_cell)
        ]
    ]
    t_timeline = Table(timeline_data, colWidths=[130, 274, 100])
    t_timeline.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), c_charcoal),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('GRID', (0, 0), (-1, -1), 0.5, c_border),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, c_cream])
    ]))
    story.append(t_timeline)

    # --- ACCEPTANCE & SIGN-OFF BLOCK ---
    story.append(Spacer(1, 14))
    story.append(Paragraph("6. Proposal Approval & Acceptance", h1_style))
    story.append(Paragraph(
        "By signing below, the parties agree to the scope, commercial terms (75,000 ETB total fee, 50% advance / 50% upon completion), "
        "and provision of 1-year domain and VPS hosting as detailed in this proposal.",
        body_style
    ))
    story.append(Spacer(1, 10))

    sig_data = [
        [
            Paragraph("<b>For: Etege Hotel & Catering</b>", table_cell_bold),
            Paragraph("<b>For: Digital Development Team</b>", table_cell_bold)
        ],
        [
            Paragraph("<br/><br/>Authorized Signature: _______________________<br/>Name: ___________________________________<br/>Title: ____________________________________<br/>Date: ____________________________________", table_cell),
            Paragraph("<br/><br/>Authorized Signature: _______________________<br/>Name: ___________________________________<br/>Title: Lead Solutions Architect<br/>Date: November 2026", table_cell)
        ]
    ]
    t_sig = Table(sig_data, colWidths=[252, 252])
    t_sig.setStyle(TableStyle([
        ('BOX', (0, 0), (-1, -1), 1, c_border),
        ('BACKGROUND', (0, 0), (-1, 0), c_cream),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, c_border),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
        ('LEFTPADDING', (0, 0), (-1, -1), 12),
        ('RIGHTPADDING', (0, 0), (-1, -1), 12),
    ]))
    story.append(t_sig)

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Proposal PDF generated successfully: {filename}")

if __name__ == '__main__':
    target = sys.argv[1] if len(sys.argv) > 1 else "Etege_Hotel_Catering_Website_Proposal.pdf"
    build_pdf(target)
