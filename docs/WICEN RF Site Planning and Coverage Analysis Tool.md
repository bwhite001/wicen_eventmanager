**WICEN RF Site Planning and Coverage Analysis Tool - Solution Design**

**Executive Summary**

This solution design extends the WICEN Event Operator Management System with comprehensive RF site planning and propagation analysis capabilities. The tool enables event coordinators to plan optimal placement of repeaters, base stations, and checkpoints by analyzing radio coverage using topographic data and propagation modeling. Built as a companion web application with similar offline-first architecture, this tool integrates ITM/Longley-Rice propagation calculations adapted from the Meshtastic site planner to predict VHF/UHF signal coverage for WICEN's specific frequencies and power levels.

**1\. System Architecture**

**1.1 Technology Stack**

**Frontend Framework:**

- HTML5/CSS3/JavaScript (React/Vanilla) - Single Page Application
- Leaflet.js or Mapbox GL JS - Interactive mapping with topographic layers
- IndexedDB - Client-side storage for sites, calculations, and terrain cache
- Service Worker - Complete offline operation after initial load

**Mapping & Terrain:**

- OpenStreetMap or Mapbox - Base map tiles
- AWS Terrain Tiles (SRTM data) - Elevation data for propagation calculations
- GeoJSON - Site and checkpoint data exchange format

**Propagation Engine:**

- ITM/Longley-Rice model (JavaScript port from Meshtastic implementation)
- SPLAT! algorithm adaptations for VHF/UHF frequencies
- Web Workers - Background thread for intensive calculations

**Storage Strategy:**

- All site plans stored in browser IndexedDB
- Terrain tile caching for offline use
- Export/import via GeoJSON and JSON formats
- Integration with Event Management System via JSON interchange

**Deployment:**

- Static HTML application (can run from file system)
- Optional simple web server hosting
- Progressive Web App (PWA) for mobile field use

**1.2 Integration with Event Management System**

**Data Exchange Points:**

- Import checkpoint GPS coordinates from Event Templates
- Export coverage analysis results to Event documentation
- Share base station and repeater site configurations
- Validate checkpoint placement against coverage maps

**2\. Data Model**

**2.1 Core Entities**

**Radio Site**

{  
id: "uuid",  
name: "Mt Nebo Repeater",  
type: "repeater", // repeater | base_station | checkpoint | mobile  
location: {  
lat: -27.4000,  
lon: 152.7500,  
elevation: 645, // meters AMSL (from terrain data)  
address: "Mt Nebo Road, Mt Nebo QLD"  
},  
equipment: {  
antennaHeight: 15, // meters above ground level  
frequency: 147.125, // MHz  
offset: -0.6, // MHz (negative for subtract)  
ctcss: 91.5, // Hz (optional)  
power: 50, // watts ERP  
antennaGain: 6, // dBi  
antennaType: "omni", // omni | directional | yagi  
bearing: null, // degrees (for directional antennas)  
beamwidth: null, // degrees (for directional antennas)  
cableLoss: 2 // dB  
},  
status: "active", // active | planned | inactive  
notes: "Primary event repeater for Brisbane trail events",  
createdAt: "2025-01-15T10:00:00Z",  
updatedAt: "2025-01-15T10:00:00Z"  
}

**Checkpoint Site**

{  
id: "uuid",  
name: "CP1 - Centre Road",  
eventTemplateId: "uuid-ref", // Reference to event template  
location: {  
lat: -27.433314,  
lon: 152.89037,  
elevation: 245, // meters AMSL (from terrain data)  
address: "Centre Road, The Gap"  
},  
radioConfig: {  
rxFrequency: 147.125, // MHz (repeater output)  
txFrequency: 147.725, // MHz (repeater input)  
crossBandFreq: 439.025, // MHz (checkpoint-to-checkpoint)  
ctcss: 91.5,  
power: 5, // watts (typical handheld)  
antennaHeight: 2, // meters (handheld)  
antennaGain: 2.15, // dBi (typical rubber duck)  
receiverSensitivity: -118 // dBm (typical FM receiver)  
},  
coverageRequirements: {  
mustReachSites: \["base-station-uuid", "repeater-uuid"\],  
desiredMargin: 10 // dB fade margin  
},  
status: "planned",  
notes: "Requires line of sight to repeater",  
createdAt: "2025-01-15T10:00:00Z"  
}

**Coverage Analysis**

{  
id: "uuid",  
name: "Brisbane Trail Marathon - Coverage Study",  
transmitterSiteId: "uuid-ref",  
analysisDate: "2025-01-20T10:00:00Z",  
parameters: {  
frequency: 147.125, // MHz  
txPower: 50, // watts ERP  
txAntennaHeight: 15, // meters AGL  
txAntennaGain: 6, // dBi  
rxAntennaHeight: 2, // meters AGL (typical handheld)  
rxAntennaGain: 2.15, // dBi  
rxSensitivity: -118, // dBm  
cableLoss: 2, // dB

// Environmental parameters  
radioClimate: "continental_temperate",  
polarization: "vertical",  
groundConductivity: 0.005, // S/m  
atmosphericBending: 301.0, // N-units  
clutterHeight: 10, // meters (tree cover)  
<br/>// Statistical parameters  
situationFraction: 90, // percent  
timeFraction: 90, // percent  
maxRange: 50 // kilometers  

},  
results: {  
coverageMapUrl: "blob-storage-ref", // PNG/GeoTIFF  
coverageGeoJSON: {}, // Polygon features with signal strength  
statistics: {  
maxRange: 45.2, // km  
coverageArea: 3250, // square km  
reliableCoverageArea: 2800, // square km (with margin)  
signalStrengthBreakdown: {  
excellent: 1200, // sq km (>= -90 dBm)  
good: 1000, // sq km (-90 to -105 dBm)  
marginal: 600, // sq km (-105 to -118 dBm)  
poor: 450 // sq km (< -118 dBm)  
}  
}  
},  
checkpointAnalysis: \[  
{  
checkpointId: "uuid-ref",  
checkpointName: "CP1",  
pathLoss: 125, // dB  
receivedSignalStrength: -95, // dBm  
fadeMargin: 23, // dB  
lineOfSight: true,  
fresnel: {  
zone1Clearance: 85, // percent  
obstruction: "partial tree cover"  
},  
verdict: "excellent", // excellent | good | marginal | poor  
recommendation: "No repeater needed, direct communication viable"  
}  
\],  
createdAt: "2025-01-20T10:00:00Z"  
}

**Site Plan (Event-Specific)**

{  
id: "uuid",  
eventTemplateId: "uuid-ref",  
name: "Brisbane Trail Marathon 2025 - RF Plan",  
sites: \[  
{  
siteId: "uuid-ref",  
role: "primary_repeater",  
coverageAnalysisId: "uuid-ref"  
},  
{  
siteId: "uuid-ref",  
role: "base_station",  
coverageAnalysisId: "uuid-ref"  
}  
\],  
checkpoints: \["uuid-ref", "uuid-ref", "uuid-ref"\],  
frequencies: {  
primary: 147.125, // MHz  
simplex: 147.500, // MHz  
crossBand: \[439.025, 438.975, 439.050\] // MHz array  
},  
networkTopology: {  
baseStation: "site-uuid",  
repeaters: \["site-uuid"\],  
checkpoints: \["site-uuid", "site-uuid"\],  
links: \[  
{  
from: "cp1-uuid",  
to: "repeater-uuid",  
frequency: 147.125,  
signalStrength: -95, // dBm  
quality: "excellent"  
}  
\]  
},  
status: "approved", // draft | under_review | approved | deployed  
approvedBy: "VK4ABC",  
approvedDate: "2025-01-25T10:00:00Z",  
notes: "All checkpoints have 15dB+ fade margin to repeater"  
}

**3\. User Interface Design**

**3.1 Application Structure**

**Navigation Menu:**

┌─────────────────────────────────────────┐  
│ WICEN RF Site Planner │  
├─────────────────────────────────────────┤  
│ Dashboard │  
│ Site Library │  
│ Coverage Analysis │  
│ Path Profile │  
│ Event Planning │  
│ Export / Reports │  
└─────────────────────────────────────────┘

**3.2 Core Screens**

**3.2.1 Dashboard**

**Quick Overview:**

- Summary statistics (total sites, recent analyses, coverage maps)
- Quick actions: "New Site", "Run Coverage Analysis", "Import Event"
- Recent analyses with preview thumbnails
- Favorite sites list

**3.2.2 Interactive Map View (Primary Interface)**

**Main Map Panel:**

┌───────────────────────────────────────────────────────────────┐  
│ \[Layers ▾\] \[Measure\] \[+Site\] \[Import\] \[Export\] \[@GPS\] │  
├───────────────────────────────────────────────────────────────┤  
│ │  
│ INTERACTIVE MAP │  
│ │  
│ • Topographic base layer │  
│ • Site markers (color-coded by type) │  
│ • Coverage overlays (heatmap style) │  
│ • Checkpoint pins │  
│ • Terrain contour lines │  
│ • Distance/bearing measurement tools │  
│ │  
│ \[Zoom +/-\] \[Reset View\] Scale: 1:50,000 │  
└───────────────────────────────────────────────────────────────┘

**Site Info Panel (Sidebar):**

┌─────────────────────────────────────────┐  
│ Selected: Mt Nebo Repeater │  
├─────────────────────────────────────────┤  
│ Type: Repeater \[icon\] │  
│ Location: -27.4000, 152.7500 │  
│ Elevation: 645m AMSL │  
│ │  
│ Equipment: │  
│ • Freq: 147.125 MHz (-600kHz) │  
│ • Power: 50W ERP │  
│ • Antenna: 15m AGL, 6dBi Omni │  
│ • CTCSS: 91.5 Hz │  
│ │  
│ \[Edit\] \[Coverage Analysis\] \[Delete\] │  
├─────────────────────────────────────────┤  
│ Coverage Preview: │  
│ \[Thumbnail heatmap\] │  
│ Max Range: 45km │  
│ Last Updated: 2 days ago │  
│ \[View Full Analysis\] │  
└─────────────────────────────────────────┘

**Layer Control:**

☑ Sites  
☑ Repeaters  
☑ Base Stations  
☑ Checkpoints  
☑ Coverage Maps  
☑ Signal Strength (heatmap)  
☐ Line of Sight  
☐ Fresnel Zones  
☑ Terrain  
☑ Elevation Contours (50m)  
☐ Hillshade  
☐ Slope  
☐ Events  
☐ Brisbane Trail Marathon  
☐ Mt Glorious Trails

**3.2.3 Site Editor**

**Add/Edit Site Form:**

┌──────────────────────────────────────────────────┐  
│ Add New Radio Site │  
├──────────────────────────────────────────────────┤  
│ Site Details: │  
│ Name: \[Mt Nebo Repeater_\_**\_**\_**\_**\_**\] │  
│ Type: \[Repeater ▾\] │  
│ │  
│ Location: │  
│ Latitude: \[-27.4000_\_**\_\] \[Pick on Map\] │  
│ Longitude: \[152.7500_\_**\_\] │  
│ Elevation: \[645m\] (Auto from terrain) │  
│ Address: \[Mt Nebo Road, Mt Nebo QLD_\_**\__\] │  
│ │  
│ Equipment Configuration: │  
│ Frequency: \[147.125\] MHz │  
│ Offset: \[-0.6\] MHz │  
│ CTCSS: \[91.5\] Hz │  
│ TX Power: \[50\] watts ERP │  
│ Antenna Height: \[15\] meters AGL │  
│ Antenna Gain: \[6\] dBi │  
│ Antenna Type: \[Omni ▾\] │  
│ Cable Loss: \[2\] dB │  
│ │  
│ Notes: │  
│ \[Primary event repeater for Brisbane area_\_**\] │  
│ \[\_**\_**\_**\_**\_**\_**\_**\_**\_**\_**\_**\_**\_**\_**\_**\___\] │  
│ │  
│ \[Cancel\] \[Save\] \[Save & Analyze\] │  
└──────────────────────────────────────────────────┘

**3.2.4 Coverage Analysis Interface**

**Analysis Configuration:**

┌────────────────────────────────────────────────────┐  
│ Run Coverage Analysis │  
├────────────────────────────────────────────────────┤  
│ Transmitter Site: │  
│ \[Mt Nebo Repeater ▾\] │  
│ 147.125 MHz, 50W ERP, 15m AGL │  
│ │  
│ Receiver Parameters: │  
│ Antenna Height: \[2\] meters (typical handheld) │  
│ Antenna Gain: \[2.15\] dBi (rubber duck) │  
│ Sensitivity: \[-118\] dBm (FM receiver) │  
│ Cable Loss: \[0\] dB │  
│ │  
│ Environment: │  
│ Radio Climate: \[Continental Temperate ▾\] │  
│ Polarization: \[Vertical ▾\] │  
│ Clutter Height: \[10\] meters (tree cover) │  
│ Ground Cond: \[0.005\] S/m (average) │  
│ │  
│ Analysis Range: │  
│ Max Distance: \[50\] kilometers │  
│ Resolution: \[100\] meters per pixel │  
│ Statistical: \[90\]% situation, \[90\]% time │  
│ │  
│ ⚠ Larger ranges increase calculation time │  
│ Estimated time: ~2-3 minutes for 50km │  
│ │  
│ \[Cancel\] \[Run Analysis\] │  
└────────────────────────────────────────────────────┘

**Analysis Results Display:**

┌──────────────────────────────────────────────────────────────┐  
│ Coverage Analysis: Mt Nebo Repeater - 147.125 MHz │  
├──────────────────────────────────────────────────────────────┤  
│ │  
│ \[COVERAGE HEATMAP\] │  
│ │  
│ • Green: Excellent (>= -90 dBm) │  
│ • Yellow: Good (-90 to -105 dBm) │  
│ • Orange: Marginal (-105 to -118 dBm) │  
│ • Red: Poor/None (< -118 dBm) │  
│ │  
│ Checkpoints overlaid with signal strength indicators │  
│ │  
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐  
│ Statistics: │  
│ Maximum Range: 45.2 km │  
│ Coverage Area: 3,250 km² │  
│ Reliable Coverage: 2,800 km² (with 10dB margin) │  
│ │  
│ Signal Strength Distribution: │  
│ █████████░░ Excellent 1,200 km² (37%) │  
│ ████████░░░ Good 1,000 km² (31%) │  
│ █████░░░░░░ Marginal 600 km² (18%) │  
│ ███░░░░░░░░ Poor 450 km² (14%) │  
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐  
│ Checkpoint Analysis: │  
├────────┬──────────┬────────┬────────┬───────┬──────────────┤  
│ CP │ Distance │ Signal │ Margin │ LOS │ Status │  
├────────┼──────────┼────────┼────────┼───────┼──────────────┤  
│ CP1 │ 8.5 km │ -95 dBm│ 23 dB │ Yes │ ✓ Excellent │  
│ CP1A │ 12.3 km │ -102dBm│ 16 dB │ Yes │ ✓ Good │  
│ CP2 │ 18.2 km │ -108dBm│ 10 dB │ Partial│ ⚠ Marginal │  
│ CP3 │ 24.1 km │ -115dBm│ 3 dB │ No │ ⚠ Poor │  
│ CP4 │ 35.6 km │ -120dBm│ -2 dB │ No │ ✗ Inadequate │  
│ CP5 │ 42.3 km │ -125dBm│ -7 dB │ No │ ✗ No Signal │  
└────────┴──────────┴────────┴────────┴───────┴──────────────┘  
│ │  
│ ⚠ Recommendations: │  
│ • CP4 and CP5 require additional repeater or relay │  
│ • Consider simplex frequency for CP3-CP4 relay │  
│ • CP2 marginal - monitor in field testing │  
│ │  
│ \[Export Report\] \[Point-to-Point Analysis\] \[Save\] │  
└──────────────────────────────────────────────────────────────┘

**3.2.5 Path Profile Analysis (Point-to-Point)**

**Path Profile Tool:**

┌──────────────────────────────────────────────────────────────┐  
│ Point-to-Point Path Profile │  
├──────────────────────────────────────────────────────────────┤  
│ Site A: \[Mt Nebo Repeater ▾\] Site B: \[CP4 - Ironbark ▾\] │  
│ │  
│ Path Parameters: │  
│ Distance: 35.6 km │  
│ Bearing: 285° (WNW) │  
│ Frequency: 147.125 MHz │  
│ Path Loss: 128 dB │  
│ Free Space Loss: 110 dB │  
│ Additional Loss: 18 dB (terrain/diffraction) │  
│ │  
│ ┌────────────────────────────────────────────────────────┐ │  
│ │ ELEVATION PROFILE WITH FRESNEL ZONES │ │  
│ │ 800m ┤ │ │  
│ │ ┤ ^ ^ │ │  
│ │ 600m ┤ /│\\ Mt Nebo Ridge /│\\ │ │  
│ │ ┤ / │ \_**\_**\_**\_**\__****/\_**\___\__/ │ _** │ │  
│ │ 400m ┤ / │ │ \\ │ │  
│ │ ┤/ └─ 1st Fresnel Zone ──────────┘ \\ │ │  
│ │ 200m ┤ Site A Site B │ │  
│ │ └─┬────────┬────────┬────────┬────────┬──────── │ │  
│ │ 0 10km 20km 30km 35.6km │ │  
│ └────────────────────────────────────────────────────────┘ │  
│ │  
│ Analysis: │  
│ ✓ Line of Sight: Partial (60% Fresnel clearance) │  
│ ⚠ Terrain Diffraction: 8 dB additional loss │  
│ ⚠ Vegetation/Clutter: Estimated 10 dB additional loss │  
│ │  
│ Signal Calculation: │  
│ TX Power (ERP): +50 W (47 dBm) │  
│ TX Antenna Gain: +6 dBi │  
│ Path Loss: -128 dB │  
│ RX Antenna Gain: +2.15 dBi │  
│ ───────────────────────────────── │  
│ Received Signal: -72.85 dBm │  
│ Receiver Sensitivity: -118 dBm │  
│ Fade Margin: 45.15 dB ✓ Excellent │  
│ │  
│ Recommendation: │  
│ ✓ Path is viable for reliable communication │  
│ • Consider antenna elevation at CP4 for improvement │  
│ • Monitor performance during foliage seasonal changes │  
│ │  
│ \[Export Profile\] \[Modify Sites\] \[Optimize\] │  
└──────────────────────────────────────────────────────────────┘

**3.2.6 Event Planning Integration**

**Event Coverage Planning:**

┌──────────────────────────────────────────────────────────────┐  
│ Event RF Plan: Brisbane Trail Marathon 2025 │  
├──────────────────────────────────────────────────────────────┤  
│ Import Checkpoints: │  
│ \[Import from Event Template ▾\] \[Brisbane Trail Marathon\] │  
│ \[Import File\] │  
│ │  
│ ✓ Imported 6 checkpoints from event template │  
│ │  
│ RF Network Configuration: │  
│ Base Station: \[Enoggera Reservoir - VK4WIP\] │  
│ Primary Repeater:\[Mt Nebo Repeater - 147.125 MHz\] │  
│ Simplex Fallback:\[147.500 MHz\] │  
│ Cross-band Freqs:\[439.025, 438.975, 439.050 MHz\] │  
│ │  
│ Network Topology: │  
│ ┌────────────────────────────────────────────────────────┐ │  
│ │ │ │  
│ │ Mt Nebo │ │  
│ │ Repeater │ │  
│ │ │ │ │  
│ │ ┌───────┼───────┬───────┬───────┐ │ │  
│ │ │ │ │ │ │ │ │  
│ │ Base CP1 CP1A CP2 CP3 │ │  
│ │ VK4WIP │ │  
│ │ │ │ │  
│ │ ┌───────┴───────┐ │ │  
│ │ │ │ │ │  
│ │ CP4 Relay CP5 │ │  
│ │ (Simplex) │ │  
│ └────────────────────────────────────────────────────────┘ │  
│ │  
│ Coverage Summary: │  
│ ├─ Base Station: \[Analyze Coverage\] │  
│ │ Status: Not analyzed │  
│ │ │  
│ ├─ Mt Nebo Repeater: \[View Analysis\] │  
│ │ ✓ Covers CP1, CP1A, CP2, CP3 │  
│ │ ⚠ CP4, CP5 out of range │  
│ │ │  
│ └─ Recommendation: Add relay at CP3 for CP4-CP5 coverage │  
│ \[Configure Relay Station\] │  
│ │  
│ Checkpoint Status: │  
│ ✓ CP1: Excellent coverage (-95 dBm, 23dB margin) │  
│ ✓ CP1A: Good coverage (-102 dBm, 16dB margin) │  
│ ⚠ CP2: Marginal coverage (-108 dBm, 10dB margin) │  
│ ⚠ CP3: Poor coverage (-115 dBm, 3dB margin) │  
│ ✗ CP4: No coverage - requires relay │  
│ ✗ CP5: No coverage - requires relay │  
│ │  
│ \[Export RF Plan\] \[Generate Report\] \[Save Plan\] │  
└──────────────────────────────────────────────────────────────┘

**4\. Propagation Calculation Engine**

**4.1 ITM/Longley-Rice Implementation**

**Core Propagation Model (adapted from Meshtastic):**

// Simplified ITM calculation structure  
class PropagationCalculator {  
constructor() {  
this.EARTH_RADIUS = 6371; // km  
this.LIGHT_SPEED = 299792458; // m/s  
}

/\*\*

- Calculate path loss using ITM/Longley-Rice model
- @param {Object} params - Calculation parameters
- @returns {Object} - Path loss and signal strength results  
    \*/  
    calculatePathLoss(params) {  
    const {  
    frequency, // MHz  
    distance, // km  
    txHeight, // meters AGL  
    rxHeight, // meters AGL  
    txPower, // watts ERP  
    txGain, // dBi  
    rxGain, // dBi  
    terrain, // elevation profile array  
    climate, // radio climate type  
    polarization, // vertical or horizontal  
    groundConductivity,  
    atmosphericBending,  
    situationFraction, // percent  
    timeFraction // percent  
    } = params;

// 1. Calculate free space loss  
const freeSpaceLoss = this.calculateFreeSpaceLoss(  
frequency,  
distance  
);  
<br/>// 2. Determine terrain parameters  
const terrainParams = this.analyzeTerrainProfile(  
terrain,  
txHeight,  
rxHeight  
);  
<br/>// 3. Calculate diffraction loss  
const diffractionLoss = this.calculateDiffractionLoss(  
frequency,  
distance,  
terrainParams,  
atmosphericBending  
);  
<br/>// 4. Calculate tropospheric scatter  
const troposcatter = this.calculateTroposcatter(  
frequency,  
distance,  
climate,  
terrainParams  
);  
<br/>// 5. Ground reflection effects  
const groundLoss = this.calculateGroundReflection(  
frequency,  
distance,  
groundConductivity,  
polarization,  
terrainParams  
);  
<br/>// 6. Combine losses with statistical variations  
const totalLoss = this.combineLosses(  
freeSpaceLoss,  
diffractionLoss,  
troposcatter,  
groundLoss,  
situationFraction,  
timeFraction  
);  
<br/>// 7. Calculate received signal strength  
const txPowerDbm = 10 \* Math.log10(txPower \* 1000); // watts to dBm  
const receivedSignal = txPowerDbm + txGain + rxGain - totalLoss;  
<br/>return {  
pathLoss: totalLoss,  
freeSpaceLoss,  
diffractionLoss,  
groundLoss,  
troposcatter,  
receivedSignal,  
terrainAnalysis: terrainParams  
};  

}

/\*\*

- Free space path loss (Friis equation)  
    \*/  
    calculateFreeSpaceLoss(frequencyMHz, distanceKm) {  
    const wavelength = this.LIGHT_SPEED / (frequencyMHz \* 1e6);  
    const distanceM = distanceKm \* 1000;

// FSPL (dB) = 20\*log10(4πd/λ)  
const fspl = 20 \* Math.log10((4 \* Math.PI \* distanceM) / wavelength);  
<br/>return fspl;  

}

/\*\*

- Analyze terrain profile for line of sight and Fresnel zones  
    \*/  
    analyzeTerrainProfile(profile, txHeight, rxHeight) {  
    const effectiveTxHeight = profile\[0\] + txHeight;  
    const effectiveRxHeight = profile\[profile.length - 1\] + rxHeight;  
    const distance = profile.length; // simplified

// Check line of sight  
let hasLOS = true;  
let maxObstruction = 0;  
<br/>for (let i = 1; i < profile.length - 1; i++) {  
const fraction = i / (profile.length - 1);  
const requiredClearance = effectiveTxHeight +  
(effectiveRxHeight - effectiveTxHeight) \* fraction;  
<br/>const obstruction = profile\[i\] - requiredClearance;  
if (obstruction > 0) {  
hasLOS = false;  
maxObstruction = Math.max(maxObstruction, obstruction);  
}  
}  
<br/>// Calculate horizon distances  
const horizonDistances = this.calculateHorizons(  
profile,  
effectiveTxHeight,  
effectiveRxHeight  
);  
<br/>return {  
hasLineOfSight: hasLOS,  
maxObstruction,  
effectiveTxHeight,  
effectiveRxHeight,  
horizonDistances,  
terrainIrregularity: this.calculateTerrainIrregularity(profile)  
};  

}

/\*\*

- Calculate knife-edge diffraction loss  
    \*/  
    calculateDiffractionLoss(frequency, distance, terrainParams, kFactor) {  
    if (terrainParams.hasLineOfSight) {  
    return 0; // No diffraction loss with clear LOS  
    }

// Simplified knife-edge diffraction  
const wavelength = this.LIGHT_SPEED / (frequency \* 1e6);  
const h = terrainParams.maxObstruction;  
const d = distance \* 1000; // to meters  
<br/>// Fresnel-Kirchoff diffraction parameter  
const v = h \* Math.sqrt((2 / wavelength) \* (2 / d));  
<br/>// Diffraction loss (dB)  
let loss;  
if (v < -1) {  
loss = 0;  
} else if (v < 0) {  
loss = 6.9 + 20 \* Math.log10(Math.sqrt((v - 0.1)\*\*2 + 1) + v - 0.1);  
} else if (v < 1) {  
loss = 6.9 + 20 \* Math.log10(Math.sqrt((v - 0.1)\*\*2 + 1) + v - 0.1);  
} else {  
loss = 13 + 20 \* Math.log10(v);  
}  
<br/>return Math.max(0, loss);  

}

/\*\*

- Calculate tropospheric scatter component  
    \*/  
    calculateTroposcatter(frequency, distance, climate, terrainParams) {  
    // Simplified troposcatter for VHF/UHF  
    // More significant at longer distances  
    if (distance < 80) {  
    return 0; // Negligible for shorter paths  
    }

// Climate factor (simplified)  
const climateFactors = {  
'continental_temperate': 1.0,  
'maritime_temperate': 0.8,  
'continental_subtropical': 1.2,  
'desert': 1.5  
};  
<br/>const climateFactor = climateFactors\[climate\] || 1.0;  
<br/>// Basic troposcatter formula (simplified)  
const scatterLoss = 30 \* Math.log10(frequency) +  
40 \* Math.log10(distance) +  
20 \* climateFactor - 20;  
<br/>return scatterLoss;  

}

/\*\*

- Ground reflection multipath effects  
    \*/  
    calculateGroundReflection(frequency, distance, conductivity, polarization, terrainParams) {  
    // Reflection coefficient based on ground type  
    const wavelength = this.LIGHT_SPEED / (frequency \* 1e6);

// Simplified ground reflection loss  
// More complex models account for grazing angle and permittivity  
const reflectionLoss = 2 - 4 \* (conductivity / 0.01); // simplified  
<br/>return Math.max(0, reflectionLoss);  

}

/\*\*

- Combine all loss components with statistical factors  
    \*/  
    combineLosses(fspl, diffraction, scatter, ground, situation, time) {  
    // Base median loss  
    let medianLoss = fspl + diffraction + ground;

// Add troposcatter if applicable  
if (scatter > 0) {  
medianLoss = Math.min(medianLoss, scatter);  
}  
<br/>// Statistical variation factors  
// These account for temporal and spatial variability  
const situationVariability = this.getVariabilityFactor(situation, 'situation');  
const timeVariability = this.getVariabilityFactor(time, 'time');  
<br/>// Add variability to get worst-case for specified reliability  
const totalLoss = medianLoss + situationVariability + timeVariability;  
<br/>return totalLoss;  

}

/\*\*

- Statistical variability factors  
    \*/  
    getVariabilityFactor(percent, type) {  
    // Simplified normal distribution inverse  
    // Real implementation uses erf inverse functions  
    const percentile = percent / 100;

if (type === 'situation') {  
// Location variability (typically 5-15 dB)  
return (1 - percentile) \* 10;  
} else {  
// Time variability (typically 3-10 dB)  
return (1 - percentile) \* 8;  
}  

}

/\*\*

- Calculate terrain irregularity parameter  
    \*/  
    calculateTerrainIrregularity(profile) {  
    let sum = 0;  
    const mean = profile.reduce((a, b) => a + b, 0) / profile.length;

for (let i = 0; i < profile.length; i++) {  
sum += Math.abs(profile\[i\] - mean);  
}  
<br/>return sum / profile.length;  

}

/\*\*

- Radio horizon calculations considering earth curvature  
    \*/  
    calculateHorizons(profile, txHeight, rxHeight) {  
    // K-factor for atmospheric refraction (typically 4/3)  
    const kFactor = 4/3;  
    const effectiveRadius = this.EARTH_RADIUS \* kFactor;

// Radio horizon distance for TX  
const txHorizon = Math.sqrt(2 \* effectiveRadius \* txHeight / 1000);  
<br/>// Radio horizon distance for RX  
const rxHorizon = Math.sqrt(2 \* effectiveRadius \* rxHeight / 1000);  
<br/>return {  
transmitter: txHorizon,  
receiver: rxHorizon,  
total: txHorizon + rxHorizon  
};  

}  
}

**4.2 VHF/UHF Specific Adaptations**

**WICEN Frequency Presets:**

const WICEN_FREQUENCY_PRESETS = {  
vhf_2m: {  
repeater_input: \[146.000, 148.000\], // MHz range  
repeater_output: \[146.600, 148.600\],  
simplex: \[146.500, 147.500\], // Common simplex channels  
typical_offset: 0.6, // MHz  
typical_ctcss: \[91.5, 123.0\], // Hz  
band: '2m VHF'  
},  
uhf_70cm: {  
repeater_input: \[433.000, 435.000\],  
repeater_output: \[438.000, 440.000\],  
simplex: \[439.000, 439.200\],  
typical_offset: 5.0,  
typical_ctcss: \[91.5, 123.0\],  
band: '70cm UHF'  
},  
crossband: {  
vhf_to_uhf: {  
vhf: 147.125,  
uhf: 438.975,  
description: 'Typical VHF base to UHF checkpoint'  
}  
}  
};

const WICEN_EQUIPMENT_PRESETS = {  
repeater_high: {  
power: 50, // watts ERP  
antennaGain: 6, // dBi  
antennaHeight: 15, // meters typical  
cableLoss: 2, // dB  
description: 'High-power repeater installation'  
},  
repeater_low: {  
power: 25,  
antennaGain: 4,  
antennaHeight: 10,  
cableLoss: 2,  
description: 'Low-power repeater or relay'  
},  
base_station: {  
power: 50,  
antennaGain: 6,  
antennaHeight: 8,  
cableLoss: 1,  
description: 'Fixed base station'  
},  
mobile_high: {  
power: 50,  
antennaGain: 3,  
antennaHeight: 2,  
cableLoss: 1,  
description: 'Vehicle-mounted radio'  
},  
handheld: {  
power: 5,  
antennaGain: 2.15,  
antennaHeight: 1.5,  
cableLoss: 0,  
receiverSensitivity: -118, // dBm typical FM  
description: 'Portable handheld transceiver'  
}  
};

**4.3 Terrain Data Integration**

**Terrain Tile Management:**

class TerrainManager {  
constructor() {  
this.tileCache = new Map();  
this.TILE_SOURCE = '<https://s3.amazonaws.com/elevation-tiles-prod/terrarium/>';  
this.SRTM_RESOLUTION = 90; // meters  
}

/\*\*

- Fetch elevation data for a geographic region  
    \*/  
    async getElevationProfile(startLat, startLon, endLat, endLon, samples = 100) {  
    const profile = \[\];

for (let i = 0; i <= samples; i++) {  
const fraction = i / samples;  
const lat = startLat + (endLat - startLat) \* fraction;  
const lon = startLon + (endLon - startLon) \* fraction;  
<br/>const elevation = await this.getElevationAt(lat, lon);  
profile.push(elevation);  
}  
<br/>return profile;  

}

/\*\*

- Get elevation at specific coordinates  
    \*/  
    async getElevationAt(lat, lon) {  
    const tile = this.getTileCoordinates(lat, lon);  
    const tileData = await this.fetchTile(tile.z, tile.x, tile.y);

// Extract elevation from tile pixel  
const pixelX = Math.floor((tile.fracX) \* 256);  
const pixelY = Math.floor((tile.fracY) \* 256);  
<br/>const elevation = this.decodeTerrarium(tileData, pixelX, pixelY);  
return elevation;  

}

/\*\*

- Convert lat/lon to tile coordinates  
    \*/  
    getTileCoordinates(lat, lon, zoom = 10) {  
    const latRad = lat \* Math.PI / 180;  
    const n = Math.pow(2, zoom);

const xTile = (lon + 180) / 360 \* n;  
const yTile = (1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 \* n;  
<br/>return {  
z: zoom,  
x: Math.floor(xTile),  
y: Math.floor(yTile),  
fracX: xTile - Math.floor(xTile),  
fracY: yTile - Math.floor(yTile)  
};  

}

/\*\*

- Fetch and cache terrain tile  
    \*/  
    async fetchTile(z, x, y) {  
    const key = \${z}/\${x}/\${y};

if (this.tileCache.has(key)) {  
return this.tileCache.get(key);  
}  
<br/>const url = \`\${this.TILE_SOURCE}\${z}/\${x}/\${y}.png\`;  
const response = await fetch(url);  
const blob = await response.blob();  
const imageData = await this.loadImageData(blob);  
<br/>this.tileCache.set(key, imageData);  
return imageData;  

}

/\*\*

- Decode Terrarium elevation encoding  
    \*/  
    decodeTerrarium(imageData, x, y) {  
    const idx = (y \* 256 + x) \* 4;  
    const r = imageData.data\[idx\];  
    const g = imageData.data\[idx + 1\];  
    const b = imageData.data\[idx + 2\];

// Terrarium encoding: elevation = (R \* 256 + G + B / 256) - 32768  
const elevation = (r \* 256 + g + b / 256) - 32768;  
return elevation;  

}

async loadImageData(blob) {  
// Convert blob to ImageData using Canvas API  
const img = await createImageBitmap(blob);  
const canvas = new OffscreenCanvas(256, 256);  
const ctx = canvas.getContext('2d');  
ctx.drawImage(img, 0, 0);  
return ctx.getImageData(0, 0, 256, 256);  
}  
}

**5\. Coverage Map Generation**

**5.1 Heatmap Generation Algorithm**

class CoverageMapGenerator {  
constructor(propagationCalculator, terrainManager) {  
this.calc = propagationCalculator;  
this.terrain = terrainManager;  
}

/\*\*

- Generate coverage map for a transmitter site  
    \*/  
    async generateCoverageMap(site, params) {  
    const {  
    centerLat,  
    centerLon,  
    maxRange, // km  
    resolution, // meters per pixel  
    rxHeight,  
    rxGain,  
    rxSensitivity  
    } = params;

// Calculate grid dimensions  
const pixelsPerKm = 1000 / resolution;  
const gridSize = Math.ceil(maxRange \* 2 \* pixelsPerKm);  
<br/>// Initialize results grid  
const signalStrengthGrid = new Float32Array(gridSize \* gridSize);  
signalStrengthGrid.fill(-999); // Default to no signal  
<br/>// Calculate coverage in radial pattern  
const numRadials = 360; // One degree resolution  
const radialStep = 360 / numRadials;  
<br/>for (let bearing = 0; bearing < 360; bearing += radialStep) {  
await this.calculateRadial(  
site,  
centerLat,  
centerLon,  
bearing,  
maxRange,  
resolution,  
rxHeight,  
rxGain,  
rxSensitivity,  
signalStrengthGrid,  
gridSize  
);  
}  
<br/>// Convert to visual heatmap  
const heatmapImage = this.generateHeatmapImage(  
signalStrengthGrid,  
gridSize,  
rxSensitivity  
);  
<br/>// Calculate statistics  
const statistics = this.calculateStatistics(  
signalStrengthGrid,  
resolution,  
rxSensitivity  
);  
<br/>return {  
image: heatmapImage,  
grid: signalStrengthGrid,  
gridSize,  
resolution,  
statistics  
};  

}

/\*\*

- Calculate signal strength along a radial  
    \*/  
    async calculateRadial(site, centerLat, centerLon, bearing, maxRange,  
    resolution, rxHeight, rxGain, rxSensitivity,  
    grid, gridSize) {  
    const steps = Math.floor(maxRange \* 1000 / resolution);

for (let step = 1; step <= steps; step++) {  
const distance = step \* resolution / 1000; // km  
<br/>// Calculate lat/lon at this distance and bearing  
const coords = this.calculateDestination(  
centerLat,  
centerLon,  
distance,  
bearing  
);  
<br/>// Get terrain profile from site to this point  
const terrainProfile = await this.terrain.getElevationProfile(  
site.location.lat,  
site.location.lon,  
coords.lat,  
coords.lon,  
Math.min(100, Math.ceil(distance \* 10)) // Adaptive sampling  
);  
<br/>// Calculate signal strength  
const result = this.calc.calculatePathLoss({  
frequency: site.equipment.frequency,  
distance: distance,  
txHeight: site.equipment.antennaHeight,  
rxHeight: rxHeight,  
txPower: site.equipment.power,  
txGain: site.equipment.antennaGain,  
rxGain: rxGain,  
terrain: terrainProfile,  
climate: 'continental_temperate',  
polarization: 'vertical',  
groundConductivity: 0.005,  
atmosphericBending: 301.0,  
situationFraction: 90,  
timeFraction: 90  
});  
<br/>// Map to grid position  
const gridX = Math.floor(gridSize / 2 + step \* Math.sin(bearing \* Math.PI / 180));  
const gridY = Math.floor(gridSize / 2 - step \* Math.cos(bearing \* Math.PI / 180));  
<br/>if (gridX >= 0 && gridX &lt; gridSize && gridY &gt;= 0 && gridY < gridSize) {  
const idx = gridY \* gridSize + gridX;  
grid\[idx\] = result.receivedSignal;  
}  
}  

}

/\*\*

- Generate visual heatmap from signal strength grid  
    \*/  
    generateHeatmapImage(grid, gridSize, sensitivity) {  
    const canvas = new OffscreenCanvas(gridSize, gridSize);  
    const ctx = canvas.getContext('2d');  
    const imageData = ctx.createImageData(gridSize, gridSize);

for (let i = 0; i < grid.length; i++) {  
const signal = grid\[i\];  
const rgba = this.signalToColor(signal, sensitivity);  
<br/>imageData.data\[i \* 4\] = rgba.r;  
imageData.data\[i \* 4 + 1\] = rgba.g;  
imageData.data\[i \* 4 + 2\] = rgba.b;  
imageData.data\[i \* 4 + 3\] = rgba.a;  
}  
<br/>ctx.putImageData(imageData, 0, 0);  
return canvas.convertToBlob();  

}

/\*\*

- Map signal strength to color (heatmap)  
    \*/  
    signalToColor(signalDbm, sensitivityDbm) {  
    if (signalDbm < -998) {  
    // No coverage data  
    return { r: 0, g: 0, b: 0, a: 0 };  
    }

// Define signal quality ranges  
const excellent = -90; // dBm  
const good = -105;  
const marginal = -118;  
<br/>let r, g, b, a = 200; // Semi-transparent  
<br/>if (signalDbm >= excellent) {  
// Excellent: Green  
r = 50;  
g = 200;  
b = 50;  
} else if (signalDbm >= good) {  
// Good: Yellow-green gradient  
const fraction = (signalDbm - good) / (excellent - good);  
r = Math.floor(200 \* (1 - fraction));  
g = 200;  
b = 50;  
} else if (signalDbm >= marginal) {  
// Marginal: Orange gradient  
const fraction = (signalDbm - marginal) / (good - marginal);  
r = 255;  
g = Math.floor(165 + 35 \* fraction);  
b = 50;  
} else if (signalDbm >= sensitivityDbm) {  
// Poor: Red  
r = 255;  
g = 50;  
b = 50;  
} else {  
// No signal: Dark red  
r = 150;  
g = 0;  
b = 0;  
a = 150;  
}  
<br/>return { r, g, b, a };  

}

/\*\*

- Calculate coverage statistics  
    \*/  
    calculateStatistics(grid, resolution, sensitivity) {  
    let totalCoverage = 0;  
    let reliableCoverage = 0;  
    let excellentCount = 0;  
    let goodCount = 0;  
    let marginalCount = 0;  
    let poorCount = 0;  
    let maxSignal = -999;  
    let maxRange = 0;

const pixelArea = (resolution / 1000) \*\* 2; // km²  
<br/>for (let signal of grid) {  
if (signal > -998) {  
totalCoverage += pixelArea;  
<br/>if (signal >= -90) {  
excellentCount++;  
reliableCoverage += pixelArea;  
} else if (signal >= -105) {  
goodCount++;  
reliableCoverage += pixelArea;  
} else if (signal >= -118) {  
marginalCount++;  
} else if (signal >= sensitivity) {  
poorCount++;  
}  
<br/>maxSignal = Math.max(maxSignal, signal);  
}  
}  
<br/>return {  
maxRange,  
coverageArea: totalCoverage,  
reliableCoverageArea: reliableCoverage,  
signalStrengthBreakdown: {  
excellent: excellentCount \* pixelArea,  
good: goodCount \* pixelArea,  
marginal: marginalCount \* pixelArea,  
poor: poorCount \* pixelArea  
}  
};  

}

/\*\*

- Calculate destination coordinates given bearing and distance  
    \*/  
    calculateDestination(lat, lon, distance, bearing) {  
    const R = 6371; // Earth radius in km  
    const latRad = lat \* Math.PI / 180;  
    const lonRad = lon \* Math.PI / 180;  
    const bearingRad = bearing \* Math.PI / 180;

const newLatRad = Math.asin(  
Math.sin(latRad) \* Math.cos(distance / R) +  
Math.cos(latRad) \* Math.sin(distance / R) \* Math.cos(bearingRad)  
);  
<br/>const newLonRad = lonRad + Math.atan2(  
Math.sin(bearingRad) \* Math.sin(distance / R) \* Math.cos(latRad),  
Math.cos(distance / R) - Math.sin(latRad) \* Math.sin(newLatRad)  
);  
<br/>return {  
lat: newLatRad \* 180 / Math.PI,  
lon: newLonRad \* 180 / Math.PI  
};  

}  
}

**6\. Export and Reporting**

**6.1 RF Site Plan Report (PDF)**

**Report Structure:**

| **Section** | **Content** |
| --- | --- |
| Cover Page | Event name, date, RF plan version, prepared by |
| Executive Summary | Network overview, coverage summary, key recommendations |
| Site Inventory | Table of all sites (repeaters, base, checkpoints) with coordinates |
| Frequency Plan | Channel allocations, CTCSS codes, simplex fallbacks |
| Coverage Maps | Heatmap images for each transmitter site |
| Checkpoint Analysis | Signal strength table for all checkpoints |
| Path Profiles | Elevation profiles for critical links |
| Recommendations | Site optimization suggestions, relay requirements |
| Technical Appendix | Calculation parameters, assumptions, limitations |

**6.2 GeoJSON Export**

**Export Format for GIS Integration:**

{  
"type": "FeatureCollection",  
"name": "Brisbane Trail Marathon RF Plan",  
"features": \[  
{  
"type": "Feature",  
"geometry": {  
"type": "Point",  
"coordinates": \[152.7500, -27.4000\]  
},  
"properties": {  
"name": "Mt Nebo Repeater",  
"type": "repeater",  
"frequency": 147.125,  
"power": 50,  
"elevation": 645,  
"antennaHeight": 15,  
"maxRange": 45.2,  
"coverageArea": 3250  
}  
},  
{  
"type": "Feature",  
"geometry": {  
"type": "Polygon",  
"coordinates": \[\[  
\[152.70, -27.45\],  
\[152.80, -27.45\],  
\[152.80, -27.35\],  
\[152.70, -27.35\],  
\[152.70, -27.45\]  
\]\]  
},  
"properties": {  
"type": "coverage_excellent",  
"signalStrength": ">= -90 dBm",  
"transmitter": "Mt Nebo Repeater"  
}  
}  
\]  
}

**7\. Implementation Phases**

**Phase 1: Core Mapping Infrastructure (Weeks 1-2)**

- Interactive map with topographic layers
- Site marker placement and editing
- Basic terrain data integration
- GPS coordinate handling

**Phase 2: Propagation Engine (Weeks 3-4)**

- ITM/Longley-Rice algorithm implementation
- Terrain profile extraction
- Free space and diffraction calculations
- Testing against known baselines

**Phase 3: Coverage Analysis (Weeks 5-6)**

- Radial coverage calculation
- Heatmap generation
- Point-to-point path profiles
- Statistics and reporting

**Phase 4: Event Integration (Week 7)**

- Import checkpoints from Event Management System
- Network topology planning
- Checkpoint signal analysis
- Relay recommendations

**Phase 5: Polish and Optimization (Week 8)**

- Web Worker threading for calculations
- Terrain tile caching
- PDF report generation
- Mobile responsive design

**8\. Technical Considerations**

**8.1 Performance Optimization**

**Calculation Speed:**

- Use Web Workers for background propagation calculations
- Cache terrain tiles aggressively (IndexedDB)
- Adaptive resolution (higher near transmitter, lower at distance)
- Progressive rendering (show results as they calculate)

**Memory Management:**

- Limit coverage map grid size (max 2000x2000 pixels)
- Stream terrain data rather than loading entire regions
- Clear old analysis results when storage approaches limits

**8.2 Accuracy Limitations**

**Model Constraints:**

- ITM designed for 20 MHz - 20 GHz (well within VHF/UHF range)
- SRTM data 90m resolution (may miss small terrain features)
- Does not account for buildings, vegetation in detail
- Statistical model (actual results will vary ±10-15 dB)

**Recommended Use:**

- Planning tool for site selection
- Identify potential coverage gaps
- Compare alternative site locations
- Field validation essential for final deployment

**8.3 Queensland-Specific Adjustments**

**Local Terrain Characteristics:**

- Hilly terrain in Brisbane ranges
- Dense eucalyptus forest coverage (add 5-10 dB clutter loss)
- Tropical/subtropical climate considerations
- Seasonal vegetation changes (wet vs dry season)

**WICEN Operating Environment:**

- Events in bushland with heavy tree cover
- Checkpoint mobility (operators may move within area)
- Temporary installations (portable antennas at lower heights)
- Vehicle-mounted equipment for base and relay stations

**9\. User Workflow Examples**

**9.1 Planning a New Event**

- Import checkpoint coordinates from Event Template
- Add existing repeater sites from library
- Position base station on map
- Run coverage analysis for primary repeater
- Review checkpoint signal strengths
- Identify coverage gaps
- Add relay station if needed
- Run analysis for relay station
- Verify all checkpoints meet minimum signal requirements
- Generate RF plan report
- Export to PDF and share with team

**9.2 Evaluating Alternative Repeater Locations**

- Create multiple site variants (Site A, B, C)
- Run coverage analysis for each variant
- Compare coverage maps side-by-side
- Analyze checkpoint coverage for each option
- Consider access, power, antenna installation
- Select optimal site based on coverage and logistics
- Document decision rationale in site notes

**9.3 Troubleshooting Coverage Issues**

- Import actual field test results (GPS + signal strength)
- Compare with predicted coverage map
- Identify discrepancies
- Run point-to-point profile for problem links
- Check for terrain obstructions
- Adjust clutter height or conductivity parameters
- Re-run analysis with adjusted parameters
- Generate recommendations for improvement

**10\. Future Enhancements**

**Phase 2 Features**

**Advanced Propagation Models:**

- Urban canyon effects (for city events)
- Vegetation attenuation models
- Weather effects (rain fade, temperature inversion)
- Multi-path interference prediction

**Network Optimization:**

- Automatic relay placement suggestions
- Genetic algorithm for optimal site selection
- Frequency coordination across multiple sites
- Interference analysis between sites

**Field Integration:**

- Mobile app for field signal strength surveys
- GPS tracking of actual coverage
- Real-time map updates during event
- Post-event coverage validation reports

**3D Visualization:**

- Three.js terrain rendering with coverage overlay
- Fly-through animations of coverage zones
- VR mode for site inspection

**11\. Integration Architecture**

┌─────────────────────────────────────────────────────────┐  
│ WICEN RF Site Planner │  
├─────────────────────────────────────────────────────────┤  
│ │  
│ ┌──────────────┐ ┌──────────────┐ │  
│ │ Interactive │◄───────►│ Propagation │ │  
│ │ Map Engine │ │ Calculator │ │  
│ │ (Leaflet) │ │ (ITM/LR) │ │  
│ └──────┬───────┘ └──────┬────────┘ │  
│ │ │ │  
│ │ │ │  
│ ┌──────▼───────┐ ┌──────▼────────┐ │  
│ │ Terrain │ │ Coverage │ │  
│ │ Manager │◄────────┤ Generator │ │  
│ │ (SRTM) │ │ (Heatmap) │ │  
│ └──────────────┘ └───────────────┘ │  
│ │  
├─────────────────────────────────────────────────────────┤  
│ Data Layer │  
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ │  
│ │ Sites DB │ │ Analysis DB │ │ Event Data │ │  
│ │ (IndexedDB) │ │ (IndexedDB) │ │ (Import) │ │  
│ └──────────────┘ └──────────────┘ └──────────────┘ │  
└─────────────────────────────────────────────────────────┘  
│  
▼  
┌──────────────────────────────────────┐  
│ WICEN Event Management System │  
│ - Import checkpoint coordinates │  
│ - Export RF plan to event docs │  
│ - Share frequency assignments │  
└──────────────────────────────────────┘

**12\. Conclusion**

The WICEN RF Site Planning and Coverage Analysis Tool extends the Event Operator Management System with professional-grade radio propagation modeling capabilities. By integrating proven ITM/Longley-Rice algorithms with WICEN's specific VHF/UHF frequencies and operational requirements, this tool enables:

**Strategic Planning:**

- Optimal repeater and relay site selection
- Data-driven checkpoint placement validation
- Proactive identification of coverage gaps
- Alternative site comparison and analysis

**Operational Confidence:**

- Predictable communication reliability
- Documented fade margins for all critical links
- Clear understanding of network topology
- Professional RF engineering documentation

**Resource Efficiency:**

- Reduce field testing time and costs
- Minimize deployment of unnecessary relay equipment
- Optimize use of available repeater infrastructure
- Focus resources on validated coverage solutions

**Safety Enhancement:**

- Ensure reliable communications for all checkpoints
- Identify backup communication paths
- Document simplex fallback frequencies
- Support emergency response planning

The tool complements the Event Management System's offline-first, privacy-focused architecture while adding specialized capabilities for radio network planning. Together, these applications provide WICEN coordinators with comprehensive tools for managing both volunteer logistics and communications infrastructure across Southeast Queensland trail running events.