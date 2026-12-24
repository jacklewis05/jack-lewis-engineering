import {
  HardHat,
  Egg,
  Gift,
  Car,
  Clock,
  Gamepad2,
  Droplets,
  Sprout,
  Cog,
  MountainSnow,
  Bike,
  Waves,
  Sailboat,
  Zap,
  Globe,
  Speaker,
  Lightbulb,
} from "lucide-react";

/* ============================================================================
   YOUR CONTENT — this is the only file you need to edit.

   Everything on the site comes from this file: your intro, experience,
   projects, skills, and contact info. Change the text between the quote marks
   and save. Keep the quote marks, commas, and brackets where they are.

   Quick guide:
   - New job/role?       Copy one block in EXPERIENCE and edit it.
   - New project?        Copy one block in COMPLETED_PROJECTS (or
                         ONGOING_PROJECTS) and edit it. Put its photos in a
                         new folder in public/images/.
   - Finished a project? Cut its block from ONGOING_PROJECTS and paste it into
                         COMPLETED_PROJECTS.

   ICONS: each project has a small icon. You can use any icon from
   https://lucide.dev/icons — add its name to the `import` list at the very
   top of this file, then use it as `icon: TheIconName`.
============================================================================ */

export const PROFILE = {
  name: "John Lewis",
  title: "Mechanical Design, Mechatronics, and Biomechanics",
  status: "BUILDING // UVA MECH-E + EE MINOR, '28",
  location: "Charlottesville, VA",
  headshot: "/images/site/headshot.jpg",
  bio: "I'm a mechanical engineering student at the University of Virginia, minoring in electrical engineering. I love turning ideas into physical things, from impact test rigs and race car chassis parts to small mechatronic gadgets. When I'm not in class or in the shop, you'll find me skiing, training for triathlons, or mountain biking.",
  email: "jalewis434@gmail.com",
  linkedin: "https://www.linkedin.com/in/johnlewis05",
  resume: "/resume/John_Lewis_Resume.pdf",
  contactHeadline:
    "Working on something in mechanical design or mechatronics? Let's talk.",
};

/* ----------------------------------------------------------------------------
   EXPERIENCE — the vertical timeline. Most recent first.
   `summary` is always visible; `details` show when someone clicks
   "View details". `projects` (optional) lists project ids to link to, so
   an interviewer can jump from the role straight to the work.
---------------------------------------------------------------------------- */
export const EXPERIENCE = [
  {
    id: "cab",
    org: "Center for Applied Biomechanics, UVA",
    role: "Undergraduate Researcher",
    dates: "May 2026 — Present",
    tag: "Research / Impact Biomechanics",
    summary:
      "Designing and running motorcycle helmet impact tests to study head and shoulder kinematics during crashes.",
    details: [
      "Designed multiple motorcycle helmet impact test rigs in SolidWorks, including an inverted pendulum simulating rider rotation at speeds up to 12.2 m/s and two drop-tower systems to compare international helmet standards.",
      "Produced machine-shop drawings and performed FEA to validate components under impact loading.",
      "Designed and 3D printed a shoulder surrogate integrated with a Hybrid III 50th-percentile male head form to investigate shoulder effects on helmeted head kinematics.",
      "Conducted instrumented helmet testing using VICON motion capture, Hybrid III sensors, load cells, and DAS, measuring linear and rotational acceleration and velocity during impact.",
      "Processed and visualized experimental data in MATLAB, compared head-response metrics across test configurations, and presented findings to faculty.",
    ],
    projects: ["helmet-impact-rigs"],
    stack: ["SolidWorks", "FEA", "MATLAB", "VICON", "Hybrid III", "3D Printing"],
  },
  {
    id: "gizmologists",
    org: "Gizmologists, UVA",
    role: "President, formerly Mechanical Lead",
    dates: "Aug 2024 — Present",
    tag: "Mechatronics / Leadership",
    summary:
      "Leading a 30-member team building small mechatronic projects.",
    details: [
      "Lead a 30-member multidisciplinary team building small mechatronic projects, after leading its mechanical design and CAD organization.",
      "Designed and built a clock with a gantry, stepper motors, and a servo-driven stylus that writes the time on pressure-sensitive boards, using an Arduino and C/C++.",
      "Train new members in SolidWorks, prototyping, and mechanical design practices to increase participation in club projects.",
    ],
    stack: ["SolidWorks", "Arduino", "C/C++", "Stepper Motors", "Prototyping"],
    projects: ["smart-globe", "feather-pen-clock", "button-game"],
  },
  {
    id: "motorsports",
    org: "Virginia Motorsports",
    role: "Chassis Team Member",
    dates: "Aug 2024 — May 2026",
    tag: "Mechanical / Manufacturing",
    summary:
      "Designing, analyzing, and manufacturing chassis components for UVA's Formula SAE car.",
    details: [
      "Modeled chassis components in Fusion 360 according to Formula SAE packaging, structural, and competition requirements.",
      "Performed FEA to evaluate chassis stress, deformation, and factors of safety under defined loading conditions.",
      "Manufactured chassis components using CNC mills, waterjet cutting, and TIG welding.",
    ],
    stack: ["Fusion 360", "FEA", "CNC Milling", "Waterjet", "TIG Welding"],
  },
];

/* ----------------------------------------------------------------------------
   PROJECTS

   Each project has:
     id          short name used in the link, dashes instead of spaces
     icon        small icon on the card (see ICONS note at the top)
     title       project name
     org         where/with whom (club, class, "Personal Project", ...)
     period      when; leave as "" if you don't want a date shown
     category    small label in the card's top-right corner
     description 2-3 sentence summary on the card and at the top of the page
     stack       tools/skills shown as little tags
     cover       (optional) a big photo at the top of the project page:
                   cover: { image: "/images/folder/photo.jpg", caption: "..." },
     content     the full write-up page, top to bottom. Each line is one of:
                   "A paragraph of text.",
                   { heading: "A section title" },
                   { image: "/images/folder/photo.jpg", caption: "optional" },
                   { video: "/images/folder/clip.mp4", caption: "optional" },
                   { videos: [ { src: "...", poster: "...jpg", caption: "..." }, ... ] },  <- videos side by side
                     (good for tall phone videos)
                   { images: [ { src: "...", caption: "..." }, ... ] },  <- photos side by side
                     (photos get cropped to the same shape; add  fit: "contain"
                      after the ] to show each image whole, e.g. for CAD or tables)
                   { list: [ "point one", "point two" ] },
                 Leave content as [] and the page shows "Updates coming soon."
                 Every heading also shows up in the "Jump to" links at the
                 top of the page, and each one has its own shareable link.
---------------------------------------------------------------------------- */

export const ONGOING_PROJECTS = [
  {
    id: "robotic-arm",
    icon: Lightbulb,
    title: "Light Painting Robotic Arm",
    org: "Personal Project",
    period: "",
    category: "Robotics",
    description:
      "A robotic arm I designed and built to draw with light. An LED on the end of the arm traces shapes in the air while a camera takes a long exposure, so the path shows up as glowing lines. Each joint runs through a 3D-printed cycloidal gearbox I designed, and a program I wrote turns 3D models and images into motion for the arm. The arm is now running, and it has drawn its first light paintings.",
    stack: ["SolidWorks", "Cycloidal Drives", "3D Printing", "Lathe", "ESP32", "PlatformIO", "A4988", "MT6701 Encoders", "Inverse Kinematics", "Python", "OpenCV", "Three.js", "Long-Exposure Photography"],
    cover: {
      image: "/images/robotic-arm/light-painting-rotunda.jpg",
      caption: "A light painting of the UVA Rotunda drawn by the arm. The arm is the orange blur at the bottom left, moving while the shutter was open.",
    },
    content: [
      // ---- Progress log: add new updates under the section they belong to ----
      "Light painting is a long-exposure photography technique: the camera's shutter stays open while a light moves through the frame, so its whole path shows up in one photo as glowing lines. Done by hand, the shapes come out wobbly and it's nearly impossible to draw anything in 3D. I designed and built a robotic arm to do it instead, so it can trace clean lines and full 3D shapes that look like they're floating in the room.",
      "The project has three parts: the arm itself, with a cycloidal gearbox I designed in each joint; firmware on an ESP32 that drives the motors and an RGB LED; and a program on my laptop that turns 3D models and images into paths and plans the arm's motion.",
      { heading: "First light paintings" },
      "With the arm assembled and the software running on the real hardware, I took the first light paintings. I shot them on a Sony a6400 in bulb mode in a dark room, so the shutter stays open for as long as the drawing takes. The first test was an octahedron. The program reduces it to its three squares and draws each one in its own colour.",
      { images: [
        { src: "/images/robotic-arm/viewer-octahedron.jpg", caption: "Planned in the viewer" },
        { src: "/images/robotic-arm/light-painting-octahedron.jpg", caption: "Drawn by the arm" },
      ] },
      "The gap in the lower edge of the red square isn't the arm. I didn't get the shutter open in time, so part of that line never made it into the exposure.",
      "The bigger test was a line drawing of the UVA Rotunda that I modeled for it, with the columns, the dome, and its ribs. I drew it in two colours on purpose, orange and blue-white.",
      { images: [
        { src: "/images/robotic-arm/viewer-rotunda.jpg", caption: "Planned in the viewer" },
        { src: "/images/robotic-arm/light-painting-rotunda.jpg", caption: "Drawn by the arm" },
      ] },
      { image: "/images/robotic-arm/arm.jpg", caption: "The arm set up for light painting" },
      "For these first runs, the link lengths in the program were still the values from CAD, since I haven't measured the built arm yet. I also ran without the encoders, and the arm didn't appear to miss any steps.",
      { heading: "What the first tests showed" },
      "The shoulder drive occasionally fails when the arm reaches out to steep angles. That's where gravity puts the most torque on the shoulder, and the printed gearbox can't always hold it. Instead of redesigning the joint right away, I'm handling it in software: the program estimates the torque on the shoulder along the whole path, and if any point needs more than the drive can give, it shrinks the drawing so the arm never reaches that steep.",
      "Each joint also has a fair amount of jitter. My working theory is that the input shaft flexes under load and then jumps as each disc moves on to the next ring tooth.",
      { heading: "The light painting program" },
      "Programming every path by hand doesn't scale, so I built a program that takes a 3D model or an image, turns it into paths, and drives the arm to draw them. It runs on my laptop as a Python server with a 3D viewer in the browser, built with three.js. It works a lot like a slicer for a 3D printer: I can see the whole drawing before the arm moves, then watch it happen live.",
      { heading: "Paths from models and images" },
      "For a 3D model, the program keeps only the sharp edges, where two faces meet at more than an angle I can set, and chains them into long continuous strokes so the arm stops and restarts as little as possible. That's why the octahedron comes out as its three squares.",
      "For an image, it uses OpenCV to trace the edges of a photo, the outlines of a logo, or the centre lines of a drawing, and places the result on a flat plane in front of the arm. Each line takes its colour from the image.",
      { image: "/images/robotic-arm/viewer-logo.jpg", caption: "A V and crossed sabres traced from an image" },
      { heading: "Planning the motion" },
      "Each point along a path is converted to joint angles with inverse kinematics and checked against the joint limits. Anything the arm can't reach shows up in red, and an auto-fit option finds the largest size the arm can draw a shape at. The planner then works out a speed along each line that keeps every joint inside its speed and acceleration limits, slowing down for corners, and samples the motion every 20 ms.",
      "Because the LED stays on while the arm slows down, corners and the ends of lines tend to burn in as bright dots. The planner dims the LED in proportion to the arm's speed, so every millimetre of line gets the same amount of light.",
      "While the arm draws, the model in the viewer follows its reported position and the lines light up as they're finished. A speed slider scales the motion live if it's running too fast or too slow.",
      { heading: "Firmware for three joints" },
      "The ESP32 firmware is now a simple player. The laptop streams short timed segments, along the lines of \"be at these step counts in 20 ms with the LED this colour\", and a 40 kHz timer interrupt spreads each segment's steps evenly across all three motors so the joints stay in sync. The firmware keeps up to 64 segments queued so the motion doesn't stutter while it waits on the USB link.",
      { heading: "Catching missed steps" },
      "With an MT6701 on each motor, the firmware compares where the encoder says each motor is with where it should be from counting steps. The difference stays near zero until a motor misses steps, so the viewer shows it for each joint and logs which joint slipped during a drawing. I haven't used this for the first light paintings yet. Before every move, the program resyncs to the encoder position so the next move starts from where the arm really is.",
      "The encoders also make homing easier. I scribe a mark at each joint's home position, and since one motor turn is only 12.4° at the joint, lining a joint up with its mark by eye to within about 6° is enough for the encoder to work out its exact position.",
      { heading: "Animation" },
      "Because the drawing can be rotated between exposures, the program can also make stop-motion animations. It draws a shape, waits for me to take the photo, then draws it again turned a few degrees further. Played back in order, the photos show the shape spinning.",
      { heading: "Building the arm" },
      "Instead of buying gearboxes for the joints, I designed my own cycloidal drives from scratch. Light painting puts a lot of weight on the gearboxes, since any play in a joint gets multiplied by the length of the arm and shows up directly in the photo. I also wanted the arm to be as sleek and compact as possible, and that goal drives most of my decisions, from the gearbox layout to where the sensors go.",
      { heading: "Why a cycloidal drive" },
      "Cycloidal drives get a big gear reduction out of a thin, flat package, which suits a slim arm joint. I also wanted a gearbox that is cheap and simple to make, so each one can be printed and assembled without special parts.",
      { heading: "Arm layout" },
      "My initial design is a 3-axis arm: a rotating base, a shoulder, and an elbow. Each joint has one of the cycloidal gearboxes built into a round housing, so the drive itself forms the body of the joint instead of hanging off the side of it.",
      { image: "/images/robotic-arm/arm-initial-design.png", caption: "Initial 3-axis arm design in SolidWorks" },
      { heading: "The design" },
      "I designed the drive in SolidWorks. It has two cycloidal discs, a printed ring housing, and output pins. I printed the ring teeth directly into the housing instead of using separate steel pins. That keeps assembly simple and keeps each gearbox cheap to produce.",
      { image: "/images/robotic-arm/drive-front.png", caption: "Cycloidal discs inside the printed ring housing" },
      { list: [
        "Generating circle radius (R): 35 mm",
        "Eccentricity (E): 0.8 mm, raised from 0.65 mm in an earlier version",
        "Ring pin radius (Rr): 2.5 mm",
        "Number of ring pins (N): 30, which gives a 29:1 reduction",
      ] },
      { image: "/images/robotic-arm/disc-sketch.png", caption: "Cycloidal disc sketch: six Ø6.60 mm output holes on a Ø40 mm circle around a Ø28.10 mm center bore" },
      "The brass sleeves on the output pins are 5 mm in outer diameter, so I sized the output holes in the discs to 6.6 mm. That is the sleeve diameter plus twice the 0.8 mm eccentricity, which lets each sleeve roll around the inside of its hole as the disc wobbles without binding.",
      "The output is supported by two 50 × 65 × 7 mm bearings, one on each side of the ring housing.",
      { image: "/images/robotic-arm/drive-exploded.png", caption: "Exploded view of one drive: encoder cover and stepper motor on the left, the hall sensor mount on top of the ring housing, and the output plate on the right" },
      "The section view shows how it all stacks up. The motor shaft drives an eccentric input shaft that is held by a small bearing at each end. Each cycloidal disc rides on its own bearing on the eccentric, and the output pins, with their brass sleeves, pass through both discs and tie the two sides of the output together.",
      { image: "/images/robotic-arm/drive-section.png", caption: "Section view through the drive, with the stepper motor and encoder cover on the left" },
      { image: "/images/robotic-arm/disc-stack.png", caption: "Two-disc stack with the output pins" },
      { heading: "First print" },
      { image: "/images/robotic-arm/discs-slicer.jpg", caption: "Two cycloidal discs in the slicer, about 2 h 20 min to print" },
      "The first print had a lot of friction between the discs and the ring housing. I added clearance around the output pins, which helped but didn't fix it. I also suspected the output bearing was pressing against the cycloidal discs and adding to the friction.",
      { heading: "Fixing the friction" },
      "To cut down on sliding friction at the output pins, I put brass tube sleeves over them so they roll inside the holes in the discs instead of rubbing. My first batch of sleeves was cut with a hacksaw, which left them all slightly different lengths. The longer ones were getting compressed against the 3D printed housing, and that was enough to make the whole drive seize up.",
      "I turned the sleeves on the lathe to get them all to the same length, and the drive stopped seizing. While I was at it, I went back through the assembly and made sure the only parts touching were bearing faces, so nothing printed rubs against anything else as it turns.",
      { image: "/images/robotic-arm/lathe.jpg", caption: "Turning the brass output pin sleeves to length on the lathe" },
      "I kept the original geometry through all of this. The generating circle radius is still 35 mm and the reduction is still 29:1. I had been planning to shrink the drive and lower the ratio, but it turned out the friction was coming from the sleeves and part contact, not the profile.",
      "I also have access to a mill and a water jet, so machining the cycloidal discs out of aluminum is an option I'm considering for later versions.",
      { heading: "Sensing and control" },
      "Each joint is driven by a NEMA 17 stepper through one of these gearboxes. The stepper runs off an A4988 driver set to 1/16 microstepping, and everything is controlled by an ESP32 that I program in VS Code with PlatformIO.",
      "For position feedback, I put an MT6701 magnetic encoder directly on the motor shaft. I considered a second encoder on the output side of each gearbox, but centering it and fitting it inside the joint would have made the joint bulkier, which works against keeping the arm slim. Because the encoder sits before the reduction, it also gets 29 times the resolution at the output.",
      { heading: "Homing" },
      "A motor-side encoder knows how far the shaft has turned, but not where the arm is when it powers on. To fix that, I mounted a hall sensor at the top of the drive and put a magnet on the output arm. At startup, the ESP32 turns the joint until the hall sensor picks up the magnet and sets that position as zero. I tested this on a breadboard setup and it homes reliably.",
      { image: "/images/robotic-arm/homing-setup.jpg", caption: "Homing test setup: the drive with its output arm, and the ESP32 and A4988 on the breadboard" },
      "Once it's homed, I can send the joint to an angle from the serial monitor. In the video below I start the homing routine, let it find the magnet, then type G50 to send the arm to 50 degrees.",
      { video: "/images/robotic-arm/homing.mp4", caption: "Homing to the hall sensor, then a G50 command to move to 50°" },
      { heading: "Measuring backlash" },
      "Any play in the gearboxes shows up directly in a light painting, because the LED sits on the end of a long arm. To measure it, I built a test rig with a single drive clamped to the bench, a printed arm on its output, and a dial indicator under the arm 256 mm from the center of the drive. The indicator reads to 0.001 in, which is about a third of an arcminute at the drive.",
      { image: "/images/robotic-arm/backlash-rig.jpg", caption: "Backlash test rig: one drive with a 256 mm arm resting on a dial indicator" },
      "I added a backlash test to the light painting program. It moves the drive 1.5° to either side of a starting point, so it arrives back at the start alternately moving up and moving down, and asks me for the dial reading after each move. With no backlash, the readings at the start would be the same from both directions. The difference between the two averages is the lost motion.",
      "My first try only moved 0.5° each way, and after every change of direction the arm barely moved for the whole half degree. The play was almost as big as the test, so I raised it to 1.5° and ran 5 cycles.",
      { image: "/images/robotic-arm/backlash-chart-before.jpg", caption: "Without correction: 5 cycles at ±1.5°. The gap between the up and down readings at 0° is the lost motion" },
      { list: [
        "Lost motion: 0.068 in at the dial, or 24.8 arcmin (0.41°) at the drive",
        "Repeatability: the readings at the start varied by only 0.001 in over 5 cycles",
        "At the arm's planned 590 mm reach, that would be about 4.3 mm of play at the LED",
      ] },
      { heading: "Correcting it in software" },
      "Because the play was the same every cycle, I could cancel it out in software. Whenever a joint changes direction, the planner now turns the motor an extra 0.41° to take up the gap before the arm moves. On this drive that's 106 microsteps.",
      "I ran the same test again with the correction on, and the up and down readings at the start landed within 0.002 in of each other, two divisions on the dial.",
      { image: "/images/robotic-arm/backlash-chart-after.jpg", caption: "With the 0.41° correction: the up and down readings at 0° land on top of each other" },
      { list: [
        "Lost motion: 24.8 arcmin without the correction, 0.7 arcmin with it",
        "Play at the LED: about 4.3 mm down to about 0.12 mm",
      ] },
      "With the backlash out of the way, a smaller effect showed up. Moves in the top half of the range came out at about 97% of the expected distance, but only about 88% in the bottom half, in both directions and on every cycle. My guess is position error in the printed gearbox.",
      { heading: "Next steps" },
      { list: [
        "Measure the real link lengths of the built arm and update the program.",
        "Confirm where the joint jitter comes from, and stiffen the input shaft if it's flexing.",
        "Have the ESP32 trigger the camera shutter, so a whole stop-motion animation can run without me standing at the camera, and the timing slip that cut off part of the octahedron can't happen.",
        "Repeat the backlash test at a few other angles to check for position error in the printed gearbox, and find where the play comes from mechanically.",
        "See how the backlash correction holds up in a real drawing, where it has to happen mid-motion instead of at the slow speed of the test.",
        "Tune the speed and acceleration limits for each joint to get cleaner, faster drawings.",
      ] },
    ],
  },
  {
    id: "smart-globe",
    icon: Globe,
    title: "Smart Globe",
    org: "Gizmologists · UVA",
    period: "Fall 2026",
    category: "Mechatronics",
    description:
      "A 10-inch globe that turns itself to face any country you ask for. It sits on three stepper-driven omni wheels, and a kinematic model converts a target location into wheel rotations. After calibration it holds under 5° of error over 10 moves, and automatic homing with hall-effect sensors is in progress.",
    stack: ["SolidWorks", "FEA", "Kinematics", "Omni Wheels", "Stepper Motors", "Hall-Effect Sensors", "3D Printing", "Decision Matrix"],
    cover: {
      image: "/images/smart-globe/cover.jpg",
      caption: "The globe resting on its three omni wheels and the printed base",
    },
    content: [
      "The Smart Globe is a Gizmologists project: you ask it for a place, like \"point to Japan\", and the globe rotates until that spot faces a fixed reference point. I worked on it with Andrew Wittman. My part was the mechanical design, CAD and FEA, and I also helped work out the kinematics.",
      { videos: [
        { src: "/images/smart-globe/demo-point.mp4", poster: "/images/smart-globe/demo-point.jpg", caption: "The globe rotating to a requested location" },
        { src: "/images/smart-globe/validation.mp4", poster: "/images/smart-globe/validation.jpg", caption: "A test move after calibration" },
      ] },
      { heading: "Requirements" },
      "We started by turning what the globe needed to do into specs we could actually test:",
      { list: [
        "Orient toward a requested country, with a target positioning error under 5°, checked with repeatable target tests.",
        "Keep the map visible, with nothing blocking the face of the globe, checked in CAD and by eye.",
        "Position reliably, with under 5° of error after 10 moves in a row, checked with a long-term stability test.",
        "Reach any orientation, a full 360° × 360°, covering every latitude and longitude.",
        "Start from a known orientation, by detecting a reference with hall-effect sensors (still in progress).",
      ] },
      { heading: "Gimbal or omni wheels" },
      "There are two obvious ways to turn a ball in any direction. A gimbal turns the globe about independently driven axes, which makes positioning simple, but it needs bearings, shafts and couplings, and the rings sit in front of the map. Resting the globe on omni wheels leaves the whole surface visible, but the motion depends on friction, which adds positioning uncertainty, and the control is more complex.",
      { images: [
        { src: "/images/smart-globe/concept-gimbal.png", caption: "Gimbal concept" },
        { src: "/images/smart-globe/concept-omni.png", caption: "Omni-wheel concept" },
      ], fit: "contain" },
      "We scored both in a weighted decision matrix. The gimbal won clearly on accuracy, but omni wheels came out ahead overall, 3.58 to 3.2, mostly on keeping the globe unobstructed and unmodified.",
      { list: [
        "Unobstructed globe visibility (25%): gimbal 2.5, omni wheels 5",
        "Positioning accuracy and repeatability (25%): gimbal 5, omni wheels 2.5",
        "No globe modifications (20%): gimbal 2, omni wheels 3",
        "Mechanical simplicity (15%): gimbal 3, omni wheels 4",
        "Assembly and integration (10%): gimbal 3, omni wheels 3.5",
        "Cost and availability (5%): gimbal 3.5, omni wheels 3",
      ] },
      { heading: "Wheel layout" },
      "With three omni wheels spaced 120° apart under the globe, the motor shafts can point toward the center (radial) or along the edge (tangential). We based the two options on the Type A and Type B chassis layouts from Deng and Meng (2025) and picked Type A as the better fit for a globe.",
      { images: [
        { src: "/images/smart-globe/layout-type-a.png", caption: "Type A: radial motor shafts (selected)" },
        { src: "/images/smart-globe/layout-type-b.png", caption: "Type B: tangential motor shafts" },
      ], fit: "contain" },
      { heading: "Kinematic model" },
      "To point the globe anywhere, we needed to know how a rotation of the globe maps to a rotation of each wheel. Each wheel touches the globe at a contact point set by the angle β = 41° from the bottom of the sphere, and the three contact points are spread 120° apart. From that we wrote a position unit vector for each contact point and a unit vector for the direction each wheel drives.",
      { image: "/images/smart-globe/contact-geometry.jpg", caption: "Contact geometry: side view, top view of the three contact points, and the unit vectors" },
      "A small globe rotation Δθ moves each contact point by Δθ × (R n̂ᵢ). Only the part of that movement along the wheel's drive direction turns the wheel, so we project it onto t̂ᵢ. Assuming the wheel doesn't slip, that distance equals r Δφᵢ. Stacking the three wheels together gives a single matrix equation, Δφ = (R/r) A(β) Δθ, where A(β) holds the geometry. That is the inverse kinematics: give it a globe rotation and it returns how far to turn each wheel.",
      { image: "/images/smart-globe/kinematics.jpg", caption: "From contact-point displacement to the final inverse-kinematics mapping" },
      { heading: "From a place to stepper commands" },
      "The control side chains the model into five steps:",
      { list: [
        "Location input: a country or city name, like \"point to Japan\".",
        "Coordinate lookup: the target's latitude and longitude.",
        "Globe rotation: the orientation change Δθ = [Δθx, Δθy, Δθz] needed to bring that point to the reference.",
        "Inverse kinematics: Δφ = (R/r) A(β) Δθ maps that rotation to the three wheels.",
        "Stepper commands: each wheel angle is converted to motor steps N₁, N₂ and N₃.",
      ] },
      { heading: "Mechanical design" },
      "I designed the assembly in CAD around a 10-inch, 1 lb globe sitting on three 2-inch omni wheels with TPE rollers. The motors are set in the Type A orientation, tilted so each wheel meets the globe at β = 41°. Each wheel connects to its motor shaft through a printed hexagonal coupling with a tight clearance, so there is as little backlash as possible between the motor and the wheel.",
      { images: [
        { src: "/images/smart-globe/assembly-cad.png", caption: "Full assembly" },
        { src: "/images/smart-globe/wheel-stack-cad.png", caption: "Wheel, coupling and motor stack" },
        { src: "/images/smart-globe/wheels-couplings.jpg", caption: "Omni wheels and printed hex couplings" },
      ], fit: "contain" },
      { heading: "Traction" },
      "Since the globe is driven only by friction, traction sets how hard it can accelerate. With the weight shared evenly and each contact normal at β to vertical, the normal force on each wheel is N = mg / (3 cos β). The most tangential force a wheel can apply before slipping is μN, which gives a maximum torque of μN·R about the globe's center and a maximum angular acceleration of that torque over the globe's inertia. So the acceleration ceiling comes down to friction, motor torque and the globe's inertia.",
      { image: "/images/smart-globe/free-body.png", caption: "Free-body diagram, assuming symmetric loading" },
      { heading: "FEA and stiffness" },
      "The kinematic model assumes every wheel touches the globe at exactly 41°. The question I wanted to answer with FEA was whether the wheel mounts flex enough under load to change that contact geometry. In the first design, the mount deflected 0.35 mm. I redesigned the bracket, and the same load brought it down to 0.14 mm.",
      { images: [
        { src: "/images/smart-globe/fea-before.png", caption: "Before redesign: 0.35 mm max displacement" },
        { src: "/images/smart-globe/fea-after.png", caption: "After redesign: 0.14 mm max displacement" },
      ], fit: "contain" },
      { images: [
        { src: "/images/smart-globe/bracket-before.png", caption: "Original bracket" },
        { src: "/images/smart-globe/bracket-after.png", caption: "Redesigned bracket" },
      ], fit: "contain" },
      "To see what that means for accuracy, I treated the mount as rotating about its bolt with a 75 mm (3 in) lever arm, so the contact angle shifts by Δβ = atan(δ / 75 mm). The original bracket shifts β by 0.263°, and the new one by 0.105°. Carrying that through the model for a full 360° turn:",
      { list: [
        "Before: contact angle 40.737°, a −1.43° error per revolution, using 28.6% of the 5° error budget.",
        "After: contact angle 40.895°, a −0.57° error per revolution, using 11.5% of the budget.",
      ] },
      "Cutting bracket deflection by 60% cut the predicted geometric error by about 60%, which leaves more of the ±5° budget for everything else.",
      { heading: "Checking the dimensions" },
      "The model was built on nominal sizes: a 10.00-inch globe and 2.00-inch wheels. When we measured the actual parts, the wheels were 1.95 inches and the globe was 9.75 inches. Using the measured wheel size alone, a commanded 360° turn would come out to 351° (−9.00°). Using the measured globe size alone, it would come out to 369.23° (+9.23°). Updating the globe measurement in the model improved positioning, and let us remove the empirical compensation we had been using to make up for it.",
      { heading: "Calibration" },
      "We tuned the motion against two reference moves: one full orbital rotation of the globe, and a north–south pole inversion. For each, we adjusted the commands until the globe ended up within about 5° of where it started, using a fixed pointer as the reference.",
      { videos: [
        { src: "/images/smart-globe/calibration-orbit.mp4", poster: "/images/smart-globe/calibration-orbit.jpg", caption: "Calibration 1: one full orbital rotation" },
        { src: "/images/smart-globe/calibration-pole-flip.mp4", poster: "/images/smart-globe/calibration-pole-flip.jpg", caption: "Calibration 2: north–south pole inversion" },
      ] },
      { heading: "Results" },
      "After calibration, a single rotation lands within about 1°, and the compounded error after 10 moves in a row stays under 5°, which meets the positioning requirement we set at the start.",
      { heading: "Automatic homing" },
      "Right now the globe has to be placed in a known starting position by hand. To fix that, we're splitting the globe and mounting magnets inside it, with hall-effect sensors at fixed positions in the base. At startup, the globe will turn until a sensor finds a magnet and use that as its reference. It can already find the first magnet, and next we need to check how repeatable the homing is.",
      { image: "/images/smart-globe/homing-hall-sensors.jpg", caption: "Hall-effect sensors mounted in the base" },
      { videos: [
        { src: "/images/smart-globe/homing-first-magnet.mp4", poster: "/images/smart-globe/homing-first-magnet.jpg", caption: "Turning until the sensor finds the first magnet" },
        { src: "/images/smart-globe/closed-loop-sensor.mp4", poster: "/images/smart-globe/closed-loop-sensor.jpg", caption: "Early closed-loop work: a breadboard sensor streaming orientation to a live 3D plot" },
      ] },
      { heading: "Next steps" },
      { list: [
        "Closed-loop control, so the globe can correct its own position instead of relying on calibration.",
        "An enclosure for the base.",
        "Long-term repeatability testing.",
        "A laser pointer to mark the target location.",
        "Adding weight to the globe.",
      ] },
      "The biggest takeaway so far is that the model is only as good as the hardware underneath it. The geometry of the mounts, friction at the wheels, and calibration all decide how closely the real globe follows the math.",
    ],
  },
  {
    id: "helmet-impact-rigs",
    icon: HardHat,
    title: "Motorcycle Helmet Impact Test Rigs",
    org: "Center for Applied Biomechanics · UVA",
    period: "May 2026 — Present",
    category: "Research",
    description:
      "Undergraduate research on motorcycle helmet impact testing. I design test rigs that can run the same helmet through the conditions different international standards use, and push past them to higher speeds and more impact angles.",
    stack: ["SolidWorks", "ANSYS Mechanical", "MATLAB", "3D Printing", "Hybrid III"],
    content: [
      "Most motorcycle helmet standards test a helmet at one fairly low speed, around 30 km/h, while most real crashes are oblique and happen across a much wider range of speeds. Each standard also sets up its test a little differently, which makes it hard to compare how the same helmet would do under each one. My work is building rigs that make that comparison possible.",
      { heading: "What I work on" },
      { list: [
        "Drop towers that compare international helmet standards, including a 3D printed guided free-fall basket so the same tower can run guided and free-fall oblique impacts.",
        "An inverted pendulum that simulates rider rotation. A gravity-only pendulum on an 8 ft arm tops out near 8.5 m/s, so I designed an elastic-cord-powered version targeting 12 m/s.",
        "A 3D printed torso and shoulder surrogate that attaches to a Hybrid III 50th-percentile male head and neck, to study how the shoulders change head motion in a crash.",
        "FEA in ANSYS Mechanical on the pendulum frame under a 50 G load, plus machine-shop drawings for the parts.",
        "Instrumented testing with VICON motion capture, Hybrid III sensors, load cells and a data acquisition system, with the data processed in MATLAB.",
      ] },
      "Since this is ongoing lab research, I'm not sharing photos, videos or results here. I'm happy to walk through the design work in a conversation.",
    ],
  },
  {
    id: "tower-speakers",
    icon: Speaker,
    title: "Transmission-Line Tower Speakers",
    org: "Personal Project",
    period: "Fall 2026",
    category: "Audio / Woodworking",
    description:
      "A pair of floor-standing speakers for my living room, and a way to build my woodworking and CAM skills after training in UVA's architecture wood shop. They're built around Paul Carmody's TriTrix MTM transmission-line design. I modeled my own version of the cabinet in Fusion 360 with a solid walnut front baffle, and I've CNC-routed the front baffle and cut the MDF cabinet panels.",
    stack: ["Fusion 360", "CNC Router", "CAM", "Woodworking", "Transmission Line", "MTM"],
    cover: {
      image: "/images/tower-speakers/baffle.jpg",
      caption: "The walnut front baffle straight off the CNC, with the driver recesses cut",
    },
    content: [
      "My living room desperately needed a better sound system, and I had just been trained in the wood shop at UVA's School of Architecture. I couldn't think of a better way to build up my woodworking and CAM skills than making a pair of DIY speakers.",
      "I wanted them to sound good without costing much. I listen to a lot of house music, so bass extension mattered more than it would for a typical bookshelf pair. They'll be driven by my Yamaha RX-396 receiver.",
      { heading: "Choosing the design" },
      "I looked at designing a speaker completely from scratch, but getting a crossover right takes measurement gear and several rounds of revisions. I went with the TriTrix MTM TL, a proven kit design by Paul Carmody, so I could focus my time on the cabinet. It's an MTM layout, with a woofer above and below the tweeter, which gives more output than a single woofer. The two woofers are wired in series for a nominal 8 Ω load, which the receiver handles comfortably.",
      "The cabinet is a tapered transmission line: the back wave from the woofers travels down a folded path inside the tower before it exits near the floor. That gets deeper bass out of small woofers than a sealed box of the same size would.",
      { heading: "Cabinet CAD" },
      "I modeled the cabinet in Fusion 360. The front baffle is solid walnut, and the sides, back and internal panels are MDF, which is dense and cheap and doesn't ring. Inside, an angled divider and the panels at the bottom form the folded line, and two shelves brace the side walls.",
      { images: [
        { src: "/images/tower-speakers/render-interior.jpg", caption: "With one side removed, showing the transmission line and bracing" },
        { src: "/images/tower-speakers/render-closed.jpg", caption: "The assembled tower" },
      ], fit: "contain" },
      { heading: "Machining" },
      "I cut the walnut baffle on a CNC router. Each driver opening has a stepped recess around it, so the driver flanges sit flush with the front face, which reduces diffraction off the edges. I also cut the MDF panels for the cabinet, including the stepped edges where the panels join.",
      { videos: [
        { src: "/images/tower-speakers/cnc-baffle.mp4", poster: "/images/tower-speakers/cnc-baffle.jpg", caption: "Routing the driver recesses in the walnut baffle" },
      ] },
      { image: "/images/tower-speakers/parts.jpg", caption: "The walnut baffle and cut MDF panels, ready for assembly" },
      { heading: "Next steps" },
      { list: [
        "Assemble the cabinets and line the transmission line with damping material.",
        "Build the crossovers and wire in the drivers.",
        "Finish the walnut and paint the MDF a color that matches it.",
        "Measure the finished speakers and pair them with a subwoofer for the lowest bass.",
      ] },
    ],
  },
];

export const COMPLETED_PROJECTS = [
  {
    id: "egg-thief",
    icon: Egg,
    title: "Catching an Egg Thief",
    org: "Personal Project",
    period: "May 2026",
    category: "Embedded",
    description:
      "An ESP32 surveillance system that uses a thin-film force sensor to detect when my egg carton is lifted, then triggers an ESP32-CAM over ESP-NOW and sends the photo to a Flask server over Wi-Fi.",
    stack: ["ESP32", "ESP-NOW", "Flask", "C++", "Python", "Fusion 360"],
    content: [
        "One of my roommates continues to steal my eggs, and instead of confronting them I created a device to catch them in the act.",
        { image: "/images/egg-thief/culprit.jpg", caption: "The Culprit" },
        "This device uses a force sensor to detect when the eggs are lifted. The sensor is connected to an ESP32 housed inside a control box. When the ESP32 detects a change in force, it sends a signal to an ESP32-CAM positioned elsewhere in the room, prompting it to take a photograph. The image is then transmitted over Wi-Fi to a Flask server running on my computer, where it is displayed.",
        { heading: "Background" },
        "While living at college, one of my 9 roommates continued to take my eggs. For weeks I would look in my pack of eggs to discover a couple had gone missing. Despite texting everyone to stop taking my eggs they kept disappearing, and since I'm an engineer there is only one thing for me to do — build a device to catch them red-handed.",
        { heading: "Constraints" },
        "When designing the device, I had several important constraints to consider. First, no wireless signal could reliably escape from inside the refrigerator, so the sensor detecting the carton's removal needed to be wired to a controller outside the fridge. Second, I wanted the camera responsible for documenting the egg heist to remain reasonably concealed — running visible wires across the room would have made the surveillance operation less discreet. Third, both devices needed to run on battery power for extended periods.",
        "Fortunately, I had recently become interested in building projects with the ESP32, which offers several capabilities beyond an Arduino Nano. One particularly useful feature is ESP-NOW, which lets ESP32 boards communicate directly and efficiently with one another. I also discovered the ESP32-CAM, an ESP32 board with an integrated camera — exactly what I needed to capture the culprit in the act.",
        { heading: "The Design" },
        "The design is relatively simple. A force sensor is mounted inside the refrigerator beneath the egg carton, with wires running outside the fridge to a control box designed in Fusion 360. The control box houses the ESP32 that monitors the sensor. When the carton is lifted, the ESP32 sends a signal to the camera, prompting it to take a photo and catch the egg thief in the act.",
        { heading: "The Force Sensor" },
        "I used a thin-film pressure sensor to detect the presence of the egg carton, rated for -40°C to 85°C and up to 6 kg — well beyond what's needed inside a fridge. I designed a simple mounting bracket to secure the sensor while keeping the wires clear of the carton.",
        { image: "/images/egg-thief/force-sensor-cad.png", caption: "Force sensor bracket" },
        { heading: "The Control Box" },
        "The control box needed an indicator to show when force was being detected, a reliable connection between the pressure sensor and the ESP32, a portable power source, and an enclosure to protect and organize all the components.",
        { image: "/images/egg-thief/breadboard.png", caption: "Prototyping on breadboard" },
        "When the force sensor detects a reading greater than 200, an LED turns on to indicate that the egg carton is in place. Once the force is removed, the ESP32 sends a command to the camera to take a photo. After confirming the whole system worked, I transferred the electronics onto a perfboard for a cleaner, more permanent assembly.",
        { image: "/images/egg-thief/perfboard.jpg", caption: "Final circuit on perfboard" },
        "The system is powered by a 9-volt battery, with a buck converter reducing the voltage to the 5 volts the ESP32 needs. I designed a compact enclosure to securely house the battery, converter, circuit board, and ESP32.",
        { image: "/images/egg-thief/case.png", caption: "Control box with everything in it" },
        { heading: "The Camera" },
        "After flashing the ESP32-CAM with the program, it simply waits to receive a signal through ESP-NOW before taking a photo. The only additional part I designed was a small enclosure that let the camera mount securely to the wall.",
        { image: "/images/egg-thief/camera.png", caption: "Camera with enclosure" },
        { heading: "Communication" },
        "ESP-NOW is a peer-to-peer wireless protocol developed by Espressif that lets ESP32/ESP8266 boards talk directly to each other without a Wi-Fi router, bypassing the traditional network stack for ultra-fast, low-latency, energy-efficient transfers.",
        "Flask was used to receive and store the images taken by the ESP32-CAM. After capturing a photo, the camera sent the image over Wi-Fi to a Flask server running on a computer, which saved it and made it available on a simple gallery webpage viewable from another device on the same network.",
        { heading: "Full Setup" },
        { image: "/images/egg-thief/full-setup.jpg", caption: "Full setup in the fridge (disregard the mess — 9 roommates)" },
        { heading: "Conclusion" },
        "And after a couple days... the culprit was found.",
        { image: "/images/egg-thief/culprit.jpg", caption: "The Culprit" },
        "Overall, I greatly enjoyed this project — it gave me the chance to take a small problem from everyday life and apply what I'd learned to build a practical solution. Through the process I gained experience with wireless communication networks, Python, Wi-Fi connectivity, mechanical design, and mechatronic system integration. If I were to improve it, I'd consider replacing the pressure sensor with a Hall effect sensor for more reliable detection.",
    ],
  },
  {
    id: "boost-converter",
    icon: Zap,
    title: "555-Timer Boost Converter PCB",
    org: "Applied Circuits · UVA",
    period: "Spring 2026",
    category: "Electronics",
    description:
      "A DC-DC boost converter that steps 5 V up to 12 V using a 555 timer to switch a MOSFET. Sized by hand, simulated in KiCad, then laid out, soldered and tested on a custom PCB.",
    stack: ["KiCad", "SPICE Simulation", "PCB Layout", "555 Timer", "MOSFETs", "Soldering", "Oscilloscope", "Circuit Analysis"],
    cover: { image: "/images/boost-converter/final-pcb.jpg", caption: "The finished board boosting 5 V to 12 V and lighting up the load LED" },
    content: [
        "For the final project in Applied Circuits, my team and I designed, built, and tested a boost converter, a circuit that takes a low DC voltage and steps it up to a higher one. Ours had to turn a 5 V supply into a steady 12 V across an LED and a 2.2 kΩ resistor, using a 555 timer to do the switching.",
        "The project pulled together pretty much everything from the semester. We sized the components by hand, solved a differential equation for the inductor current, simulated the circuit in KiCad, designed a PCB, and then soldered it together and tested it on an oscilloscope. I worked on it with two teammates, Zach Gehring and Leul Eskinder.",
        { heading: "Constraints" },
        { list: [
          "The output had to hold 12 V (within 1%) across the LED and 2.2 kΩ resistor load.",
          "The PWM signal had to be set to 500 Hz with a duty cycle between 50% and 90%.",
          "Every resistor and capacitor had to come from our lab kit.",
          "The board had to pass KiCad's design rules check and a manufacturability check before it could be ordered.",
        ] },
        { heading: "How It Works" },
        "A boost converter works by storing energy in an inductor and then dumping it into a capacitor in short bursts. When the MOSFET switches on, current builds up in the inductor. When it switches off, the inductor resists the sudden change in current and pushes it through the diode into the output capacitor, which raises the output above the supply voltage. The capacitor holds the output steady between pulses, and the diode keeps it from draining back through the switch.",
        "The switching signal comes from a 555 timer set up as an oscillator. A 10 kΩ potentiometer adjusts the frequency and duty cycle, and the longer the switch stays on each cycle, the more energy the inductor stores and the higher the output voltage climbs.",
        { image: "/images/boost-converter/schematic.png", caption: "KiCad schematic, with the 555 timer on the left driving the MOSFET, inductor, diode and output capacitor on the right" },
        { heading: "Sizing the Components" },
        "Since every value had to come from our lab kit, the analysis was mostly about finding a combination that hit the specs and then checking that it actually worked.",
        { list: [
          "Timing resistor (R3): The 555's duty cycle is (Rpot + R3) / (Rpot + 2R3). Setting the 90% limit at the pot's 10 kΩ maximum gave R3 ≈ 1.25 kΩ, so we used the 1.2 kΩ resistor from the kit.",
          "Timing capacitor (C2): With C2 = 0.47 µF, the frequency ranges from about 248 Hz to 1,281 Hz across the pot's travel, which covers the 500 Hz target. Hitting exactly 500 Hz means setting the pot to about 3.75 kΩ.",
          "Output capacitor (C3): The load draws (12 − 2 V) / 2.2 kΩ ≈ 4.55 mA. Keeping the ripple under 1% (0.12 V) over a 2 ms period takes at least 75.8 µF, so we used 100 µF.",
        ] },
        { heading: "Inductor Energy" },
        "The big question was whether the 33 mH inductor could store enough energy each cycle to keep the load running. At 500 Hz the switch is on for about 1.61 ms of every 2 ms period, an 80.6% duty cycle. We modeled the voltage drop across the MOSFET with the transistor equation from class, which came out to about 0.23 V, and used the inductor's measured winding resistance of 53 Ω.",
        "Writing KVL around the loop while the switch is on gives a first-order differential equation for the inductor current. The current rises exponentially with a time constant of L/R ≈ 0.62 ms and peaks at about 83.3 mA by the end of the on-time.",
        { list: [
          "Energy stored in the inductor each cycle: ½LI² ≈ 114.4 µJ",
          "Energy the load uses each cycle: 12 V × 4.55 mA × 2 ms ≈ 109.1 µJ",
        ] },
        "Since the inductor stores more energy per cycle than the load uses, the design can hold 12 V at 500 Hz, though only with about a 5% margin.",
        { heading: "Simulation in KiCad" },
        "Before laying out the board, we simulated the full circuit with SPICE in KiCad. We ran one simulation over a few milliseconds to check the PWM signal and another over a full second to watch the output voltage climb and settle.",
        { images: [
          { src: "/images/boost-converter/pwm-sim.png", caption: "Simulated PWM: 526.2 Hz, 82.1% duty cycle" },
          { src: "/images/boost-converter/vout-sim.png", caption: "Simulated output: settles at 13.16 V in about 0.41 s" },
        ], fit: "contain" },
        "The PWM signal landed inside the duty cycle spec, but the output settled at 13.16 V, about 10% too high. The simulated duty cycle of 82.1% was a little higher than our hand calculation, and since a boost converter's output is very sensitive to duty cycle, that small difference turned into a noticeably higher voltage.",
        { heading: "PCB Layout" },
        "Each of us laid out our own version of the board in KiCad, and then we picked one to send out for manufacturing. Before it could be ordered, the layout had to pass KiCad's electrical and design rules checks, clear a manufacturability check on FreeDFM, and follow a list of layout rules:",
        { list: [
          "A ground plane, with traces kept almost entirely on the top copper layer",
          "Power traces at least 30 mil wide and signal traces at least 10 mil",
          "No right or acute angles in traces, and no vias beyond component through-holes",
          "The 555's bypass capacitor placed as close to the chip as possible",
          "Every part and header pin labeled on the silkscreen, all readable without rotating the board",
        ] },
        { image: "/images/boost-converter/pcb-layout.png", caption: "PCB layout in KiCad. The wide power traces run from the 5 V header through the inductor, MOSFET and diode to the output." },
        { heading: "Building and Testing" },
        "Once the boards came in, we soldered on all the components and tested the circuit with an oscilloscope, measuring the PWM signal on one channel and the output voltage on the other.",
        { images: [
          { src: "/images/boost-converter/scope-pwm.png", caption: "Measured PWM: 1.974 ms period (506.6 Hz), 1.591 ms on-time" },
          { src: "/images/boost-converter/scope-vout.png", caption: "Measured output (top trace): 12.33 V maximum" },
        ], fit: "contain" },
        { list: [
          "Frequency: 506.6 Hz, within 1.3% of the 500 Hz target",
          "Duty cycle: 80.6%, inside the 50 to 90% window",
          "Output voltage: 12.33 V, about 2.75% above 12 V",
        ] },
        "The PWM signal met the spec and the board boosted 5 V up to just over 12 V. The output did land outside the strict 1% window (12.12 V max), for the same reason we saw in simulation: the duty cycle was on the high side. Component tolerances, the exact potentiometer setting, and the non-ideal behavior of the MOSFET, diode, and inductor all help explain the gap between the simulated 13.16 V and the measured 12.33 V.",
        { image: "/images/boost-converter/final-pcb.jpg", caption: "Finished PCB" },
        { heading: "Conclusion" },
        "Overall, this project was a great introduction to taking a circuit all the way from equations to a working board, and each stage caught something the others didn't. The biggest lesson was how sensitive a boost converter is to duty cycle, where a couple of percent on the PWM moves the output by more than the 1% spec allows.",
        "If I were to improve it, I would start by turning the potentiometer down slightly to lower the duty cycle and bring the output closer to 12 V. A better long-term fix would be closed-loop control, where the circuit measures its own output and adjusts the duty cycle automatically instead of relying on a manual pot setting.",
    ],
  },
  {
    id: "potential-energy-racer",
    icon: Car,
    title: "Potential Energy Propulsion Racer",
    org: "Team Lead · UVA",
    period: "Oct 2025 — Dec 2025",
    category: "Mechanical",
    description:
      "A 3D-printed, spring-powered obstacle-course vehicle that had to fit in a 12 × 8 × 4 in. box at launch. It used a 12:1 compound gearbox and deployable scoring arms, scored 1,200 points, placed 3rd overall, and won the Elegance award.",
    stack: ["SolidWorks", "Gear Trains", "Spring Mechanics", "3D Printing"],
    content: [
        "The purpose of this project was to create a 3D-printed vehicle that performs as well as possible on an obstacle course using three available energy sources: the height of a four-foot ramp, stored energy in three mechanical springs, and electrical energy in a 5V supercapacitor driving a small propeller. The entire vehicle had to be designed in SolidWorks and printed in ABS or PLA, fit inside a 12\" × 8\" × 4\" box at release, and include at least two gears that mesh and operate together on their own during motion.",
        "The main challenge was developing a lightweight, dependable system that could take these different forms of stored energy and turn them into smooth, controlled movement across the course — balancing weight and strength, transmitting spring energy effectively, timing the propeller activation, and keeping the vehicle stable as it accelerates down the ramp and through obstacles.",
        { heading: "Our Final Design" },
        { image: "/images/potential-energy-racer/final-design.png", caption: "Final design" },
        "Chassis: Our final car centers around the main chassis and tracks. Springs are secured near the front and held in place with a separate piece that press-fits into the car, then connected to a slider attached to the chassis that slides on tracks.",
        { image: "/images/potential-energy-racer/track.png", caption: "Track and slider" },
        { image: "/images/potential-energy-racer/gearbox.png", caption: "Gearbox design" },
        "Gearbox: The gearbox uses a 12:1 compound gear ratio to amplify torque from the spring system, allowing for more controlled acceleration and better handling of obstacles.",
        { image: "/images/potential-energy-racer/side-profile.png", caption: "Joints used to assemble the car" },
        "Integration: The car is printed in multiple pieces assembled using snap-fit joints, allowing easier printing and assembly and the ability to replace or modify individual components. The main drive axles are supported by press-fit ball bearings, letting the car drive smoothly and straight without needing custom-printed axles. Wheels are 3.75\" in diameter to leave room for the lifting arms while maximizing distance traveled per rotation.",
        { image: "/images/potential-energy-racer/lifting-arm.png", caption: "Lifting arms in motion" },
        "Lifting Arms: As a team, we decided to gain extra points by hitting optional spinners along the track. A lever arm is fixed to the front of the car, and another arm connects to the slider — lying flat at full spring extension, then rising as the car lifts up to hit the spinners, which sat 6 inches above the track while our car needed to fit under 4 inches in height.",
        { heading: "Testing" },
        "We used the ramp at the start of the track to overcome static friction and get the car moving, then placed a long jump immediately after as our main source of points — once completed, we'd already have net +200 points (500 minus 300 from the ramp), with spinner targets worth 200 points each and carpet sections worth 100 points each.",
        { video: "/images/potential-energy-racer/testing.mp4", caption: "Testing the car on the course" },
        "In this practice run, we effectively crossed the long jump and hit one of the spinners, though the car drifted left due to a wheel slipping from gearbox torque. This video was posted on our Dean of Engineering's Instagram, reaching 1.8 million views. After this run we added another small jump for extra points, which we accomplished. We also earned an extra 500 points from the Elegance award for best design, giving us 1200 points total and third place overall.",
        { heading: "Conclusion" },
        "Overall this project was a great experience in mechanical design and problem-solving, challenging us to think critically about combining different energy sources to achieve our goals. It enhanced our technical skills and fostered teamwork and creativity.",
        "With more time, we would have made the lifting arms more rigid (they tended to wobble hitting the spinners), improved wheel alignment to prevent drifting, experimented with different spring tensions to balance speed and control, and added the optional supercapacitor and propeller for a boost once the springs ran out.",
    ],
  },
  {
    id: "feather-pen-clock",
    icon: Clock,
    title: "Feather Pen Clock",
    org: "Gizmologists · UVA",
    period: "",
    category: "Mechatronics",
    description:
      "A clock that uses a gantry and a servo-mounted feather pen to write the time on LCD boards, erasing and redrawing a digit every minute. Runs on an Arduino Nano with two stepper drivers and limit-switch homing.",
    stack: ["Arduino", "Stepper Motors", "Servo Control", "CAD", "3D Printing"],
    content: [
        "A unique writing clock combining precise mechanics with whimsical design — a mechanical clock driven by a gantry and servo-mounted feather pen that writes the time on itself all day in the mechanical engineering building.",
        { heading: "Homing" },
        { video: "/images/feather-pen-clock/homing.mp4", caption: "Clock homing sequence" },
        "When turned on, the Arduino Nano initiates a calibration sequence that sets minimum and maximum x and y coordinates. The gantry moves until it hits its limit switch in y and each of two limit switches in x, which is used to create the planes in which numbers are drawn.",
        { heading: "Circuitry" },
        { image: "/images/feather-pen-clock/circuits.jpg", caption: "Clock circuitry" },
        "Two A4988 stepper motor drivers control the longitudinal and lateral stepper motors. An LM7805 5V regulator takes 12V from a power supply and outputs 5V for Arduino power and driver logic power, while the 12V powers the stepper motors' coils. Limit switches are wired with pull-down resistors, and the servo is controlled by a single Arduino pin.",
        { heading: "Number Changing" },
        { video: "/images/feather-pen-clock/number-change.mp4", caption: "Number changing sequence" },
        "During each change of minute, the clock erases one of the LCD boogie boards and writes in a new number.",
    ],
  },
  {
    id: "christmas-planter",
    icon: Gift,
    title: "Christmas Self Watering Planter",
    org: "Personal Project",
    period: "",
    category: "Design / Fabrication",
    description:
      "A second-generation self-watering planter with a 3D-printed base, cast plaster walls, and a printed top. It uses a reusable multi-direction mold and a drill-powered mixer, so I could make six as Christmas gifts.",
    stack: ["CAD", "3D Printing", "Mold Making", "Plaster Casting"],
    content: [
        "About a year after creating my first self-watering planter, I wanted to make several simple planters as Christmas gifts for my family. I used the opportunity to design a second version that improved on every aspect of the original while introducing a greater level of complexity.",
        { heading: "Design Overview" },
        "I set out to create a design that was simple, functional, and visually appealing enough to display in a living room. I settled on a three-part construction: a 3D-printed base, plaster walls, and a 3D-printed top that holds the plant.",
        { image: "/images/christmas-planter/render.png", caption: "Render of the final planter design" },
        { image: "/images/christmas-planter/explanation-1.png", caption: "Explanation of the planter design" },
        "Because the plaster featured a complex shape, designing the mold presented several challenges, especially since I wanted it to be reusable to reduce the cost of producing multiple planters.",
        "Another issue came from my experience making the original planter — mixing the concrete by hand with a popsicle stick was slow and produced inconsistent results, so I wanted a tool that would make mixing faster and more reliable.",
        { image: "/images/christmas-planter/mixer.png", caption: "Mixer design" },
        "I created this mixer to fit into a drill. Printed in ABS at full infill, it can take quite a beating.",
        "The second challenge involved releasing the plaster from the mold. Because of the planter's geometry, the mold needed to separate in multiple directions — the bottom section pulling downward, the top lifting upward, and the side walls releasing outward. I went through several design iterations before landing on a mold that was both easy to disassemble and durable enough to reuse.",
        { image: "/images/christmas-planter/mold-parts.jpg", caption: "Each part of the mold" },
        { image: "/images/christmas-planter/explanation-2.png", caption: "Explanation of mold design" },
        "Once the final design was reached, it was very simple to print the other pieces to complete the vase, and then repeat.",
        { image: "/images/christmas-planter/final.jpg", caption: "Final planter" },
        "In total, I made 6 to give to family and friends, changing the filament color and dyeing the plaster with different colors for variety.",
        { heading: "Conclusion" },
        "I enjoyed this project thoroughly — it let me fix issues I had with my last planter while improving my design and problem-solving skills. If I improved it further, I'd want to make the planter itself larger to fit bigger plants.",
    ],
  },
  {
    id: "button-game",
    icon: Gamepad2,
    title: "Button Game Platform",
    org: "Gizmologists · UVA",
    period: "",
    category: "Mechatronics",
    description:
      "A reaction-time game platform built from plywood, 2x4s, and a 3D-printed topper. An Arduino Uno runs whack-a-mole, reaction duel, and memory games, and the club uses it at outreach events.",
    stack: ["Arduino", "Circuits", "Fusion 360", "3D Printing", "Woodworking"],
    content: [
        "An interactive game platform built with wood and PLA to play a variety of games, programmed into an Arduino Uno. Designed to test player reaction time and advertise the Gizmologists to students on grounds during outreach events.",
        { image: "/images/button-game/platform.jpg", caption: "Button Game Platform" },
        { heading: "Design and Build" },
        "The platform was designed using Fusion 360 for the 3D-printed components and hand-drawn plans for the wooden frame. The frame was built from plywood and 2x4s, while the button casing and internal components were 3D printed in PLA. The design focused on durability and ease of assembly so the platform could withstand frequent use during outreach events.",
        { image: "/images/button-game/wood-joints.jpg", caption: "Button game wood joints" },
        { heading: "Frame Construction" },
        "The wooden frame was built from plywood and 2x4s, with joints carefully designed for structural integrity and ease of assembly, using a miter saw, jointer, and planer. The frame provides a stable base for the 3D-printed button casing, allowing for a secure, durable platform suitable for repeated use.",
        { image: "/images/button-game/printed-part.png", caption: "3D printed button casing" },
        { heading: "3D Printed Components" },
        "The 3D-printed topper overlays the wooden frame and includes sockets for the buttons and a mount for the OLED display. This topper was printed in three sections and fitted together on top of a plywood layer.",
        { image: "/images/button-game/circuitry.jpg", caption: "Button game circuitry" },
        { heading: "Circuitry" },
        "2N3904 NPN transistors sink sufficient power through the LEDs built into the buttons, and a variety of games are programmed into the Arduino, including whack-a-mole, reaction duel, and a memory game.",
        { image: "/images/button-game/perfboard.jpg", caption: "Perfboard layout" },
        { heading: "Perfboard" },
        "I designed and soldered a perfboard to neatly organize components and connect the buttons, OLED display, and Arduino Uno — a clean, reliable wiring setup that minimizes issues during operation and makes future modifications or repairs easier.",
    ],
  },
  {
    id: "clean-my-water",
    icon: Droplets,
    title: "Clean My Water",
    org: "Team Project · UVA",
    period: "",
    category: "Materials / Design",
    description:
      "A portable, gravity-fed water filter for hikers made from pine xylem, pumice, and charcoal. In testing it cut turbidity by 81.9% and E. coli by 97.4%.",
    stack: ["Materials Science", "Filtration Design", "Testing", "3D Printing"],
    content: [
        "A portable, natural-material-based water filtration system for outdoor enthusiasts. The Clean My Water project addresses the need for low-cost, sustainable filtration for hikers and campers. Tasked with creating a filter capable of producing safe drinking water from natural sources, our team developed, tested, and iterated on a gravity-fed design using pine wood, pumice, and charcoal.",
        "Our methodology began with client interviews and a literature review to define design constraints emphasizing pathogen removal, portability, affordability, and natural materials. Several concepts were proposed, including reed-based and sediment-based designs, but analysis of performance and practicality led us to a pine-xylem-based osmosis design, supplemented by pumice and charcoal layers to enhance filtration and reduce clogging.",
        "Testing evaluated turbidity, E. coli presence, flow rate, durability, and usability. Results showed an 81.9% reduction in turbidity and a 97.4% reduction in E. coli, meeting EPA drinking water standards. User feedback rated usability at 90%. Early flow rate was slower than desired, prompting revisions to sealing and pressure application.",
        "In conclusion, our final prototype fulfilled most of the project objectives, providing a low-cost, effective, sustainable personal water filtration device, with future work needed on flow rate and filter lifespan, plus research into applications for communities without access to municipal water treatment.",
        { heading: "Initial Design Considerations" },
        "The initial design phase involved brainstorming filtration methods and materials, weighing natural availability, ease of assembly, and effectiveness at removing contaminants. The chosen design layers pine wood for natural filtration, pumice for mechanical filtration, and charcoal for chemical adsorption.",
        { images: [
          { src: "/images/clean-my-water/idea-1.png", caption: "Pine xylem filter design" },
          { src: "/images/clean-my-water/idea-2.png", caption: "Reed-based filter" },
          { src: "/images/clean-my-water/idea-3.png", caption: "Sediment-based filter" },
        ] },
        "We chose to develop the pine-based osmosis filter, as it proved most reliable compared to the alternatives — the reed-based design risked water bypassing the membrane, and research on sediment-based filtration indicated it wouldn't meet our purification criteria. These concerns were reinforced by our peer reviewers.",
        { image: "/images/clean-my-water/decision-matrix.png", caption: "Decision matrix" },
        { heading: "Final Design and Testing" },
        { image: "/images/clean-my-water/detailed-design.png", caption: "Final filter design" },
        "This filtration system combines charcoal, crushed pumice, and a cross-cut piece of pine sapwood to remove sediment and bacteria from water. The charcoal layer eliminates unpleasant tastes and certain chemicals, the pumice traps organic matter like algae and prevents oils from passing through, and the pine component — a freshly cut wood disk — lets water flow through xylem cell membranes, removing most bacteria and pathogens. Layers of natural sponge separate the filtration materials for efficiency.",
        "The system is housed in a PVC pipe, with a flexible adapter securing the pine wood at the end of the filter for easy replacement. 3D-printed adapters connect the filter to a five-foot vinyl tube attached to a two-liter bag or soda bottle, providing about 2 psi of pressure. Each pine filter lasts about a week if kept wet, with the pine disk being the only part that needs replacing.",
        { heading: "E. coli Testing" },
        { image: "/images/clean-my-water/before-after.png", caption: "Filter papers before and after filtering" },
        "Initial testing yielded promising results: turbidity levels decreased by an average of 81.9% between unfiltered and purified samples, with the filtered water's absorbance only 0.0043 above tap water. Without a direct absorbance-to-turbidity conversion, confirming exact EPA compliance remains uncertain.",
        { image: "/images/clean-my-water/turbidity-test.png", caption: "Turbidity test results" },
        "E. coli testing showed a significant reduction, with bacterial colonies decreasing by approximately 97.4%, from 48 colonies to about one.",
        { heading: "Recommendations and Future Work" },
        { list: [
          "Improve flow rate: the biggest shortcoming was slow filtration speed (~1 liter every 20 hours). Future iterations should optimize pine puck thickness, increase surface area, and explore mechanical aids like hand pumps or increased hydrostatic head.",
          "Improve longevity of pine filters: research ways to preserve or dry pine disks without damaging xylem cell walls, and test alternative wood or plant types with greater availability.",
          "Research alternative applications: the filter's simplicity and natural construction make it feasible for regions lacking municipal water treatment — MIT is currently conducting field work on this technology.",
          "Conduct long-term field testing: real-world trials are needed to evaluate performance over time across varying source water quality, temperature, and handling conditions, alongside further lab verification of E. coli results.",
        ] },
    ],
  },
  {
    id: "sad-planter",
    icon: Sprout,
    title: "Self Watering Planter to Combat SAD",
    org: "Engineering Foundations · UVA",
    period: "",
    category: "Design / Fabrication",
    description:
      "A self-watering, concrete-cast planter that holds two weeks of water, designed to help college students keep plants alive and ease the effects of Seasonal Affective Disorder.",
    stack: ["Fusion 360", "3D Printing", "Concrete Casting", "Material Selection"],
    content: [
        "A set of self-watering planters designed to provide consistent hydration for indoor plants. After seeing online videos of people using 3D prints as molds for concrete forms, I wanted to create my own planters that involve concrete to create a sense of quality.",
        "The main focus of this project was to create a planter that is both functional and visually appealing — accounting for drainage, plant health, and ease of use while maintaining a modern look built around 3D-printed forms.",
        { heading: "Design Overview" },
        "In my Engineering Foundations class, we were tasked with solving a problem many students face. Knowing that many students struggle to keep plants alive in their dorms, I designed a self-watering planter to help students keep their plants healthy, incorporating a concrete form into the design. A year later, using what I'd learned, I created a second planter with a reusable mold — the Christmas planter project — to make easy holiday gifts for my family.",
        { heading: "Design 1: A Self-Watering Planter to Combat SAD" },
        { heading: "Summary" },
        "We designed a device to boost student well-being and combat the effects of Seasonal Affective Disorder (SAD), which affects how students think, react, and handle daily challenges. Plants are known to benefit mental health and can help with attention span, energy levels, blood pressure, and spatial perception, so a self-watering planter can help mitigate the effects of SAD in college students.",
        { heading: "Problem Statement" },
        "SAD can change the way a person thinks, reacts, and deals with everyday challenges. About 5% of adults in the U.S. experience SAD, lasting roughly 40% of the year, and 25% of college students across the U.S. suffer from it — a rate that increases at higher latitudes or in cloudier regions. This adds stress to an already demanding academic and social environment, and often goes unnoticed while significantly impacting academic performance.",
        "Plants have documented benefits for humans: lower blood pressure, greater attentiveness, higher energy levels, and improved perception of a space. A study in Shanghai during COVID-19 found residents exposed to greenery experienced better mental health during lockdown — directly relevant to college students confined to a dorm room during winter months.",
        { heading: "Design Objectives" },
        { list: [
          "Accessible design that all people, especially students, can use for themselves.",
          "Relatively autonomous, remaining functional even when neglected for a period of time.",
          "Compact and portable, easy to set up.",
          "Aesthetically pleasing, something people will associate with and want to display.",
          "Modular, allowing multiple units to fit together.",
          "Sized for real plant growth while still fitting tighter spaces like dorm rooms or classrooms.",
          "Ensures efficient, healthy plant growth.",
        ] },
        { heading: "About the Design" },
        "We wanted something visually appealing with the capacity to hold enough water for at least two weeks, and landed on this design:",
        { image: "/images/sad-planter/concept.png", caption: "Planter concept" },
        { image: "/images/sad-planter/mould.png", caption: "3D-printed mold for the concrete" },
        { heading: "Conclusion" },
        "This is a favorite project of mine — I learned a lot of tools in Fusion 360 and generally improved my ability to design an idea from my head into reality. With more time, I would have liked to improve a few things.",
        { list: [
          "Removing the base from the mold was tricky without breaking it — I've since improved my mold-making skills (see the Christmas planter project), and would use flexible resin molds instead.",
          "I would have liked to add a lighting system for grow lights if the planter is placed somewhere without enough natural light.",
          "The concrete was visually appealing and sturdy, but curing took up to a week or more — a problem I solved in the Christmas planter project by switching to plaster molds.",
        ] },
        "Altogether this was a great project that helped me develop skills I use in classes at school and beyond.",
    ],
  },
];

/* ----------------------------------------------------------------------------
   SKILLS — each group becomes a column. Add, remove, or rename groups freely.
---------------------------------------------------------------------------- */
export const SKILLS = {
  Languages: ["MATLAB", "C++", "Python", "Java", "C#"],
  "Engineering Software": [
    "SolidWorks",
    "Fusion 360",
    "ANSYS Mechanical",
    "Autodesk CFD",
    "MS Office",
  ],
  "Hardware & Electronics": [
    "ESP32",
    "Arduino",
    "Stepper & Servo Motors",
    "Soldering / Perfboard",
    "VICON Motion Capture",
    "Load Cells & DAS",
  ],
  Fabrication: [
    "3D Printing",
    "CNC Milling",
    "Waterjet Cutting",
    "TIG Welding",
    "Woodworking",
    "Mold Making & Casting",
  ],
  "Engineering Concepts": [
    "FEA",
    "Impact Biomechanics",
    "Mechanism Design",
    "Gear Trains",
    "Wireless Comms (ESP-NOW)",
  ],
  Certifications: ["Certified SolidWorks Associate (CSWA)"],
};

/* ----------------------------------------------------------------------------
   BEYOND THE LAB — a few personal lines at the bottom of the skills section.
   Make these sound like you!
---------------------------------------------------------------------------- */
export const BEYOND_THE_LAB = [
  {
    icon: MountainSnow,
    label: "Member of the Virginia Alpine Ski and Snowboard Team.",
  },
  {
    icon: Bike,
    label: "Swimming, biking, and running with the UVA Triathlon Club.",
  },
  {
    icon: Waves,
    label: "Part of UVA Surfrider, helping protect oceans and beaches.",
  },
  {
    icon: Sailboat,
    label: "Spends summers on Shelter Island, NY.",
  },
];
