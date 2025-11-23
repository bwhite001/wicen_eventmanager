# User Flow: Volunteer Management

## Overview
This document outlines the complete user flow for managing volunteer operators in the WICEN Event Manager application.

---

## 1. Accessing Volunteer Management

### Navigation
```
Dashboard → Volunteers (sidebar menu)
```

### Landing Screen
When you open the Volunteers section, you'll see:
- **Search bar** at the top
- **Filter dropdown** (All | Coordinators | Operators | Base)
- **Action buttons**: "Add Volunteer" and "Import CSV"
- **Volunteer table** showing all operators
- **Export CSV** button for backup

---

## 2. Importing Volunteers (First-Time Setup)

### Step 2.1: Prepare Your CSV File

Create a CSV file with the following format:

```csv
callsign,firstName,lastName,email,phone,role
VK4PMC,Paul,McDonald,VK4PMCPaul@outlook.com,0434052206,coordinator
VK4GJW,Greg,Wilson,greg@example.com,0412345678,operator
VK4ACF,Rod,Smith,rod@example.com,0423456789,operator
VK4BRW,Brandon,Jones,brandon@example.com,0434567890,operator
VK4SQL,Stephen,Lewis,stephen@example.com,0445678901,operator
```

**Required Fields:**
- `callsign` - Must be unique (e.g., VK4PMC)
- `firstName` - Operator's first name
- `lastName` - Operator's last name

**Optional Fields:**
- `email` - For sending operational guides
- `phone` - Contact number
- `role` - coordinator, operator, or base (defaults to "operator")

### Step 2.2: Import Process

1. Click **"Import CSV"** button
2. File picker dialog appears
3. Select your CSV file
4. Application validates the data:
   - Checks for required fields
   - Validates callsign uniqueness
   - Identifies any errors

### Step 2.3: Review Import Results

Import summary screen shows:

```
✅ Import Successful

Imported: 15 volunteers
Skipped: 2 (duplicate callsigns)
Errors: 1 (missing required field)

Details:
- VK4ABC skipped (duplicate callsign)
- Row 12: Missing firstName field
```

**Actions:**
- **View Imported** - See all successfully imported volunteers
- **Download Error Report** - CSV of rows with issues
- **Close** - Return to volunteer list

### Step 2.4: Data Caching

Once imported, volunteer data is:
- ✅ Stored permanently in browser IndexedDB
- ✅ Available for all future events
- ✅ Reusable across multiple templates
- ✅ Accessible offline

---

## 3. Adding Volunteers Manually

### Step 3.1: Open Add Form

Click **"+ Add Volunteer"** button

### Step 3.2: Fill Out Form

```
┌─────────────────────────────────────────┐
│         Add New Volunteer               │
├─────────────────────────────────────────┤
│                                         │
│ Callsign: *                             │
│ [VK4_______________]                    │
│                                         │
│ First Name: *                           │
│ [___________________]                   │
│                                         │
│ Last Name: *                            │
│ [___________________]                   │
│                                         │
│ Email:                                  │
│ [___________________@_______]           │
│                                         │
│ Phone:                                  │
│ [___________________]                   │
│                                         │
│ Role:                                   │
│ [Operator ▾]                            │
│                                         │
│ Notes:                                  │
│ [_________________________________]     │
│ [_________________________________]     │
│                                         │
│      [Cancel]        [Add Volunteer]    │
└─────────────────────────────────────────┘
```

**Field Validations:**
- Callsign: Required, must be unique
- First Name: Required
- Last Name: Required
- Email: Valid email format (if provided)
- Phone: Valid phone number (if provided)
- Role: Dropdown (Coordinator, Operator, Base)

### Step 3.3: Save

Click **"Add Volunteer"** button

**Success:**
- Green notification: "Volunteer VK4ABC added successfully"
- New volunteer appears in table
- Form closes automatically

**Error:**
- Red notification: "Callsign VK4ABC already exists"
- Form remains open for correction

---

## 4. Viewing & Searching Volunteers

### Step 4.1: Volunteer Table View

```
┌───────────────────────────────────────────────────────────────────┐
│ Volunteers                          [+ Add]  [Import CSV]          │
├───────────────────────────────────────────────────────────────────┤
│ Search: [____________]  Filter: [All ▾]  [Export CSV]             │
├───────────────────────────────────────────────────────────────────┤
│ Callsign │ Name              │ Phone        │ Email        │ Actions│
├──────────┼───────────────────┼──────────────┼──────────────┼───────┤
│ VK4PMC   │ Paul McDonald     │ 0434052206   │ VK4PMC...   │ ✎ 🗑  │
│ VK4GJW   │ Greg Wilson       │ 0412345678   │ greg@...    │ ✎ 🗑  │
│ VK4ACF   │ Rod Smith         │ 0423456789   │ rod@...     │ ✎ 🗑  │
│ VK4BRW   │ Brandon Jones     │ 0434567890   │ brandon@... │ ✎ 🗑  │
│ VK4SQL   │ Stephen Lewis     │ 0445678901   │ stephen@... │ ✎ 🗑  │
└───────────────────────────────────────────────────────────────────┘

Showing 5 of 15 volunteers
```

### Step 4.2: Search Functionality

**Search bar** searches across:
- Callsign
- First name
- Last name
- Email
- Phone

**Example:** Type "VK4P" to find all callsigns starting with VK4P

**Real-time filtering:** Results update as you type

### Step 4.3: Filter by Role

Use **Filter dropdown**:
- **All** - Show all volunteers (default)
- **Coordinators** - Event coordinators only
- **Operators** - Field operators only
- **Base** - Base station operators only

---

## 5. Editing Volunteers

### Step 5.1: Open Edit Mode

Click **pencil icon (✎)** next to volunteer name

### Step 5.2: Edit Form

Same form as "Add Volunteer" but pre-populated with existing data

```
┌─────────────────────────────────────────┐
│         Edit Volunteer                  │
├─────────────────────────────────────────┤
│                                         │
│ Callsign: *                             │
│ [VK4PMC____________] (read-only)        │
│                                         │
│ First Name: *                           │
│ [Paul______________]                    │
│                                         │
│ Last Name: *                            │
│ [McDonald__________]                    │
│                                         │
│ Email:                                  │
│ [VK4PMCPaul@outlook.com]               │
│                                         │
│ Phone:                                  │
│ [0434052206________]                    │
│                                         │
│ Role:                                   │
│ [Coordinator ▾]                         │
│                                         │
│      [Cancel]        [Save Changes]     │
└─────────────────────────────────────────┘
```

**Note:** Callsign cannot be changed (read-only field)

### Step 5.3: Save Changes

Click **"Save Changes"** button

**Success:** Green notification: "Volunteer updated successfully"

---

## 6. Deleting Volunteers

### Step 6.1: Initiate Delete

Click **trash icon (🗑)** next to volunteer name

### Step 6.2: Confirmation Dialog

```
┌─────────────────────────────────────────┐
│         ⚠️ Delete Volunteer             │
├─────────────────────────────────────────┤
│                                         │
│ Are you sure you want to delete         │
│ VK4PMC (Paul McDonald)?                 │
│                                         │
│ ⚠️ Warning: This volunteer is assigned  │
│ to 3 upcoming events. Those assignments │
│ will also be removed.                   │
│                                         │
│      [Cancel]        [Delete]           │
└─────────────────────────────────────────┘
```

**Safety Check:**
- Shows volunteer callsign and name
- Warns if volunteer is assigned to events
- Lists number of affected events

### Step 6.3: Confirm Deletion

Click **"Delete"** button

**Result:**
- Volunteer removed from database
- All event assignments removed
- Red notification: "VK4PMC deleted successfully"
- Warning: "3 events updated (assignments removed)"

---

## 7. Exporting Volunteers

### Step 7.1: Click Export

Click **"Export CSV"** button in top right

### Step 7.2: Download File

Browser downloads file:
```
volunteers-export-2025-11-23.csv
```

**File contents:**
```csv
callsign,firstName,lastName,email,phone,role,createdAt
VK4PMC,Paul,McDonald,VK4PMCPaul@outlook.com,0434052206,coordinator,2025-01-15T10:00:00Z
VK4GJW,Greg,Wilson,greg@example.com,0412345678,operator,2025-02-20T14:30:00Z
```

**Use Cases:**
- Backup volunteer database
- Transfer to another computer
- Share with co-coordinators
- Archive for records

---

## 8. Common Workflows

### Workflow A: Setting Up New Event (First Time)

```
1. Prepare volunteer CSV file
   ↓
2. Navigate to Volunteers section
   ↓
3. Click "Import CSV"
   ↓
4. Select file and review import results
   ↓
5. Verify volunteers in table
   ↓
6. Ready to create event templates
```

**Time Required:** 5-10 minutes

### Workflow B: Adding New Volunteer Mid-Season

```
1. Navigate to Volunteers
   ↓
2. Click "+ Add Volunteer"
   ↓
3. Fill out form (callsign, name, contact)
   ↓
4. Click "Add Volunteer"
   ↓
5. Volunteer immediately available for events
```

**Time Required:** 1-2 minutes

### Workflow C: Updating Volunteer Contact Info

```
1. Navigate to Volunteers
   ↓
2. Search for volunteer (type callsign or name)
   ↓
3. Click edit icon (✎)
   ↓
4. Update phone/email fields
   ↓
5. Click "Save Changes"
   ↓
6. Updated contact used in future exports
```

**Time Required:** 1 minute

### Workflow D: Backup Before Major Event

```
1. Navigate to Volunteers
   ↓
2. Click "Export CSV"
   ↓
3. Save to backup location (external drive)
   ↓
4. Repeat monthly or before major events
```

**Time Required:** 30 seconds

---

## 9. Tips & Best Practices

### Data Entry
- ✅ Use standard callsign format (e.g., VK4PMC)
- ✅ Include contact info for all volunteers
- ✅ Set role accurately (helps with filtering)
- ✅ Add notes for special requirements

### Data Management
- 📅 Export CSV monthly as backup
- 📋 Keep volunteer list up-to-date
- 🗑️ Remove inactive volunteers annually
- 📧 Verify email addresses before events

### Import Best Practices
- ✅ Clean data in spreadsheet before importing
- ✅ Remove duplicate callsigns
- ✅ Validate phone numbers and emails
- ✅ Use consistent naming format

### Search & Filter
- 🔍 Use search for quick lookups
- 🎯 Filter by role when assigning base operators
- 📊 Sort by name for easy scanning
- ✅ Verify volunteer details before event assignment

---

## 10. Troubleshooting

### Import Issues

**Problem:** "Duplicate callsign" error
- **Solution:** Check CSV for repeated callsigns, ensure uniqueness

**Problem:** "Missing required field" error
- **Solution:** Verify CSV has callsign, firstName, lastName columns

**Problem:** Import shows 0 rows processed
- **Solution:** Check CSV format, ensure proper headers

### Data Not Appearing

**Problem:** Volunteer added but not showing
- **Solution:** Clear search filter, check "All" filter is selected

**Problem:** Lost volunteers after browser crash
- **Solution:** Import from backup CSV file

### Cannot Delete Volunteer

**Problem:** Delete button grayed out
- **Solution:** Volunteer assigned to active event, remove assignment first

---

## 11. Related User Flows

- **[Event Templates](userflow-templates.md)** - Using volunteers in templates
- **[Event Planning](userflow-events.md)** - Assigning volunteers to checkpoints
- **[Export & PDF](userflow-export.md)** - Including volunteer contacts in exports

---

**Navigation:** [← Back to README](README.md) | [Next: Templates →](userflow-templates.md)
