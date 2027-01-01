export const phone='+91 74163 07738', email='ramesh.s@sriark.com', wa='https://wa.me/917416307738';
export const services=[
 ['Electrical & ELV','HT/LT substations and switchyards up to 66 kV AIS/GIS.',['11 / 33 / 66 kV substation design','SLDs, load flow & relay coordination','Earthing & lightning protection (IS 3043 / IEEE 80)','CCTV, access, fire alarm, PA, data & BMS','Power transformers, SF6/VCB switchgear, C&R panels & busducts','PCC / MCC / APFC panels, DG sets, HSD yard, UPS & solar PV sync','Short-circuit calculations; concealed & surface wiring, cable trays','DIALux indoor & high-mast lighting; direct-stroke lightning protection','IP CCTV, structured cabling (Cat-6A / OFC)']],
 ['HVAC & Ventilation','Comfort and process cooling, sized to the load.',['Cooling & heating load estimation','Chilled water, VRF/VRV, AHU/FCU','Basement jet-fan & stairwell pressurisation','Kitchen & industrial exhaust','Ductable, cassette & precision cooling','Lift-lobby pressurisation; canteen exhaust; dust & fume extraction']],
 ['PHE & Fire Protection','Water in, waste out, fire contained.',['Water supply, drainage & rainwater harvesting','WTP / STP / ETP coordination','Hydrant, sprinkler & gas suppression','Fire pump houses (NBC 2016 Part 4)','Domestic & flushing water, hydro-pneumatic pumping','Stormwater drainage; wet & dry sprinklers','Electric, diesel & jockey pumps; FM Global / NFPA compliance']],
 ['Revit BIM Modelling','Coordinated models from LOD 100 to 500.',['Revit MEP modelling (LOD 100–500)','Navisworks clash detection','Quantity take-off & Scan-to-BIM','GFC shop drawings & as-built models','Electrical, HVAC, plumbing & fire networks for facility management','Hard-clash & clearance resolution across architecture, structure & MEP','Pipe, duct, tray & equipment schedules; point-cloud brownfield retrofits']],
 ['BOQ & Approvals','Costs you can defend, approvals you can track.',['BOQ & cost estimation','Measurement book & bill certification','CEIG & State DISCOM approvals','Fire & Rescue Services NOC']],
 ['Energy & Water Audit','Investment-grade audits that cut utility bills.',['Harmonic analysis & power factor improvement','Facility inspection & load profiling','Energy & water saving measures','ROI, payback & O&M savings','BEE, IEEE 519 (THD-V / THD-I) & IGBC / GRIHA / LEED benchmarks','APFC, detuned reactor & active filter sizing; kVAh billing','Utility bill analysis, thermography; HVAC, compressed air, pump & lighting audits','VFD, IE3/IE4 motors, LED, solar PV, chiller, low-flow & STP recycling','CAPEX, simple payback & IRR']],
 ['PMC & Turnkey Support','Schedule, budget and quality safeguarded from tender to handover.',['Tendering, bid evaluation & award','Site supervision & progress monitoring','Cost control & variation analysis','Handover & on-site training','Client, architect, consultant & contractor coordination','Tender packages, specifications, BOQs, pre-qualification & vendor audits','Negotiation support & LOA recommendations','GFC & method statement checks; master schedule & critical path','Change orders & rate analysis; MB, RA & final bill certification','Pre-commissioning witness, as-built & O&M manual verification']],
] as const;

// SAMPLE projects – replace with real ones when available
export const projects:[string,string,string][]=[
 ['Grain Silo Complex','Agri-Logistics','Integrated power, ELV and life-safety for high-throughput storage and handling.'],
 ['Bulk Handling Terminal','Agri-Logistics','Coordinated MEP for continuous material movement and operational reliability.'],
 ['Cold Storage Hub','Agri-Logistics','Process cooling, power distribution and fire systems for temperature-critical facilities.'],
 ['PEB Warehouse Park','Industrial','Full MEP package for multi-bay PEB warehouses and utility corridors.'],
 ['Process Plant Utilities','Industrial','Electrical, HVAC and piping utilities designed around continuous production.'],
 ['Manufacturing Campus','Industrial','Substation design, distribution and building services for a multi-building campus.'],
 ['Gated Township','Residential','Electrical, HVAC, PHE and fire systems for a large residential community.'],
 ['High-rise Housing','Residential','Vertical distribution, pressurisation, fire and life-safety coordination.'],
 ['Villa Cluster','Residential','Distributed services with efficient central plant and metering strategy.'],
 ['IT Park Tower','Commercial','High-density power, precision cooling, BMS and structured cabling.'],
 ['Business Centre','Commercial','Flexible office MEP with strong fire, ELV and energy performance.'],
 ['Retail & Office Mixed-Use','Commercial','Coordinated services across retail podium and office floors.'],
];

export const codes=['NBC 2016','CEA Regulations 2023','IS','IEC','IEEE','ASHRAE','ISHRAE','NFPA','FM Global','IGBC / GRIHA / LEED'];
export const sectors:[string,string,string,number][]=[
 ['Agri-Logistics','Electrical · ELV · BIM','Integrated power, life-safety and building services for storage and high-throughput facilities.',5],
 ['Industrial','MEP · BOQ','Coordinated services designed around operations, equipment and site delivery.',7],
 ['Residential','Electrical · HVAC · PHE','Building systems for communities, reliable distribution and long-term use.',6],
 ['Commercial','MEP · Revit BIM · Fire','Integrated MEP and BIM coordination for offices and IT parks.',4]
];
