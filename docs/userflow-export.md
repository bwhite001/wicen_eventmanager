# User Flow: Export & PDF Generation

## Overview
This document covers generating operational guide PDFs and exporting contact lists for WICEN events, ensuring operators receive all necessary information while maintaining privacy standards.

---

## 1. Accessing Export Functions

### From Event Details Page

```
┌───────────────────────────────────────────────────────────────┐
│ Brisbane Trail Marathon 2025                                   │
│ April 27, 2025 • 06:00 start                        🟢 READY   │
├───────────────────────────────────────────────────────────────┤
│ Event Summary:                                                 │
│ • Base Station: 2 operators assigned                           │
│ • 6 Checkpoints: 16 operators assigned                         │
│ • Total: 18 operators                                          │
│ • Status: All positions filled ✅                              │
│                                                                │
│ Documents:                                                     │
│ • PDF Generated: Yes (Nov 20, 2025)           [Regenerate]    │
│ • Contacts Exported: Yes (Nov 20, 2025)       [Re-export]     │
│                                                                │
│ Actions:                                                       │
│ [📄 Generate PDF]  [📧 Export Contacts]  [📦 Export Both]     │
└───────────────────────────────────────────────────────────────┘
```

### Quick Export from Dashboard

From events dashboard, click **"Generate PDF"** button next to ready events

---

## 2. Generating Operational Guide PDF

### Step 2.1: Initiate PDF Generation

Click **"Generate PDF"** button

### Step 2.2: PDF Configuration Options

```
┌──────────────────────────────────────────────────┐
│ Generate Operational Guide                        │
├──────────────────────────────────────────────────┤
│ Event: Brisbane Trail Marathon 2025              │
│ Date: April 27, 2025                             │
│                                                  │
│ PDF Contents:                                    │
│ ┌────────────────────────────────────────────┐  │
│ │ ☑ Cover Page                               │  │
│ │ ☑ Event Overview & Times                   │  │
│ │ ☑ Base Station Details                     │  │
│ │ ☑ Communication Procedures                 │  │
│ │ ☑ Login Requirements                       │  │
│ │ ☑ Message Protocols                        │  │
│ │ ☑ Checkpoint Assignments Table             │  │
│ │ ☑ GPS Coordinates                          │  │
│ │ ☑ Detailed Directions for Each Checkpoint │  │
│ │ ☑ Safety Requirements                      │  │
│ │ ☑ Emergency Contacts                       │  │
│ │ ☑ Stand-down Procedures                    │  │
│ └────────────────────────────────────────────┘  │
│                                                  │
│ Privacy Settings:                                │
│ ⦿ Exclude operator contact details (Recommended)│
│   Contact info exported separately               │
│                                                  │
│ ○ Include contact details in PDF                │
│   ⚠️ Not recommended for general distribution   │
│                                                  │
│ File Name:                                       │
│ [Brisbane-Trail-Marathon-2025-Operations-Guide]  │
│                                                  │
│         [Cancel]        [Generate PDF]           │
└──────────────────────────────────────────────────┘
```

### Step 2.3: PDF Generation Progress

```
┌──────────────────────────────────────────────────┐
│ Generating PDF...                                │
├──────────────────────────────────────────────────┤
│                                                  │
│ [████████████████░░░░░░░░░░] 65%                │
│                                                  │
│ ✅ Cover page created                            │
│ ✅ Event overview added                          │
│ ✅ Base station details added                    │
│ ✅ Communication procedures added                │
│ ⏳ Generating checkpoint table...                │
│                                                  │
└──────────────────────────────────────────────────┘
```

### Step 2.4: PDF Download

```
┌──────────────────────────────────────────────────┐
│ ✅ PDF Generated Successfully                    │
├──────────────────────────────────────────────────┤
│                                                  │
│ Your operational guide is ready!                 │
│                                                  │
│ File: Brisbane-Trail-Marathon-2025-Operations-   │
│       Guide.pdf                                  │
│ Size: 487 KB                                     │
│ Pages: 8                                         │
│                                                  │
│ The file has been downloaded to your             │
│ Downloads folder.                                │
│                                                  │
│ Next steps:                                      │
│ • Review PDF for accuracy                        │
│ • Export contact list for email distribution     │
│ • Send PDF to all operators                      │
│                                                  │
│   [Open PDF]  [Export Contacts]  [Close]         │
└──────────────────────────────────────────────────┘
```

Browser automatically downloads:
```
Brisbane-Trail-Marathon-2025-Operations-Guide.pdf
```

---

## 3. PDF Document Structure

### Page 1: Cover & Overview

```
═════════════════════════════════════════════════
     WICEN EXERCISE - 27th April 2025
          (Brisbane Trail Marathon)


              WICEN Instructions
═════════════════════════════════════════════════

1. Base station will be located at Enoggera 
   Reservoir, 60 Mt Nebo Rd, The Gap with the
   start/finish officials. Base will run call
   sign VK4WIP. Event starts at 0600hrs.

2. The frequency to be used will be 147.125 MHz
   + offset. Simplex fallback: 147.500 MHz.

ALL STATIONS WILL LOG IN:
   - With vehicle details when leaving home
   - As soon as you arrive at your checkpoint
   - When you are set up ready to operate

3. Operators shall use the following procedures:

   a) VK4WIP this is VK4???
      Unofficial message (no log entry required)

   b) VK4WIP this is VK4??? Scores Checkpoint ??
      Event times ready to send

   c) VK4WIP this is VK4??? Official Message
      Written message requiring log entry
```

### Page 2: Checkpoint Assignments

```
═════════════════════════════════════════════════
         Checkpoint Operator Assignments
═════════════════════════════════════════════════

Base Station - Enoggera Reservoir
GPS: -27.4450, 152.9500
Operators: VK4PMC (Paul), VK4GJW (Greg)
Frequency: 147.125 MHz + offset

┌──────────────────────────────────────────────┐
│ Checkpoint │ Location      │ Operators       │
├────────────┼───────────────┼─────────────────┤
│ CP1        │ Centre Road   │ VK4ACF (Rod),   │
│            │ 5km           │ VK4BRW          │
│            │               │ (Brandon),      │
│            │               │ VK4SQL (Stephen)│
│            │ GPS:          │                 │
│            │ -27.433314,   │ Cross-band:     │
│            │ 152.89037     │ 439.025 MHz     │
├────────────┼───────────────┼─────────────────┤
│ CP1A       │ Centre Road   │ VK4SIR (Peter), │
│            │ (Hell Hole)   │ VK4DJM (David)  │
│            │ 9.6km         │                 │
│            │ GPS:          │                 │
│            │ -27.44370,    │ Cross-band:     │
│            │ 152.86403     │ 438.975 MHz     │
└────────────┴───────────────┴─────────────────┘
... (continues for all checkpoints)

NOTES:
• Be self-sufficient for food and drinks
• Hi-vis vests mandatory
• Arrive 30-60 minutes before checkpoint opens
```

### Page 3: Safety & Emergency

```
═════════════════════════════════════════════════
        Safety Requirements & Emergency Contacts
═════════════════════════════════════════════════

SAFETY REQUIREMENTS:
✓ Hi-vis vests mandatory for all operators
✓ Be on site 30-60 minutes before start
✓ Be self-sufficient for food and drinks
✓ Carry first aid kit
✓ Check in with base upon arrival
✓ Report any incidents immediately

EMERGENCY CONTACTS:

Event Organizer:
   Paul Vennels
   Phone: 0407 584 704

WICEN Coordinator:
   Paul McDonald (VK4PMC)
   Phone: 0434 052 206
   Email: VK4PMCPaul@outlook.com

Emergency Services: 000
   Use for life-threatening emergencies only

STAND-DOWN PROCEDURE:
1. Call base after sweep vehicle passes
2. Pack up all equipment
3. Return to base station
4. Sign out with base operator
```

### Pages 4-8: Detailed Checkpoint Directions

```
═════════════════════════════════════════════════
   Checkpoint 1 - Centre Road (5km)
═════════════════════════════════════════════════

GPS COORDINATES:
   Latitude:  -27.433314
   Longitude: 152.89037

DIRECTIONS FROM BASE:
1. Exit Enoggera Reservoir, turn right onto
   Mt Nebo Road
2. Continue for 3.2km
3. Turn right onto Centre Road
4. Travel 500m, look for WICEN sign on left
5. Park in designated area

CROSS-BAND FREQUENCY: 439.025 MHz

OPERATORS ASSIGNED:
   VK4ACF (Rod) - Primary
   VK4BRW (Brandon)
   VK4SQL (Stephen)

NOTES:
   Gate code: 5198
   Limited phone coverage in area
   Nearest facilities: 2km back on Mt Nebo Road

DISTANCE FROM START: 5km
EXPECTED FIRST RUNNER: 0630hrs
CHECKPOINT CLOSES: 1400hrs
```

---

## 4. Exporting Contact List

### Step 4.1: Initiate Contact Export

Click **"Export Contacts"** button

### Step 4.2: Contact Export Options

```
┌──────────────────────────────────────────────────┐
│ Export Contact List                              │
├──────────────────────────────────────────────────┤
│ Event: Brisbane Trail Marathon 2025              │
│                                                  │
│ Export Format:                                   │
│ ⦿ CSV (Comma-Separated Values)                   │
│   Best for Excel, spreadsheets, mail merge       │
│                                                  │
│ ○ Text (Email list only)                         │
│   Simple list of email addresses                 │
│                                                  │
│ ○ JSON (Structured data)                         │
│   For advanced integration                       │
│                                                  │
│ Include Fields:                                  │
│ ☑ Callsign                                       │
│ ☑ First Name                                     │
│ ☑ Last Name                                      │
│ ☑ Email Address                                  │
│ ☑ Phone Number                                   │
│ ☑ Checkpoint Assignment                          │
│ ☐ Home Address (if available)                    │
│                                                  │
│ Options:                                         │
│ ⦿ All assigned operators                         │
│ ○ Base station only                              │
│ ○ Checkpoint operators only                      │
│ ○ Specific checkpoint: [Select ▾]                │
│                                                  │
│ File Name:                                       │
│ [Brisbane-Trail-Marathon-2025-Contacts]          │
│                                                  │
│         [Cancel]        [Export]                 │
└──────────────────────────────────────────────────┘
```

### Step 4.3: Contact Export Complete

```
┌──────────────────────────────────────────────────┐
│ ✅ Contacts Exported Successfully                │
├──────────────────────────────────────────────────┤
│                                                  │
│ Contact list ready!                              │
│                                                  │
│ File: Brisbane-Trail-Marathon-2025-Contacts.csv  │
│ Records: 18 operators                            │
│                                                  │
│ ⚠️ PRIVACY REMINDER:                             │
│ This file contains personal contact information. │
│ • Do not include in public documents             │
│ • Store securely                                 │
│ • Only share with authorized coordinators        │
│ • Delete after event if not needed               │
│                                                  │
│   [Open File]  [Email Setup Guide]  [Close]      │
└──────────────────────────────────────────────────┘
```

Browser downloads:
```
Brisbane-Trail-Marathon-2025-Contacts.csv
```

---

## 5. Contact List Formats

### CSV Format (Default)

```csv
checkpoint,callsign,firstName,lastName,email,phone,role
Base,VK4PMC,Paul,McDonald,VK4PMCPaul@outlook.com,0434052206,coordinator
Base,VK4GJW,Greg,Wilson,greg@example.com,0412345678,operator
CP1,VK4ACF,Rod,Smith,rod@example.com,0423456789,primary
CP1,VK4BRW,Brandon,Jones,brandon@example.com,0434567890,operator
CP1,VK4SQL,Stephen,Lewis,stephen@example.com,0445678901,operator
CP1A,VK4SIR,Peter,Davis,peter@example.com,0456789012,operator
CP1A,VK4DJM,David,Miller,david@example.com,0467890123,operator
```

**Use for:**
- Mail merge in email client
- Excel/Google Sheets import
- Database import
- Contact manager

### Text Format (Email List)

```
VK4PMCPaul@outlook.com
greg@example.com
rod@example.com
brandon@example.com
stephen@example.com
peter@example.com
david@example.com
```

**Use for:**
- Quick email BCC list
- Simple distribution
- Copy-paste into email client

### JSON Format (Advanced)

```json
{
  "event": "Brisbane Trail Marathon 2025",
  "eventDate": "2025-04-27",
  "exportDate": "2025-11-23T10:30:00Z",
  "operators": [
    {
      "checkpoint": "Base",
      "callsign": "VK4PMC",
      "firstName": "Paul",
      "lastName": "McDonald",
      "email": "VK4PMCPaul@outlook.com",
      "phone": "0434052206",
      "role": "coordinator"
    }
  ]
}
```

**Use for:**
- API integration
- Custom scripts
- Automated processing

---

## 6. Email Distribution Workflow

### Step 6.1: Prepare Email Draft

After exporting contacts, click **"Email Setup Guide"**

```
┌──────────────────────────────────────────────────┐
│ Email Distribution Guide                         │
├──────────────────────────────────────────────────┤
│                                                  │
│ 1. Import contacts to your email client          │
│    • CSV file: 18 recipients                     │
│    • Use BCC field for privacy                   │
│                                                  │
│ 2. Attach operational guide PDF                  │
│    Brisbane-Trail-Marathon-2025-Operations-      │
│    Guide.pdf (487 KB)                            │
│                                                  │
│ 3. Suggested subject line:                       │
│    "Brisbane Trail Marathon 2025 - Operator      │
│     Instructions (April 27)"                     │
│                                                  │
│ 4. Sample email body: [Copy Template]            │
│                                                  │
│ Tips:                                            │
│ ✓ Send 1 week before event                      │
│ ✓ Request confirmation of receipt                │
│ ✓ Follow up with non-responders                  │
│ ✓ Send reminder 1 day before event               │
│                                                  │
│              [Close]                             │
└──────────────────────────────────────────────────┘
```

### Step 6.2: Email Template (Copy)

```
Subject: Brisbane Trail Marathon 2025 - Operator Instructions (April 27)

Dear WICEN Operators,

Thank you for volunteering for the Brisbane Trail Marathon 
on April 27, 2025.

Please find attached the complete operational guide with:
• Your checkpoint assignment
• GPS coordinates and directions
• Communication procedures
• Safety requirements
• Emergency contacts

KEY DETAILS:
• Date: Sunday, April 27, 2025
• Base operational: 0530 hrs
• Event start: 0600 hrs
• Base location: Enoggera Reservoir
• Primary frequency: 147.125 MHz + offset
• Simplex fallback: 147.500 MHz

IMPORTANT:
• Arrive 30-60 minutes before checkpoint opens
• Bring hi-vis vest (mandatory)
• Be self-sufficient for food and drinks
• Check in with base when leaving home and upon arrival

Please confirm receipt of this email by replying "Confirmed".

If you have any questions or cannot attend, please contact 
me immediately.

See you on event day!

73,
Paul McDonald (VK4PMC)
WICEN Coordinator
Phone: 0434 052 206
Email: VK4PMCPaul@outlook.com
```

---

## 7. Bulk Export (PDF + Contacts)

### One-Click Export

Click **"Export Both"** button

```
┌──────────────────────────────────────────────────┐
│ Bulk Export                                      │
├──────────────────────────────────────────────────┤
│                                                  │
│ Generating complete event package...             │
│                                                  │
│ [████████████████████████░░] 80%                │
│                                                  │
│ ✅ PDF operational guide generated               │
│ ✅ Contact list (CSV) generated                  │
│ ⏳ Creating ZIP archive...                       │
│                                                  │
└──────────────────────────────────────────────────┘
```

Downloads ZIP file:
```
Brisbane-Trail-Marathon-2025-Complete.zip
  ├── Brisbane-Trail-Marathon-2025-Operations-Guide.pdf
  ├── Brisbane-Trail-Marathon-2025-Contacts.csv
  └── README.txt
```

**README.txt contents:**
```
WICEN Event Manager Export
Event: Brisbane Trail Marathon 2025
Date: April 27, 2025
Exported: November 23, 2025

Files included:
1. Operations-Guide.pdf - Distribute to all operators
2. Contacts.csv - CONFIDENTIAL, for coordinator use only

For questions, contact:
Paul McDonald (VK4PMC)
VK4PMCPaul@outlook.com
```

---

## 8. Re-generating Documents

### When to Regenerate

Regenerate PDF and contacts when:
- ✅ Operator assignments change
- ✅ Checkpoint details updated (GPS, directions)
- ✅ Times or dates modified
- ✅ Emergency contacts updated
- ✅ Procedures changed

### Regeneration Warning

```
┌──────────────────────────────────────────────────┐
│ ⚠️ Regenerate Documents?                         │
├──────────────────────────────────────────────────┤
│                                                  │
│ Documents were previously generated on:          │
│ November 20, 2025 at 14:30                       │
│                                                  │
│ Changes since last export:                       │
│ • 2 operator assignments changed                 │
│ • Checkpoint 3 GPS updated                       │
│ • Base operational time changed                  │
│                                                  │
│ ⚠️ If you've already sent the old PDF to         │
│ operators, you'll need to:                       │
│ 1. Regenerate both PDF and contacts              │
│ 2. Send updated documents to all operators       │
│ 3. Clearly mark as "UPDATED VERSION"             │
│                                                  │
│ Proceed with regeneration?                       │
│                                                  │
│         [Cancel]        [Regenerate]             │
└──────────────────────────────────────────────────┘
```

---

## 9. Archive & Record Keeping

### Post-Event Archiving

After event completion:

```
┌──────────────────────────────────────────────────┐
│ Archive Event                                    │
├──────────────────────────────────────────────────┤
│                                                  │
│ Event: Brisbane Trail Marathon 2025              │
│ Status: Completed                                │
│                                                  │
│ Create archive package?                          │
│                                                  │
│ Archive will include:                            │
│ ☑ Final operational guide PDF                    │
│ ☑ Contact list (encrypted)                       │
│ ☑ Event configuration (JSON)                     │
│ ☑ Assignment history                             │
│ ☐ Operator attendance log (if tracked)           │
│                                                  │
│ Archive location:                                │
│ [Select folder...]                               │
│                                                  │
│ Archive name:                                    │
│ [Brisbane-Trail-Marathon-2025-Archive]           │
│                                                  │
│         [Cancel]        [Create Archive]         │
└──────────────────────────────────────────────────┘
```

---

## 10. Common Workflows

### Workflow A: Complete Export Process

```
1. Verify all operator assignments complete (18/18)
   ↓
2. Click "Generate PDF" from event details
   ↓
3. Review PDF configuration, click "Generate"
   ↓
4. Wait for PDF download (5-10 seconds)
   ↓
5. Click "Export Contacts" 
   ↓
6. Select CSV format, click "Export"
   ↓
7. Wait for CSV download
   ↓
8. Import CSV to email client
   ↓
9. Compose email with PDF attachment
   ↓
10. Send to all operators (BCC)
   ↓
11. Track confirmations
```

**Time Required:** 10 minutes

### Workflow B: Quick PDF for Review

```
1. Open event in Planning status
   ↓
2. Click "Generate PDF" (preview mode)
   ↓
3. Review assignments and details
   ↓
4. Make necessary adjustments
   ↓
5. Regenerate final PDF when ready
```

**Time Required:** 5 minutes

### Workflow C: Emergency Update Distribution

```
1. Update operator assignment
   ↓
2. Click "Regenerate PDF"
   ↓
3. Export updated contacts
   ↓
4. Send email: "UPDATED - Brisbane Trail Marathon..."
   ↓
5. Highlight changes in email body
   ↓
6. Request urgent confirmation
```

**Time Required:** 10 minutes

---

## 11. Tips & Best Practices

### PDF Distribution
- 📧 Send 1 week before event (ideal timing)
- 📧 Request read receipt or confirmation
- 📧 Follow up with non-responders within 48 hours
- 📧 Send reminder 1 day before event

### Contact Management
- 🔒 Never include contact CSV in public documents
- 🔒 Store contact files in secure location
- 🔒 Delete contact exports after event (optional)
- 🔒 Respect operator privacy at all times

### Version Control
- 📝 Date all exported files clearly
- 📝 If regenerating, mark as "UPDATED" or "v2"
- 📝 Keep archive of all versions sent
- 📝 Note reasons for regeneration

### Quality Checks
- ✅ Verify all GPS coordinates before PDF generation
- ✅ Check operator names spelled correctly
- ✅ Confirm checkpoint assignments accurate
- ✅ Test PDF opens correctly on different devices
- ✅ Review emergency contacts current

---

## 12. Troubleshooting

### PDF Generation Issues

**Problem:** PDF generation fails or stalls
- **Solution:** Check browser console, try different browser

**Problem:** GPS coordinates don't display
- **Solution:** Verify decimal format, not degrees/minutes/seconds

**Problem:** Operator names missing from PDF
- **Solution:** Ensure operators fully assigned, not just selected

### Contact Export Issues

**Problem:** CSV contains no records
- **Solution:** Verify operators assigned to checkpoints/base

**Problem:** Email addresses incorrect
- **Solution:** Update volunteer database, regenerate export

### Distribution Issues

**Problem:** Email bounces for some operators
- **Solution:** Verify email addresses, update and re-export

**Problem:** Operators report not receiving email
- **Solution:** Check spam folders, resend individually if needed

---

## 13. Related User Flows

- **[Events](userflow-events.md)** - Creating and managing events
- **[Volunteers](userflow-volunteers.md)** - Managing operator contact info
- **[Templates](userflow-templates.md)** - Template configurations

---

**Navigation:** [← Events](userflow-events.md) | [Back to README](README.md)
