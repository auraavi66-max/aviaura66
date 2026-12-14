// Keep lesson and example indexes aligned.
const lessons=[
  [
    "1.1",
    "Arithmetic",
    585,
    "A percentage compares a part with a whole on a scale of 100. Divide the part by the original whole before multiplying by 100.",
    "What percentage is 18 out of 24?",
    "18 ÷ 24 × 100 = 75%."
  ],
  [
    "1.2",
    "Algebra",
    585,
    "An equation stays balanced when the same valid operation is applied to both sides. Undo addition before undoing multiplication in 3x + 4 = 19.",
    "What is x?",
    "Subtract 4 to get 15, then divide by 3 to get 5."
  ],
  [
    "1.3",
    "Geometry",
    585,
    "In a right triangle the hypotenuse faces the right angle. The square of its length equals the sum of the other two squares.",
    "Find the diagonal of a 6 by 8 rectangle.",
    "√(36 + 64) = 10 length units."
  ],
  [
    "2.1",
    "Matter",
    585,
    "Atoms contain a nucleus surrounded by electrons. Gaining electrons changes the charge without changing the element.",
    "What happens when a neutral atom gains one electron?",
    "It becomes a negative ion with one excess electron."
  ],
  [
    "2.2",
    "Mechanics",
    585,
    "Mechanics connects motion to forces. Speed describes how fast an object travels, while velocity also specifies direction.",
    "Can constant speed coexist with acceleration?",
    "Yes. Turning changes velocity even if speed stays fixed."
  ],
  [
    "2.2.1",
    "Statics",
    585,
    "Static equilibrium requires zero net force and zero net moment. A force has more turning effect farther from the pivot.",
    "What balances 30 N at 2 m on the opposite side at 3 m?",
    "20 N. Both moments have magnitude 60 N·m."
  ],
  [
    "2.2.2",
    "Kinetics",
    585,
    "For straight motion at uniform acceleration, velocity changes by acceleration multiplied by time. Average velocity is the mean of the two endpoint velocities.",
    "Starting at rest, how far does a cart go at 2 m/s² in 3 s?",
    "Final speed is 6 m/s. Average speed is 3 m/s, giving 9 m."
  ],
  [
    "2.2.3",
    "Dynamics",
    585,
    "Momentum is mass times velocity. A net impulse changes momentum and the direction of that change follows the impulse.",
    "What impulse changes 2 kg from rest to 5 m/s?",
    "2 × 5 = 10 N·s along the motion."
  ],
  [
    "2.2.4",
    "Fluid dynamics",
    585,
    "For steady incompressible flow the same volume passes each section every second. Area multiplied by average velocity stays constant.",
    "If pipe area halves, what happens to average speed?",
    "It doubles to maintain the same volume flow."
  ],
  [
    "2.3",
    "Thermodynamics",
    585,
    "Temperature describes thermal state. Heat is energy transferred because of a temperature difference. Equal temperatures need not mean equal stored energy.",
    "How many kelvin is 20 °C?",
    "Add 273.15 to obtain 293.15 K."
  ],
  [
    "2.4",
    "Optics (light)",
    585,
    "Reflection sends light back into its original medium. Refraction changes its direction at an oblique boundary when its speed changes.",
    "How are angles of reflection measured?",
    "From the surface normal. Incidence and reflection angles are equal."
  ],
  [
    "2.5",
    "Wave motion and sound",
    585,
    "A travelling wave moves one wavelength during each period. Speed equals frequency times wavelength.",
    "At 340 m/s, what wavelength corresponds to 170 Hz?",
    "340 ÷ 170 = 2 m."
  ],
  [
    "3.1",
    "Electron theory",
    586,
    "Metal atoms contribute mobile electrons to the conductor. An applied electric field gives these electrons a small average drift.",
    "Which way do electrons drift relative to conventional current?",
    "Opposite to conventional current because electrons are negative."
  ],
  [
    "3.2",
    "Static electricity and conduction",
    586,
    "Separated charges produce a potential difference. A conducting path allows charge to redistribute, sometimes as a brief discharge.",
    "Can a charged object have no continuous current?",
    "Yes. Separated charge can persist without a conducting path."
  ],
  [
    "3.3",
    "Electrical terminology",
    586,
    "Current measures charge per second. Voltage measures energy transferred per unit charge. The two describe different properties.",
    "What current transfers 12 coulombs in 4 seconds?",
    "12 C ÷ 4 s = 3 A."
  ],
  [
    "3.4",
    "Generation of electricity",
    586,
    "Electrical sources convert another form of energy. Electromagnetic induction produces an emf when the magnetic flux linking a circuit changes.",
    "Will constant flux through a fixed coil induce an emf?",
    "No. The rate of change of flux linkage is zero."
  ],
  [
    "3.5",
    "Sources of DC electricity",
    586,
    "A cell converts chemical energy into electrical energy. Series cells add their voltages when their polarities reinforce one another.",
    "What is the ideal voltage of four 1.5 V cells in series aiding?",
    "4 × 1.5 V = 6 V."
  ],
  [
    "3.6",
    "DC circuits",
    586,
    "Series elements share current. Parallel branches share voltage. At a junction the incoming and outgoing currents balance.",
    "5 A enters a junction and 2 A leaves one branch. What leaves the other?",
    "3 A, assuming no other branches."
  ],
  [
    "3.7",
    "Resistance/resistor",
    586,
    "Resistance of a uniform wire depends on resistivity, length and cross-sectional area. A longer path increases resistance at fixed temperature.",
    "What happens if wire length and area both double?",
    "Resistance stays the same because the ratio of length to area is unchanged."
  ],
  [
    "3.8",
    "Power",
    586,
    "DC power is voltage times current. Energy is power integrated over time, so the duration matters when comparing consumption.",
    "What energy does a 24 W load use in 30 minutes?",
    "24 × 0.5 = 12 Wh."
  ],
  [
    "3.9",
    "Capacitance/capacitor",
    586,
    "A capacitor stores energy in an electric field. Charge equals capacitance times voltage. Voltage across an ideal capacitor cannot jump under finite current.",
    "How much charge is on 10 μF at 5 V?",
    "50 μC."
  ],
  [
    "3.10",
    "Magnetism",
    586,
    "Magnetic flux describes how much magnetic field passes through a surface. Orientation matters even in a uniform field.",
    "When does a flat loop intercept maximum flux?",
    "When the field is perpendicular to the plane of the loop."
  ],
  [
    "3.11",
    "Inductance/inductor",
    586,
    "An inductor stores energy in a magnetic field. A changing current induces a voltage that opposes the change.",
    "When is the ideal inductor voltage zero?",
    "When current is constant, even if that current is nonzero."
  ],
  [
    "3.12",
    "DC motor/generator theory",
    586,
    "A motor converts electrical energy into shaft work. A generator converts shaft work into electrical energy. Both rely on magnetic fields.",
    "What is back emf in a rotating DC motor?",
    "A motion-induced voltage opposing the applied supply."
  ],
  [
    "3.13",
    "AC theory",
    586,
    "Alternating current repeats in cycles. Frequency counts cycles per second and period is its reciprocal.",
    "Find the period at 400 Hz.",
    "1 ÷ 400 = 0.0025 s, or 2.5 ms."
  ],
  [
    "3.14",
    "Resistive (R), capacitive (C) and inductive (L) circuits",
    586,
    "For ideal sinusoidal circuits, current and voltage align in a resistor. Current leads voltage in a capacitor and lags in an inductor.",
    "Which ideal component has current lagging by 90°?",
    "An inductor."
  ],
  [
    "3.15",
    "Transformers",
    586,
    "A transformer couples windings through changing magnetic flux. The ideal voltage ratio equals the turns ratio.",
    "200 primary turns and 50 secondary turns receive 100 V AC. What is the output?",
    "100 × 50 ÷ 200 = 25 V AC."
  ],
  [
    "3.16",
    "Filters",
    586,
    "A filter favours certain frequencies. A low-pass response attenuates higher frequencies progressively rather than cutting them off instantly.",
    "Which filter reduces high-frequency noise on a slow signal?",
    "A low-pass filter with a suitable passband."
  ],
  [
    "3.17",
    "AC generators",
    586,
    "An alternator generates AC as flux linkage varies periodically. More pole pairs produce more cycles for each mechanical revolution.",
    "How many cycles per revolution does a four-pole alternator produce?",
    "Two, one for each pole pair."
  ],
  [
    "3.18",
    "AC motors",
    586,
    "A rotating stator field drives an induction motor. The rotor needs relative motion against that field to develop induction torque.",
    "What is slip?",
    "The difference between synchronous and rotor speeds expressed as a fraction of synchronous speed."
  ],
  [
    "4.1",
    "Semiconductors",
    586,
    "Doping changes how many mobile charge carriers a semiconductor has. N-type material has electrons as majority carriers and P-type has holes.",
    "Is N-type material necessarily negatively charged overall?",
    "No. Fixed ions balance the mobile carriers in bulk material."
  ],
  [
    "4.1.1",
    "Diodes",
    586,
    "A junction diode conducts strongly under sufficient forward bias. Reverse current is normally small before breakdown.",
    "Why does a single diode give half-wave rectification?",
    "It conducts primarily during one polarity of the input cycle."
  ],
  [
    "4.1.2",
    "Transistors",
    586,
    "A transistor can act as a switch or amplifier. In a bipolar transistor a small base drive can control a larger collector current.",
    "Name the three terminals of a BJT.",
    "Base, collector and emitter."
  ],
  [
    "4.1.3",
    "Integrated circuits",
    586,
    "An integrated circuit contains many interconnected devices on one substrate. An analogue amplifier and a digital counter can both be ICs.",
    "Does integrated mean digital?",
    "No. It describes construction, not the type of signal."
  ],
  [
    "4.2",
    "Printed circuit boards",
    586,
    "Copper tracks connect components on an insulating board. A via connects conductive layers through a plated hole.",
    "How do a track and a via differ?",
    "A track runs along a layer. A via joins layers."
  ],
  [
    "4.3",
    "Servomechanisms",
    586,
    "A closed-loop servo compares a command with measured output. The difference drives corrective action through the controller.",
    "Command is 30° and measured position is 24°. Find the signed error.",
    "Command minus feedback gives +6°."
  ],
  [
    "5.1",
    "Electronic instrument systems",
    586,
    "An electronic instrument chain senses a quantity, processes the signal and displays a value. A display can be working even if its source is invalid.",
    "Why distinguish sensor and display faults?",
    "A bad source can affect several displays sharing the same data."
  ],
  [
    "5.2",
    "Numbering systems",
    586,
    "Binary place values double from right to left. A hexadecimal digit represents four binary digits.",
    "Convert 1010 1111 to hexadecimal.",
    "1010 is A and 1111 is F, giving AF."
  ],
  [
    "5.3",
    "Data conversion",
    586,
    "Sampling takes measurements at discrete times. Quantisation assigns each sample to one of a finite number of levels.",
    "How many possible codes can an 8-bit converter represent?",
    "2 to the eighth power gives 256 codes."
  ],
  [
    "5.4",
    "Data buses",
    586,
    "A data bus carries messages under agreed rules. A receiver must interpret both the payload and its identifying information.",
    "Why is a data label useful?",
    "It identifies what the received bits represent."
  ],
  [
    "5.5",
    "Logic circuits",
    586,
    "Boolean gates implement rules on binary inputs. OR accepts either or both high inputs, while exclusive OR accepts exactly one of two.",
    "What does XOR produce for two high inputs?",
    "Zero, because the two inputs are equal."
  ],
  [
    "5.6",
    "Basic computer structure",
    586,
    "A processor executes instructions, memory stores data and input/output interfaces connect external devices.",
    "Where is working data commonly kept during execution?",
    "In registers and working memory such as RAM."
  ],
  [
    "5.7",
    "Microprocessors",
    586,
    "A processor fetches an instruction, decodes it and executes the operation. A program counter tracks instruction location.",
    "What can a branch instruction change?",
    "The location from which execution continues."
  ],
  [
    "5.8",
    "Integrated circuits",
    586,
    "Digital chips can use combinational or sequential logic. Sequential circuits retain state between input changes.",
    "Why does a counter need memory?",
    "Its next value depends on its previous count."
  ],
  [
    "5.9",
    "Multiplexing",
    586,
    "Multiplexing shares a channel between signals. Time division assigns different time slots to each source.",
    "How does the receiver separate time slots?",
    "It uses timing and frame synchronisation to identify each slot."
  ],
  [
    "5.10",
    "Fibre optics",
    586,
    "A fibre guides light in a high-index core surrounded by lower-index cladding. Suitable rays undergo total internal reflection.",
    "Why is the optical path resistant to electrical interference?",
    "The information travels as light rather than conductor current."
  ],
  [
    "5.11",
    "Electronic displays",
    586,
    "A display builds a picture from pixels. LCD elements regulate transmitted light while emissive pixels generate light locally.",
    "What does a conventional transmissive LCD require behind it?",
    "A backlight."
  ],
  [
    "5.12",
    "Electrostatic sensitive devices",
    586,
    "Static charge can discharge through sensitive semiconductor structures. Damage can be immediate or latent.",
    "Why might a damaged device initially appear functional?",
    "Latent damage can weaken a structure before symptoms appear."
  ],
  [
    "5.13",
    "Software management control",
    586,
    "Controlled software has an identified version and approved applicability. Two units with identical hardware can have different functions loaded.",
    "What does a version record establish?",
    "Which software build is associated with the unit."
  ],
  [
    "5.14",
    "Electromagnetic environment",
    586,
    "Electromagnetic interference couples energy into another circuit. Compatibility concerns both emissions and susceptibility.",
    "What is susceptibility?",
    "How readily external electromagnetic energy disturbs equipment operation."
  ],
  [
    "5.15",
    "Typical electronic/digital aircraft systems",
    586,
    "An integrated flight deck shares information across systems. Air data and attitude may appear together but come from different sensing principles.",
    "Which data source normally supplies barometric altitude?",
    "The air data system using static pressure."
  ],
  [
    "6.1",
    "Aircraft materials — ferrous",
    586,
    "Ferrous alloys have iron as their main constituent. Carbon content and heat treatment influence hardness, strength and toughness.",
    "Why can two steels of similar composition behave differently?",
    "Their heat treatment can produce different microstructures."
  ],
  [
    "6.2",
    "Aircraft materials — non-ferrous",
    586,
    "Non-ferrous alloys include aluminium, magnesium and titanium families. Density and strength both affect structural material choice.",
    "What does specific strength compare?",
    "Strength relative to density."
  ],
  [
    "6.3",
    "Aircraft materials – composite and non-metallic",
    586,
    "A composite combines distinct constituents. Reinforcement and matrix perform different jobs, while other non-metals include plastics and elastomers.",
    "Does every polymer count as a composite?",
    "No. A single unreinforced polymer need not be a composite."
  ],
  [
    "6.3.1",
    "Composite and non-metallic other than wood and fabric",
    586,
    "Fibres carry much of the load along their length. The matrix holds them in position and transfers shear between fibres.",
    "Why use several fibre orientations?",
    "Different orientations support loads acting in different directions."
  ],
  [
    "6.3.2",
    "Wooden structures",
    586,
    "Wood has direction-dependent properties. Grain direction and moisture influence stiffness, dimensions and strength.",
    "Why does grain orientation matter?",
    "Strength parallel to grain differs from strength across it."
  ],
  [
    "6.3.3",
    "Fabric covering",
    586,
    "A fabric skin spans supporting members and transfers aerodynamic loads to the underlying structure. Tension influences its shape.",
    "What is the difference between covering and rib?",
    "The covering forms a surface while the rib supports its profile."
  ],
  [
    "6.4",
    "Corrosion",
    586,
    "Corrosion consumes material through chemical or electrochemical reactions. Dissimilar metals in electrical contact with an electrolyte can form a galvanic cell.",
    "Which side of a galvanic pair loses metal?",
    "The anodic member."
  ],
  [
    "6.5",
    "Fasteners",
    586,
    "Fasteners transfer loads between members. Tension acts along the shank and shear acts across it.",
    "Which load tends to slide two overlapping plates past each other?",
    "Shear across the joint."
  ],
  [
    "6.5.1",
    "Screw threads",
    586,
    "Pitch is the axial distance between adjacent corresponding thread points. Lead is axial travel in one turn.",
    "When do pitch and lead match?",
    "For a single-start thread."
  ],
  [
    "6.5.2",
    "Bolts, studs and screws",
    586,
    "A stud commonly has threaded ends and no conventional bolt head. A bolt can work with a nut to clamp parts together.",
    "Which feature distinguishes a typical stud from a headed bolt?",
    "The stud lacks a conventional head."
  ],
  [
    "6.5.3",
    "Locking devices",
    586,
    "Locking features resist unwanted movement. Friction-based retention and positive mechanical restraint use different principles.",
    "Does a locking feature establish the required clamping force by itself?",
    "No. Retention and preload are different functions."
  ],
  [
    "6.5.4",
    "Aircraft rivets",
    586,
    "A solid rivet forms a permanent joint between sheets. Its shank can carry shear while the sheet bears against the shank.",
    "What is bearing stress in this example?",
    "Local contact stress between the hole wall and rivet."
  ],
  [
    "6.6",
    "Pipes and unions",
    586,
    "Rigid tubes carry fluid between locations. A union connects sections and the sealing interface contains pressure.",
    "Are the threads always the sealing surface?",
    "No. Many fittings seal on a separate seat or seal."
  ],
  [
    "6.7",
    "Springs",
    586,
    "An elastic spring stores energy when deflected. In its linear range force is proportional to displacement.",
    "A 20 N/mm spring moves 3 mm. Find the force.",
    "20 × 3 = 60 N."
  ],
  [
    "6.8",
    "Bearings",
    586,
    "Bearings support moving parts. Radial loads act across the shaft while axial loads act along it.",
    "Which direction does a thrust bearing principally support?",
    "Along the shaft axis."
  ],
  [
    "6.9",
    "Transmissions",
    586,
    "Meshing gears exchange speed for torque. A larger driven gear turns more slowly than its smaller driver.",
    "A 20-tooth driver turns a 60-tooth gear. Find the speed ratio.",
    "The driven gear turns at one third of driver speed."
  ],
  [
    "6.10",
    "Control cables",
    586,
    "Flexible control cables transmit tension. Opposed cable runs can provide movement in both directions.",
    "Why is a flexible cable unsuitable as a push rod?",
    "It buckles instead of transmitting useful compression."
  ],
  [
    "6.11",
    "Electrical cables and connectors",
    586,
    "Conductors carry current, insulation separates conductors and connector contacts join circuits. Shielding helps control electromagnetic coupling.",
    "Is a shield the same as insulation?",
    "No. A shield is conductive while insulation resists current flow."
  ],
  [
    "7.1",
    "Safety precautions – aircraft and workshop",
    590,
    "A hazard is a source of harm. Risk considers how likely harm is and how severe its consequences could be.",
    "Can a low-probability event still matter?",
    "Yes, especially when its consequences are severe."
  ],
  [
    "7.2",
    "Workshop practices",
    590,
    "Tool accountability links each tool to its location and status. Missing items create uncertainty about foreign object debris.",
    "What does a shadow board make visible?",
    "An empty position where an item belongs."
  ],
  [
    "7.3",
    "Tools",
    590,
    "Resolution is the smallest change an instrument can display. Accuracy concerns closeness to the true value.",
    "Does a finer display guarantee better accuracy?",
    "No. A detailed display can still have a systematic error."
  ],
  [
    "7.5",
    "Engineering drawings, diagrams and standards",
    590,
    "A schematic shows relationships. An installation drawing shows physical positioning. Revision status identifies the version.",
    "Which drawing helps explain circuit logic?",
    "A schematic."
  ],
  [
    "7.6",
    "Fits and Clearances",
    590,
    "Clearance is the hole size minus the shaft size. A negative result describes interference.",
    "A 20.04 mm hole surrounds a 20.01 mm shaft. Find clearance.",
    "0.03 mm diametral clearance."
  ],
  [
    "7.7",
    "Electrical wiring interconnection system (EWIS)",
    590,
    "EWIS includes wires, connectors, terminations and associated supports. A circuit diagram alone may omit physical routing.",
    "What does a wiring location drawing add?",
    "The physical route and position of wiring components."
  ],
  [
    "7.8",
    "Riveting",
    590,
    "Rivet pitch measures centre spacing along a row. Edge distance runs from a hole centre to the nearest sheet edge.",
    "Which dimension describes adjacent rivets in one row?",
    "Pitch."
  ],
  [
    "7.9",
    "Pipes and Hoses",
    590,
    "A hose accommodates relative movement between endpoints. A rigid pipe holds a more fixed geometry.",
    "Why can two lines carrying the same fluid have different construction?",
    "Their movement and installation environments differ."
  ],
  [
    "7.10",
    "Springs",
    590,
    "Free length describes a spring without external load. Loaded length depends on force and spring stiffness.",
    "A spring shortens from 80 to 74 mm. Find compression.",
    "6 mm."
  ],
  [
    "7.11",
    "Bearings",
    590,
    "A rolling bearing separates races with rolling elements. A cage maintains spacing between those elements.",
    "Which parts provide rolling contact?",
    "Balls or rollers against the raceways."
  ],
  [
    "7.12",
    "Transmissions",
    590,
    "Backlash is clearance between mating teeth. Reversal can produce a small input motion before the driven member moves.",
    "Why is backlash noticeable during reversal?",
    "Contact transfers to the opposite tooth flank."
  ],
  [
    "7.13",
    "Control cables",
    590,
    "Cable length and supporting structure can change differently with temperature. This can affect cable tension.",
    "Why can tension vary without a control input?",
    "Thermal expansion can change the relative lengths."
  ],
  [
    "7.14",
    "Material handling",
    590,
    "Material behaviour depends on structure and processing history. Forming metal and curing a laminate produce different internal changes.",
    "What distinguishes permanent from elastic deformation?",
    "Permanent deformation remains after unloading."
  ],
  [
    "7.14.1",
    "Sheet metal",
    590,
    "In a bend the outer surface stretches and the inner surface compresses. Between them is a neutral layer.",
    "Which layer changes least in length?",
    "The neutral layer."
  ],
  [
    "7.14.2",
    "Composite and non-metallic",
    590,
    "A laminate contains bonded layers. Delamination separates adjacent layers and may extend beyond a visible surface mark.",
    "What makes surface appearance incomplete evidence?",
    "Internal layer separation may be hidden."
  ],
  [
    "7.14.3",
    "Additive manufacturing",
    590,
    "Additive manufacturing builds a shape in layers from digital geometry. Layer orientation can influence strength and surface finish.",
    "How does machining differ?",
    "Machining removes material from existing stock."
  ],
  [
    "7.16",
    "Aircraft weight and balance",
    590,
    "A moment equals weight times arm. Divide the sum of moments by total weight to find the centre of gravity relative to the datum.",
    "Equal weights are at arms 2 m and 6 m. Find the CG.",
    "4 m, halfway between equal weights."
  ],
  [
    "7.17",
    "Aircraft handling and storage",
    590,
    "An aircraft on the ground is still exposed to wind, moisture and temperature changes. Storage duration changes the importance of these effects.",
    "Why does a stationary aircraft still need preservation planning?",
    "Deterioration can occur without flight cycles."
  ],
  [
    "7.18",
    "Disassembly, inspection, repair and assembly techniques",
    590,
    "Identification and traceability connect each item to its configuration and history. A visual observation is different from an approved disposition.",
    "Does observing a defect establish an approved repair?",
    "No. The applicable maintenance data defines permitted actions."
  ],
  [
    "7.19",
    "Abnormal events",
    590,
    "Unusual loads can affect a structure beyond the obvious contact area. Event records help define which assessment applies.",
    "Why is the event description important?",
    "Different events have different loads and inspection requirements."
  ],
  [
    "7.20",
    "Maintenance Procedures",
    590,
    "A maintenance procedure specifies applicability, sequence and completion criteria. Similar-looking variants can have different instructions.",
    "What determines whether a task applies?",
    "The current approved data and actual aircraft configuration."
  ],
  [
    "7.21",
    "Documentation & communication",
    590,
    "A handover separates finished work, open work and unresolved questions. Precise references let the next shift recover the same context.",
    "Why is “nearly done” weak documentation?",
    "It does not identify completed steps or outstanding actions."
  ],
  [
    "8.1",
    "Physics of the atmosphere",
    590,
    "Atmospheric pressure is the weight of overlying air per unit area. In the standard troposphere both pressure and density decrease with altitude.",
    "At equal true speed, what happens to dynamic pressure as density falls?",
    "It decreases in proportion to density."
  ],
  [
    "8.2",
    "Aerodynamics",
    590,
    "Lift acts perpendicular to relative airflow and drag acts parallel to it. Both depend on speed, density, area and aerodynamic coefficients.",
    "Does lift always point vertically upward?",
    "No. Its direction changes when the aircraft banks."
  ],
  [
    "8.3",
    "Theory of flight",
    590,
    "In straight, level, unaccelerated flight the net force is zero. In a level banked turn part of lift provides inward acceleration.",
    "Why is more lift required in a level banked turn?",
    "Only the vertical component supports weight."
  ],
  [
    "8.4",
    "High-speed airflow",
    590,
    "Mach number compares local flow speed with local sound speed. Different parts of the flow can reach sonic speed at different times.",
    "At 240 m/s with sound speed 300 m/s, find Mach.",
    "240 ÷ 300 = 0.8."
  ],
  [
    "8.5",
    "Flight stability and dynamics",
    590,
    "Static stability concerns the initial response to a disturbance. Dynamic stability describes how the response develops over time.",
    "An oscillation shrinks each cycle. What does this show?",
    "A damped, dynamically stable response in that mode."
  ],
  [
    "9.1",
    "General",
    590,
    "Human factors studies how people interact with tasks, tools, surroundings and colleagues. Good design makes likely errors easier to detect.",
    "In SHELL, where does a confusing display fit?",
    "The liveware–hardware interface."
  ],
  [
    "9.2",
    "Human performance and limitations",
    590,
    "Attention and working memory have limits. Focusing tightly on one indication can hide another important cue.",
    "What is attentional tunnelling?",
    "An excessively narrow focus that excludes relevant information."
  ],
  [
    "9.3",
    "Social psychology",
    590,
    "Group expectations can shape individual judgement. A strong authority gradient can discourage someone from voicing doubt.",
    "Why invite junior team members to speak first?",
    "It can reduce pressure to copy a senior opinion."
  ],
  [
    "9.4",
    "Factors that affect performance",
    590,
    "Fatigue, stress and time pressure affect attention and judgement. Subjective alertness does not always predict performance.",
    "Can motivation fully replace lost sleep?",
    "No. Motivation cannot remove physiological fatigue."
  ],
  [
    "9.5",
    "Physical Environment",
    590,
    "Noise can mask speech while poor lighting reduces visual contrast. The same task can demand more concentration in a difficult environment.",
    "Which communication problem can noise cause?",
    "A spoken number can be misheard."
  ],
  [
    "9.6",
    "Tasks",
    590,
    "Repetition can reduce vigilance. Interruptions can break the link between a completed action and the next planned step.",
    "What does an explicit progress marker preserve?",
    "The last confirmed point in a task."
  ],
  [
    "9.7",
    "Communication",
    590,
    "Closed-loop communication includes a message, repeat-back and confirmation or correction. Acknowledgement alone does not test understanding.",
    "What is missing after “message received”?",
    "Evidence that the intended content was understood."
  ],
  [
    "9.8",
    "Human error",
    590,
    "A slip is an execution error. A lapse involves memory. A mistake can arise from a flawed plan even when executed correctly.",
    "Which describes forgetting an intended step?",
    "A lapse."
  ],
  [
    "9.9",
    "Safety management",
    590,
    "Safety management uses reports to identify hazards, assess risk and monitor whether controls work. A report is the beginning of learning.",
    "How can a team check whether a change helped?",
    "Compare relevant outcomes and observations after implementation."
  ],
  [
    "9.10",
    "The ‘Dirty Dozen’ and risk mitigation",
    590,
    "The Dirty Dozen groups recurring contributors such as distraction, pressure and complacency. A useful mitigation addresses the specific contributor.",
    "Which contributor fits an interruption during a sequence?",
    "Distraction. A progress marker can support recovery."
  ],
  [
    "10.1",
    "Regulatory framework",
    590,
    "EU aviation rules assign responsibilities across authorities, organisations and individuals. Implementing rules and guidance have different legal roles.",
    "What is the purpose of an AMC?",
    "It describes an acceptable means of demonstrating compliance."
  ],
  [
    "10.2",
    "Certifying Staff — maintenance",
    590,
    "A Part-66 licence records privileges within a defined scope. An organisation’s certification authorisation is a separate control.",
    "Does holding a licence automatically authorise signing for any employer?",
    "No. Organisational authorisation and applicable conditions matter."
  ],
  [
    "10.3",
    "Approved maintenance organisations",
    590,
    "Part-145 approval applies to an organisation within an approved scope. Its exposition describes how responsibilities and procedures are organised.",
    "What does MOE stand for?",
    "Maintenance Organisation Exposition."
  ],
  [
    "10.4",
    "Independent certifying staff",
    590,
    "Independent certifying staff may exercise privileges only within applicable regulatory conditions. Aircraft and operation determine the relevant framework.",
    "Does independent mean unrestricted?",
    "No. Scope and release requirements still apply."
  ],
  [
    "10.5",
    "Air operations",
    590,
    "Operational rules address how aircraft are used. Maintenance and operational responsibilities interact when equipment availability changes.",
    "What does MEL stand for?",
    "Minimum Equipment List."
  ],
  [
    "10.6",
    "Certification of aircraft, parts, and appliances",
    590,
    "A type certificate addresses an approved design. An individual certificate of airworthiness concerns a particular aircraft.",
    "Which document relates to the type design?",
    "The type certificate."
  ],
  [
    "10.7",
    "Continuing airworthiness",
    590,
    "Continuing airworthiness involves planning maintenance, managing defects and maintaining records through service life.",
    "Why keep component histories?",
    "To establish identity, accumulated use and applicable status."
  ],
  [
    "10.8",
    "Oversight principles in continuing airworthiness",
    590,
    "Oversight examines compliance and the effectiveness of an organisation’s controls. Corrective action addresses causes as well as immediate findings.",
    "Why verify an action after closure?",
    "To confirm it is effective in practice."
  ],
  [
    "10.9",
    "Maintenance and certification beyond the current EU regulations (if not superseded by EU requirements)",
    590,
    "A foreign approval or document is not automatically equivalent in every jurisdiction. Acceptance depends on the applicable rules and agreements.",
    "What is the key question for a foreign release document?",
    "Whether the receiving framework recognises it for that purpose."
  ],
  [
    "10.10",
    "Cybersecurity in aviation maintenance",
    590,
    "Maintenance data needs confidentiality, integrity and availability. Revision control and authorised access help preserve reliable records.",
    "Which property is affected by an unauthorised alteration?",
    "Integrity."
  ],
  [
    "11.1",
    "Theory of flight",
    596,
    "High-lift devices alter wing geometry. Increased camber can raise the maximum lift coefficient and reduce stall speed for a given weight.",
    "Why can the same wing produce different lift at equal speed?",
    "Its configuration changes the lift coefficient."
  ],
  [
    "11.2",
    "Airframe structures (ATA 51)",
    596,
    "Airframe loads travel through connected members. Tension stretches a member, compression shortens it and bending combines both.",
    "Where are opposite stress types found in a bent beam?",
    "On opposite sides of the neutral axis."
  ],
  [
    "11.3",
    "Airframe Structures — aeroplanes",
    596,
    "A semi-monocoque structure distributes loads among skin, frames and longitudinal members. Openings interrupt normal load paths.",
    "Why reinforce a large opening?",
    "To transfer loads around the missing material."
  ],
  [
    "11.3.1",
    "Fuselage, doors, windows (ATA 52/53/56)",
    596,
    "Cabin pressure difference loads the fuselage shell. Frames and local reinforcements distribute loads around doors and windows.",
    "Why are opening corners commonly rounded?",
    "Smooth curvature reduces local stress concentration."
  ],
  [
    "11.3.2",
    "Wings (ATA 57)",
    596,
    "Spars carry major bending loads, ribs maintain shape and a closed wing box resists twisting.",
    "What is the role of the wing box under torque?",
    "Its closed section resists torsion."
  ],
  [
    "11.3.3",
    "Stabilisers (ATA 55)",
    596,
    "Horizontal stabilising surfaces contribute to pitch stability. A vertical fin contributes to directional stability.",
    "Which motion is associated with the vertical fin?",
    "Yaw."
  ],
  [
    "11.3.4",
    "Flight control surfaces (ATA 55/57)",
    596,
    "A movable surface changes aerodynamic force. A force acting away from the centre of gravity produces a rotational moment.",
    "Which surfaces commonly create roll?",
    "Differentially deflected ailerons."
  ],
  [
    "11.3.5",
    "Nacelles/pylons (ATA 54)",
    596,
    "A nacelle encloses the engine and manages local airflow. A pylon transfers engine loads into the airframe.",
    "Which structure forms the principal attachment load path?",
    "The pylon on a pylon-mounted installation."
  ],
  [
    "11.4",
    "Air conditioning and cabin pressurisation (ATA 21)",
    596,
    "Conditioning controls temperature and ventilation. Pressurisation controls cabin pressure through the balance between supply and discharge.",
    "What changes cabin pressure when supply is fixed?",
    "Changing the outflow rate."
  ],
  [
    "11.5",
    "Instruments/avionic systems",
    596,
    "Aircraft instruments present information. Avionic systems also process, exchange and use information for functions such as navigation.",
    "Why can one data error affect multiple indications?",
    "Several functions may share a common source."
  ],
  [
    "11.5.1",
    "Instrument systems (ATA 31)",
    596,
    "Static pressure decreases as altitude increases. A barometric altimeter converts pressure into an altitude using a reference setting.",
    "Why can changing the reference alter indicated altitude?",
    "The pressure-to-altitude reference has changed."
  ],
  [
    "11.5.2",
    "Avionic Systems",
    596,
    "A navigation receiver obtains measurements. A flight management system can combine these with other sources and a stored route.",
    "How does a position differ from a route?",
    "Position describes present location. A route describes intended travel."
  ],
  [
    "11.6",
    "Electrical power (ATA 24)",
    596,
    "Sources feed distribution buses and loads draw energy from them. Bus separation limits the effect of a single supply failure.",
    "Why use separate buses?",
    "To distribute loads and provide electrical segregation."
  ],
  [
    "11.7",
    "Equipment and furnishings (ATA 25)",
    596,
    "Seats and restraints transfer occupant loads into the floor structure. Attachment strength matters as well as seat strength.",
    "Where do seat loads go after the seat frame?",
    "Through fittings into the floor structure."
  ],
  [
    "11.8",
    "Fire protection (ATA 26)",
    596,
    "Detection senses a fire condition. Warning communicates it and suppression provides a separate response function.",
    "Does a warning itself suppress a fire?",
    "No. Detection and suppression have different purposes."
  ],
  [
    "11.9",
    "Flight controls (ATA 27)",
    596,
    "Primary controls command aircraft attitude. Trim reduces sustained control effort for a selected condition.",
    "Which axis does a conventional elevator mainly influence?",
    "Pitch about the lateral axis."
  ],
  [
    "11.10",
    "Fuel systems (ATA 28, ATA 47)",
    596,
    "Fuel tanks store fuel, feed circuits deliver it and transfer circuits move it between locations.",
    "Can fuel distribution change without a change in total mass?",
    "Yes. Internal transfer changes the distribution."
  ],
  [
    "11.11",
    "Hydraulic power (ATA 29)",
    596,
    "Hydraulic pressure acting over piston area produces force. Flow determines ideal actuator speed for a given area.",
    "What force does 2 MPa produce on 0.001 m²?",
    "2,000 N, ignoring losses and opposing pressure."
  ],
  [
    "11.12",
    "Ice and rain protection (ATA 30)",
    596,
    "Anti-icing aims to prevent ice accumulation. De-icing removes ice already formed. Rain removal serves visibility.",
    "Which term describes removing an existing ice layer?",
    "De-icing."
  ],
  [
    "11.13",
    "Landing Gear (ATA 32)",
    596,
    "Landing gear supports ground loads. Shock absorbers store and dissipate energy while brakes convert motion into heat.",
    "Where does much of the braking energy go?",
    "Into thermal energy in the brakes."
  ],
  [
    "11.14",
    "Lights (ATA 33)",
    596,
    "Position lights indicate orientation. Landing lights illuminate the path while anti-collision lights improve conspicuity.",
    "Which lights help another observer infer orientation?",
    "Position lights."
  ],
  [
    "11.15",
    "Oxygen (ATA 35)",
    596,
    "As ambient pressure falls, oxygen partial pressure falls even if its atmospheric proportion stays similar.",
    "Why does oxygen availability decrease at altitude?",
    "The total pressure and therefore oxygen partial pressure decrease."
  ],
  [
    "11.16",
    "Pneumatic/vacuum (ATA 36)",
    596,
    "Pneumatic systems use gas pressure differences. A vacuum source creates pressure below the surrounding atmosphere.",
    "What pushes air toward a vacuum source?",
    "Higher pressure on the upstream side."
  ],
  [
    "11.17",
    "Water/waste (ATA 38)",
    596,
    "Potable water and waste systems serve separate functions. Isolation protects the drinking water supply from contamination.",
    "Why keep the paths separate?",
    "To prevent cross-contamination."
  ],
  [
    "11.18",
    "On-board maintenance systems (ATA 45)",
    596,
    "Built-in tests can record fault codes and operating context. A recorded symptom can have several underlying causes.",
    "Does a fault message always identify a failed part?",
    "No. It describes what the monitoring logic detected."
  ],
  [
    "11.19",
    "Integrated Modular Avionics (ATA 42)",
    596,
    "Integrated modular avionics hosts several functions on shared computing resources. Partitioning limits interference between hosted functions.",
    "What is shared in this architecture?",
    "Computing resources such as processor time and memory."
  ],
  [
    "11.20",
    "Cabin systems (ATA 44)",
    596,
    "Cabin systems coordinate passenger services, announcements and crew interfaces. Control commands and audio may use separate paths.",
    "What distinguishes a command from audio content?",
    "The command selects an action while audio carries the sound."
  ],
  [
    "11.21",
    "Information systems (ATA 46)",
    596,
    "Information systems distribute documents and operational data. Availability of a file alone does not prove its applicability.",
    "What identifies the edition of a document?",
    "Its revision identifier and effective date."
  ],
  [
    "12.1",
    "Theory of flight — rotary wing aerodynamics",
    599,
    "A rotor blade meets different relative airflow around the disc in forward flight. Forward speed adds to rotational speed on the advancing side.",
    "Which side has lower relative speed at equal radius?",
    "The retreating side."
  ],
  [
    "12.2",
    "Flight control systems (ATA 67)",
    599,
    "Collective pitch changes the common blade angle. Cyclic pitch varies with rotor azimuth to tilt the rotor thrust vector.",
    "Which input varies with angular position?",
    "The cyclic contribution."
  ],
  [
    "12.3",
    "Blade tracking and vibration analysis (ATA 18)",
    599,
    "Tracking compares blade paths at the same observation point. Vibration analysis examines frequency, amplitude and phase.",
    "At 300 rpm, what frequency occurs once per revolution?",
    "300 ÷ 60 = 5 Hz."
  ],
  [
    "12.4",
    "Transmission",
    599,
    "The main transmission reduces high engine speed to rotor speed and transmits torque. Ideally lower speed at equal power gives greater torque.",
    "What does a 10 to 1 reduction do to 3,000 rpm?",
    "The output turns at 300 rpm."
  ],
  [
    "12.5",
    "Airframe structures (ATA 51)",
    599,
    "Rotor forces pass through the mast support and transmission attachments into the fuselage. Repeated loading makes fatigue important.",
    "Why are load cycles significant?",
    "Repeated stresses can grow fatigue cracks."
  ],
  [
    "12.6",
    "Air conditioning (ATA 21)",
    599,
    "Cabin comfort depends on temperature, humidity and ventilation. Cooling air and replacing cabin air are different functions.",
    "Can recirculation alone supply fresh air?",
    "No. Fresh air requires an outside source."
  ],
  [
    "12.6.1",
    "Air supply",
    599,
    "Outside air may enter through vents or a forced supply. A fan provides flow even when forward speed is low.",
    "Why is forced ventilation useful in hover?",
    "There may be little ram airflow from forward motion."
  ],
  [
    "12.6.2",
    "Air conditioning",
    599,
    "A vapour-cycle cooler absorbs cabin heat at its evaporator and rejects heat outside at the condenser.",
    "Which heat exchanger cools cabin air?",
    "The evaporator."
  ],
  [
    "12.7",
    "Instruments/avionic systems",
    599,
    "Rotorcraft indications can include separate engine and rotor speeds. Their relationship depends on the drivetrain configuration.",
    "Why display rotor rpm separately?",
    "Rotor speed is a distinct operating quantity."
  ],
  [
    "12.7.1",
    "Instrument systems (ATA 31)",
    599,
    "A tachometer converts rotational information into a speed indication. A pulse sensor may generate several pulses per turn.",
    "A sensor gives 4 pulses per revolution at 20 pulses per second. Find rpm.",
    "20 ÷ 4 × 60 = 300 rpm."
  ],
  [
    "12.7.2",
    "Avionic systems",
    599,
    "Communication equipment exchanges messages. Navigation equipment determines position or guidance relative to a reference.",
    "What is the difference between heading and track?",
    "Heading is nose direction. Track is actual direction over the ground."
  ],
  [
    "12.8",
    "Electrical Power (ATA 24)",
    599,
    "A starter-generator can operate as a motor during starting and as an electrical source when mechanically driven.",
    "How does energy flow change between modes?",
    "Electrical to mechanical becomes mechanical to electrical."
  ],
  [
    "12.9",
    "Equipment and furnishings (ATA 25)",
    599,
    "Removable equipment changes payload distribution. Both mass and location affect the resulting centre of gravity.",
    "Can relocating a seat change the CG without changing mass?",
    "Yes. Its moment changes with position."
  ],
  [
    "12.10",
    "Fire Protection (ATA 26)",
    599,
    "A fire detection loop monitors a protected zone. An indication depends on the sensor response and associated processing.",
    "How does a zone indication differ from an exact location?",
    "It identifies the monitored region rather than a precise point."
  ],
  [
    "12.11",
    "Fuel Systems (ATA 28)",
    599,
    "Fuel feed supplies engines while tank venting permits pressure equalisation as liquid volume changes.",
    "Why does the gas space increase during consumption?",
    "Fuel removed from the tank leaves more unoccupied volume."
  ],
  [
    "12.12",
    "Hydraulic Power (ATA 29)",
    599,
    "Hydraulic assistance provides actuator force in response to small control inputs. The input command and energy source serve different purposes.",
    "What provides the assisting force?",
    "Hydraulic pressure acting over piston area."
  ],
  [
    "12.13",
    "Ice and Rain Protection (ATA 30)",
    599,
    "Ice on a rotating blade can alter both its aerofoil shape and mass distribution.",
    "Why can unequal ice accumulation affect vibration?",
    "It changes the balance of rotating mass and aerodynamic loads."
  ],
  [
    "12.14",
    "Landing Gear (ATA 32)",
    599,
    "Skids spread ground reactions through skid tubes and cross members. Wheels also allow rolling ground movement.",
    "What structural function do both share?",
    "Transferring ground reaction loads to the fuselage."
  ],
  [
    "12.15",
    "Lights (ATA 33)",
    599,
    "External lighting supports visibility and identification. Interior lighting must make instruments readable without excessive reflections.",
    "Why can a bright cockpit impair outside vision?",
    "Glare and reflections reduce contrast outside."
  ],
  [
    "12.17",
    "Integrated Modular Avionics (ATA 42)",
    599,
    "Shared avionics hardware can host multiple applications. Partition boundaries separate their memory and scheduled execution.",
    "Why reserve time for each application?",
    "To prevent one workload from consuming another function’s time."
  ],
  [
    "12.18",
    "On-board Maintenance Systems (ATA 45)",
    599,
    "Health and usage monitoring records loads, vibration and operating history. Trends give context to isolated readings.",
    "Why compare readings at similar operating conditions?",
    "Different conditions can change vibration independently of deterioration."
  ],
  [
    "12.19",
    "Information Systems (ATA 46)",
    599,
    "Electronic technical records associate information with a specific aircraft and time. Synchronisation reconciles local and central versions.",
    "Why is a timestamp useful?",
    "It helps establish the sequence and freshness of updates."
  ],
  [
    "13.1",
    "Theory of Flight",
    600,
    "Roll, pitch and yaw are rotations about body axes. An attitude sensor describes orientation while a rate sensor describes change in orientation.",
    "Does zero pitch rate imply level attitude?",
    "No. A constant nonzero pitch angle also gives zero pitch rate."
  ],
  [
    "13.2",
    "Structures – General Concepts (ATA 51)",
    600,
    "Loads enter structure through attachments. Local reinforcement spreads concentrated force over more material.",
    "For a fixed force, what happens when effective area doubles?",
    "Average direct stress halves."
  ],
  [
    "13.3",
    "Autoflight (ATA 22)",
    600,
    "An autopilot compares a selected target with measured motion. Its controller generates commands and feedback shows the resulting response.",
    "What is the error for a 10,000 ft target and 9,800 ft measured altitude?",
    "Target minus measured altitude is +200 ft."
  ],
  [
    "13.4",
    "Communication/Navigation (ATA 23/34)",
    600,
    "A bearing gives direction to or from a reference. DME supplies slant distance, which includes vertical separation.",
    "Directly above a DME station, is the reading necessarily zero?",
    "No. The vertical separation remains."
  ],
  [
    "13.5",
    "Electrical power (ATA 24)",
    600,
    "A rectifier converts AC to unidirectional current. An inverter converts DC to AC. A transformer changes AC voltage through magnetic coupling.",
    "Which device supplies AC from a DC source?",
    "An inverter."
  ],
  [
    "13.6",
    "Equipment and furnishings (ATA 25)",
    600,
    "Powered seats and cabin devices have mechanical attachments and electrical interfaces. A command input is separate from power supplied to the motor.",
    "Can a control signal alone deliver the motor’s required energy?",
    "No. The drive needs a power source."
  ],
  [
    "13.7",
    "Flight Controls",
    600,
    "Fly-by-wire systems translate pilot inputs into electrical commands. Control laws combine commands with measured aircraft state.",
    "What closes a position-control loop?",
    "Feedback reporting actual surface or actuator position."
  ],
  [
    "13.8",
    "Instruments (ATA 31)",
    600,
    "A pressure altimeter uses static pressure. A conventional airspeed indicator responds to the difference between total and static pressure.",
    "Which pressure source is common to both?",
    "Static pressure."
  ],
  [
    "13.9",
    "Lights (ATA 33)",
    600,
    "LED brightness depends on its drive. Pulse-width modulation changes average output by changing the fraction of time switched on.",
    "What does 25% duty cycle mean?",
    "The drive is on for one quarter of each period."
  ],
  [
    "13.10",
    "On-board maintenance systems (ATA 45)",
    600,
    "Central maintenance functions collect messages from multiple units. Time order can help distinguish an initial event from consequential indications.",
    "Why can several messages share a cause?",
    "Several units may depend on one source or bus."
  ],
  [
    "13.11",
    "Air conditioning and cabin pressurisation (ATA 21)",
    600,
    "A pressure controller uses measured conditions to regulate cabin pressure. Cabin altitude represents the equivalent altitude at that pressure.",
    "What happens to cabin altitude as cabin pressure falls?",
    "Equivalent cabin altitude rises."
  ],
  [
    "13.12",
    "Fire protection (ATA 26)",
    600,
    "A detection channel contains a sensor, wiring and processing logic. System fault monitoring and detection of a fire condition convey different information.",
    "Does a detector fault itself confirm a fire?",
    "No. It reports an issue with the monitoring channel."
  ],
  [
    "13.13",
    "Fuel systems (ATA 28, ATA 47)",
    600,
    "A capacitive fuel probe responds to the dielectric material around it. Tank geometry and fluid properties matter when translating that signal into quantity.",
    "Why can equal fuel heights represent different volumes?",
    "Tank cross-section may vary with height."
  ],
  [
    "13.14",
    "Hydraulic power (ATA 29)",
    600,
    "Pressure and quantity sensors describe different properties. A pressure transducer converts mechanical pressure into an electrical signal.",
    "Does a pressure reading directly state reservoir volume?",
    "No. Those quantities require different measurements."
  ],
  [
    "13.15",
    "Ice and rain protection (ATA 30)",
    600,
    "Ice detection provides information. Protection equipment applies energy or mechanical action to a protected region.",
    "Why distinguish sensing from protection?",
    "Detecting a condition does not remove it."
  ],
  [
    "13.16",
    "Landing gear (ATA 32)",
    600,
    "Position sensors provide information about gear and lock state. The selected lever position is a command rather than confirmation.",
    "Why use independent position feedback?",
    "The mechanism may not yet have reached the requested state."
  ],
  [
    "13.17",
    "Oxygen (ATA 35)",
    600,
    "Pressure monitoring indicates the gas pressure in a bottle. Temperature changes can alter pressure even at fixed gas mass and volume.",
    "Why compare readings at similar temperatures?",
    "Pressure depends on absolute temperature."
  ],
  [
    "13.18",
    "Pneumatic/vacuum (ATA 36)",
    600,
    "A pressure transducer may report absolute or gauge pressure. Gauge pressure is referenced to local ambient pressure.",
    "Absolute pressure is 130 kPa and ambient is 100 kPa. Find gauge pressure.",
    "30 kPa."
  ],
  [
    "13.19",
    "Water/waste (ATA 38)",
    600,
    "Tank level indication converts a sensing signal into a displayed quantity. Discrete switches indicate thresholds while continuous sensors can show intermediate values.",
    "Can a single full switch indicate exact half capacity?",
    "No. It reports one threshold state."
  ],
  [
    "13.20",
    "Integrated modular avionics (ATA 42)",
    600,
    "A shared processing module may support several functions. Logical partitioning and physical redundancy address different concerns.",
    "Does partitioning create a second physical computer?",
    "No. It separates functions within shared hardware."
  ],
  [
    "13.21",
    "Cabin systems (ATA 44)",
    600,
    "A cabin management system routes commands to addressed zones. Broadcast messages and zone-specific messages have different destinations.",
    "What distinguishes a zone selection?",
    "Only the selected group is addressed."
  ],
  [
    "13.22",
    "Information systems (ATA 46)",
    600,
    "Aircraft information services combine stored data and network access. A cached document may be readable even when disconnected.",
    "What must be checked about an offline copy?",
    "Its revision and applicability."
  ],
  [
    "14.1",
    "Engines",
    603,
    "A turbine engine converts energy in flowing gas into shaft power or jet thrust. A controller meters fuel in response to commands and sensed conditions.",
    "Which section extracts work from hot gas?",
    "The turbine."
  ],
  [
    "14.2",
    "Electric/electronic engine indication systems",
    603,
    "An engine indication chain includes a sensor, signal conditioning and a display. Percent speed represents a ratio to a reference rpm.",
    "At 75% of a 4,000 rpm reference, find actual speed.",
    "3,000 rpm."
  ],
  [
    "14.3",
    "Propeller systems",
    603,
    "A variable-pitch propeller changes blade angle to alter aerodynamic loading. Speed feedback lets a governor respond to changing conditions.",
    "What is the controlled quantity in constant-speed mode?",
    "Propeller rotational speed within governing limits."
  ],
  [
    "14.4",
    "Starting and ignition systems",
    603,
    "The starter supplies rotation. The ignition system supplies energy to initiate combustion. The two functions are distinct.",
    "Does starter rotation alone demonstrate combustion?",
    "No. Rotation and combustion are different events."
  ],
  [
    "15.1",
    "Fundamentals",
    603,
    "In the ideal Brayton cycle air is compressed, heated at constant pressure and expanded. In an open engine fresh air replaces the exhaust.",
    "Which process raises pressure before heat addition?",
    "Compression."
  ],
  [
    "15.2",
    "Engine performance",
    603,
    "Thrust depends on mass flow and velocity change, with a pressure term when exit and ambient pressures differ.",
    "Ignoring pressure thrust, what does 10 kg/s accelerated by 50 m/s produce?",
    "10 × 50 = 500 N."
  ],
  [
    "15.3",
    "Inlet",
    603,
    "An inlet delivers air to the compressor. A subsonic diffuser slows the flow and recovers static pressure while real losses reduce total pressure.",
    "Does static pressure recovery create total pressure?",
    "No. An unpowered real inlet loses some total pressure."
  ],
  [
    "15.4",
    "Compressors",
    603,
    "Axial compressor rotors add energy to air. Stators redirect and diffuse the flow before the next rotor.",
    "Which row receives shaft work directly?",
    "The rotating blade row."
  ],
  [
    "15.5",
    "Combustion section",
    603,
    "A combustor adds energy by burning fuel in compressed air. Only part of the airflow is required in the primary flame region.",
    "What role does dilution air play?",
    "It helps shape the gas temperature profile entering the turbine."
  ],
  [
    "15.6",
    "Turbine section",
    603,
    "Nozzle guide vanes direct gas onto rotor blades. The rotor extracts work and transfers it through a shaft.",
    "Where does extracted work go in a turbojet?",
    "Much of it drives the compressor and accessories."
  ],
  [
    "15.7",
    "Exhaust",
    603,
    "An exhaust nozzle converts available gas energy into directed motion. The remaining pressure difference at its exit also contributes to thrust.",
    "When is the exit pressure term zero?",
    "When exit pressure equals ambient pressure."
  ],
  [
    "15.8",
    "Bearings and seals",
    603,
    "Bearings locate rotating shafts and support loads. Seals control leakage between regions at different pressures.",
    "Which component primarily supports shaft loads?",
    "The bearing."
  ],
  [
    "15.9",
    "Lubricants and fuels",
    603,
    "Fuel supplies chemical energy. Lubricant reduces friction and carries heat. Viscosity describes resistance to flow.",
    "How does heating generally affect oil viscosity?",
    "It decreases as temperature rises."
  ],
  [
    "15.10",
    "Lubrication systems",
    603,
    "A dry-sump system stores most oil in a separate tank. Pressure supply and scavenge return form complementary paths.",
    "What is the purpose of the scavenge stage?",
    "Returning oil from collection areas to the system."
  ],
  [
    "15.11",
    "Fuel systems",
    603,
    "Fuel metering regulates the amount supplied for the demanded operating state. Atomisation breaks liquid into small droplets.",
    "Why do smaller droplets aid mixing?",
    "They give greater surface area for the same fuel volume."
  ],
  [
    "15.12",
    "Air systems",
    603,
    "Secondary air can cool turbine parts and provide sealing flows. Air taken from a compressor has already absorbed shaft work.",
    "Why does bleed extraction affect performance?",
    "Extracted air changes core mass flow and energy balance."
  ],
  [
    "15.13",
    "Starting and ignition systems",
    603,
    "A starter accelerates the rotating assembly. Ignition initiates burning and turbine work then contributes to acceleration.",
    "What does self-sustaining mean conceptually?",
    "The engine can maintain rotation without starter torque."
  ],
  [
    "15.14",
    "Engine indication systems",
    603,
    "Shaft speed, exhaust temperature and pressure ratio describe different aspects of engine operation.",
    "Why is N1 not a direct thrust measurement?",
    "It measures rotor speed relative to a reference."
  ],
  [
    "15.15",
    "Alternate turbine constructions",
    603,
    "Separate spools can rotate at different speeds. Each spool couples a turbine to its own compressor or fan group.",
    "Why use multiple spools?",
    "Different rotating groups can operate at more suitable speeds."
  ],
  [
    "15.16",
    "Turboprop engines",
    603,
    "A turboprop delivers most useful propulsive power through a propeller. Reduction gearing matches turbine and propeller speed ranges.",
    "Why not rotate both at the same high speed?",
    "Propeller tip speed and turbine efficiency impose different requirements."
  ],
  [
    "15.17",
    "Turboshaft engines",
    603,
    "A turboshaft delivers usable shaft power to an external load. A free power turbine is driven by gas flow without a rigid link to the gas generator.",
    "Are free turbine and gas generator speeds locked together?",
    "No. They are coupled through the gas stream."
  ],
  [
    "15.18",
    "Auxiliary power units (APUs)",
    603,
    "An auxiliary power unit can provide electrical or pneumatic services depending on installation. Its main purpose is supporting aircraft systems.",
    "Is an APU normally a main propulsion engine?",
    "No. It supplies auxiliary energy."
  ],
  [
    "15.19",
    "Power plant installation",
    603,
    "Engine mounts transmit weight, thrust and torque into the supporting structure. Flexible service interfaces accommodate relative movement.",
    "Why account for thermal expansion?",
    "Hot components change dimensions relative to cooler structures."
  ],
  [
    "15.20",
    "Fire protection systems",
    603,
    "Engine compartments use defined zones, separation and detection. A firewall limits spread between areas.",
    "How does a barrier differ from a detector?",
    "A barrier provides separation while a detector senses a condition."
  ],
  [
    "15.21",
    "Engine monitoring and ground operation",
    603,
    "Trend monitoring compares measurements over time at comparable conditions. Ambient temperature and power setting affect the observed values.",
    "Why correct for operating conditions?",
    "To distinguish normal environmental variation from a developing trend."
  ],
  [
    "15.22",
    "Engine storage and preservation",
    603,
    "Preservation addresses deterioration during inactivity. Humidity, exposure time and surface condition influence corrosion risk.",
    "Does zero operating time imply zero deterioration?",
    "No. Environmental exposure continues during storage."
  ],
  [
    "16.1",
    "Fundamentals",
    603,
    "A four-stroke piston engine completes intake, compression, power and exhaust in two crankshaft revolutions.",
    "How many crank degrees does one ideal stroke occupy?",
    "180°."
  ],
  [
    "16.2",
    "Engine performance",
    603,
    "Shaft power is torque times angular speed. Equal torque at twice the rotational speed gives twice the power.",
    "What is the SI unit of shaft power?",
    "The watt, equivalent to one joule per second."
  ],
  [
    "16.3",
    "Engine construction",
    603,
    "The piston transmits force through a connecting rod. Crankshaft geometry converts reciprocating motion to rotation.",
    "Which dimension is the distance between dead centres?",
    "Stroke."
  ],
  [
    "16.4",
    "Engine fuel systems",
    603,
    "A fuel system supplies fuel and controls the fuel-to-air relationship. Metering and distribution are separate functions.",
    "What does fuel metering determine?",
    "How much fuel is supplied under given conditions."
  ],
  [
    "16.4.1",
    "Carburettors",
    603,
    "Air accelerates through a carburettor venturi and static pressure falls. A pressure difference helps deliver fuel into the airflow.",
    "What happens to local air speed in the narrower section at low Mach number?",
    "It increases."
  ],
  [
    "16.4.2",
    "Fuel injection systems",
    603,
    "Fuel injection delivers metered fuel through nozzles. Distribution among cylinders affects the mixture each cylinder receives.",
    "Does total fuel flow alone reveal each cylinder’s mixture?",
    "No. Individual air and fuel distribution also matter."
  ],
  [
    "16.4.3",
    "Electronic engine control",
    603,
    "Electronic engine control uses sensor inputs and stored logic to determine commands such as injection timing.",
    "What separates a sensor from an actuator?",
    "A sensor measures state while an actuator produces a physical change."
  ],
  [
    "16.5",
    "Starting and ignition systems",
    603,
    "A spark-ignition engine needs a timed spark for successive combustion events. A magneto can generate ignition energy from mechanical rotation.",
    "What energy conversion occurs in the magneto?",
    "Mechanical energy becomes electrical energy."
  ],
  [
    "16.6",
    "Induction, exhaust and cooling systems",
    603,
    "Induction supplies the charge and exhaust carries spent gases away. Cooling transfers excess heat to the environment.",
    "Why do air-cooled cylinders use fins?",
    "Fins increase heat transfer area."
  ],
  [
    "16.7",
    "Supercharging/turbocharging",
    603,
    "Both superchargers and turbochargers increase intake pressure. Their drive energy comes from different sources.",
    "What normally drives a turbocharger compressor?",
    "A turbine extracting energy from exhaust gas."
  ],
  [
    "16.8",
    "Lubricants and fuels",
    603,
    "For spark-ignition petrol engines octane rating relates to resistance to knock. Oil viscosity is a separate lubricant property.",
    "Does a higher octane number directly indicate greater energy per litre?",
    "No. It describes knock resistance."
  ],
  [
    "16.9",
    "Lubrication systems",
    603,
    "Oil forms films between moving surfaces and transports heat. Temperature affects how easily it flows through restrictions.",
    "Why can pressure vary at the same engine speed?",
    "Oil temperature and viscosity can change."
  ],
  [
    "16.10",
    "Engine indication systems",
    603,
    "Cylinder head temperature measures the metal’s thermal state. Exhaust gas temperature measures the gas stream.",
    "Why can the readings respond at different rates?",
    "The metal and gas have different thermal inertia."
  ],
  [
    "16.11",
    "Power plant installation",
    603,
    "Engine mounts carry static weight and dynamic loads. Isolators can reduce vibration transmitted to the airframe.",
    "Why does a mount carry more than engine weight?",
    "Torque reactions and dynamic forces also act on it."
  ],
  [
    "16.12",
    "Engine monitoring and ground operation",
    603,
    "Comparing cylinder indications under similar conditions can reveal trends. One isolated measurement rarely identifies a unique cause.",
    "What does a baseline provide?",
    "A reference for assessing changes over time."
  ],
  [
    "16.13",
    "Engine storage and preservation",
    603,
    "Inactive cylinders and internal surfaces remain exposed to environmental effects. Moisture can contribute to corrosion.",
    "What determines the applicable preservation requirements?",
    "Current manufacturer data for the engine and storage conditions."
  ],
  [
    "16.14",
    "Alternative piston engine constructions",
    603,
    "An opposed engine places cylinder banks on opposite sides of the crankcase. A radial engine arranges cylinders around the crankshaft axis.",
    "Which arrangement resembles spokes around a hub?",
    "A radial engine."
  ],
  [
    "17.1",
    "Fundamentals",
    603,
    "A propeller blade is a rotating aerofoil. Its local velocity combines rotation and axial flow, so local inflow angle changes with radius.",
    "Why is a blade twisted?",
    "To provide suitable local angles of attack along its span."
  ],
  [
    "17.2",
    "Propeller construction",
    603,
    "A hub transfers blade loads to the shaft. The blade root carries centrifugal loading from material farther outboard.",
    "Why is the root heavily loaded?",
    "It supports the outward effect of much of the blade mass."
  ],
  [
    "17.3",
    "Propeller pitch control",
    603,
    "A governor compares actual rpm with a selected value. Varying blade pitch changes absorbed torque and therefore rpm.",
    "Which quantity changes to regulate speed?",
    "Blade pitch in a variable-pitch governing system."
  ],
  [
    "17.4",
    "Propeller synchronising",
    603,
    "Synchronisation matches rotational speeds. Synchrophasing also controls the relative angular positions of different propellers.",
    "Does equal rpm guarantee the desired phase difference?",
    "No. Equal rates can coexist with different phase offsets."
  ],
  [
    "17.5",
    "Propeller ice protection",
    603,
    "Ice changes blade shape and can create uneven mass distribution. Protection may use heat or fluid depending on design.",
    "Why can asymmetric accumulation cause vibration?",
    "Unequal rotating mass and aerodynamic loads disturb balance."
  ],
  [
    "17.6",
    "Propeller maintenance",
    603,
    "Static balance concerns mass distribution. Blade tracking compares the paths swept by corresponding blade points.",
    "Can equal tip paths alone prove correct balance?",
    "No. Geometric tracking and mass balance measure different properties."
  ],
  [
    "17.7",
    "Propeller storage and preservation",
    603,
    "A stored propeller can experience corrosion, moisture exposure and handling damage. Material and configuration determine the applicable preservation data.",
    "Why retain identification during storage?",
    "To connect the item to its history and applicable instructions."
  ]
];
const examples=[
  [
    "Original 80",
    "15% of 80",
    "New total 92",
    "Write 15% as 0.15 and multiply by the starting amount.",
    "The increase is 12.",
    "Add it to 80. To reverse the increase divide 92 by 1.15. Subtracting 15% of 92 would use the wrong base."
  ],
  [
    "F = ma",
    "Divide by m",
    "a = F/m",
    "To isolate a, remove the factor multiplying it.",
    "Division by the same nonzero mass preserves equality.",
    "For F = 48 N and m = 6 kg, a = 8 m/s². Substitute back to check that 6 × 8 gives 48."
  ],
  [
    "Length × 2",
    "Area × 4",
    "Volume × 8",
    "A square of side 3 cm has area 9 cm².",
    "At 6 cm it has area 36 cm².",
    "A cube expands in three directions, so its volume changes from 27 to 216 cm³. A length conversion must also be squared or cubed when converting area or volume."
  ],
  [
    "11 protons",
    "10 electrons",
    "Charge +1",
    "Count charges separately.",
    "The nucleus contributes eleven positive elementary charges while the electrons contribute ten negative ones.",
    "The remaining charge is positive. Adding a neutron instead would change mass without changing the charge."
  ],
  [
    "Walk 10 m east",
    "Walk 6 m west",
    "4 m east",
    "Distance adds the path lengths to give 16 m.",
    "Displacement uses direction, giving 10 − 6 = 4 m.",
    "Over eight seconds the average speed is 2 m/s but the average velocity is only 0.5 m/s east."
  ],
  [
    "40 N force",
    "0.25 m arm",
    "10 N·m",
    "Only the perpendicular distance to the line of action counts.",
    "If that line passes through the pivot the moment is zero even though the force is present.",
    "A second opposite moment can balance rotation without necessarily balancing translation."
  ],
  [
    "5 m/s initially",
    "2 m/s² for 4 s",
    "13 m/s finally",
    "Use v = u + at to obtain 5 + 8.",
    "The area beneath the velocity graph gives distance here.",
    "The rectangle contributes 20 m and the triangle contributes 16 m, giving a total of 36 m."
  ],
  [
    "6 kg at 4 m/s",
    "Stops in 2 s",
    "12 N average",
    "Initial momentum is 24 kg·m/s.",
    "Its change is −24 kg·m/s, so the mean force is −12 N along the chosen axis.",
    "Increasing the stopping time lowers the magnitude of the average force for the same change."
  ],
  [
    "0.02 m² inlet",
    "Flow 0.1 m³/s",
    "0.01 m² outlet",
    "At 5 m/s the inlet passes 0.02 × 5 cubic metres each second.",
    "The outlet speed must reach 10 m/s.",
    "If density varies substantially, conserve mass flow using density × area × speed instead."
  ],
  [
    "2 kg material",
    "Heat by 5 K",
    "10 kJ added",
    "For a specific heat capacity of 1 kJ/(kg·K), Q = mcΔT gives 2 × 1 × 5 = 10 kJ.",
    "Assume no change of phase and negligible losses.",
    "A 5 °C temperature difference is also 5 K."
  ],
  [
    "Air",
    "Glass surface",
    "Toward normal",
    "Reflection sends light back into its original medium. Refraction changes its direction at an oblique boundary when its speed changes.",
    "For a ray entering higher-index glass at an angle, speed and wavelength decrease but frequency stays fixed.",
    "At normal incidence speed still changes even though the direction does not."
  ],
  [
    "250 cycles/s",
    "Speed 340 m/s",
    "1.36 m wave",
    "Divide speed by frequency.",
    "If frequency doubles in the same medium at unchanged wave speed, wavelength halves.",
    "Amplitude affects the strength of a wave and is not its frequency."
  ],
  [
    "Negative charge",
    "Drift left",
    "Current right",
    "Moving a negative charge left transfers charge in the same conventional sense as moving a positive charge right.",
    "Random motion alone gives no preferred direction.",
    "The electric field introduces the average drift."
  ],
  [
    "Charge builds",
    "Potential rises",
    "Path appears",
    "On a fixed capacitance, V = Q/C.",
    "Doubling stored charge doubles voltage.",
    "When a path appears the charge can move in a short pulse, so a brief event can have appreciable peak current."
  ],
  [
    "6 coulombs",
    "3 seconds",
    "2 amperes",
    "If a source also delivers 24 J to those six coulombs, the voltage is 4 V.",
    "Multiply 4 V by 2 A to recover 8 W.",
    "Over three seconds this accounts for all 24 J."
  ],
  [
    "100 turns",
    "Flux changes",
    "2 V induced",
    "Electrical sources convert another form of energy. Electromagnetic induction produces an emf when the magnetic flux linking a circuit changes.",
    "A change of 0.001 Wb per turn over 0.05 s gives an average emf magnitude of 100 × 0.001 ÷ 0.05.",
    "Reversing the flux change reverses the induced polarity."
  ],
  [
    "12 V source",
    "0.2 Ω internal",
    "11 V terminal",
    "A real discharging source loses voltage inside its own resistance.",
    "At 5 A the internal drop is 1 V.",
    "The terminal voltage is the 12 V emf minus this drop. At zero current the idealised drop disappears."
  ],
  [
    "2 Ω and 4 Ω",
    "12 V series",
    "2 A shared",
    "Add the two resistances to obtain 6 Ω.",
    "Multiplying 2 A by each resistance gives 4 V and 8 V.",
    "Their sum matches the source. In parallel each branch would instead have the full 12 V."
  ],
  [
    "10 Ω wire",
    "Twice as long",
    "20 Ω wire",
    "For uniform material R = ρL/A.",
    "Now double the diameter at that longer length.",
    "Area increases by four, bringing resistance down from 20 Ω to 5 Ω. Diameter and area do not scale equally."
  ],
  [
    "3 A current",
    "4 Ω load",
    "36 W heat",
    "Substitute V = IR into P = VI to get P = I²R.",
    "At 6 A the same resistance dissipates 144 W.",
    "Doubling current multiplies the heating rate by four if resistance stays constant."
  ],
  [
    "2 μF and 3 μF",
    "Parallel at 10 V",
    "50 μC stored",
    "Parallel capacitors share voltage.",
    "The first stores 20 μC and the second 30 μC.",
    "Their charges add, so this combination acts like a single 5 μF capacitor at the same voltage."
  ],
  [
    "Uniform field",
    "Turn loop 60°",
    "Half the flux",
    "Measure the angle between the field and the surface normal.",
    "Flux = BA cos θ.",
    "Since cos 60° = 0.5, the loop intercepts half its maximum flux. At 90° the field lies along the surface."
  ],
  [
    "0.5 H coil",
    "Change 4 A/s",
    "2 V magnitude",
    "Use the magnitude L × rate of change of current.",
    "Increasing the rate doubles the induced voltage if the inductance stays fixed.",
    "The opposing polarity follows Lenz’s law."
  ],
  [
    "24 V supply",
    "20 V back emf",
    "4 V remaining",
    "A motor converts electrical energy into shaft work. A generator converts shaft work into electrical energy. Both rely on magnetic fields.",
    "In a simplified armature with 2 Ω resistance, the net 4 V gives 2 A.",
    "A lower speed gives less back emf for unchanged field, increasing armature current at the same supply voltage."
  ],
  [
    "10 V sine peak",
    "Divide by √2",
    "7.07 V RMS",
    "RMS gives the DC voltage that produces the same average heating in a resistor.",
    "The sine wave averages to zero over a cycle but its squared value stays nonnegative.",
    "The √2 conversion applies to a sine wave."
  ],
  [
    "3 Ω resistance",
    "4 Ω reactance",
    "5 Ω impedance",
    "For a series RL circuit, the resistive and reactive voltages are in quadrature.",
    "Use √(3² + 4²) instead of 3 + 4.",
    "A 10 V RMS supply therefore produces 2 A RMS."
  ],
  [
    "Input 120 V",
    "Turns 10 to 1",
    "Output 12 V",
    "At an ideal output of 12 V and 5 A the secondary supplies 60 VA.",
    "The primary current is 60 ÷ 120 = 0.5 A.",
    "Reducing voltage raises available current in the inverse ratio for equal apparent power."
  ],
  [
    "Slow variation",
    "Low-pass filter",
    "Less ripple",
    "A first-order RC low-pass passes low frequencies most strongly when the output is across the capacitor.",
    "At its cutoff the voltage amplitude is about 0.707 of the passband value.",
    "Higher frequencies are attenuated further."
  ],
  [
    "6 poles",
    "3,000 rpm",
    "150 Hz",
    "Six poles form three pairs.",
    "Convert 3,000 rpm to 50 turns per second, then multiply by three cycles per turn.",
    "The general relationship is f = poles × rpm ÷ 120."
  ],
  [
    "1,500 rpm field",
    "1,440 rpm rotor",
    "4% slip",
    "The difference is 60 rpm.",
    "Divide by synchronous speed, 1,500 rpm, then multiply by 100.",
    "Using rotor speed in the denominator gives a different quantity. This example describes induction motoring."
  ],
  [
    "Donor atoms",
    "Mobile electrons",
    "N-type region",
    "A donor contributes an electron that can move through the lattice.",
    "The ionised donor remains fixed.",
    "In a P-type material, missing valence electrons behave like mobile positive holes."
  ],
  [
    "Positive half",
    "Diode conducts",
    "Load pulse",
    "A junction diode conducts strongly under sufficient forward bias. Reverse current is normally small before breakdown.",
    "An ideal diode passes the forward half and blocks the reverse half.",
    "A real conducting diode has a voltage drop, so the peak across a resistive load is smaller than the source peak."
  ],
  [
    "Base 0.2 mA",
    "Gain 100",
    "Collector 20 mA",
    "In a simple active-region model multiply base current by current gain.",
    "The result requires sufficient supply and load headroom.",
    "A saturated switch does not keep following that linear approximation."
  ],
  [
    "Input signals",
    "On-chip circuit",
    "Output signal",
    "An integrated circuit contains many interconnected devices on one substrate. An analogue amplifier and a digital counter can both be ICs.",
    "A comparator illustrates how an IC can accept analogue inputs and provide a two-state output.",
    "The state indicates which voltage is greater, without reporting the numerical difference."
  ],
  [
    "Top copper",
    "Plated via",
    "Bottom copper",
    "A track ending at a via may continue on a different layer.",
    "Two tracks that appear to cross in a plan view need not connect.",
    "Connectivity depends on copper layers and actual junctions."
  ],
  [
    "Target 20°",
    "Feedback 15°",
    "Error +5°",
    "As measured position approaches 20°, the error decreases.",
    "If it passes to 22°, the error becomes −2°.",
    "A negative-feedback loop uses this reversal to oppose overshoot."
  ],
  [
    "Pressure",
    "Transducer",
    "Displayed value",
    "The transducer produces an electrical representation.",
    "Processing scales it into engineering units.",
    "A valid electrical signal with incorrect scaling can still produce a plausible but wrong display."
  ],
  [
    "Hex 2D",
    "2 × 16 + 13",
    "Decimal 45",
    "The right digit D means 13 and the left digit counts groups of 16.",
    "In binary, 2 becomes 0010 and D becomes 1101.",
    "Joining the groups gives 00101101."
  ],
  [
    "0–8 V range",
    "3 bits",
    "8 intervals",
    "An ideal uniform converter with eight bins across 8 V has a 1 V bin width.",
    "A reading in the 3 to below 4 V interval maps to code 011 when counting from zero.",
    "The code cannot preserve every analogue detail."
  ],
  [
    "Source",
    "Shared bus",
    "Receiver",
    "A message can carry a quantity, its identity and validity information.",
    "Two equal numeric values need not mean the same thing.",
    "Units and status must be interpreted according to the bus definition."
  ],
  [
    "Inputs 1 and 1",
    "AND versus XOR",
    "1 versus 0",
    "AND requires both inputs high.",
    "XOR requires unequal inputs.",
    "Test the remaining pairs 00, 01 and 10 to construct a truth table rather than relying on the gate name alone."
  ],
  [
    "Input port",
    "CPU and RAM",
    "Output port",
    "A processor executes instructions, memory stores data and input/output interfaces connect external devices.",
    "For a temperature display the input port supplies a code.",
    "The CPU uses a stored conversion rule and temporary data, then sends the converted value to the display interface."
  ],
  [
    "Fetch",
    "Decode",
    "Execute",
    "An addition instruction identifies an operation and operands.",
    "The arithmetic unit produces the sum, and the destination register stores it.",
    "A clock cycle is a timing unit, not necessarily one complete instruction."
  ],
  [
    "Current inputs",
    "Stored state",
    "Next state",
    "A latch can hold a previous bit after the input changes.",
    "A combinational gate has no stored bit.",
    "This explains why two counters with identical present inputs may show different totals."
  ],
  [
    "A B C A B C",
    "Time slots",
    "Separate signals",
    "Each source owns a repeating slot.",
    "In a six-slot interval each of three equally allocated sources receives two slots.",
    "A lost frame reference could make the receiver assign a sample to the wrong source."
  ],
  [
    "Light source",
    "Fibre core",
    "Photodetector",
    "A transmitter converts electrical information to modulated light.",
    "The fibre carries the optical signal and the detector converts it back.",
    "Optical loss reduces received power even though the information is digital."
  ],
  [
    "Pixel array",
    "Colour channels",
    "Image",
    "A 1,280 × 720 display has 921,600 pixel positions.",
    "Resolution describes spatial detail.",
    "Refresh rate describes how often the image can update, so increasing one does not necessarily increase the other."
  ],
  [
    "Charge",
    "Brief discharge",
    "Hidden damage",
    "A static event may affect a thin insulating layer in a device.",
    "The device can still pass a simple functional check while its long-term reliability has changed.",
    "Sensitivity varies with design."
  ],
  [
    "Hardware ID",
    "Software build",
    "Configuration",
    "Controlled software has an identified version and approved applicability. Two units with identical hardware can have different functions loaded.",
    "Two units with matching part numbers can carry different software revisions.",
    "Reproducible configuration records connect the unit, installed version and applicable release data, rather than relying on appearance."
  ],
  [
    "Source",
    "Coupling path",
    "Affected unit",
    "A varying magnetic field can induce unwanted voltage in a nearby loop.",
    "Distinguish the emitter, the route by which energy couples and the susceptible receiver.",
    "A symptom alone does not identify the source."
  ],
  [
    "One sensor",
    "Shared data",
    "Two displays",
    "Two screens can agree because they use the same input.",
    "Agreement is stronger evidence when the measurements are independent.",
    "Redundant displays do not necessarily mean redundant sensing."
  ],
  [
    "Carbon content",
    "Microstructure",
    "Properties",
    "Hardness resists indentation while toughness concerns energy absorbed before fracture.",
    "A very hard material can still be brittle.",
    "These terms answer different engineering questions."
  ],
  [
    "Equal volume",
    "Different density",
    "Different mass",
    "For a volume of 100 cm³, an alloy of density 2.7 g/cm³ has mass 270 g.",
    "At 4.5 g/cm³ the same volume has mass 450 g.",
    "Equal dimensions alone do not establish equal strength."
  ],
  [
    "Fibres",
    "Matrix",
    "Composite",
    "A fibre can be strong along its axis but needs support against movement within a part.",
    "The matrix holds the arrangement and transfers load.",
    "The resulting material can have different properties in different directions."
  ],
  [
    "0° layer",
    "90° layer",
    "Cross-ply panel",
    "A longitudinal layer mainly supports loading along its fibres.",
    "Turning a second layer through 90° gives reinforcement across the panel.",
    "Stacking order also affects bending behaviour."
  ],
  [
    "Long fibres",
    "Grain direction",
    "Unequal response",
    "A load along the grain acts along continuous fibres.",
    "Across the grain it relies more on the bonds between fibres.",
    "Moisture changes can also produce different dimensional changes along and across grain."
  ],
  [
    "Air pressure",
    "Fabric tension",
    "Supporting ribs",
    "Imagine a tensioned membrane between two supports.",
    "Pressure deflects the membrane and the resulting tension transmits force to the edges.",
    "The support spacing affects how much the surface deflects."
  ],
  [
    "Anode",
    "Electrolyte",
    "Cathode",
    "Metal atoms at the anode lose electrons.",
    "Electrons travel through the metallic connection while ions carry charge through the electrolyte.",
    "Removing either conducting path interrupts this galvanic circuit."
  ],
  [
    "Applied load",
    "Fastener shank",
    "Sheet contact",
    "A transverse load causes shear in the shank and local compression at the hole.",
    "Increasing contact area lowers average bearing stress for the same load.",
    "Different failure modes can coexist in one joint."
  ],
  [
    "Pitch 1.5 mm",
    "Two starts",
    "Lead 3 mm",
    "Lead equals pitch times the number of starts.",
    "A double-start thread advances two pitches per revolution.",
    "Four turns in this ideal example correspond to 12 mm of axial travel."
  ],
  [
    "Tightened joint",
    "Bolt stretches",
    "Members compress",
    "In a simplified elastic joint the bolt behaves like a stretched spring.",
    "The connected members are compressed.",
    "Preload is the internal force that exists before a separate external service load is applied."
  ],
  [
    "Preload",
    "Retention",
    "Different roles",
    "Two joints can resist rotation by different means.",
    "One may use prevailing friction while another uses a physical stop.",
    "Neither mechanism alone tells you the actual tensile load in the fastener."
  ],
  [
    "Two sheets",
    "One interface",
    "Single shear",
    "A fastener through two overlapping plates has one nominal shear plane.",
    "A symmetrical three-member joint can provide two shear planes.",
    "Actual load sharing depends on geometry and stiffness."
  ],
  [
    "Tube end",
    "Seal interface",
    "Union body",
    "A threaded nut may draw two sealing surfaces together.",
    "The threads then supply clamping force while the mating seat contains the fluid.",
    "This explains why thread type alone cannot identify a sealing principle."
  ],
  [
    "10 N/mm",
    "4 mm movement",
    "40 N",
    "An elastic spring stores energy when deflected. In its linear range force is proportional to displacement.",
    "For a linear spring the force grows from zero to 40 N.",
    "Stored energy is the triangular area beneath the force–deflection line, ½ × 40 × 0.004 = 0.08 J."
  ],
  [
    "Shaft weight",
    "Radial load",
    "Bearing housing",
    "A horizontal shaft’s weight acts across its axis.",
    "A separate axial force acts along the shaft.",
    "A combined load has both components, which explains why direction matters in bearing selection."
  ],
  [
    "15 teeth",
    "45 teeth",
    "Speed ÷ 3",
    "At 900 rpm input, the driven gear turns at 300 rpm.",
    "Two external gears turn in opposite directions.",
    "Ignoring losses the slower shaft transmits three times the torque at equal power."
  ],
  [
    "Pull one run",
    "Pulley turns",
    "Other run returns",
    "A closed cable loop uses an opposing run to reverse motion.",
    "A pulley redirects tension, while a quadrant can turn linear movement into angular displacement.",
    "The cable itself does not transmit a useful push."
  ],
  [
    "Current",
    "Contact resistance",
    "Local heating",
    "A contact carrying 5 A with resistance 0.02 Ω dissipates I²R = 0.5 W.",
    "At 10 A it dissipates 2 W.",
    "Heat production is local even when the rest of the conductor has lower resistance."
  ],
  [
    "Hazard",
    "Exposure",
    "Consequence",
    "Consider a trailing cable across a walkway.",
    "The cable is the hazard, people passing it create exposure and a fall is a possible consequence.",
    "Separating those ideas helps explain why reducing exposure can reduce risk without removing the hazard."
  ],
  [
    "Tool issued",
    "Work recorded",
    "Return verified",
    "A record showing six tools issued and five returned leaves one item unresolved.",
    "That discrepancy identifies a question to investigate.",
    "It does not establish that the missing item is inside an aircraft."
  ],
  [
    "True 10.00",
    "Indicated 10.08",
    "Error +0.08",
    "Subtract the reference from the indication to obtain signed error.",
    "Five identical readings can demonstrate repeatability while all five remain biased.",
    "Precision describes scatter rather than agreement with the reference."
  ],
  [
    "Paper 35 mm",
    "Scale 1 to 4",
    "Object 140 mm",
    "The ratio compares drawing size with actual size.",
    "Multiply a true-scale drawing length by four in this example.",
    "A resized print may no longer preserve scale, so written dimensions and revision information matter."
  ],
  [
    "Hole 20.04",
    "Shaft 19.98",
    "Gap 0.06 mm",
    "This is diametral clearance.",
    "If both centres coincide, the radial gap on each side is half as much.",
    "For toleranced parts, minimum clearance uses the smallest hole and largest shaft."
  ],
  [
    "Wire number",
    "Connector pin",
    "Destination",
    "A schematic may show a continuous electrical connection even when several connectors physically divide the run.",
    "A route drawing adds position and support information.",
    "Each representation answers a different question."
  ],
  [
    "Five centres",
    "Four gaps",
    "80 mm span",
    "Five centres at 20 mm pitch occupy 4 × 20 = 80 mm from first centre to last.",
    "End margins are separate dimensions.",
    "Counting the centres as intervals would overstate the span."
  ],
  [
    "Two endpoints",
    "Relative motion",
    "Flexible link",
    "A vibrating unit and a fixed structure may move relative to one another.",
    "A suitable flexible connection can accommodate movement.",
    "The pressure rating alone does not describe flexibility, chemical compatibility or temperature limits."
  ],
  [
    "Free 85 mm",
    "Loaded 80 mm",
    "5 mm change",
    "Free length describes a spring without external load. Loaded length depends on force and spring stiffness.",
    "The difference is deflection, not the total spring length.",
    "Under a 60 N change in load the average stiffness across that interval is 12 N/mm, assuming the response is linear."
  ],
  [
    "Inner race",
    "Rolling elements",
    "Outer race",
    "The load travels through small contact regions between elements and races.",
    "A cage separates adjacent elements.",
    "The cage is not the principal path transferring shaft load to the housing."
  ],
  [
    "Drive reverses",
    "Gap closes",
    "Output turns",
    "The driver first leaves one tooth flank, travels through clearance and then contacts the other flank.",
    "During that small movement the output can remain still.",
    "This differs from elastic shaft twist under load."
  ],
  [
    "Temperature",
    "Length change",
    "Tension change",
    "Expansion of the supporting structure changes the separation between cable endpoints.",
    "The cable also expands.",
    "The difference between these changes matters more than the expansion of either component considered alone."
  ],
  [
    "Material ID",
    "Process history",
    "Properties",
    "Two panels of the same nominal thickness might be rolled metal and a laminate.",
    "A permanent bend in one and an internal separation in the other reflect different structures.",
    "Material identity changes how evidence is interpreted."
  ],
  [
    "Outside longer",
    "Neutral layer",
    "Inside shorter",
    "A flat blank formed around a bend has different final surface lengths.",
    "Bend allowance refers to the arc at the neutral layer.",
    "The neutral layer need not lie exactly halfway through the thickness."
  ],
  [
    "Face sheet",
    "Core",
    "Face sheet",
    "A sandwich panel separates stiff skins with a light core.",
    "The skins carry much of the bending tension and compression while the core transfers shear.",
    "Skin-to-core separation can interrupt that transfer."
  ],
  [
    "Digital model",
    "Thin slices",
    "Layered part",
    "A 20 mm tall ideal model printed in 0.2 mm layers needs 100 layers.",
    "Reducing the layer thickness increases layer count.",
    "Surface detail and material properties also depend on process conditions."
  ],
  [
    "2 kg at 1 m",
    "6 kg at 3 m",
    "CG at 2.5 m",
    "Total mass is 8 kg and the mass moment is 2 × 1 + 6 × 3 = 20 kg·m.",
    "Divide 20 by 8.",
    "The result lies closer to the heavier item, a useful reasonableness check."
  ],
  [
    "Temperature drop",
    "Condensation",
    "Moisture exposure",
    "An aircraft on the ground is still exposed to wind, moisture and temperature changes. Storage duration changes the importance of these effects.",
    "A surface cooled below the local dew point can collect water even inside a sheltered space.",
    "Duration and environmental history can therefore matter independently of operating hours."
  ],
  [
    "Item identity",
    "Observation",
    "Disposition",
    "An observation describes what was found.",
    "An evaluation compares it with applicable criteria.",
    "A disposition records an authorised decision. Confusing these stages can turn an assumption into an apparent approval."
  ],
  [
    "Event recorded",
    "Loads considered",
    "Scope defined",
    "A hard landing and a lightning encounter involve different physical effects.",
    "The first concerns mechanical load paths and the second may involve electrical and thermal effects.",
    "Applicable approved data determines the actual assessment."
  ],
  [
    "Task revision",
    "Aircraft effectivity",
    "Applicable task",
    "A newly revised document can still describe a different aircraft variant.",
    "Revision answers which edition is in use.",
    "Effectivity answers which aircraft, serial numbers or configurations the instruction covers."
  ],
  [
    "Task reference",
    "Last verified step",
    "Open item",
    "A handover separates finished work, open work and unresolved questions. Precise references let the next shift recover the same context.",
    "Compare “inspection underway” with a record identifying an exact task and the last confirmed stage.",
    "The second gives the next person a verifiable starting point without implying unconfirmed work is complete."
  ],
  [
    "Same airspeed",
    "Density halves",
    "Pressure halves",
    "Use q = ½ρV².",
    "At 50 m/s and 1.2 kg/m³, q is 1,500 Pa.",
    "At 0.6 kg/m³ it is 750 Pa. This comparison holds true airspeed fixed, not indicated airspeed."
  ],
  [
    "Dynamic pressure",
    "Area × coefficient",
    "Lift force",
    "Lift acts perpendicular to relative airflow and drag acts parallel to it. Both depend on speed, density, area and aerodynamic coefficients.",
    "With q = 500 Pa, area 10 m² and lift coefficient 0.6, L = qS × CL = 3,000 N.",
    "Changing the angle of attack can change the coefficient even when speed remains fixed."
  ],
  [
    "Level turn",
    "60° bank",
    "Lift = 2W",
    "Resolve lift vertically.",
    "In a steady coordinated level turn the vertical component L cos φ balances weight.",
    "At 60° the cosine is 0.5. The other component provides the inward acceleration."
  ],
  [
    "Speed 250 m/s",
    "Sound 320 m/s",
    "Mach 0.781",
    "Divide the two speeds expressed in the same units.",
    "If the local sound speed falls, Mach increases even at constant true airspeed.",
    "Absolute temperature affects the sound speed in air."
  ],
  [
    "Disturbance",
    "Restoring moment",
    "Damped response",
    "A restoring initial moment indicates positive static stability.",
    "Observe successive peaks to judge the dynamic behaviour.",
    "Peaks of 8°, 4° and 2° show decreasing amplitude, while growing peaks indicate divergence."
  ],
  [
    "Person",
    "Task interface",
    "Observed action",
    "Two identical-looking labels can make a selection error more likely.",
    "A human-factors review considers legibility, layout and workload as well as the final action.",
    "The interface helps explain why the error was plausible."
  ],
  [
    "Attention fixed",
    "Cue overlooked",
    "Delayed response",
    "Imagine concentrating on a difficult calculation while a nearby message changes.",
    "The eyes may face the display without conscious processing of the change.",
    "This distinguishes physical visibility from attention."
  ],
  [
    "Leader speaks",
    "Group agrees",
    "Doubt withheld",
    "Group expectations can shape individual judgement. A strong authority gradient can discourage someone from voicing doubt.",
    "A group may reach apparent consensus because one member assumes everybody else knows more.",
    "Independent observations gathered before discussion help reveal whether agreement reflects separate evidence."
  ],
  [
    "Short sleep",
    "Slower response",
    "More omissions",
    "Fatigue affects sustained attention, particularly during monotonous tasks.",
    "A person may briefly compensate with effort but still experience unpredictable lapses.",
    "Feeling confident is not a measurement of vigilance."
  ],
  [
    "High noise",
    "Masked syllable",
    "Wrong number",
    "Fifteen and fifty differ in sounds that can be difficult to separate in noise.",
    "A repeat-back exposes the receiver’s interpretation.",
    "A nod confirms only that an interaction occurred."
  ],
  [
    "Step completed",
    "Interruption",
    "Place lost",
    "Remembering a future intention is called prospective memory.",
    "After an interruption a familiar sequence may restart at the wrong point.",
    "A recorded completion marker reduces the need to rely on recall alone."
  ],
  [
    "“Bay 50”",
    "“Bay 15?”",
    "Correction",
    "A receiver can repeat the wrong number with confidence.",
    "The sender compares it with the intended number, corrects it and waits for an accurate repeat.",
    "The final comparison is the essential step."
  ],
  [
    "Correct plan",
    "Wrong control",
    "Slip",
    "A person intends to choose A but touches B.",
    "That differs from deliberately selecting B because of incorrect knowledge, which is a mistake.",
    "Forgetting to choose anything could be a lapse."
  ],
  [
    "Report",
    "Risk control",
    "Review evidence",
    "Suppose reports of confusing labels fall after a redesign.",
    "Before concluding that risk fell, compare the number of tasks and reporting conditions.",
    "Fewer reports alone may also reflect reduced reporting."
  ],
  [
    "Time pressure",
    "Rushed decision",
    "Independent pause",
    "Several contributors can combine.",
    "Pressure may shorten communication, while fatigue may make an omission harder to notice.",
    "A mitigation should address the actual pathway rather than simply telling people to concentrate."
  ],
  [
    "EU regulation",
    "Annex or Part",
    "Specific point",
    "Regulation 1321/2014 contains several annexes.",
    "Annex III is Part-66 and Annex IV is Part-147.",
    "A precise reference distinguishes the governing requirement from associated acceptable means and guidance."
  ],
  [
    "Licence scope",
    "Organisation scope",
    "Authorisation",
    "An individual licence identifies a category and relevant ratings or limitations.",
    "An organisation’s scope and its authorisation define another boundary.",
    "Possessing one document cannot expand the limits of the others."
  ],
  [
    "Approved scope",
    "Exposition",
    "Recorded work",
    "The approval identifies the permitted scope.",
    "The exposition describes organisation, responsibilities and procedures.",
    "Records provide evidence of what was actually performed. These are three different kinds of evidence."
  ],
  [
    "Aircraft context",
    "Applicable rules",
    "Eligible privileges",
    "Consider an individual working outside an approved organisation.",
    "The analysis starts with the aircraft and operational context, then the applicable continuing-airworthiness provisions.",
    "A licence by itself does not establish that the arrangement is permitted."
  ],
  [
    "Equipment status",
    "Operating context",
    "MEL provisions",
    "An operator’s MEL is specific to its operation and aircraft.",
    "A master MEL provides a basis for its development.",
    "Neither document should be treated as an unrestricted list of equipment that can be ignored."
  ],
  [
    "Type design",
    "Individual aircraft",
    "Continuing status",
    "Design approval addresses the approved configuration.",
    "Individual airworthiness documentation relates to a particular aircraft.",
    "Its continuing status depends on ongoing compliance, not merely the original issue of a document."
  ],
  [
    "Usage history",
    "Due requirements",
    "Planned work",
    "An item may have calendar, flying-hour and cycle constraints.",
    "Ten short flights and one long flight can add equal hours but different cycle counts.",
    "Each applicable limit must be considered in its own units."
  ],
  [
    "Finding",
    "Cause addressed",
    "Effect checked",
    "A correction fixes a particular discrepancy.",
    "A corrective action addresses the cause to reduce recurrence.",
    "Reviewing later samples can show whether the original pattern has actually changed."
  ],
  [
    "Origin authority",
    "Agreement scope",
    "Recognition",
    "A bilateral arrangement may cover only specified products, organisations and activities.",
    "The presence of an agreement alone cannot establish acceptance of every document.",
    "Its current scope and conditions matter."
  ],
  [
    "Authorised change",
    "Revision history",
    "Trusted record",
    "A signed-in user may be allowed to read a record without authority to alter it.",
    "Access permissions govern actions, audit history supports accountability and backups support recovery.",
    "These measures serve different objectives."
  ],
  [
    "Camber rises",
    "Higher maximum CL",
    "Lower stall speed",
    "High-lift devices alter wing geometry. Increased camber can raise the maximum lift coefficient and reduce stall speed for a given weight.",
    "For fixed weight, density and area, stall speed varies inversely with the square root of maximum lift coefficient.",
    "If that coefficient increases by 44%, the speed ratio becomes 1 ÷ 1.2, about 0.83."
  ],
  [
    "Distributed lift",
    "Wing root",
    "Fuselage",
    "Lift enters the wing over its surface.",
    "Internal shear and bending transfer the load towards the attachment structure.",
    "The root carries the combined effect of loads farther outboard."
  ],
  [
    "Skin",
    "Stringers",
    "Frames",
    "Longitudinal stiffeners support skin against local buckling.",
    "Transverse frames maintain cross-sectional shape and distribute concentrated forces.",
    "The skin can also carry shear rather than serving only as a covering."
  ],
  [
    "Pressure 50 kPa",
    "Area 0.2 m²",
    "Force 10 kN",
    "Pressure difference multiplied by projected area gives resultant normal force on a flat panel.",
    "Here 50,000 × 0.2 gives 10,000 N.",
    "The surrounding structure distributes this load."
  ],
  [
    "2 kN at 4 m",
    "Lever arm",
    "8 kN·m root",
    "The same concentrated force at 2 m gives only 4 kN·m.",
    "Real lift is distributed.",
    "Its equivalent resultant acts at the centre of that load distribution."
  ],
  [
    "Tail force",
    "Distance to CG",
    "Pitch moment",
    "Horizontal stabilising surfaces contribute to pitch stability. A vertical fin contributes to directional stability.",
    "A modest tail force can produce a large moment because the tail is far from the centre of gravity.",
    "Doubling the moment arm halves the force needed for an equal moment."
  ],
  [
    "Surface deflects",
    "Lift changes",
    "Rolling moment",
    "Different lift on the two wings produces roll.",
    "Changes in drag may also produce yaw.",
    "This coupling explains why a control movement can influence more than one axis."
  ],
  [
    "Engine thrust",
    "Pylon fittings",
    "Wing structure",
    "A suspended engine introduces thrust, weight and rotational loads at attachment points.",
    "The nacelle shapes airflow around components while the pylon carries major attachment loads.",
    "Their functions overlap physically but differ structurally."
  ],
  [
    "Inflow exceeds outflow",
    "Air mass rises",
    "Pressure rises",
    "Conditioning controls temperature and ventilation. Pressurisation controls cabin pressure through the balance between supply and discharge.",
    "At fixed cabin volume and approximately constant temperature, accumulating air raises pressure.",
    "Equal mass inflow and outflow can maintain steady pressure even though air is continuously replaced."
  ],
  [
    "Sensor output",
    "Processing unit",
    "Several displays",
    "A central processing fault can influence several display units together.",
    "Conversely, a local display issue may affect only one presentation.",
    "These are conceptual possibilities, not a diagnostic procedure."
  ],
  [
    "Static pressure",
    "Air data",
    "Altitude display",
    "A fall in static pressure generally corresponds to a higher pressure altitude.",
    "The displayed altitude depends on the selected pressure reference.",
    "Temperature deviations can make true height differ from indicated height."
  ],
  [
    "Measured position",
    "Planned leg",
    "Cross-track error",
    "A navigation receiver obtains measurements. A flight management system can combine these with other sources and a stored route.",
    "A flight management function can compare estimated position with a defined route segment.",
    "The perpendicular displacement from the desired path is cross-track error, distinct from distance remaining to the destination."
  ],
  [
    "28 V bus",
    "Two 4 A loads",
    "224 W total",
    "Parallel loads receive the bus voltage.",
    "The source current is 8 A when both loads draw 4 A.",
    "The total power is 28 × 8 = 224 W, ignoring distribution losses."
  ],
  [
    "Occupant inertia",
    "Restraint",
    "Floor track",
    "During acceleration the restraint transmits force into the seat or anchor.",
    "The load then passes through attachments into the supporting structure.",
    "A strong belt alone cannot describe the complete load path."
  ],
  [
    "Heat or smoke",
    "Detection signal",
    "Crew indication",
    "A heat detector responds to temperature conditions while a smoke detector senses combustion products.",
    "Protected zones and detector principles differ.",
    "Indication is separate from any extinguishing action."
  ],
  [
    "Pilot input",
    "Control linkage",
    "Surface response",
    "A mechanical system can transmit movement through rods or cables.",
    "A powered system can use the command to control energy from another source.",
    "The source of command is different from the source of actuator power."
  ],
  [
    "Left 200 kg",
    "Transfer 20 kg",
    "Left 180 kg",
    "If the right tank starts at 100 kg it ends at 120 kg.",
    "Total mass stays at 300 kg in this transfer-only example.",
    "The mass distribution and corresponding moments have changed."
  ],
  [
    "Area doubles",
    "Same pressure",
    "Force doubles",
    "For a piston, F = pA and ideal speed = Q/A.",
    "At constant pressure and flow, doubling area doubles force but halves speed.",
    "Their product stays consistent with hydraulic power pQ."
  ],
  [
    "Water droplets",
    "Cold surface",
    "Ice formation",
    "Anti-icing aims to prevent ice accumulation. De-icing removes ice already formed. Rain removal serves visibility.",
    "Ice changes surface geometry and can disturb airflow before a large thickness is visible.",
    "Preventing accretion and shedding accumulated ice address distinct stages of the process."
  ],
  [
    "Moving aircraft",
    "Brake work",
    "Thermal energy",
    "Kinetic energy is ½mv².",
    "At the same mass, doubling ground speed quadruples the energy to be dissipated in an ideal stop.",
    "Actual energy is shared among several mechanisms."
  ],
  [
    "Position light",
    "Viewing direction",
    "Orientation cue",
    "Position lights indicate orientation. Landing lights illuminate the path while anti-collision lights improve conspicuity.",
    "An observer uses the colour and location of visible lights to infer aircraft orientation.",
    "A forward-directed landing light serves a different purpose by illuminating an external area."
  ],
  [
    "Pressure 80 kPa",
    "Oxygen about 21%",
    "About 16.8 kPa",
    "For dry air, multiply the total pressure by oxygen mole fraction.",
    "At 100 kPa the corresponding value is about 21 kPa.",
    "The fraction is similar while partial pressure differs."
  ],
  [
    "Source 150 kPa",
    "Ambient 100 kPa",
    "50 kPa gauge",
    "The source value here is absolute pressure.",
    "A system at 80 kPa absolute would instead be 20 kPa below that ambient pressure.",
    "Vacuum measurements always need a stated reference."
  ],
  [
    "Fresh supply",
    "Service point",
    "Waste collection",
    "The supply route carries potable water to a point of use.",
    "The collection route carries used water or waste away.",
    "Flow direction, separation and storage are distinct aspects of the system."
  ],
  [
    "Event time",
    "Stored message",
    "Context review",
    "Built-in tests can record fault codes and operating context. A recorded symptom can have several underlying causes.",
    "A stored fault may describe an earlier event even when the present indication is normal.",
    "Time, operating conditions and source identity distinguish historical evidence from current state."
  ],
  [
    "Shared hardware",
    "Partition A",
    "Partition B",
    "Integrated modular avionics hosts several functions on shared computing resources. Partitioning limits interference between hosted functions.",
    "Two applications can occupy the same physical module while receiving separate memory and execution windows.",
    "If the hardware itself becomes unavailable, several functions may be affected together."
  ],
  [
    "Crew selection",
    "Zone controller",
    "Cabin output",
    "Cabin systems coordinate passenger services, announcements and crew interfaces. Control commands and audio may use separate paths.",
    "A command addressed to one cabin zone can change local lighting while other zones retain their settings.",
    "An all-zone command differs in destination rather than necessarily in data format."
  ],
  [
    "Server revision",
    "Local copy",
    "Version check",
    "A file downloaded on Monday remains readable on Tuesday even if the source was revised overnight.",
    "Availability describes access.",
    "Revision comparison establishes whether the local copy is current."
  ],
  [
    "Rotation 180 m/s",
    "Forward 40 m/s",
    "220 vs 140 m/s",
    "At opposite lateral positions a simplified calculation adds or subtracts forward speed from local rotational speed.",
    "The difference in relative airflow contributes to dissymmetry of lift.",
    "Flapping and cyclic pitch influence the actual distribution."
  ],
  [
    "Collective 6°",
    "Cyclic ±2°",
    "8° versus 4°",
    "Think of cyclic pitch as a variation around the collective value.",
    "Two opposite positions in this example have 8° and 4°.",
    "Raising collective by 1° shifts both values upward without changing their difference."
  ],
  [
    "240 rpm",
    "4 turns per second",
    "4 Hz per rev",
    "A once-per-revolution feature repeats four times per second.",
    "For a three-blade rotor the blade-passing frequency is 12 Hz.",
    "A frequency identifies a repetition rate, not a unique cause."
  ],
  [
    "Input 6,000 rpm",
    "Reduction 20 to 1",
    "Output 300 rpm",
    "One output turn takes twenty input turns.",
    "With ideal power conservation the slower output has twenty times the input torque.",
    "Actual friction reduces the available output power."
  ],
  [
    "Rotor thrust",
    "Mast support",
    "Cabin structure",
    "Concentrated loads from the rotor system must enter a larger airframe.",
    "Frames and fittings distribute them.",
    "Alternating loads can produce many stress cycles during a relatively short flight."
  ],
  [
    "Warm outside air",
    "Heat removed",
    "Cooler cabin",
    "Cabin comfort depends on temperature, humidity and ventilation. Cooling air and replacing cabin air are different functions.",
    "Cabin temperature depends on heat entering and leaving the occupied space.",
    "Solar heating and occupants add heat even when the ambient temperature stays unchanged."
  ],
  [
    "Forward flight",
    "Hover",
    "Different ram flow",
    "Forward motion can create a pressure difference at a suitable inlet.",
    "In still-air hover the same forward-motion contribution is absent.",
    "A powered fan supplies a separate pressure difference."
  ],
  [
    "Evaporator",
    "Compressor",
    "Condenser",
    "The refrigerant absorbs heat as it evaporates.",
    "Compression raises its pressure and temperature.",
    "At the condenser it rejects heat. An expansion device reduces pressure before the next evaporator pass."
  ],
  [
    "Engine tachometer",
    "Gear train",
    "Rotor tachometer",
    "Rotorcraft indications can include separate engine and rotor speeds. Their relationship depends on the drivetrain configuration.",
    "A fixed transmission ratio links speeds when coupled.",
    "A display may normalise each shaft to its own reference, so equal percentage readings need not mean equal revolutions per minute."
  ],
  [
    "Sensor 60 Hz",
    "6 pulses per turn",
    "600 rpm",
    "Divide pulses per second by six to get ten turns per second.",
    "Multiply by sixty to convert to rpm.",
    "Treating pulse frequency as shaft frequency would overstate speed sixfold."
  ],
  [
    "Heading 090°",
    "Wind drift",
    "Track 095°",
    "Heading describes where the nose points.",
    "Track describes the path over the ground.",
    "The five-degree difference in this example can arise from lateral wind even with constant heading."
  ],
  [
    "Battery energy",
    "Motor torque",
    "Shaft rotation",
    "In starting mode current produces torque.",
    "In generating mode the driven shaft supplies mechanical power and electrical power becomes the output.",
    "Conversion losses occur in both directions."
  ],
  [
    "15 kg equipment",
    "Move aft 2 m",
    "Moment +30 kg·m",
    "Removable equipment changes payload distribution. Both mass and location affect the resulting centre of gravity.",
    "For unchanged total mass of 1,000 kg the longitudinal CG shifts 30 ÷ 1,000 = 0.03 m aft, using aft-positive arms.",
    "The item was moved rather than added."
  ],
  [
    "Protected region",
    "Sensing element",
    "Zone warning",
    "A fire detection loop monitors a protected zone. An indication depends on the sensor response and associated processing.",
    "A detector monitoring an extended region can identify the affected zone without locating a precise point.",
    "Zone coverage and spatial resolution are separate properties of a detection system."
  ],
  [
    "Fuel withdrawn",
    "Gas space grows",
    "Pressure response",
    "In a rigid sealed container an expanding gas space tends to lose pressure at constant temperature.",
    "A vented tank permits pressure equalisation.",
    "This model explains the purpose of venting."
  ],
  [
    "Command movement",
    "Pressure difference",
    "Assisted motion",
    "Hydraulic assistance provides actuator force in response to small control inputs. The input command and energy source serve different purposes.",
    "At 5 MPa acting on 0.0002 m², an ideal piston develops 1,000 N.",
    "The pilot input commands the movement while the hydraulic supply provides most of the mechanical work."
  ],
  [
    "Extra mass",
    "Rotating radius",
    "Periodic force",
    "Ice on a rotating blade can alter both its aerofoil shape and mass distribution.",
    "An offset mass produces a rotating force proportional to mass, radius and angular speed squared.",
    "Equal added masses at opposite positions can balance mass effects without restoring the original aerofoil shape."
  ],
  [
    "Ground reaction",
    "Skid tube",
    "Cross member",
    "Skids spread ground reactions through skid tubes and cross members. Wheels also allow rolling ground movement.",
    "Two equal ground reactions would ideally support half the total static weight each on level ground with symmetric loading.",
    "Unequal CG position shifts that distribution."
  ],
  [
    "Light source",
    "Windshield reflection",
    "Reduced contrast",
    "External lighting supports visibility and identification. Interior lighting must make instruments readable without excessive reflections.",
    "Light reflected from a transparent surface adds brightness over the outside scene.",
    "A faint external object can become harder to distinguish even while the internal display becomes brighter."
  ],
  [
    "20 ms frame",
    "5 ms allocation",
    "25% time share",
    "A partition assigned five milliseconds every twenty receives one quarter of that schedule.",
    "Time partitioning concerns access to processing time.",
    "Memory partitioning concerns access to stored information."
  ],
  [
    "Recorded rpm",
    "Vibration spectrum",
    "Trend comparison",
    "Health and usage monitoring records loads, vibration and operating history. Trends give context to isolated readings.",
    "A pattern at the same shaft order can shift in frequency when rpm changes.",
    "Comparing readings at equivalent speeds reduces the chance of interpreting a normal speed change as deterioration."
  ],
  [
    "Record created",
    "Offline interval",
    "Reconciliation",
    "Two copies may each acquire updates while disconnected.",
    "A timestamp helps sequence changes but does not prove which entry is correct.",
    "Identity, revision and authorised review also matter."
  ],
  [
    "Roll rate 5°/s",
    "Time 4 s",
    "Roll change 20°",
    "In a simple single-axis example, integrate constant rate by multiplying by time.",
    "An initial 10° bank becomes 30° for the same direction of roll.",
    "Rate alone does not give absolute attitude."
  ],
  [
    "Force 600 N",
    "Area 30 mm²",
    "20 MPa average",
    "Loads enter structure through attachments. Local reinforcement spreads concentrated force over more material.",
    "Dividing force by area gives 20 N/mm², equal to 20 MPa.",
    "Local stress near a hole can exceed the average because the load path changes around the opening."
  ],
  [
    "Target 5,000 ft",
    "Measured 4,850 ft",
    "Error +150 ft",
    "At 5,050 ft the same subtraction gives −50 ft.",
    "The sign tells the controller which side of the target it is on.",
    "Actual control logic can also use rates and limits."
  ],
  [
    "Horizontal 4 NM",
    "Vertical 3 NM",
    "Slant 5 NM",
    "Use a right triangle after expressing both axes in nautical miles.",
    "The slant range is √(4² + 3²).",
    "Close to a station the vertical separation can be a significant part of that distance."
  ],
  [
    "AC source",
    "Rectification",
    "DC distribution",
    "A rectifier changes current direction characteristics.",
    "Filtering reduces ripple and regulation controls output variation.",
    "These functions may share one unit but explain different aspects of its output."
  ],
  [
    "Switch command",
    "Motor controller",
    "Seat movement",
    "A low-energy command can request movement.",
    "The motor draws power from its supply and the mechanism converts shaft rotation to seat displacement.",
    "Command presence and available drive power are separate observations."
  ],
  [
    "Demand 10°",
    "Feedback 8°",
    "2° difference",
    "A position loop compares commanded and actual displacement.",
    "As the feedback moves toward the demand the difference shrinks.",
    "Position feedback describes movement already achieved rather than pilot intention."
  ],
  [
    "Total 102 kPa",
    "Static 100 kPa",
    "Difference 2 kPa",
    "The sensed pressure difference is 2,000 Pa.",
    "In the incompressible approximation V = √(2q/ρ).",
    "Using 1.25 kg/m³ gives about 56.6 m/s. Compressibility changes this relationship at higher speeds."
  ],
  [
    "Cycle 10 ms",
    "On for 3 ms",
    "30% duty",
    "Divide on-time by period.",
    "At unchanged pulse amplitude, increasing on-time raises average drive.",
    "The repetition frequency in this example is 1 ÷ 0.01 = 100 Hz."
  ],
  [
    "Common bus event",
    "Several messages",
    "Time correlation",
    "Two messages occurring together can reflect one upstream interruption.",
    "A common timestamp supports investigating a relationship but cannot by itself prove causation.",
    "Message origin matters as well."
  ],
  [
    "Cabin 80 kPa",
    "Outside 60 kPa",
    "Positive 20 kPa",
    "A pressure controller uses measured conditions to regulate cabin pressure. Cabin altitude represents the equivalent altitude at that pressure.",
    "Subtract external pressure from internal pressure.",
    "If external pressure falls by another 5 kPa while cabin pressure stays constant, differential pressure rises to 25 kPa even though cabin altitude is unchanged."
  ],
  [
    "Detection loop",
    "Signal processing",
    "Status indication",
    "A detection channel contains a sensor, wiring and processing logic. System fault monitoring and detection of a fire condition convey different information.",
    "Processing distinguishes reported conditions from information about channel health.",
    "An unavailable measurement cannot be interpreted as evidence that the monitored condition is absent."
  ],
  [
    "Fuel 100 L",
    "Density 0.8 kg/L",
    "Mass 80 kg",
    "Multiply volume by density.",
    "A tank volume measurement does not uniquely determine mass if density varies.",
    "This is why a quantity display may need information in addition to liquid level."
  ],
  [
    "0–10 MPa",
    "0–5 V signal",
    "2 V gives 4 MPa",
    "For this hypothetical linear sensor each volt represents 2 MPa.",
    "Multiply the measured 2 V by the scale factor.",
    "A sensor with a nonzero offset would require subtracting that offset first."
  ],
  [
    "Sensor input",
    "Controller logic",
    "Protection output",
    "A detector reports a sensed condition.",
    "A controller interprets inputs and may request a protection function.",
    "A command indication and independent confirmation of the physical effect are different kinds of information."
  ],
  [
    "Selection",
    "Transition",
    "Position feedback",
    "An actuator takes time to travel.",
    "During transit the selected and measured positions can differ.",
    "The distinction explains why command indications and position indications appear separately."
  ],
  [
    "Temperature 300 K",
    "Temperature 330 K",
    "Pressure × 1.10",
    "For fixed mass and volume in an ideal gas, absolute pressure scales with absolute temperature.",
    "Divide 330 by 300.",
    "Celsius values cannot be used directly in this ratio."
  ],
  [
    "Absolute 75 kPa",
    "Ambient 95 kPa",
    "Gauge −20 kPa",
    "The negative gauge result means the system is below surrounding pressure.",
    "Its absolute pressure remains positive.",
    "A vacuum indication can express this same difference as a positive magnitude."
  ],
  [
    "Empty switch",
    "Mid switch",
    "Full switch",
    "Tank level indication converts a sensing signal into a displayed quantity. Discrete switches indicate thresholds while continuous sensors can show intermediate values.",
    "Several discrete sensors can describe ranges instead of a continuous number.",
    "A level between two thresholds is known only within that interval unless another measurement provides more detail."
  ],
  [
    "Application A",
    "Shared processor",
    "Application B",
    "A shared processing module may support several functions. Logical partitioning and physical redundancy address different concerns.",
    "Two logically separated applications can still depend on one physical resource.",
    "Software partitioning limits interference but does not necessarily remove common hardware dependencies."
  ],
  [
    "Zone address",
    "Lighting message",
    "Local response",
    "A controller can send the same brightness command to different destinations.",
    "The address selects the receiving group while the payload specifies brightness.",
    "These fields answer different questions."
  ],
  [
    "Cached edition",
    "Network update",
    "New edition",
    "Aircraft information services combine stored data and network access. A cached document may be readable even when disconnected.",
    "A stored file can remain available during loss of connectivity.",
    "When connectivity returns the publication identifier and revision distinguish a new edition from another copy of the previous one."
  ],
  [
    "Sensor input",
    "Control schedule",
    "Metered fuel",
    "A control computer compares measured conditions with a demand.",
    "Fuel flow affects gas energy and shaft response, which changes the next set of measurements.",
    "This is a closed feedback path."
  ],
  [
    "Raw pulses",
    "Speed conversion",
    "Percent N1",
    "If 90 pulses per second represent three pulses per turn, actual speed is 1,800 rpm.",
    "Relative to a fictional 3,000 rpm reference that is 60%.",
    "The reference is specific to the display definition."
  ],
  [
    "Torque increases",
    "Rotor accelerates",
    "Governor response",
    "If driving torque exceeds resisting torque the propeller accelerates.",
    "A governing system changes blade loading to restore balance within its range.",
    "Constant speed does not imply constant torque."
  ],
  [
    "Starter energy",
    "Ignition energy",
    "Combustion energy",
    "The starter supplies rotation. The ignition system supplies energy to initiate combustion. The two functions are distinct.",
    "The starter supplies mechanical rotation while the ignition system initiates the flame.",
    "After combustion develops, chemical energy in the fuel supplies much more energy than the initiating spark."
  ],
  [
    "Compression",
    "Heat addition",
    "Expansion",
    "Follow one parcel of air.",
    "The compressor increases pressure and temperature.",
    "Fuel releases heat in the combustor. The turbine extracts part of the gas energy and the remaining flow can produce jet thrust."
  ],
  [
    "Flow 20 kg/s",
    "Speed rise 80 m/s",
    "1,600 N",
    "Thrust depends on mass flow and velocity change, with a pressure term when exit and ambient pressures differ.",
    "For a simplified single stream with equal inlet and outlet mass flow and no pressure term, thrust equals mass flow times exit speed minus inlet speed in brackets.",
    "An increase in mass flow also raises thrust for the same velocity change."
  ],
  [
    "Fast inlet flow",
    "Diffusion",
    "Slower flow",
    "In a low-speed ideal diffuser, decreasing velocity reduces dynamic pressure.",
    "More pressure appears as static pressure.",
    "Real losses mean the downstream total pressure is usually lower than at entry."
  ],
  [
    "Stage ratio 1.5",
    "Stage ratio 1.4",
    "Overall 2.1",
    "Pressure ratios multiply across successive stages.",
    "An inlet total pressure of 100 kPa becomes 150 kPa and then 210 kPa in this simplified example.",
    "Adding the ratios would give the wrong result."
  ],
  [
    "Primary region",
    "Mixing region",
    "Turbine inlet",
    "Combustion needs local conditions that sustain a flame.",
    "Additional air mixes with hot products to influence the temperature distribution reaching the turbine.",
    "The overall engine mixture differs from the local flame mixture."
  ],
  [
    "Hot gas",
    "Rotor torque",
    "Shaft work",
    "A rotating turbine delivers power according to torque times angular speed.",
    "At 100 N·m and 200 rad/s, mechanical power is 20 kW.",
    "The rotating shaft transfers that power to its connected load."
  ],
  [
    "Exit pressure",
    "Ambient pressure",
    "Pressure thrust",
    "A pressure difference of 5,000 Pa across 0.2 m² gives a pressure contribution of 1,000 N.",
    "This term is added to the momentum contribution.",
    "When pressures match it vanishes."
  ],
  [
    "Compressor shaft",
    "Bearing reaction",
    "Support case",
    "The shaft transfers radial and axial loads into supporting structures through bearings.",
    "Seals manage flows across adjacent pressure regions.",
    "Support and leakage control are distinct design functions."
  ],
  [
    "Oil warms",
    "Viscosity changes",
    "Flow changes",
    "Viscosity describes internal resistance to shear.",
    "A warmer liquid lubricant generally flows more readily under the same pressure difference.",
    "Fuel heating value instead describes chemical energy per unit mass."
  ],
  [
    "Tank",
    "Bearing region",
    "Scavenge return",
    "A supply stage feeds oil to lubricated regions.",
    "Returning oil can contain entrained air and occupy more volume.",
    "Scavenge capacity and pressure supply therefore serve different requirements."
  ],
  [
    "Fuel mass flow",
    "Heating value",
    "Heat release rate",
    "Fuel metering regulates the amount supplied for the demanded operating state. Atomisation breaks liquid into small droplets.",
    "An illustrative 0.1 kg/s flow at 40 MJ/kg corresponds to 4 MW of chemical power.",
    "Only a portion appears as useful mechanical or propulsive power because energy also leaves in exhaust and losses."
  ],
  [
    "Compressor air",
    "Cooling path",
    "Hot component",
    "Compressed air can be cooler than the hot gas passing a turbine.",
    "Heat can move from the component into the cooling stream.",
    "Diverting compressed air also affects the main gas path."
  ],
  [
    "Motor torque",
    "Turbine torque",
    "Sustained rotation",
    "Net torque determines acceleration.",
    "The simplified balance subtracts compressor demand and losses from available turbine and starter torques.",
    "Once turbine work covers internal demand, external torque is no longer needed to sustain speed."
  ],
  [
    "Inlet 100 kPa",
    "Outlet 180 kPa",
    "Ratio 1.8",
    "A pressure ratio divides absolute pressures at specified stations.",
    "Subtraction would give an 80 kPa difference instead.",
    "EPR station definitions depend on engine design and cannot be assumed from the number alone."
  ],
  [
    "Outer shaft",
    "Inner shaft",
    "Independent speeds",
    "Concentric shafts share an axis but need not rotate together.",
    "Each turbine drives its corresponding compressor group.",
    "Gas passing between groups still couples their aerodynamic behaviour."
  ],
  [
    "Turbine 12,000",
    "Reduction 10 to 1",
    "Propeller 1,200",
    "In rpm the output speed is one tenth the input speed.",
    "Ignoring losses torque increases tenfold.",
    "Reduction allows two rotating groups to operate at very different suitable speeds."
  ],
  [
    "Gas generator",
    "Free turbine",
    "Output shaft",
    "The gas generator provides energetic flow to a mechanically separate turbine.",
    "The power turbine extracts shaft work for an external load.",
    "A mechanical connection between the two rotor groups is not required."
  ],
  [
    "Small turbine",
    "Generator",
    "Electrical loads",
    "A generator supplying 20 kW at 80% efficiency would require 25 kW of mechanical input.",
    "The missing 5 kW appears as losses.",
    "This example describes conversion efficiency rather than any specific APU rating."
  ],
  [
    "Hot section",
    "Thermal growth",
    "Relative movement",
    "Engine mounts transmit weight, thrust and torque into the supporting structure. Flexible service interfaces accommodate relative movement.",
    "A one-metre ideal member with expansion coefficient 12 × 10⁻⁶ per kelvin grows 1.2 mm over a 100 K rise.",
    "Connected parts can grow differently because their temperatures and materials differ."
  ],
  [
    "Protected zone",
    "Fire barrier",
    "Adjacent zone",
    "Detection provides information, suppression acts on the fire and a barrier limits spread.",
    "These functions complement each other.",
    "A physical boundary still needs to accommodate services passing between regions."
  ],
  [
    "First reading",
    "Matched conditions",
    "Trend over time",
    "Suppose three comparable values are 500, 504 and 508 in the same units.",
    "The steady increase is a trend, not a diagnosis.",
    "Without comparable power and ambient conditions the change is harder to interpret."
  ],
  [
    "Moist air",
    "Cold metal",
    "Condensation",
    "When air next to metal cools below its dew point, liquid moisture may form.",
    "Long periods of inactivity can leave surfaces exposed.",
    "Calendar duration is therefore relevant even when running hours stay fixed."
  ],
  [
    "0° to 180°",
    "180° to 360°",
    "360° to 720°",
    "The ideal intake and compression strokes occupy the first revolution.",
    "Power and exhaust occupy the second.",
    "A four-cylinder four-stroke engine with evenly spaced firing events has one firing event every 180 crank degrees."
  ],
  [
    "Torque 100 N·m",
    "Speed 1,800 rpm",
    "Power 18.85 kW",
    "Convert rpm to revolutions per second and multiply by 2π to obtain radians per second.",
    "Here angular speed is about 188.5 rad/s.",
    "Multiply by torque and divide by 1,000 for kilowatts."
  ],
  [
    "Bore 8 cm",
    "Stroke 10 cm",
    "503 cm³ swept",
    "Swept volume equals circular piston area times stroke.",
    "Use radius 4 cm to get π × 4² × 10.",
    "A four-cylinder engine with these dimensions displaces approximately 2.01 litres in total."
  ],
  [
    "Air 15 kg",
    "Fuel 1 kg",
    "Ratio 15 to 1",
    "An air–fuel ratio compares masses, not liquid volumes.",
    "Adding fuel at the same air mass reduces the numerical ratio and makes the mixture richer.",
    "The example defines a ratio, not an operating target."
  ],
  [
    "Narrow passage",
    "Higher speed",
    "Lower pressure",
    "Airflow through a venturi creates a pressure difference relative to the fuel supply.",
    "The local pressure and evaporation effects can both influence temperature.",
    "The venturi does not create fuel pressure by itself."
  ],
  [
    "Metered supply",
    "Distribution",
    "Cylinder nozzles",
    "If four branches share 24 units of flow equally, each receives six.",
    "A total of 24 is also possible with 5, 5, 7 and 7.",
    "The total alone cannot confirm equal distribution."
  ],
  [
    "Temperature data",
    "Stored logic",
    "Calculated demand",
    "A controller can combine speed, pressure and temperature instead of relying on one signal.",
    "A mapped value is selected or interpolated and used to calculate a command.",
    "The command is distinct from measured response."
  ],
  [
    "Shaft rotation",
    "Magnetic flux",
    "Spark energy",
    "A rotating magnetic system changes flux in the windings.",
    "Rapid field changes help produce the voltage needed for a spark.",
    "Electrical energy ultimately comes from the mechanical drive in a magneto."
  ],
  [
    "Combustion heat",
    "Metal surfaces",
    "Cooling medium",
    "Heat must pass through cylinder material before entering air or coolant.",
    "Increasing external area provides more contact with the cooling medium.",
    "Temperature differences and airflow also influence heat rejection."
  ],
  [
    "Exhaust flow",
    "Turbine wheel",
    "Compressor wheel",
    "These two wheels share a shaft in a turbocharger.",
    "More compressed intake air can increase charge density, although compression also raises temperature.",
    "Cooling the charge helps increase density at a given pressure."
  ],
  [
    "Fuel property",
    "Knock resistance",
    "Octane rating",
    "Knock concerns abnormal auto-ignition of remaining unburnt mixture after normal ignition begins.",
    "Pre-ignition refers to ignition before the intended spark.",
    "The two describe different timing and mechanisms."
  ],
  [
    "Oil supply",
    "Moving surface",
    "Heat carried away",
    "A lubricant film separates moving surfaces and can transport thermal energy.",
    "Oil passing through a cooler transfers some energy to another medium.",
    "Temperature, pressure and flow are related but separate quantities."
  ],
  [
    "Hot gas",
    "Probe response",
    "Displayed EGT",
    "Cylinder head temperature measures the metal’s thermal state. Exhaust gas temperature measures the gas stream.",
    "A small probe can respond to gas-temperature changes faster than a massive cylinder head.",
    "Two indicators may therefore show changes on different time scales even during the same event."
  ],
  [
    "Piston forces",
    "Engine mounts",
    "Airframe",
    "Reciprocating masses repeatedly accelerate and decelerate.",
    "Their reactions travel through the engine and mount system.",
    "An isolator changes how much vibration reaches the structure at different frequencies."
  ],
  [
    "Baseline 100",
    "Later value 106",
    "Change +6%",
    "Subtract the baseline and divide by the baseline before multiplying by 100.",
    "This percentage describes a measured change only.",
    "It is not an acceptance limit for any aircraft engine."
  ],
  [
    "Inactive period",
    "Humidity cycles",
    "Surface exposure",
    "A sheltered engine can still experience temperature changes.",
    "Air and metal need not warm or cool at the same rate.",
    "That difference can permit condensation even when no rain reaches the equipment."
  ],
  [
    "Opposed layout",
    "Radial layout",
    "Different packaging",
    "Opposed cylinders extend to either side of a crankcase, giving a relatively flat outline.",
    "Radial cylinders surround the axis, producing a different frontal area.",
    "Layout alone does not determine the combustion cycle."
  ],
  [
    "Radius 0.5 m",
    "Radius 1.0 m",
    "Speed doubles",
    "A propeller blade is a rotating aerofoil. Its local velocity combines rotation and axial flow, so local inflow angle changes with radius.",
    "At 10 revolutions per second the first point travels about 31.4 m/s and the second about 62.8 m/s.",
    "The axial component may be similar, so the resultant flow angle changes along the blade."
  ],
  [
    "Blade mass",
    "Rotational load",
    "Hub attachment",
    "For a small mass element the radial force scales as mass × radius × angular speed squared.",
    "Doubling rotational speed gives four times the required centripetal force.",
    "The root supports many such elements."
  ],
  [
    "Selected rpm",
    "Speed error",
    "Pitch response",
    "In ordinary positive-thrust governing, increasing blade angle generally increases load at a given speed and inflow.",
    "The governor varies loading to balance engine torque.",
    "This is a conceptual relationship within the governing range."
  ],
  [
    "Equal rpm",
    "Different phase",
    "Fixed offset",
    "Two propellers can both turn at 1,200 rpm while one reference blade stays 30° ahead of the other.",
    "Synchronisation removes speed difference.",
    "Synchrophasing also manages that angular offset."
  ],
  [
    "Ice on one blade",
    "Unequal loading",
    "Vibration",
    "Ice changes blade shape and can create uneven mass distribution. Protection may use heat or fluid depending on design.",
    "Accumulated material affects mass distribution while surface roughness changes aerodynamic loads.",
    "Even if the same mass accumulates on each blade, the aerofoil shape can still be degraded."
  ],
  [
    "Blade tip A",
    "Blade tip B",
    "Path comparison",
    "Tracking compares corresponding points relative to a common plane.",
    "Balancing considers mass distribution about the axis.",
    "A geometrically straight blade can still differ in mass from its neighbour."
  ],
  [
    "Item identity",
    "Storage history",
    "Applicable records",
    "The same model can have multiple serial numbers and configurations.",
    "Recording the identity connects preservation status, time and history to the correct component.",
    "Appearance alone cannot establish that history."
  ]
];
