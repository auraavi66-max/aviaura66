// Stable internal order. Use codes to look up displayed module numbers.
const modules=['Mathematics','Electrical fundamentals','Human factors'],codes=['M1','M3','M9'],bank=[
['Order of operations','18 − 2 × 5 = ?','8','80','16','Multiply first, then subtract 10 from 18.'],
['Fractions','½ + ⅓ = ?','5/6','2/5','1/6','Use sixths. 3/6 + 2/6 = 5/6.'],
['Percentages','A value of 80 rises by 15%. What is the new value?','92','95','88','Find the increase first. 80 × 0.15 = 12. Add 12 to 80.'],
['Ratios','Split 45 in the ratio 2 to 3. What is the smaller share?','18','15','27','Five equal parts make 45. Two parts make 2 × 9 = 18.'],
['Binary','Convert binary 1011 to decimal.','11','13','9','Place values from right to left are 1, 2, 4 and 8. Add 8 + 2 + 1.'],
['Algebra','If 3x + 4 = 19, what is x?','5','7','6','Subtract 4 from both sides and divide 15 by 3.'],
['Ohm’s law','A 6 Ω resistor has 24 V across it. What current flows?','4 A','144 A','0.25 A','Current equals voltage divided by resistance. I = 24/6 = 4 A.'],
['Power','A DC load draws 3 A at 12 V. Find its power.','36 W','4 W','15 W','For DC, P = VI. Multiply 12 by 3.'],
['Series','What is the equivalent resistance of 3 Ω and 7 Ω in series?','10 Ω','2.1 Ω','21 Ω','Series resistances add directly.'],
['Parallel','Two 8 Ω resistors are connected in parallel. Find the equivalent resistance.','4 Ω','16 Ω','8 Ω','Two identical parallel resistors give half the resistance of one.'],
['Units','Convert 75 mA to amperes.','0.075 A','0.75 A','7.5 A','Milli means one thousandth. Divide by 1,000.'],
['Energy','A constant 20 W load operates for 3 hours. How much energy does it use?','60 Wh','60 W','6.67 Wh','Energy in watt-hours equals power in watts times time in hours.'],
['Slips','A person intends to select A but accidentally taps B. Which error is this?','Slip','Lapse','Violation','A slip occurs when the action differs from the intention.'],
['Lapses','Someone forgets a planned step. Which error best fits?','Lapse','Slip','Deliberate violation','A lapse involves a failure of memory.'],
['Confirmation bias','Which behaviour shows confirmation bias?','Ignoring evidence against an initial idea','Seeking conflicting evidence','Testing competing explanations','Confirmation bias favours evidence that supports an existing belief.'],
['Communication','What closes a communication loop after a message is repeated back?','The sender confirms or corrects it','The receiver changes topic','The sender assumes it was understood','The original sender checks the repeat-back for accuracy.'],
['SHELL model','Which SHELL interface describes interaction between two colleagues?','Liveware–Liveware','Liveware–Hardware','Liveware–Software','Liveware represents people. Communication between people belongs to L–L.'],
['Situation awareness','Which skill involves anticipating what a changing situation may become?','Projection','Perception alone','Rote recall','Projection uses the current picture to anticipate a future state.']
];
for(const [code,name,rows] of [
  [
    "M2",
    "Physics",
    [
      [
        "Force",
        "What net force accelerates 4 kg at 3 m/s²?",
        "12 N",
        "7 N",
        "0.75 N",
        "Multiply mass by acceleration."
      ],
      [
        "Pressure",
        "20 N acts uniformly on 4 m². Find the pressure.",
        "5 Pa",
        "80 Pa",
        "16 Pa",
        "Pressure equals normal force divided by area."
      ],
      [
        "Density",
        "A 6 kg object occupies 2 m³. Find its density.",
        "3 kg/m³",
        "12 kg/m³",
        "8 kg/m³",
        "Divide mass by volume."
      ],
      [
        "Motion",
        "How far does an object travel at 8 m/s for 5 seconds?",
        "40 m",
        "13 m",
        "1.6 m",
        "Multiply constant speed by time."
      ],
      [
        "Energy",
        "At constant mass, doubling speed changes kinetic energy by what factor?",
        "4",
        "2",
        "8",
        "Kinetic energy depends on speed squared."
      ],
      [
        "Heat",
        "How does heat cross a vacuum?",
        "Radiation",
        "Conduction",
        "Convection",
        "Electromagnetic waves require no material medium."
      ]
    ]
  ],
  [
    "M4",
    "Electronics fundamentals",
    [
      [
        "Diodes",
        "Which component normally conducts in one direction?",
        "Rectifier diode",
        "Resistor",
        "Inductor",
        "A diode conducts under forward bias and normally blocks reverse current."
      ],
      [
        "Light",
        "What does an LED emit when operating normally?",
        "Light",
        "Sound waves",
        "Mechanical torque",
        "Electron and hole recombination releases photons."
      ],
      [
        "Transistors",
        "Which terminal belongs to a bipolar transistor?",
        "Collector",
        "Drain",
        "Gate",
        "A BJT has a base, emitter and collector."
      ],
      [
        "Rectification",
        "What does a basic bridge rectifier produce from AC?",
        "Pulsating DC",
        "Pure sine AC",
        "Constant DC without ripple",
        "Both input half cycles give the same output polarity."
      ],
      [
        "Gain",
        "An amplifier raises 0.2 V to 2 V. Find its voltage gain.",
        "10",
        "0.1",
        "1.8",
        "Divide output voltage by input voltage."
      ],
      [
        "Sensors",
        "What happens to an NTC thermistor as temperature rises?",
        "Resistance falls",
        "Resistance rises",
        "Resistance remains fixed",
        "NTC means negative temperature coefficient."
      ]
    ]
  ],
  [
    "M5",
    "Digital techniques & electronic instruments",
    [
      [
        "Logic",
        "An AND gate receives 1 and 0. What is its output?",
        "0",
        "1",
        "Undefined",
        "All inputs must be high for a high output."
      ],
      [
        "Inversion",
        "Which gate reverses a single binary input?",
        "NOT",
        "OR",
        "AND",
        "An inverter exchanges the two logic states."
      ],
      [
        "Memory",
        "Which memory normally loses data when power is removed?",
        "SRAM",
        "Flash",
        "EEPROM",
        "Static RAM is volatile."
      ],
      [
        "Conversion",
        "Which device turns an analogue voltage into a digital code?",
        "ADC",
        "DAC",
        "Amplifier",
        "An analogue-to-digital converter samples and quantises the signal."
      ],
      [
        "Hexadecimal",
        "What decimal value does hexadecimal F represent?",
        "15",
        "16",
        "14",
        "Hexadecimal digits run from 0 to 9 and A to F."
      ],
      [
        "Displays",
        "What does PFD stand for in a flight deck?",
        "Primary flight display",
        "Power frequency detector",
        "Pressure flow display",
        "The PFD presents primary flight information such as attitude and airspeed."
      ]
    ]
  ],
  [
    "M6",
    "Materials & hardware",
    [
      [
        "Properties",
        "Which property describes the ability to be drawn into wire?",
        "Ductility",
        "Hardness",
        "Brittleness",
        "Ductile materials deform plastically in tension before breaking."
      ],
      [
        "Corrosion",
        "Which corrosion involves dissimilar metals electrically connected in an electrolyte?",
        "Galvanic",
        "Exfoliation",
        "Fretting",
        "The electrochemical potential difference drives anodic attack."
      ],
      [
        "Fatigue",
        "Which loading pattern is associated with fatigue?",
        "Repeated cycles",
        "A single static overload",
        "Absence of stress",
        "Repeated stress can initiate and grow cracks."
      ],
      [
        "Composites",
        "What binds fibres in a polymer composite?",
        "Resin matrix",
        "Air gaps",
        "Surface paint",
        "The matrix supports fibres and transfers load between them."
      ],
      [
        "Threads",
        "What is thread pitch?",
        "Axial spacing of adjacent thread crests",
        "Total bolt length",
        "Head diameter",
        "Pitch measures the distance between corresponding points on neighbouring threads."
      ],
      [
        "Bearings",
        "Which bearing is primarily designed for axial loads?",
        "Thrust bearing",
        "Radial needle bearing",
        "Plain radial journal bearing",
        "Thrust acts parallel to the shaft axis."
      ]
    ]
  ],
  [
    "M7",
    "Maintenance practices",
    [
      [
        "Drawings",
        "A scale of 1 to 5 shows 20 mm. What is the actual length?",
        "100 mm",
        "4 mm",
        "25 mm",
        "Each drawing unit represents five actual units."
      ],
      [
        "Tolerance",
        "What is the upper limit of 12.00 ± 0.05 mm?",
        "12.05 mm",
        "11.95 mm",
        "12.50 mm",
        "Add the positive tolerance to the nominal dimension."
      ],
      [
        "Metrology",
        "Which instrument measures a narrow clearance using thin leaves?",
        "Feeler gauge",
        "Protractor",
        "Steel rule",
        "Each leaf has a known thickness."
      ],
      [
        "Documents",
        "Which publication typically identifies parts by illustrated assemblies?",
        "IPC",
        "Flight manual",
        "Weather report",
        "An illustrated parts catalogue links drawings to part numbers."
      ],
      [
        "Calibration",
        "Why compare a measuring instrument with a reference standard?",
        "Determine measurement error",
        "Increase its range",
        "Change the units",
        "Calibration establishes how readings relate to known values."
      ],
      [
        "Inspection",
        "Which method uses sound waves to examine internal features?",
        "Ultrasonic testing",
        "Visual inspection",
        "Liquid penetrant testing",
        "Internal interfaces can reflect high-frequency sound."
      ]
    ]
  ],
  [
    "M8",
    "Basic aerodynamics",
    [
      [
        "Lift",
        "Lift acts in which direction relative to the free stream?",
        "Perpendicular",
        "Parallel",
        "Always vertically up",
        "Aerodynamic forces are resolved relative to airflow."
      ],
      [
        "Drag",
        "Which drag component is associated with producing lift on a finite wing?",
        "Induced drag",
        "Skin friction alone",
        "Wave drag alone",
        "Trailing vortices and downwash accompany lift."
      ],
      [
        "Incidence",
        "Which lines define the geometric angle of attack?",
        "Chord and relative airflow",
        "Chord and fuselage datum",
        "Horizon and fuselage datum",
        "Angle of attack changes with the direction of incoming air."
      ],
      [
        "Pressure",
        "At fixed density, doubling airspeed changes dynamic pressure by what factor?",
        "4",
        "2",
        "1",
        "Dynamic pressure is half the density times speed squared."
      ],
      [
        "Axes",
        "Roll occurs about which axis?",
        "Longitudinal",
        "Lateral",
        "Vertical",
        "The longitudinal axis runs from nose to tail."
      ],
      [
        "Flow",
        "Which flow has smooth layers with little mixing?",
        "Laminar",
        "Turbulent",
        "Fully separated turbulent",
        "Laminar flow has orderly particle paths."
      ]
    ]
  ],
  [
    "M10",
    "Aviation legislation",
    [
      [
        "Licensing",
        "Which EASA Part covers aircraft maintenance licences?",
        "Part-66",
        "Part-147",
        "Part-145",
        "Part-66 sets personnel licensing requirements."
      ],
      [
        "Training",
        "Which Part covers approved maintenance training organisations?",
        "Part-147",
        "Part-66",
        "Part-21",
        "Part-147 addresses maintenance training organisation approval."
      ],
      [
        "Organisations",
        "Which Part covers approved maintenance organisations for large commercial air transport aeroplanes in the EU framework?",
        "Part-145",
        "Part-147",
        "Part-FCL",
        "Part-145 sets requirements for approved maintenance organisations in its scope."
      ],
      [
        "Categories",
        "Which B1 subcategory corresponds to turbine aeroplanes?",
        "B1.1",
        "B1.2",
        "B1.3",
        "B1.1 is the turbine aeroplane subcategory."
      ],
      [
        "Avionics",
        "Which licence category focuses on avionics and electrical systems?",
        "B2",
        "B1.3",
        "B1.4",
        "B2 covers avionics and electrical maintenance within its privileges."
      ],
      [
        "Terminology",
        "What does CAMO stand for?",
        "Continuing Airworthiness Management Organisation",
        "Civil Aviation Maintenance Office",
        "Certified Aircraft Monitoring Operator",
        "A CAMO manages continuing airworthiness."
      ]
    ]
  ],
  [
    "M11",
    "Aeroplane aerodynamics, structures & systems",
    [
      [
        "Wing",
        "Which member is a primary spanwise bending element?",
        "Spar",
        "Rib",
        "Fairing",
        "Wing spars carry major bending loads along the span."
      ],
      [
        "Controls",
        "Which surfaces normally provide roll control on a conventional aeroplane?",
        "Ailerons",
        "Elevators",
        "Rudder alone",
        "Differential lift creates a rolling moment."
      ],
      [
        "Cabin",
        "What is cabin differential pressure?",
        "Cabin pressure minus outside pressure",
        "Outside temperature minus cabin temperature",
        "Total pressure minus static pressure",
        "It describes the pressure difference across the cabin shell."
      ],
      [
        "Hydraulics",
        "What converts hydraulic pressure into linear movement?",
        "Cylinder actuator",
        "Reservoir",
        "Filter",
        "A pressure difference across a piston creates force."
      ],
      [
        "Structure",
        "What gives a wing its local aerofoil shape?",
        "Ribs",
        "Stringers alone",
        "Landing gear",
        "Ribs define the chordwise profile."
      ],
      [
        "Landing gear",
        "What stores energy elastically in an oleo-pneumatic strut?",
        "Compressed gas",
        "Brake disc",
        "Wheel bearing",
        "The gas acts as a spring while fluid flow provides damping."
      ]
    ]
  ],
  [
    "M12",
    "Helicopter aerodynamics, structures & systems",
    [
      [
        "Rotor",
        "Which control changes all main rotor blade pitch angles together?",
        "Collective",
        "Cyclic",
        "Anti-torque pedals",
        "Collective pitch changes the common pitch setting."
      ],
      [
        "Direction",
        "Which control varies blade pitch with azimuth?",
        "Cyclic",
        "Collective alone",
        "Rotor brake",
        "Cyclic variations tilt the rotor disc."
      ],
      [
        "Torque",
        "What primary effect does a conventional tail rotor oppose?",
        "Main rotor torque reaction",
        "Wing bending",
        "Cabin pressure",
        "Tail rotor thrust creates an opposing yaw moment."
      ],
      [
        "Motion",
        "What is blade motion out of the plane of rotation called?",
        "Flapping",
        "Lead-lag",
        "Feathering",
        "Flapping moves the blade up or down."
      ],
      [
        "Pitch",
        "What is rotation about a blade’s spanwise axis called?",
        "Feathering",
        "Flapping",
        "Dragging",
        "Feathering changes the blade pitch angle."
      ],
      [
        "Velocity",
        "In forward flight, which blade has higher relative airspeed at equal radius on opposite lateral sides?",
        "Advancing",
        "Retreating",
        "Both always equal",
        "Forward speed adds to rotational speed on the advancing side."
      ]
    ]
  ],
  [
    "M13",
    "Aircraft aerodynamics, structures & systems",
    [
      [
        "Instruments",
        "Which instrument uses both pitot and static pressure?",
        "Airspeed indicator",
        "Barometric altimeter",
        "Magnetic compass",
        "The pressure difference relates to airspeed."
      ],
      [
        "Navigation",
        "What does DME measure?",
        "Slant range",
        "Ground track",
        "Magnetic bearing",
        "Distance measuring equipment uses signal travel time."
      ],
      [
        "Altitude",
        "What does a radio altimeter measure?",
        "Height above terrain below",
        "Pressure altitude",
        "Distance to a beacon",
        "It uses radio reflections from the surface below."
      ],
      [
        "Control",
        "Which device converts a control command into physical movement?",
        "Actuator",
        "Display",
        "Antenna",
        "An actuator drives a mechanical output."
      ],
      [
        "Communications",
        "Which component converts electrical signals into radiated radio waves?",
        "Transmitting antenna",
        "Battery",
        "Circuit breaker",
        "An antenna couples electrical energy into electromagnetic waves."
      ],
      [
        "Attitude",
        "Which unit provides attitude and heading information?",
        "AHRS",
        "DME",
        "VHF voice radio",
        "AHRS stands for attitude and heading reference system."
      ]
    ]
  ],
  [
    "M14",
    "Propulsion",
    [
      [
        "Control",
        "What does the D in FADEC stand for?",
        "Digital",
        "Dynamic",
        "Differential",
        "FADEC means full authority digital engine control."
      ],
      [
        "Temperature",
        "What does EGT indicate?",
        "Exhaust gas temperature",
        "Engine gearbox torque",
        "External ground temperature",
        "EGT represents temperature in the exhaust gas stream."
      ],
      [
        "Speed",
        "Which quantity is commonly displayed as N1 on a two-spool turbofan?",
        "Low-pressure spool speed",
        "Oil temperature",
        "Fuel pressure",
        "N1 normally represents low-pressure rotor speed as a percentage of a reference."
      ],
      [
        "Measurement",
        "Which sensor produces a voltage from a temperature difference?",
        "Thermocouple",
        "Potentiometer",
        "Pressure switch",
        "Dissimilar conductors generate a thermoelectric voltage."
      ],
      [
        "Thrust",
        "What does EPR represent?",
        "Engine pressure ratio",
        "Electrical power reserve",
        "Engine pitch rate",
        "EPR compares pressures at specified engine stations."
      ],
      [
        "Indication",
        "Which unit describes mass fuel flow?",
        "kg/h",
        "kPa",
        "N·m",
        "Mass flow is mass passing per unit time."
      ]
    ]
  ],
  [
    "M15",
    "Gas turbine engines",
    [
      [
        "Compressor",
        "What is the main purpose of a compressor?",
        "Raise air pressure",
        "Reduce shaft speed",
        "Store fuel",
        "Shaft work increases the pressure of incoming air."
      ],
      [
        "Combustor",
        "Where is heat added through fuel combustion?",
        "Combustion chamber",
        "Intake",
        "Fan duct",
        "Burning fuel raises the gas temperature before the turbine."
      ],
      [
        "Turbine",
        "What drives the compressor in a running turbojet?",
        "Turbine shaft power",
        "Exhaust nozzle alone",
        "Inlet guide vanes",
        "The turbine extracts energy from hot gas and transmits shaft work."
      ],
      [
        "Bypass",
        "What is bypass ratio?",
        "Bypass mass flow divided by core mass flow",
        "Core flow divided by bypass flow",
        "Fan speed divided by core speed",
        "The ratio compares the two air streams."
      ],
      [
        "Nozzle",
        "What is the main purpose of a propulsive nozzle?",
        "Accelerate exhaust flow",
        "Store compressed air",
        "Supply electric power",
        "Expansion converts available energy to jet velocity."
      ],
      [
        "Spools",
        "What connects the compressor and turbine of one spool?",
        "Shaft",
        "Combustor liner",
        "Fan casing",
        "The shaft transmits torque between rotating components."
      ]
    ]
  ],
  [
    "M16",
    "Piston engine",
    [
      [
        "Cycle",
        "How many crankshaft revolutions complete one four-stroke cycle?",
        "2",
        "1",
        "4",
        "Each stroke occupies half a revolution."
      ],
      [
        "Volume",
        "Where is cylinder volume smallest?",
        "Top dead centre",
        "Bottom dead centre",
        "Mid-stroke",
        "The piston is closest to the cylinder head at top dead centre."
      ],
      [
        "Mechanism",
        "What connects the piston to the crankshaft?",
        "Connecting rod",
        "Camshaft",
        "Valve spring",
        "The rod transfers force to the crank."
      ],
      [
        "Valves",
        "What controls valve timing in a conventional four-stroke engine?",
        "Camshaft",
        "Flywheel",
        "Piston rings",
        "Cam lobes determine valve movement."
      ],
      [
        "Displacement",
        "Bore describes which dimension?",
        "Cylinder diameter",
        "Piston travel",
        "Rod length",
        "Stroke is piston travel and bore is internal diameter."
      ],
      [
        "Speed",
        "At 2400 crankshaft rpm, what is the four-stroke camshaft speed?",
        "1200 rpm",
        "2400 rpm",
        "4800 rpm",
        "The camshaft turns once per two crankshaft revolutions."
      ]
    ]
  ],
  [
    "M17",
    "Propeller",
    [
      [
        "Thrust",
        "What does a propeller convert into thrust?",
        "Shaft power",
        "Cabin pressure",
        "Battery capacity alone",
        "Rotating blades change air momentum."
      ],
      [
        "Twist",
        "Why are blades twisted along their span?",
        "Tangential speed varies with radius",
        "Air density doubles at the tip",
        "All sections have identical speed",
        "Outer sections move faster and need a different local blade angle."
      ],
      [
        "Pitch",
        "What is geometric pitch?",
        "Theoretical advance per revolution without slip",
        "Blade length",
        "Hub diameter",
        "It describes ideal distance travelled in one turn."
      ],
      [
        "Speed",
        "What does a constant-speed governor regulate?",
        "Propeller rpm",
        "Cabin temperature",
        "Aircraft altitude",
        "Blade pitch varies to maintain selected rotational speed within governing limits."
      ],
      [
        "Geometry",
        "What is the diameter of a propeller with a 1.2 m tip radius?",
        "2.4 m",
        "0.6 m",
        "1.2 m",
        "Diameter equals twice the radius."
      ],
      [
        "Forces",
        "Which effect tends to pull a rotating blade outwards in its rotating frame?",
        "Centrifugal effect",
        "Aerodynamic drag alone",
        "Gravity alone",
        "The apparent outward force increases with angular speed squared."
      ]
    ]
  ]
]){codes.push(code);modules.push(name);bank.push(...rows)}
let track='All';
function visible(){return modules.map((_,i)=>i).filter(i=>track==='All'||+codes[i].slice(1)<=10||(track==='B1.1'?[11,15,17]:[13,14]).includes(+codes[i].slice(1))).sort((a,b)=>+codes[a].slice(1)-codes[b].slice(1))}
function setTrack(t){track=t;let y=scrollY;home();scrollTo(0,y)}
function sample(){let pool=shuffle(visible().flatMap(ids));return pool.slice(0,18)}
