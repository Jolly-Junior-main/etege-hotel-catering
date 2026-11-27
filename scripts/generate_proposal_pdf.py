import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable, Image as RLImage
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
        
        # Cover page decoration
        if self._pageNumber == 1:
            # Elegant top & bottom accent borders on cover
            self.setFillColor(colors.HexColor("#5C061A")) # Burgundy
            self.rect(0, 772, 612, 20, fill=1, stroke=0)
            self.setFillColor(colors.HexColor("#C5A059")) # Gold line
            self.rect(0, 768, 612, 4, fill=1, stroke=0)
            
            # Bottom bar
            self.setFillColor(colors.HexColor("#1F2421")) # Charcoal
            self.rect(0, 0, 612, 28, fill=1, stroke=0)
            self.setFillColor(colors.HexColor("#C5A059")) # Gold stripe
            self.rect(0, 28, 612, 3, fill=1, stroke=0)
            
            # Bottom text
            self.setFont("Helvetica", 8)
            self.setFillColor(colors.white)
            self.drawString(54, 11, "B2 Technologies | https://b2-technologies.pages.dev | Confidential Client Proposal")
            self.drawRightString(612 - 54, 11, "November 2026")
        else:
            # Header (pages > 1)
            self.setFont("Helvetica", 8)
            self.setFillColor(colors.HexColor("#6B7280"))
            self.drawString(54, 755, "B2 Technologies & Etege Hotel & Catering - Web System & Infrastructure Proposal")
            self.drawRightString(612 - 54, 755, "Confidential")
            self.setStrokeColor(colors.HexColor("#D1C7BD"))
            self.setLineWidth(0.5)
            self.line(54, 747, 612 - 54, 747)
            
            # Footer (pages > 1)
            self.setStrokeColor(colors.HexColor("#D1C7BD"))
            self.setLineWidth(0.5)
            self.line(54, 45, 612 - 54, 45)
            self.drawString(54, 32, "B2 Technologies | Client Hotline: +251 911 96 67 55 | https://b2-technologies.pages.dev")
            self.drawRightString(612 - 54, 32, f"Page {self._pageNumber} of {page_count}")
            
        self.restoreState()

def build_pdf(filename, b2_logo_path, etege_logo_path):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )

    styles = getSampleStyleSheet()
    
    # Custom Brand Colors
    c_burgundy = colors.HexColor("#5C061A")
    c_gold = colors.HexColor("#C5A059")
    c_charcoal = colors.HexColor("#1F2421")
    c_cream = colors.HexColor("#FAF8F5")
    c_border = colors.HexColor("#E5DFD7")
    c_gray = colors.HexColor("#4B5563")

    # Typography Styles
    cover_tag_style = ParagraphStyle(
        'CoverTag',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=14,
        textColor=c_gold,
        alignment=TA_CENTER,
        spaceAfter=10
    )

    cover_title_style = ParagraphStyle(
        'CoverTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=30,
        textColor=c_burgundy,
        alignment=TA_CENTER,
        spaceAfter=10
    )

    cover_subtitle_style = ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=11,
        leading=16,
        textColor=c_charcoal,
        alignment=TA_CENTER,
        spaceAfter=20
    )

    h1_style = ParagraphStyle(
        'SectionH1',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=17,
        textColor=c_burgundy,
        spaceBefore=10,
        spaceAfter=5
    )

    h2_style = ParagraphStyle(
        'SectionH2',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13.5,
        textColor=c_charcoal,
        spaceBefore=6,
        spaceAfter=2.5
    )

    body_style = ParagraphStyle(
        'DocBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=12.5,
        textColor=c_charcoal,
        spaceAfter=4
    )

    bullet_style = ParagraphStyle(
        'DocBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=12,
        textColor=c_charcoal,
        leftIndent=14,
        firstLineIndent=-10,
        spaceAfter=2
    )

    table_header = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=11,
        textColor=colors.white
    )

    table_cell = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.8,
        leading=11,
        textColor=c_charcoal
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.8,
        leading=11,
        textColor=c_charcoal
    )

    table_cell_right = ParagraphStyle(
        'TableCellRight',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.2,
        leading=11,
        textColor=c_burgundy,
        alignment=TA_RIGHT
    )

    story = []

    # ==========================================
    # PAGE 1: DEDICATED FRONT COVER PAGE
    # ==========================================
    story.append(Spacer(1, 15))
    story.append(Paragraph("OFFICIAL BUSINESS & TECHNICAL PROPOSAL", cover_tag_style))
    story.append(Spacer(1, 15))

    # Dual Logos Container (B2 Technologies + Etege Hotel)
    b2_img = RLImage(b2_logo_path, width=1.35*inch, height=1.35*inch) if os.path.exists(b2_logo_path) else Paragraph("<b>B2 TECH</b>", cover_title_style)
    etege_img = RLImage(etege_logo_path, width=1.35*inch, height=1.35*inch) if os.path.exists(etege_logo_path) else Paragraph("<b>ETEGE HOTEL</b>", cover_title_style)

    logos_table_data = [
        [
            b2_img,
            Paragraph("<font size='24' color='#C5A059'><b>&times;</b></font>", ParagraphStyle('Cross', alignment=TA_CENTER, leading=26)),
            etege_img
        ],
        [
            Paragraph("<b>B2 Technologies</b><br/><font size='8' color='#6B7280'>Digital Engineering Partner<br/>https://b2-technologies.pages.dev</font>", ParagraphStyle('B2Sub', alignment=TA_CENTER, leading=11)),
            "",
            Paragraph("<b>Etege Hotel & Catering</b><br/><font size='8' color='#6B7280'>Historic Hospitality & Banqueting<br/>Addis Ababa, Ethiopia</font>", ParagraphStyle('EtegeSub', alignment=TA_CENTER, leading=11))
        ]
    ]

    t_logos = Table(logos_table_data, colWidths=[200, 104, 200])
    t_logos.setStyle(TableStyle([
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
    ]))
    story.append(t_logos)

    story.append(Spacer(1, 25))
    story.append(HRFlowable(width="60%", thickness=1.5, color=c_gold, spaceBefore=0, spaceAfter=20, hAlign='CENTER'))

    # Cover Title & Subtitle
    story.append(Paragraph("Enterprise Web Platform &<br/>Digital Reservation Infrastructure", cover_title_style))
    story.append(Spacer(1, 5))
    story.append(Paragraph(
        "A customized digital hospitality solution featuring Branch 2 exclusive room booking, "
        "mandatory digital check-in & check-out workflows, event catering estimators, and comprehensive cloud hosting.",
        cover_subtitle_style
    ))

    story.append(Spacer(1, 15))

    # Executive Metadata Summary Card
    meta_card = [
        [
            Paragraph("<b>PROPOSAL PREPARED FOR:</b>", ParagraphStyle('M1', fontName='Helvetica-Bold', fontSize=8, textColor=c_gold)),
            Paragraph("<b>PROPOSAL PREPARED BY:</b>", ParagraphStyle('M2', fontName='Helvetica-Bold', fontSize=8, textColor=c_gold))
        ],
        [
            Paragraph("<b>Etege Hotel & Catering</b><br/>Branch 1: Arada (Heritage Dining)<br/>Branch 2: Dejazmach Dej Zewdu Aba koran St (Rooms & Suites)<br/>Hotline: +251 911 96 67 55", table_cell),
            Paragraph("<b>B2 Technologies</b><br/>Lead Solutions Architect & Engineering Team<br/>Web: https://b2-technologies.pages.dev<br/>Addis Ababa, Ethiopia", table_cell)
        ],
        [
            Paragraph("<b>COMMERCIAL SUMMARY:</b>", ParagraphStyle('M3', fontName='Helvetica-Bold', fontSize=8, textColor=c_burgundy)),
            Paragraph("<b>INFRASTRUCTURE INCLUSION:</b>", ParagraphStyle('M4', fontName='Helvetica-Bold', fontSize=8, textColor=c_burgundy))
        ],
        [
            Paragraph("<b>75,000 ETB Total Fixed Fee</b><br/>&bull; Milestone 1 (Advance): 37,500 ETB (50%)<br/>&bull; Milestone 2 (Final Delivery): 37,500 ETB (50%)", table_cell),
            Paragraph("<b>1-Year Domain & High-Speed VPS Hosting</b><br/>&bull; Top-Level Domain Registration (.com / .et)<br/>&bull; Dedicated Cloud VPS with 99.9% Uptime & SSL", table_cell)
        ]
    ]

    t_meta = Table(meta_card, colWidths=[240, 240])
    t_meta.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), c_cream),
        ('BOX', (0, 0), (-1, -1), 1.2, c_gold),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, c_border),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('LEFTPADDING', (0, 0), (-1, -1), 10),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
    ]))
    story.append(t_meta)

    # PAGE BREAK TO PROPOSAL BODY
    story.append(PageBreak())

    # ==========================================
    # PAGE 2: EXECUTIVE SUMMARY & SERVICES
    # ==========================================
    story.append(Paragraph("1. Executive Summary & Project Vision", h1_style))
    story.append(Paragraph(
        "<b>Etege Hotel & Catering</b> holds a cherished place in Ethiopian history, representing over a century of hospitality "
        "dating to Empress Taytu Betul. To match this timeless legacy with today's travelers and event hosts, B2 Technologies has "
        "developed an enterprise-grade digital platform tailored to Etege's exact operational requirements. The system is engineered "
        "to drive direct room reservations, eliminate third-party commission overhead, streamline banqueting leads, and enforce structured "
        "guest check-in and check-out records.",
        body_style
    ))

    story.append(Paragraph("2. System Capabilities & Client Services", h1_style))
    story.append(Paragraph("The platform delivers four interconnected modules engineered specifically for Etege Hotel & Catering:", body_style))

    services = [
        ("A. Boutique Accommodation Engine (Exclusively Branch 2)", [
            "<b>Locked Exclusively to Branch 2:</b> Accommodations are located at <i>Etege Hotel 2 (Dejazmach Dej Zewdu Aba koran St, Plus Code: 2PRR+8W)</i>. The interface eliminates branch confusion by locking inventory strictly to this location.",
            "<b>Mandatory Digital Check-In Form:</b> Requires guest full legal name, phone number, national ID or passport number, nationality/city of residence, check-in date, and estimated arrival time window.",
            "<b>Mandatory Digital Check-Out Form:</b> Enforces scheduled check-out date, departure time window, stay purpose (Leisure, Wedding, Business, Delegation), emergency contact details, and special room preferences.",
            "<b>Automated Stay & Billing Engine:</b> Dynamically calculates duration in nights and total cost in Ethiopian Birr (ETB).",
            "<b>Instant Multi-Channel Dispatch:</b> Generates a formalized guest booking manifest transmitted directly via WhatsApp fast-track to hotel reception and recorded in the database."
        ]),
        ("B. Signature Catering & Event Banqueting Estimator", [
            "<b>Interactive Catering Cost Calculator:</b> Empowers clients to budget events in real-time with an interactive guest count slider (50 to 1,000+ guests) across four signature menu packages.",
            "<b>Menu Tiers Included:</b> Royal Wedding Banquet, Traditional Mahbereseb Communal Feast, Executive Corporate Buffet, and High Tea & Buna Reception.",
            "<b>Custom Add-Ons:</b> Seamless selection of authentic Ethiopian coffee ceremonies, Tej carafes, beverage packages, and tiered table service."
        ]),
        ("C. Bilingual Culture & Brand Experience (English & Amharic)", [
            "<b>Comprehensive Dual-Language Support:</b> Complete English and native Amharic translation across navigation, room listings, catering menus, and booking forms.",
            "<b>Historic Storytelling:</b> Showcases the heritage of Empress Taytu Betul with a refined, regal visual identity matching Etege's brand prestige.",
            "<b>Multi-Branch Location Hub:</b> Clearly differentiates Branch 1 (Arada dining) and Branch 2 (accommodations) with integrated Google Maps, Plus Codes, and direct telephone lines."
        ]),
        ("D. Operational Security, Performance & Admin Control", [
            "<b>Verified Contact Integration:</b> All quick-dial and WhatsApp triggers route directly to Etege's verified line: <b>+251 911 96 67 55</b>.",
            "<b>Back-Office Admin Portal (/admin):</b> Internal dashboard allowing staff to review reservation manifests, catering quote requests, and guest intake records.",
            "<b>Lightning-Fast Edge Performance:</b> Built on Next.js with global CDN caching for instantaneous page loads across Ethio Telecom mobile networks."
        ])
    ]

    for title, points in services:
        story.append(Paragraph(title, h2_style))
        for pt in points:
            story.append(Paragraph(f"&bull; {pt}", bullet_style))

    story.append(PageBreak())

    # ==========================================
    # PAGE 3: INFRASTRUCTURE, FINANCIAL TERMS & TIMELINE
    # ==========================================
    story.append(Paragraph("3. Hosting, Domain & Cloud Infrastructure (Included from Us)", h1_style))
    story.append(Paragraph(
        "To ensure continuous reliability, zero technical overhead for hotel staff, and enterprise uptime, "
        "<b>all underlying hosting infrastructure is procured, configured, and managed by B2 Technologies for one full year (12 months):</b>",
        body_style
    ))

    infra_data = [
        [
            Paragraph("<b>Infrastructure Asset</b>", table_header),
            Paragraph("<b>Technical Specifications</b>", table_header),
            Paragraph("<b>Provider & Term</b>", table_header)
        ],
        [
            Paragraph("<b>Custom Domain Name</b>", table_cell_bold),
            Paragraph("Annual top-level domain registration (.com / .et) with DNS management, privacy shielding, and automated SSL/TLS certificates.", table_cell),
            Paragraph("Included (1 Year)<br/>Provided by B2 Tech", table_cell)
        ],
        [
            Paragraph("<b>High-Performance VPS Hosting</b>", table_cell_bold),
            Paragraph("Dedicated Virtual Private Server (VPS) with high-speed SSD storage, 99.9% uptime SLA, automated daily backups, and DDoS mitigation.", table_cell),
            Paragraph("Included (1 Year)<br/>Provided by B2 Tech", table_cell)
        ],
        [
            Paragraph("<b>Global CDN & Edge Delivery</b>", table_cell_bold),
            Paragraph("Distributed edge caching ensuring instant page loading for guests connecting from mobile networks across Addis Ababa and abroad.", table_cell),
            Paragraph("Included (1 Year)<br/>Managed by B2 Tech", table_cell)
        ],
        [
            Paragraph("<b>Technical Maintenance & Support</b>", table_cell_bold),
            Paragraph("Routine security updates, WhatsApp routing maintenance, and direct technical assistance for hotel administration.", table_cell),
            Paragraph("Included (1 Year)<br/>B2 Tech Team", table_cell)
        ]
    ]
    t_infra = Table(infra_data, colWidths=[120, 264, 120])
    t_infra.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), c_burgundy),
        ('ALIGN', (0, 0), (-1, 0), 'LEFT'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('GRID', (0, 0), (-1, -1), 0.5, c_border),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, c_cream])
    ]))
    story.append(t_infra)

    story.append(Spacer(1, 8))
    story.append(Paragraph("4. Commercial Terms & Milestone Payment Structure", h1_style))
    story.append(Paragraph(
        "B2 Technologies offers a fixed-price turnkey engagement. The total fee is divided into two equal milestones:",
        body_style
    ))

    pricing_data = [
        [
            Paragraph("<b>Milestone Scope</b>", table_header),
            Paragraph("<b>Deliverables & Handover Criteria</b>", table_header),
            Paragraph("<b>Amount (ETB)</b>", table_header)
        ],
        [
            Paragraph("<b>Milestone 1: Advance Payment</b><br/>(Before work begins)", table_cell_bold),
            Paragraph(
                "&bull; Domain procurement & VPS cloud environment provisioning.<br/>"
                "&bull; Complete bilingual UI & Empress Taytu branding styling.<br/>"
                "&bull; Branch 2 exclusive room booking engine with check-in/out forms.<br/>"
                "&bull; Catering cost estimator & event reservation flows.",
                table_cell
            ),
            Paragraph("<b>37,500 ETB</b><br/>(50%)", table_cell_right)
        ],
        [
            Paragraph("<b>Milestone 2: Final Handover</b><br/>(After site completion)", table_cell_bold),
            Paragraph(
                "&bull; Final cross-device QA testing on mobile, tablet, and desktop.<br/>"
                "&bull; WhatsApp fast-track verification (+251 911 96 67 55).<br/>"
                "&bull; Hotel administration onboarding for reservation management.<br/>"
                "&bull; Production launch on live custom domain.",
                table_cell
            ),
            Paragraph("<b>37,500 ETB</b><br/>(50%)", table_cell_right)
        ],
        [
            Paragraph("<b>1-Year Domain & VPS Package</b>", table_cell_bold),
            Paragraph("High-speed VPS hosting, custom domain registration, SSL certificates, and 12-month cloud maintenance.", table_cell),
            Paragraph("<b>INCLUDED</b><br/>(0 ETB)", table_cell_right)
        ],
        [
            Paragraph("<b>TOTAL PROJECT INVESTMENT</b>", table_cell_bold),
            Paragraph("<b>Complete Turnkey Web System + 1-Year Domain & High-Speed VPS Hosting</b>", table_cell_bold),
            Paragraph("<font color='#5C061A' size='11'><b>75,000 ETB</b></font>", table_cell_right)
        ]
    ]
    t_price = Table(pricing_data, colWidths=[140, 244, 120])
    t_price.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), c_burgundy),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('GRID', (0, 0), (-1, -1), 0.5, c_border),
        ('BACKGROUND', (0, -1), (-1, -1), c_cream),
        ('LINEBELOW', (0, -1), (-1, -1), 1.5, c_burgundy),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
    ]))
    story.append(t_price)

    story.append(Spacer(1, 8))
    story.append(Paragraph("5. Proposal Acceptance & Sign-Off", h1_style))
    story.append(Paragraph(
        "By signing below, the parties agree to the scope, commercial terms (75,000 ETB total fee in two 50% installments), "
        "and 1-year domain and VPS hosting provision as detailed in this proposal.",
        body_style
    ))
    story.append(Spacer(1, 6))

    sig_data = [
        [
            Paragraph("<b>Client: Etege Hotel & Catering</b>", table_cell_bold),
            Paragraph("<b>Technology Partner: B2 Technologies</b>", table_cell_bold)
        ],
        [
            Paragraph("<br/>Authorized Signature: _______________________<br/>Name: ___________________________________<br/>Title: ____________________________________<br/>Date: ____________________________________", table_cell),
            Paragraph("<br/>Authorized Signature: _______________________<br/>Name: ___________________________________<br/>Title: Lead Solutions Architect<br/>Date: November 2026", table_cell)
        ]
    ]
    t_sig = Table(sig_data, colWidths=[252, 252])
    t_sig.setStyle(TableStyle([
        ('BOX', (0, 0), (-1, -1), 1, c_border),
        ('BACKGROUND', (0, 0), (-1, 0), c_cream),
        ('INNERGRID', (0, 0), (-1, -1), 0.5, c_border),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('LEFTPADDING', (0, 0), (-1, -1), 10),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
    ]))
    story.append(t_sig)

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Proposal PDF generated successfully: {filename}")

if __name__ == '__main__':
    target = sys.argv[1] if len(sys.argv) > 1 else "Etege_Hotel_Catering_Website_Proposal.pdf"
    b2_logo = sys.argv[2] if len(sys.argv) > 2 else "c:/Users/J-J/Downloads/Etege Hotel/public/b2-logo.png"
    etege_logo = sys.argv[3] if len(sys.argv) > 3 else "c:/Users/J-J/Downloads/Etege Hotel/public/etege-logo.png"
    build_pdf(target, b2_logo, etege_logo)
