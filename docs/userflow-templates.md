# User Flow: Event Template Management

## Overview
This document details creating and managing reusable event templates in the WICEN Event Manager application. Templates save time by storing standard checkpoint configurations, procedures, and settings for recurring events.

---

## 1. Accessing Event Templates

### Navigation
```
Dashboard → Event Templates (sidebar menu)
```

### Landing Screen

```
┌────────────────────────────────────────────────────────────┐
│ Event Templates                    [+ Create New Template] │
├────────────────────────────────────────────────────────────┤
│ Search: [_____________]                    [Export All]     │
├────────────────────────────────────────────────────────────┤
│ Brisbane Trail Marathon                              ✎ 📥 🗑│
│   • 6 Checkpoints                                          │
│   • Base: Enoggera Reservoir                               │
│   • 147.125 MHz + offset                                   │
│   • Last used: 27 April 2025                               │
├────────────────────────────────────────────────────────────┤
│ Mt Glorious Mountain Trails                          ✎ 📥 🗑│
│   • 4 Checkpoints + Start                                  │
│   • Base: Maiala Picnic Area                               │
│   • 147.175 MHz + offset                                   │
│   • Last used: 10 November 2025                            │
├────────────────────────────────────────────────────────────┤
│ Lake Manchester Trail                                ✎ 📥 🗑│
│   • 3 Checkpoints                                          │
│   • Base: Lake Manchester Reserve                          │
│   • 147.500 MHz Simplex                                    │
│   • Last used: 17 August 2025                              │
└────────────────────────────────────────────────────────────┘
```

**Icons:**
- ✎ = Edit template
- 📥 = Export template (JSON)
- 🗑 = Delete template

---

## 2. Creating a New Event Template

### Step 2.1: Initiate Template Creation

Click **"+ Create New Template"** button

### Step 2.2: Basic Information

```
┌──────────────────────────────────────────────────┐
│ Create Event Template              [Step 1 of 5] │
├──────────────────────────────────────────────────┤
│ Basic Information                                │
│                                                  │
│ Template Name: *                                 │
│ [Brisbane Trail Marathon__________]              │
│                                                  │
│ Description:                                     │
│ [43km marathon and 25km half marathon through]   │
│ [Brisbane Forest Park trails______________]      │
│                                                  │
│ Event Type:                                      │
│ [Trail Running ▾]                                │
│   • Trail Running                                │
│   • Mountain Biking                              │
│   • Rogaine                                      │
│   • Other                                        │
│                                                  │
│              [Cancel]        [Next: Base →]      │
└──────────────────────────────────────────────────┘
```

**Required:** Template name  
**Optional:** Description, event type

### Step 2.3: Base Station Configuration

```
┌──────────────────────────────────────────────────┐
│ Create Event Template              [Step 2 of 5] │
├──────────────────────────────────────────────────┤
│ Base Station Details                             │
│                                                  │
│ Location Name: *                                 │
│ [Enoggera Reservoir, 60 Mt Nebo Rd, The Gap]    │
│                                                  │
│ GPS Coordinates: *                               │
│ Latitude:  [-27.4450_____]                       │
│ Longitude: [152.9500_____]                       │
│                                                  │
│ [📍 Get from current location]                   │
│ [🗺️ Pick from map]                              │
│                                                  │
│ Base Callsign: *                                 │
│ [VK4WIP________]                                 │
│                                                  │
│ Primary Frequency: *                             │
│ [147.125 MHz______] [+ offset ▾]                │
│                                                  │
│ Simplex Fallback:                                │
│ [147.500 MHz______]                              │
│                                                  │
│ Cross-band Frequency:                            │
│ [438.975 MHz______]                              │
│                                                  │
│         [← Back]  [Cancel]  [Next: Checkpoints →]│
└──────────────────────────────────────────────────┘
```

**Required Fields:**
- Location name
- GPS coordinates
- Base callsign
- Primary frequency

**GPS Input Options:**
- Manual entry (decimal degrees)
- Geolocation (if browser supports)
- Map picker (visual selection)

### Step 2.4: Checkpoint Configuration

```
┌──────────────────────────────────────────────────────────────┐
│ Create Event Template              [Step 3 of 5]             │
├──────────────────────────────────────────────────────────────┤
│ Checkpoints                          [+ Add Checkpoint]       │
│                                                               │
│ ┌──────────────────────────────────────────────────────┐    │
│ │ 🟢 Checkpoint 1 - Centre Road              [↑][↓] ✎ 🗑│    │
│ │ GPS: -27.433314, 152.89037                            │    │
│ │ Distance: 5km | Operators: 3                          │    │
│ │ Cross-band: 439.025 MHz                               │    │
│ └──────────────────────────────────────────────────────┘    │
│                                                               │
│ ┌──────────────────────────────────────────────────────┐    │
│ │ 🟢 Checkpoint 1A - Centre Road (Hell Hole) [↑][↓] ✎ 🗑│    │
│ │ GPS: -27.44370, 152.86403                             │    │
│ │ Distance: 9.6km | Operators: 2                        │    │
│ │ Cross-band: 438.975 MHz                               │    │
│ └──────────────────────────────────────────────────────┘    │
│                                                               │
│ ┌──────────────────────────────────────────────────────┐    │
│ │ 🟢 Checkpoint 2 - Mt Nebo                 [↑][↓] ✎ 🗑│    │
│ │ GPS: -27.40100, 152.80920                             │    │
│ │ Distance: 15km | Operators: 3                         │    │
│ │ Cross-band: 439.025 MHz                               │    │
│ └──────────────────────────────────────────────────────┘    │
│                                                               │
│    [← Back]  [Cancel]  [Next: Procedures →]                  │
└──────────────────────────────────────────────────────────────┘
```

**Drag & Drop:** Use [↑][↓] arrows to reorder checkpoints

#### Adding a Checkpoint

Click **"+ Add Checkpoint"**

```
┌──────────────────────────────────────────────────┐
│ Add Checkpoint                                   │
├──────────────────────────────────────────────────┤
│                                                  │
│ Checkpoint Name: *                               │
│ [Checkpoint 1 - Centre Road_______]              │
│                                                  │
│ Short Name:                                      │
│ [CP1___________]                                 │
│                                                  │
│ GPS Coordinates: *                               │
│ Latitude:  [-27.433314___]                       │
│ Longitude: [152.89037____]                       │
│                                                  │
│ Distance from Start:                             │
│ [5km___________]                                 │
│                                                  │
│ Required Operators: *                            │
│ [3_] operators                                   │
│                                                  │
│ Cross-band Frequency:                            │
│ [439.025 MHz______]                              │
│                                                  │
│ Directions:                                      │
│ [Travel along Mt Nebo Road, turn right at]       │
│ [Centre Road. Look for WICEN sign on left___]    │
│ [____________________________________]           │
│                                                  │
│ Notes:                                           │
│ [Gate code: 5198__________________]              │
│                                                  │
│         [Cancel]        [Add Checkpoint]         │
└──────────────────────────────────────────────────┘
```

**Required:** Name, GPS coordinates, required operators

### Step 2.5: Communication Procedures

```
┌──────────────────────────────────────────────────┐
│ Create Event Template              [Step 4 of 5] │
├──────────────────────────────────────────────────┤
│ Communication Procedures                         │
│                                                  │
│ Login Requirements:                              │
│ ☑ Log in with vehicle details when leaving home │
│ ☑ Log in when arriving at checkpoint             │
│ ☑ Log in when set up and ready to operate       │
│                                                  │
│ Message Protocols:                               │
│                                                  │
│ 1. Unofficial Message (General Contact)          │
│    Call: [VK4WIP this is VK4???_________]        │
│    Purpose: [No log entry required______]        │
│                                                  │
│ 2. Scores Checkpoint                             │
│    Call: [VK4WIP this is VK4??? Scores (cp?)]   │
│    Purpose: [Event times ready to send___]       │
│                                                  │
│ 3. Official Message                              │
│    Call: [VK4WIP this is VK4??? Official Msg]   │
│    Purpose: [Written message requiring log]      │
│                                                  │
│ Stand-down Procedure:                            │
│ [Call base after sweep vehicle passes. Return]   │
│ [all equipment to base station._________]        │
│                                                  │
│ Scoring Guidelines:                              │
│ [Group times in 5-minute segments. Send common]  │
│ [time followed by competitor numbers____]        │
│                                                  │
│    [← Back]  [Cancel]  [Next: Safety →]          │
└──────────────────────────────────────────────────┘
```

### Step 2.6: Safety & Emergency Contacts

```
┌──────────────────────────────────────────────────┐
│ Create Event Template              [Step 5 of 5] │
├──────────────────────────────────────────────────┤
│ Safety Requirements                              │
│                                                  │
│ ☑ Hi-vis vests mandatory for all operators      │
│ ☑ Be on site 30-60 mins before checkpoint opens │
│ ☑ Be self-sufficient for food and drinks        │
│ ☑ Carry first aid kit                           │
│ ☐ UHF radio backup required                     │
│                                                  │
│ Add custom requirement:                          │
│ [_____________________________] [+ Add]          │
│                                                  │
│ Emergency Contacts:           [+ Add Contact]    │
│                                                  │
│ 1. Event Organizer                               │
│    Name: [Paul Vennels_______]                   │
│    Phone: [0407 584 704______]                   │
│    [✎ Edit] [🗑 Remove]                          │
│                                                  │
│ 2. WICEN Coordinator                             │
│    Name: [Paul McDonald (VK4PMC)]                │
│    Phone: [0434 052 206______]                   │
│    Email: [VK4PMCPaul@outlook.com]               │
│    [✎ Edit] [🗑 Remove]                          │
│                                                  │
│ 3. Emergency Services                            │
│    Phone: [000____________]                      │
│    Notes: [Use for life-threatening emergencies] │
│    [✎ Edit] [🗑 Remove]                          │
│                                                  │
│      [← Back]  [Cancel]  [Create Template]       │
└──────────────────────────────────────────────────┘
```

### Step 2.7: Template Created

Success screen:

```
┌──────────────────────────────────────────────────┐
│ ✅ Template Created Successfully                 │
├──────────────────────────────────────────────────┤
│                                                  │
│ "Brisbane Trail Marathon" template is ready!    │
│                                                  │
│ Template includes:                               │
│ • 6 Checkpoints configured                       │
│ • Base station: Enoggera Reservoir               │
│ • Communication procedures defined               │
│ • 3 Emergency contacts                           │
│                                                  │
│ Next steps:                                      │
│ • Create an event from this template             │
│ • Export template for backup                     │
│ • Share template with co-coordinators            │
│                                                  │
│   [Export Template]  [Create Event]  [Close]     │
└──────────────────────────────────────────────────┘
```

---

## 3. Editing Existing Templates

### Step 3.1: Open Template Editor

From template list, click **edit icon (✎)**

### Step 3.2: Edit Mode

Same 5-step wizard appears with pre-filled data

**Changes Allowed:**
- ✅ Modify checkpoint details
- ✅ Add/remove checkpoints
- ✅ Update GPS coordinates
- ✅ Change frequencies
- ✅ Edit procedures and safety requirements
- ✅ Update emergency contacts

**Cannot Change:**
- ❌ Template name (create new template instead)

### Step 3.3: Save Changes

Click **"Save Template"** on final step

**Warning Dialog** (if template used in events):

```
┌──────────────────────────────────────────────────┐
│ ⚠️ Update Template                               │
├──────────────────────────────────────────────────┤
│                                                  │
│ This template is used by 3 existing events:      │
│ • Brisbane Trail Marathon 2025 (Apr 27)          │
│ • Brisbane Trail Marathon 2024 (Apr 28)          │
│ • Brisbane Trail Test Run (Mar 15)               │
│                                                  │
│ How would you like to proceed?                   │
│                                                  │
│ ⦿ Update template only (events unchanged)        │
│   Existing events keep their current settings    │
│                                                  │
│ ○ Update template AND all future events          │
│   Only affects events after today                │
│                                                  │
│ ○ Update everything (template + all events)      │
│   ⚠️ Changes all past and future events          │
│                                                  │
│         [Cancel]        [Apply Changes]          │
└──────────────────────────────────────────────────┘
```

**Recommended:** "Update template only" - protects existing event data

---

## 4. Importing/Exporting Templates

### Step 4.1: Export Single Template

From template list, click **download icon (📥)**

**Downloaded file:**
```
template-brisbane-trail-marathon-2025-11-23.json
```

### Step 4.2: Export All Templates

Click **"Export All"** button at top

**Downloaded file:**
```
wicen-templates-export-2025-11-23.json
```

Contains array of all templates in JSON format

### Step 4.3: Import Template

Click **"Import Template"** button (top right)

```
┌──────────────────────────────────────────────────┐
│ Import Template                                  │
├──────────────────────────────────────────────────┤
│                                                  │
│ Select template JSON file to import:             │
│                                                  │
│ [Choose File]  No file selected                  │
│                                                  │
│ Options:                                         │
│ ⦿ Create new template                            │
│ ○ Replace existing (if name matches)             │
│                                                  │
│ ☑ Validate GPS coordinates                       │
│ ☑ Check for duplicate checkpoint names           │
│                                                  │
│         [Cancel]        [Import]                 │
└──────────────────────────────────────────────────┘
```

### Step 4.4: Import Results

```
✅ Template Imported Successfully

"Mt Glorious Mountain Trails" added to templates

Summary:
• 4 Checkpoints imported
• 1 Base station configured
• 3 Emergency contacts added
• 0 Issues found

[View Template]  [Close]
```

---

## 5. Deleting Templates

### Step 5.1: Initiate Delete

Click **trash icon (🗑)** next to template

### Step 5.2: Confirmation

```
┌──────────────────────────────────────────────────┐
│ ⚠️ Delete Template                               │
├──────────────────────────────────────────────────┤
│                                                  │
│ Are you sure you want to delete:                 │
│ "Brisbane Trail Marathon"?                       │
│                                                  │
│ ℹ️ This template is used by 3 events:            │
│ • Brisbane Trail Marathon 2025 (Apr 27)          │
│ • Brisbane Trail Marathon 2024 (Apr 28)          │
│ • Brisbane Trail Test Run (Mar 15)               │
│                                                  │
│ ⚠️ Deleting the template will NOT delete events, │
│ but new events cannot be created from it.        │
│                                                  │
│ Type template name to confirm:                   │
│ [_____________________________]                  │
│                                                  │
│         [Cancel]        [Delete Template]        │
└──────────────────────────────────────────────────┘
```

**Safety:** Must type template name to confirm deletion

---

## 6. Pre-Configured Templates

### Included Templates

Application ships with 4 sample templates based on real WICEN events:

#### 1. Brisbane Trail Marathon
- **Checkpoints:** 6 (CP1, CP1A, CP2, CP3, CP4, CP5)
- **Base:** Enoggera Reservoir
- **Frequency:** 147.125 MHz + offset
- **Distance:** 43km marathon

#### 2. Mt Glorious Mountain Trails
- **Checkpoints:** 5 (Start, CP1-4, Repeater Site)
- **Base:** Maiala Picnic Area
- **Frequency:** 147.175 MHz + offset
- **Distance:** Multiple distances

#### 3. Lake Manchester Trail
- **Checkpoints:** 3 (CP2, CP3, CP4)
- **Base:** Lake Manchester Reserve
- **Frequency:** 147.500 MHz simplex
- **Distance:** Trail event

#### 4. Pinnacles Classic
- **Checkpoints:** 1 (CP1 - Water Tank)
- **Base:** Brisbane Forest Park
- **Frequency:** 147.500 MHz simplex
- **Distance:** Classic trail

### Customizing Pre-Configured Templates

1. Navigate to template
2. Click **"Duplicate"** button
3. Rename duplicated template
4. Edit as needed
5. Original template remains unchanged

---

## 7. Common Workflows

### Workflow A: Creating Template from Scratch

```
1. Click "Create New Template"
   ↓
2. Enter basic information (name, description)
   ↓
3. Configure base station (location, GPS, frequencies)
   ↓
4. Add checkpoints one-by-one with GPS coordinates
   ↓
5. Define communication procedures
   ↓
6. Add safety requirements and emergency contacts
   ↓
7. Click "Create Template"
   ↓
8. Export template for backup
```

**Time Required:** 15-30 minutes for first template

### Workflow B: Duplicating & Modifying Existing

```
1. Find similar template in list
   ↓
2. Click "Duplicate" button
   ↓
3. Rename duplicated template
   ↓
4. Edit checkpoints (add, remove, modify GPS)
   ↓
5. Update base station if needed
   ↓
6. Save template
```

**Time Required:** 5-10 minutes

### Workflow C: Sharing Template with Co-Coordinator

```
1. Navigate to template
   ↓
2. Click export icon (📥)
   ↓
3. Save JSON file
   ↓
4. Send file via email or USB drive
   ↓
5. Co-coordinator imports JSON
   ↓
6. Template appears in their system
```

**Time Required:** 2 minutes

---

## 8. Tips & Best Practices

### Checkpoint Naming
- ✅ Use clear, descriptive names ("Checkpoint 1 - Centre Road")
- ✅ Include landmarks for recognition ("Water Tank", "Hell Hole")
- ✅ Number sequentially (CP1, CP2, CP3)
- ✅ Add distance from start in name or field

### GPS Coordinates
- 📍 Use decimal degrees format (-27.433314, 152.89037)
- 📍 Verify coordinates on map before saving
- 📍 Test coordinates with actual navigation app
- 📍 Include GPS in directions for backup

### Frequency Planning
- 📻 Document both primary and fallback frequencies
- 📻 Include offset information (+ or -)
- 📻 Specify simplex for backup communication
- 📻 Note cross-band frequencies for checkpoints

### Documentation
- 📝 Write detailed checkpoint directions
- 📝 Include gate codes and access information
- 📝 Note parking locations and landmarks
- 📝 Add photos (future feature) for visual reference

### Template Versioning
- 💾 Export templates after major changes
- 💾 Name exported files with dates
- 💾 Keep archive of previous versions
- 💾 Document changes in template notes

---

## 9. Troubleshooting

### GPS Coordinate Issues

**Problem:** Coordinates not displaying on map
- **Solution:** Verify decimal format (-27.433314), not degrees/minutes/seconds

**Problem:** Checkpoint in wrong location
- **Solution:** Lat/Long reversed - swap values

### Template Won't Save

**Problem:** "Missing required field" error
- **Solution:** Check all required fields have values (marked with *)

**Problem:** "Duplicate checkpoint name" error
- **Solution:** Ensure each checkpoint has unique name

### Import Failures

**Problem:** "Invalid JSON format" error
- **Solution:** Verify file exported from this application, not manually edited

**Problem:** Template imported but missing data
- **Solution:** Check original export, may be corrupted, re-export

---

## 10. Related User Flows

- **[Volunteers](userflow-volunteers.md)** - Managing operator database
- **[Event Planning](userflow-events.md)** - Creating events from templates
- **[Export & PDF](userflow-export.md)** - Generating operational guides

---

**Navigation:** [← Volunteers](userflow-volunteers.md) | [Next: Events →](userflow-events.md)
