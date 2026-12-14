// Module number -> difficulty -> [topic, prompt, correct choice, distractor, distractor, explanation].
// Levels: Easy, Normal, Medium, Moderate, Hard. Choices are shuffled for display.
const oldCards=bank.splice(0);
const sets={
  "1": [
    [
      [
        "1.1",
        "Evaluate 2 + 3 × 4.",
        "14",
        "20",
        "9",
        "Multiply first: 3 × 4 = 12; then add 2 → 14."
      ],
      [
        "1.1",
        "What is 5% of 80?",
        "4",
        "8",
        "2",
        "5 ÷ 100 × 80 → 4."
      ],
      [
        "1.1",
        "A price rises by 5% to 105. What was the original price?",
        "100",
        "95",
        "105",
        "Divide by 1.05 → 100."
      ],
      [
        "1.1",
        "Express 2/8 + 1/4 as a decimal (round to 3 places if needed).",
        "0.5",
        "1",
        "0.25",
        "The first fraction simplifies to 1/4. Add 0.25 + 1/4 → 0.5."
      ],
      [
        "1.1",
        "Divide 20 in the ratio 2 to 3. Find the larger share.",
        "12",
        "8",
        "4",
        "Each part is 20 ÷ 5 = 4. Multiply by 3 → 12."
      ],
      [
        "1.1",
        "The mean of 2, 4 and x is 6. Find x.",
        "12",
        "24",
        "6",
        "The total is 3 × 6. Subtract 6 → 12."
      ],
      [
        "1.1",
        "Convert 2.3 metres to millimetres.",
        "2300 mm",
        "230 mm",
        "23 mm",
        "Multiply 2.3 by 1,000 → 2300 mm."
      ],
      [
        "1.1",
        "3 identical units take 12 minutes sequentially. How long for 4 at the same rate?",
        "16 min",
        "32 min",
        "8 min",
        "Each takes 4 minutes. Multiply by 4 → 16 min."
      ],
      [
        "1.1",
        "Evaluate (−2)² − 3.",
        "1",
        "-7",
        "7",
        "Squaring makes the product positive: 4 − 3 → 1."
      ],
      [
        "1.2",
        "Solve 2x + 3 = 11.",
        "4",
        "2",
        "3",
        "Subtract 3, then divide by 2 → 4."
      ],
      [
        "1.2",
        "If x = −1, evaluate 2x² + 3x.",
        "-1",
        "5",
        "-5",
        "Substitute with brackets: 2 × 1 − 3 → -1."
      ],
      [
        "1.2",
        "For y = 2(x + 3), find x when y = 14.",
        "4",
        "7",
        "3",
        "Divide both sides by 2 and subtract 3 → 4."
      ],
      [
        "1.2",
        "Find the positive solution of x² = 16.",
        "4",
        "-4",
        "16",
        "Take the positive square root of 16 → 4."
      ],
      [
        "1.2",
        "Simplify 2x + 3x − 1x. What is the coefficient?",
        "4",
        "5",
        "6",
        "Collect like terms: 2 + 3 − 1 → 4."
      ],
      [
        "1.2",
        "If x + y = 6 and x − y = 2, find x.",
        "4",
        "2",
        "8",
        "Add equations to remove y: 2x = 8 → 4."
      ],
      [
        "1.2",
        "What is the value of 2^3 × 2^1 ÷ 2^2?",
        "4",
        "8",
        "2",
        "Add and subtract powers: 2^(3+1−2) → 4."
      ],
      [
        "1.3",
        "A right triangle has legs 3 and 4 cm. Find the hypotenuse.",
        "5 cm",
        "7 cm",
        "1 cm",
        "√(3² + 4²) → 5 cm."
      ],
      [
        "1.3",
        "Find the area of a triangle with base 8 cm and perpendicular height 2 cm.",
        "8 cm²",
        "16 cm²",
        "4 cm²",
        "½ × 8 × 2 → 8 cm²."
      ],
      [
        "1.3",
        "Using π = 3.14, find the circumference for diameter 6 cm.",
        "18.84 cm",
        "37.68 cm",
        "9.42 cm",
        "C = πd = 3.14 × 6 → 18.84 cm."
      ],
      [
        "1.3",
        "Find the interior angle sum of a simple 4-sided polygon.",
        "360 °",
        "720 °",
        "90 °",
        "(4 − 2) × 180 → 360 °."
      ],
      [
        "1.3",
        "A rectangular panel measures 6 by 3 cm. A 2 cm square is removed. What area remains?",
        "14 cm²",
        "18 cm²",
        "22 cm²",
        "Outer area 18 minus square area 4 → 14 cm²."
      ],
      [
        "1.3",
        "Find the volume of a cylinder with radius 2 cm and height 3 cm. Use π = 3.14.",
        "37.68 cm³",
        "75.36 cm³",
        "18.84 cm³",
        "3.14 × 2² × 3 → 37.68 cm³."
      ],
      [
        "1.3",
        "On y = 2x − 3, what is y at x = 4?",
        "5",
        "11",
        "8",
        "Substitute x: 2 × 4 − 3 → 5."
      ],
      [
        "1.3",
        "A right triangle has a 30° angle and hypotenuse 8 m. Find the opposite side.",
        "4 m",
        "8 m",
        "2 m",
        "8 × sin 30° = 8 × 0.5 → 4 m."
      ],
      [
        "1.3",
        "From (1, 2) to (4, 6), what is the straight-line distance?",
        "5 units",
        "10 units",
        "2.5 units",
        "The coordinate changes are 3 and 4. Use Pythagoras → 5 units."
      ]
    ],
    [
      [
        "1.1",
        "Evaluate 3 + 4 × 5.",
        "23",
        "35",
        "12",
        "Multiply first: 4 × 5 = 20; then add 3 → 23."
      ],
      [
        "1.1",
        "What is 10% of 160?",
        "16",
        "32",
        "8",
        "10 ÷ 100 × 160 → 16."
      ],
      [
        "1.1",
        "After a 10% discount a kit costs 180. Find its original price.",
        "200",
        "180",
        "220",
        "Divide 180 by 0.9 → 200."
      ],
      [
        "1.1",
        "Express 3/12 + 1/5 as a decimal (round to 3 places if needed).",
        "0.45",
        "0.9",
        "0.225",
        "The first fraction simplifies to 1/4. Add 0.25 + 1/5 → 0.45."
      ],
      [
        "1.1",
        "Divide 35 in the ratio 3 to 4. Find the larger share.",
        "20",
        "15",
        "5",
        "Each part is 35 ÷ 7 = 5. Multiply by 4 → 20."
      ],
      [
        "1.1",
        "The mean of 3, 5 and x is 8. Find x.",
        "16",
        "32",
        "8",
        "The total is 3 × 8. Subtract 8 → 16."
      ],
      [
        "1.1",
        "Convert 3.4 metres to millimetres.",
        "3400 mm",
        "340 mm",
        "34 mm",
        "Multiply 3.4 by 1,000 → 3400 mm."
      ],
      [
        "1.1",
        "4 identical units take 20 minutes sequentially. How long for 6 at the same rate?",
        "30 min",
        "60 min",
        "15 min",
        "Each takes 5 minutes. Multiply by 6 → 30 min."
      ],
      [
        "1.1",
        "Evaluate (−3)² − 4.",
        "5",
        "-13",
        "13",
        "Squaring makes the product positive: 9 − 4 → 5."
      ],
      [
        "1.2",
        "Solve 3x + 4 = 19.",
        "5",
        "3",
        "4",
        "Subtract 4, then divide by 3 → 5."
      ],
      [
        "1.2",
        "If x = −2, evaluate 3x² + 4x.",
        "4",
        "20",
        "-20",
        "Substitute with brackets: 3 × 4 − 8 → 4."
      ],
      [
        "1.2",
        "For y = 3(x + 4), find x when y = 27.",
        "5",
        "9",
        "4",
        "Divide both sides by 3 and subtract 4 → 5."
      ],
      [
        "1.2",
        "Find the positive solution of x² = 25.",
        "5",
        "-5",
        "25",
        "Take the positive square root of 25 → 5."
      ],
      [
        "1.2",
        "Simplify 3x + 4x − 2x. What is the coefficient?",
        "5",
        "7",
        "9",
        "Collect like terms: 3 + 4 − 2 → 5."
      ],
      [
        "1.2",
        "If x + y = 8 and x − y = 2, find x.",
        "5",
        "3",
        "10",
        "Add equations to remove y: 2x = 10 → 5."
      ],
      [
        "1.2",
        "What is the value of 2^4 × 2^2 ÷ 2^3?",
        "8",
        "16",
        "4",
        "Add and subtract powers: 2^(4+2−3) → 8."
      ],
      [
        "1.3",
        "A right triangle has legs 6 and 8 cm. Find the hypotenuse.",
        "10 cm",
        "14 cm",
        "2 cm",
        "√(6² + 8²) → 10 cm."
      ],
      [
        "1.3",
        "Find the area of a triangle with base 10 cm and perpendicular height 3 cm.",
        "15 cm²",
        "30 cm²",
        "7.5 cm²",
        "½ × 10 × 3 → 15 cm²."
      ],
      [
        "1.3",
        "Using π = 3.14, find the circumference for diameter 8 cm.",
        "25.12 cm",
        "50.24 cm",
        "12.56 cm",
        "C = πd = 3.14 × 8 → 25.12 cm."
      ],
      [
        "1.3",
        "Find the interior angle sum of a simple 5-sided polygon.",
        "540 °",
        "900 °",
        "72 °",
        "(5 − 2) × 180 → 540 °."
      ],
      [
        "1.3",
        "A rectangular panel measures 7 by 4 cm. A 3 cm square is removed. What area remains?",
        "19 cm²",
        "28 cm²",
        "37 cm²",
        "Outer area 28 minus square area 9 → 19 cm²."
      ],
      [
        "1.3",
        "Find the volume of a cylinder with radius 3 cm and height 4 cm. Use π = 3.14.",
        "113.04 cm³",
        "226.08 cm³",
        "56.52 cm³",
        "3.14 × 3² × 4 → 113.04 cm³."
      ],
      [
        "1.3",
        "On y = 3x − 4, what is y at x = 5?",
        "11",
        "19",
        "15",
        "Substitute x: 3 × 5 − 4 → 11."
      ],
      [
        "1.3",
        "A right triangle has a 30° angle and hypotenuse 10 m. Find the opposite side.",
        "5 m",
        "10 m",
        "2.5 m",
        "10 × sin 30° = 10 × 0.5 → 5 m."
      ],
      [
        "1.3",
        "From (1, 2) to (7, 10), what is the straight-line distance?",
        "10 units",
        "20 units",
        "5 units",
        "The coordinate changes are 6 and 8. Use Pythagoras → 10 units."
      ]
    ],
    [
      [
        "1.1",
        "Evaluate 4 + 5 × 6.",
        "34",
        "54",
        "15",
        "Multiply first: 5 × 6 = 30; then add 4 → 34."
      ],
      [
        "1.1",
        "What is 15% of 240?",
        "36",
        "72",
        "18",
        "15 ÷ 100 × 240 → 36."
      ],
      [
        "1.1",
        "After a 15% discount a kit costs 255. Find its original price.",
        "300",
        "255",
        "345",
        "Divide 255 by 0.85 → 300."
      ],
      [
        "1.1",
        "Express 4/16 + 1/6 as a decimal (round to 3 places if needed).",
        "0.417",
        "0.833",
        "0.208",
        "The first fraction simplifies to 1/4. Add 0.25 + 1/6 → 0.417."
      ],
      [
        "1.1",
        "Divide 54 in the ratio 4 to 5. Find the larger share.",
        "30",
        "24",
        "6",
        "Each part is 54 ÷ 9 = 6. Multiply by 5 → 30."
      ],
      [
        "1.1",
        "The mean of 4, 6 and x is 10. Find x.",
        "20",
        "40",
        "10",
        "The total is 3 × 10. Subtract 10 → 20."
      ],
      [
        "1.1",
        "Convert 4.5 metres to millimetres.",
        "4500 mm",
        "450 mm",
        "45 mm",
        "Multiply 4.5 by 1,000 → 4500 mm."
      ],
      [
        "1.1",
        "5 identical units take 30 minutes sequentially. How long for 8 at the same rate?",
        "48 min",
        "96 min",
        "24 min",
        "Each takes 6 minutes. Multiply by 8 → 48 min."
      ],
      [
        "1.1",
        "Evaluate (−4)² − 5.",
        "11",
        "-21",
        "21",
        "Squaring makes the product positive: 16 − 5 → 11."
      ],
      [
        "1.2",
        "Solve 4x + 5 = 29.",
        "6",
        "4",
        "5",
        "Subtract 5, then divide by 4 → 6."
      ],
      [
        "1.2",
        "If x = −3, evaluate 4x² + 5x.",
        "21",
        "51",
        "-51",
        "Substitute with brackets: 4 × 9 − 15 → 21."
      ],
      [
        "1.2",
        "For y = 4(x + 5), find x when y = 44.",
        "6",
        "11",
        "5",
        "Divide both sides by 4 and subtract 5 → 6."
      ],
      [
        "1.2",
        "Find the positive solution of x² = 36.",
        "6",
        "-6",
        "36",
        "Take the positive square root of 36 → 6."
      ],
      [
        "1.2",
        "Simplify 4x + 5x − 3x. What is the coefficient?",
        "6",
        "9",
        "12",
        "Collect like terms: 4 + 5 − 3 → 6."
      ],
      [
        "1.2",
        "If x + y = 10 and x − y = 2, find x.",
        "6",
        "4",
        "12",
        "Add equations to remove y: 2x = 12 → 6."
      ],
      [
        "1.2",
        "What is the value of 2^5 × 2^3 ÷ 2^4?",
        "16",
        "32",
        "8",
        "Add and subtract powers: 2^(5+3−4) → 16."
      ],
      [
        "1.3",
        "A right triangle has legs 9 and 12 cm. Find the hypotenuse.",
        "15 cm",
        "21 cm",
        "3 cm",
        "√(9² + 12²) → 15 cm."
      ],
      [
        "1.3",
        "Find the area of a triangle with base 12 cm and perpendicular height 4 cm.",
        "24 cm²",
        "48 cm²",
        "12 cm²",
        "½ × 12 × 4 → 24 cm²."
      ],
      [
        "1.3",
        "Using π = 3.14, find the circumference for diameter 10 cm.",
        "31.4 cm",
        "62.8 cm",
        "15.7 cm",
        "C = πd = 3.14 × 10 → 31.4 cm."
      ],
      [
        "1.3",
        "Find the interior angle sum of a simple 6-sided polygon.",
        "720 °",
        "1080 °",
        "60 °",
        "(6 − 2) × 180 → 720 °."
      ],
      [
        "1.3",
        "A rectangular panel measures 8 by 5 cm. A 4 cm square is removed. What area remains?",
        "24 cm²",
        "40 cm²",
        "56 cm²",
        "Outer area 40 minus square area 16 → 24 cm²."
      ],
      [
        "1.3",
        "Find the volume of a cylinder with radius 4 cm and height 5 cm. Use π = 3.14.",
        "251.2 cm³",
        "502.4 cm³",
        "125.6 cm³",
        "3.14 × 4² × 5 → 251.2 cm³."
      ],
      [
        "1.3",
        "On y = 4x − 5, what is y at x = 6?",
        "19",
        "29",
        "24",
        "Substitute x: 4 × 6 − 5 → 19."
      ],
      [
        "1.3",
        "A right triangle has a 30° angle and hypotenuse 12 m. Find the opposite side.",
        "6 m",
        "12 m",
        "3 m",
        "12 × sin 30° = 12 × 0.5 → 6 m."
      ],
      [
        "1.3",
        "From (1, 2) to (10, 14), what is the straight-line distance?",
        "15 units",
        "30 units",
        "7.5 units",
        "The coordinate changes are 9 and 12. Use Pythagoras → 15 units."
      ]
    ],
    [
      [
        "1.1",
        "Stock rises 20% and then falls 20%. What percentage of the original remains?",
        "96 %",
        "76.8 %",
        "115.2 %",
        "100 × 1.2 × 0.8 → 96 %."
      ],
      [
        "1.1",
        "A 15% discount saves 72. What is the discounted price?",
        "408",
        "410",
        "407",
        "72 ÷ 0.15 − 72 → 408."
      ],
      [
        "1.1",
        "A tank is 3/5 full. Adding 24 L makes it 4/5 full. Find capacity.",
        "120 L",
        "96 L",
        "144 L",
        "The difference is 1/5 of capacity. Multiply 24 by five → 120 L."
      ],
      [
        "1.1",
        "The ratio of A to B is 3 to 5. B exceeds A by 28. Find their sum.",
        "112",
        "114",
        "111",
        "Two parts equal 28. Eight parts equal 8 × 14 → 112."
      ],
      [
        "1.1",
        "Eight readings average 14. Removing a reading of 21 leaves what mean?",
        "13",
        "15",
        "12",
        "(8 × 14 − 21) ÷ 7 → 13."
      ],
      [
        "1.1",
        "A 2.4 m bar is cut into eight equal lengths with no waste. Find each length in millimetres.",
        "300 mm",
        "240 mm",
        "360 mm",
        "2.4 × 1,000 ÷ 8 → 300 mm."
      ],
      [
        "1.1",
        "Three identical machines finish a batch in eight hours. How long for six at equal constant rates?",
        "4 hours",
        "5 hours",
        "3 hours",
        "Work = 24 machine-hours. Divide by six → 4 hours."
      ],
      [
        "1.1",
        "Find the percentage increase from 0.16 to 0.20.",
        "25 %",
        "20 %",
        "30 %",
        "(0.20 − 0.16) ÷ 0.16 × 100 → 25 %."
      ],
      [
        "1.1",
        "Evaluate 6 − 2[3 − (−4)].",
        "-8",
        "-6",
        "-9",
        "First 3 + 4 = 7, then 6 − 14 → -8."
      ],
      [
        "1.2",
        "Solve 4(x − 3) = 2x + 6.",
        "9",
        "11",
        "8",
        "Expand to 4x − 12 = 2x + 6. Then 2x = 18 → 9."
      ],
      [
        "1.2",
        "If 3x + 2y = 19 and y = 2, find x.",
        "5",
        "7",
        "4",
        "(19 − 4) ÷ 3 → 5."
      ],
      [
        "1.2",
        "Given P = V²/R, find positive V for P = 48 and R = 12.",
        "24",
        "26",
        "23",
        "V = √(48 × 12) → 24."
      ],
      [
        "1.2",
        "If 2 to the power (x + 1) equals 64, find x.",
        "5",
        "7",
        "4",
        "64 = 2⁶ so x + 1 = 6 → 5."
      ],
      [
        "1.2",
        "Find the larger root of x² − 9x + 20 = 0.",
        "5",
        "7",
        "4",
        "Factor into (x − 4)(x − 5). Compare roots 4 and 5 → 5."
      ],
      [
        "1.2",
        "If y varies inversely with x and y = 15 when x = 4, find y at x = 12.",
        "5",
        "7",
        "4",
        "xy stays 60. Divide 60 by 12 → 5."
      ],
      [
        "1.2",
        "At what x do y = 3x − 2 and y = x + 12 intersect?",
        "7",
        "9",
        "6",
        "Equate expressions. 2x = 14 → 7."
      ],
      [
        "1.3",
        "A rectangle has diagonal 17 cm and width 8 cm. Find its area.",
        "120 cm²",
        "96 cm²",
        "144 cm²",
        "Length = √(17² − 8²) = 15. Multiply by 8 → 120 cm²."
      ],
      [
        "1.3",
        "A semicircle has radius 5 cm. Include its diameter in the perimeter. Use π = 3.14.",
        "25.7 cm",
        "20.56 cm",
        "30.84 cm",
        "Half circumference + diameter = 3.14 × 5 + 10 → 25.7 cm."
      ],
      [
        "1.3",
        "Find the area between concentric circles of radii 7 and 3 cm using π = 3.14.",
        "125.6 cm²",
        "100.48 cm²",
        "150.72 cm²",
        "3.14 × (49 − 9) → 125.6 cm²."
      ],
      [
        "1.3",
        "The exterior turn of a regular polygon is 24°. Find the number of sides.",
        "15",
        "17",
        "14",
        "360 ÷ 24 → 15."
      ],
      [
        "1.3",
        "A trapezium has area 72 cm² and parallel sides 8 and 16 cm. Find its height.",
        "6 cm",
        "7 cm",
        "5 cm",
        "2 × 72 ÷ (8 + 16) → 6 cm."
      ],
      [
        "1.3",
        "A 90° sector has radius 6 cm. Find its area using π = 3.14.",
        "28.26 cm²",
        "22.608 cm²",
        "33.912 cm²",
        "3.14 × 36 ÷ 4 → 28.26 cm²."
      ],
      [
        "1.3",
        "A ramp rises 3 m over a horizontal run of 4 m. Find the sine of its elevation angle.",
        "0.6",
        "0.48",
        "0.72",
        "Hypotenuse = 5. Opposite divided by hypotenuse is 3/5 → 0.6."
      ],
      [
        "1.3",
        "A box is 30 cm by 20 cm by 15 cm inside. Find capacity in litres.",
        "9 L",
        "7.2 L",
        "10.8 L",
        "30 × 20 × 15 ÷ 1,000 → 9 L."
      ],
      [
        "1.3",
        "A circle has area 153.86 cm². Using π = 3.14 find its diameter.",
        "14 cm",
        "11.2 cm",
        "16.8 cm",
        "Radius = √(153.86 ÷ 3.14) = 7. Double the radius → 14 cm."
      ]
    ],
    [
      [
        "1.1",
        "A price rises 25% and is then discounted by 12%. It ends at 550. Find the original price.",
        "500",
        "502",
        "499",
        "Divide 550 by the combined factor 1.25 × 0.88 → 500."
      ],
      [
        "1.1",
        "A tank is 5/8 full. After removing 15 L and adding 3 L it is 1/2 full. Find original liquid volume.",
        "60 L",
        "48 L",
        "72 L",
        "One eighth equals 12 L. The original five eighths equal 5 × 12 → 60 L."
      ],
      [
        "1.1",
        "A to B is 2 to 3. B to C is 4 to 5. The total is 175. Find C.",
        "75",
        "77",
        "74",
        "Equalise B to get 8 to 12 to 15. Each part is 175 ÷ 35 → 75."
      ],
      [
        "1.1",
        "A class of 12 averages 70 and a class of 18 averages 85. Find the combined mean.",
        "79",
        "81",
        "78",
        "(12 × 70 + 18 × 85) ÷ 30 → 79."
      ],
      [
        "1.1",
        "Five workers complete 40% of a job in 6 hours. At equal productivity, how many hours do three workers need for the rest?",
        "15 h",
        "12 h",
        "18 h",
        "30 worker-hours cover 40%. The remaining 60% needs 45 worker-hours. Divide by three → 15 h."
      ],
      [
        "1.1",
        "A trip has equal distances at 60 and 90 km/h. Find average speed without stops.",
        "72 km/h",
        "57.6 km/h",
        "86.4 km/h",
        "Use 180 km each way. Total 360 km in 3 + 2 hours → 72 km/h."
      ],
      [
        "1.1",
        "A 2 m strip is cut into six equal pieces with five 2 mm cuts lost. Find each length to three decimals.",
        "331.667 mm",
        "265.334 mm",
        "398 mm",
        "(2,000 − 10) ÷ 6 → 331.667 mm."
      ],
      [
        "1.1",
        "A 40% solution and 10% solution are combined to make 12 L at 25%, assuming additive volumes. How much 40% solution is used?",
        "6 L",
        "7 L",
        "5 L",
        "0.4x + 0.1(12 − x) = 3, so 0.3x = 1.8 → 6 L."
      ],
      [
        "1.1",
        "A reading is 8% below the true value. The reading is 230. What is the absolute error?",
        "20",
        "22",
        "19",
        "True value = 230 ÷ 0.92 = 250. Subtract 230 → 20."
      ],
      [
        "1.2",
        "Solve (2x − 1)/3 + (x + 2)/2 = 10.",
        "8",
        "10",
        "7",
        "Multiply by six. 4x − 2 + 3x + 6 = 60. Hence 7x = 56 → 8."
      ],
      [
        "1.2",
        "If 2x + 3y = 21 and x − y = 3, find xy.",
        "18",
        "20",
        "17",
        "Substitute x = y + 3 to find y = 3 and x = 6 → 18."
      ],
      [
        "1.2",
        "Given 1/R = 1/12 + 1/x and R = 8, find x.",
        "24",
        "26",
        "23",
        "1/x = 1/8 − 1/12 = 1/24 → 24."
      ],
      [
        "1.2",
        "If a varies directly with b² and inversely with c, a is 6 for b = 2 and c = 4. Find a for b = 6 and c = 8.",
        "27",
        "29",
        "26",
        "Multiply 6 by the squared ratio 9 and divide by 2 → 27."
      ],
      [
        "1.2",
        "Two consecutive positive integers have product 156. Find their sum.",
        "25",
        "27",
        "24",
        "Solve n² + n − 156 = 0. The positive pair is 12 and 13 → 25."
      ],
      [
        "1.2",
        "Simplify (x² − 16)/(x − 4) and evaluate it at x = −3.",
        "1",
        "3",
        "0",
        "For x unequal to 4 the expression reduces to x + 4. Substitute −3 → 1."
      ],
      [
        "1.2",
        "If 3 to the power (2x − 1) equals 243, find x.",
        "3",
        "5",
        "2",
        "243 = 3⁵, so 2x − 1 = 5 → 3."
      ],
      [
        "1.3",
        "A rectangle has perimeter 46 and diagonal 17. Find its area.",
        "120",
        "122",
        "119",
        "Sum of sides is 23. Subtract the sum of their squares from 23² and halve: (529 − 289)/2 → 120."
      ],
      [
        "1.3",
        "An annulus has outer diameter 18 cm and radial thickness 2 cm. Find material area with π = 3.14.",
        "100.48 cm²",
        "80.384 cm²",
        "120.576 cm²",
        "Radii are 9 and 7. Multiply 81 − 49 by 3.14 → 100.48 cm²."
      ],
      [
        "1.3",
        "A closed cylinder has diameter 8 cm and height 10 cm. Find total surface area using π = 3.14.",
        "351.68 cm²",
        "281.344 cm²",
        "422.016 cm²",
        "Both ends and the curved wall give 2 × 3.14 × 4 × (4 + 10) → 351.68 cm²."
      ],
      [
        "1.3",
        "A regular polygon has each interior angle equal to 165°. Find its number of diagonals.",
        "252",
        "254",
        "251",
        "Exterior angle = 15°. Thus n = 24. Diagonals = 24 × 21 ÷ 2 → 252."
      ],
      [
        "1.3",
        "A right triangle has tangent of one acute angle equal to 3/4 and hypotenuse 25. Find area.",
        "150",
        "152",
        "149",
        "Scale a 3-4-5 triangle by five. Half of 15 × 20 → 150."
      ],
      [
        "1.3",
        "A cone and cylinder have equal base radii. The cone is 18 cm tall. How tall must the cylinder be for equal volume?",
        "6 cm",
        "7 cm",
        "5 cm",
        "Equate πr²h with πr² × 18/3 → 6 cm."
      ],
      [
        "1.3",
        "A map scale is 1 to 200. A square on it has area 9 cm². Find real area in square metres.",
        "36 m²",
        "28.8 m²",
        "43.2 m²",
        "Side 3 cm represents 600 cm or 6 m. Square 6 → 36 m²."
      ],
      [
        "1.3",
        "A line passes through (−2, 5) and (4, −7). Find its y-intercept.",
        "1",
        "3",
        "0",
        "Slope = −12/6 = −2. Substitute (−2,5) into y = −2x + b → 1."
      ],
      [
        "1.3",
        "A sphere of radius 3 cm is melted into identical spheres of radius 1 cm with no loss. How many result?",
        "27",
        "29",
        "26",
        "Volume scales as radius cubed. Divide 3³ by 1³ → 27."
      ]
    ]
  ],
  "2": [
    [
      [
        "2.1",
        "Which term best fits this description? Negatively charged atomic particle.",
        "Electron",
        "Equilibrium",
        "Neutron",
        "Electron — negatively charged atomic particle. A neutral atom loses one and becomes positive."
      ],
      [
        "2.1",
        "Which term best fits this description? Positive nuclear particle.",
        "Proton",
        "Acceleration",
        "Electron",
        "Proton — positive nuclear particle. Its count determines the chemical element."
      ],
      [
        "2.1",
        "Which term best fits this description? Uncharged nuclear particle.",
        "Neutron",
        "Momentum",
        "Velocity",
        "Neutron — uncharged nuclear particle. Its number differs between isotopes of one element."
      ],
      [
        "2.2.1",
        "Which term best fits this description? Turning effect of a force.",
        "Moment",
        "Neutron",
        "Equilibrium",
        "Moment — turning effect of a force. Moving the same perpendicular force farther from a pivot increases it."
      ],
      [
        "2.2.1",
        "Which term best fits this description? Zero resultant force and moment.",
        "Equilibrium",
        "Proton",
        "Neutron",
        "Equilibrium — zero resultant force and moment. Opposing loads balance both translation and rotation."
      ],
      [
        "2.2.2",
        "Which term best fits this description? Rate of change of displacement.",
        "Velocity",
        "Neutron",
        "Moment",
        "Velocity — rate of change of displacement. A reversal of direction changes its sign on a straight track."
      ],
      [
        "2.2.2",
        "Which term best fits this description? Rate of change of velocity.",
        "Acceleration",
        "Kinetic energy",
        "Power",
        "Acceleration — rate of change of velocity. A constant-speed turn still produces this inward quantity."
      ],
      [
        "2.2.3",
        "Which term best fits this description? Mass multiplied by velocity.",
        "Momentum",
        "Equilibrium",
        "Kinetic energy",
        "Momentum — mass multiplied by velocity. An impulse changes this vector."
      ],
      [
        "2.2.3",
        "Which term best fits this description? Energy of motion.",
        "Kinetic energy",
        "Density",
        "Weight",
        "Kinetic energy — energy of motion. Doubling speed quadruples this energy."
      ],
      [
        "2.2.3",
        "Which term best fits this description? Rate of energy transfer.",
        "Power",
        "Weight",
        "Density",
        "Power — rate of energy transfer. Doing the same work in less time increases this quantity."
      ],
      [
        "2.2.3",
        "Which term best fits this description? Gravitational force.",
        "Weight",
        "Power",
        "Kinetic energy",
        "Weight — gravitational force. A mass moved to weaker gravity has less of this force."
      ],
      [
        "2.2.4",
        "Which term best fits this description? Mass per unit volume.",
        "Density",
        "Power",
        "Pressure",
        "Density — mass per unit volume. The same mass in half the volume doubles this property."
      ],
      [
        "2.2.4",
        "Which term best fits this description? Resistance to fluid shear.",
        "Viscosity",
        "Weight",
        "Pressure",
        "Viscosity — resistance to fluid shear. A thick liquid resists layers sliding past each other."
      ],
      [
        "2.2.4",
        "Which term best fits this description? Normal force per unit area.",
        "Pressure",
        "Conduction",
        "Radiation",
        "Pressure — normal force per unit area. Spreading a force over a larger surface reduces it."
      ],
      [
        "2.3",
        "Which term best fits this description? Thermal transfer through neighbouring particles.",
        "Conduction",
        "Convection",
        "Pressure",
        "Conduction — thermal transfer through neighbouring particles. Heat travels along a solid metal rod."
      ],
      [
        "2.3",
        "Which term best fits this description? Heat transfer by bulk fluid motion.",
        "Convection",
        "Specific heat capacity",
        "Latent heat",
        "Convection — heat transfer by bulk fluid motion. A moving air stream carries energy away."
      ],
      [
        "2.3",
        "Which term best fits this description? Thermal energy transfer by electromagnetic waves.",
        "Radiation",
        "Refraction",
        "Latent heat",
        "Radiation — thermal energy transfer by electromagnetic waves. Energy crosses an evacuated gap."
      ],
      [
        "2.3",
        "Which term best fits this description? Heat per unit mass per degree without phase change.",
        "Specific heat capacity",
        "Conduction",
        "Refraction",
        "Specific heat capacity — heat per unit mass per degree without phase change. A large value means more energy for the same mass and temperature rise."
      ],
      [
        "2.3",
        "Which term best fits this description? Energy exchanged during a phase change.",
        "Latent heat",
        "Reflection",
        "Radiation",
        "Latent heat — energy exchanged during a phase change. Ice melts at constant temperature while absorbing energy."
      ],
      [
        "2.4",
        "Which term best fits this description? Change of wave direction at an oblique speed boundary.",
        "Refraction",
        "Frequency",
        "Dispersion",
        "Refraction — change of wave direction at an oblique speed boundary. An immersed straight rod appears bent at the water surface."
      ],
      [
        "2.4",
        "Which term best fits this description? Return of a wave from a boundary.",
        "Reflection",
        "Frequency",
        "Latent heat",
        "Reflection — return of a wave from a boundary. A mirror returns light at the incidence angle."
      ],
      [
        "2.4",
        "Which term best fits this description? Separation by wavelength-dependent refraction.",
        "Dispersion",
        "Frequency",
        "Latent heat",
        "Dispersion — separation by wavelength-dependent refraction. A prism splits white light into colours."
      ],
      [
        "2.5",
        "Which term best fits this description? Cycles per second.",
        "Frequency",
        "Refraction",
        "Wavelength",
        "Frequency — cycles per second. A tone has a higher pitch at a higher cycle rate."
      ],
      [
        "2.5",
        "Which term best fits this description? Distance between adjacent crests.",
        "Wavelength",
        "Dispersion",
        "Refraction",
        "Wavelength — distance between adjacent crests. At unchanged wave speed it halves when frequency doubles."
      ],
      [
        "2.5",
        "Which term best fits this description? Maximum displacement from equilibrium.",
        "Amplitude",
        "Frequency",
        "Dispersion",
        "Amplitude — maximum displacement from equilibrium. A wave reaches farther from its mean position."
      ]
    ],
    [
      [
        "2.1",
        "A neutral atom loses one and becomes positive. Which concept does this illustrate?",
        "Electron",
        "Moment",
        "Proton",
        "Electron — negatively charged atomic particle. A neutral atom loses one and becomes positive."
      ],
      [
        "2.1",
        "Its count determines the chemical element. Which concept does this illustrate?",
        "Proton",
        "Momentum",
        "Moment",
        "Proton — positive nuclear particle. Its count determines the chemical element."
      ],
      [
        "2.1",
        "Its number differs between isotopes of one element. Which concept does this illustrate?",
        "Neutron",
        "Momentum",
        "Equilibrium",
        "Neutron — uncharged nuclear particle. Its number differs between isotopes of one element."
      ],
      [
        "2.2.1",
        "Moving the same perpendicular force farther from a pivot increases it. Which concept does this illustrate?",
        "Moment",
        "Acceleration",
        "Momentum",
        "Moment — turning effect of a force. Moving the same perpendicular force farther from a pivot increases it."
      ],
      [
        "2.2.1",
        "Opposing loads balance both translation and rotation. Which concept does this illustrate?",
        "Equilibrium",
        "Proton",
        "Electron",
        "Equilibrium — zero resultant force and moment. Opposing loads balance both translation and rotation."
      ],
      [
        "2.2.2",
        "A reversal of direction changes its sign on a straight track. Which concept does this illustrate?",
        "Velocity",
        "Proton",
        "Moment",
        "Velocity — rate of change of displacement. A reversal of direction changes its sign on a straight track."
      ],
      [
        "2.2.2",
        "A constant-speed turn still produces this inward quantity. Which concept does this illustrate?",
        "Acceleration",
        "Moment",
        "Density",
        "Acceleration — rate of change of velocity. A constant-speed turn still produces this inward quantity."
      ],
      [
        "2.2.3",
        "An impulse changes this vector. Which concept does this illustrate?",
        "Momentum",
        "Moment",
        "Power",
        "Momentum — mass multiplied by velocity. An impulse changes this vector."
      ],
      [
        "2.2.3",
        "Doubling speed quadruples this energy. Which concept does this illustrate?",
        "Kinetic energy",
        "Density",
        "Equilibrium",
        "Kinetic energy — energy of motion. Doubling speed quadruples this energy."
      ],
      [
        "2.2.3",
        "Doing the same work in less time increases this quantity. Which concept does this illustrate?",
        "Power",
        "Acceleration",
        "Kinetic energy",
        "Power — rate of energy transfer. Doing the same work in less time increases this quantity."
      ],
      [
        "2.2.3",
        "A mass moved to weaker gravity has less of this force. Which concept does this illustrate?",
        "Weight",
        "Kinetic energy",
        "Viscosity",
        "Weight — gravitational force. A mass moved to weaker gravity has less of this force."
      ],
      [
        "2.2.4",
        "The same mass in half the volume doubles this property. Which concept does this illustrate?",
        "Density",
        "Power",
        "Convection",
        "Density — mass per unit volume. The same mass in half the volume doubles this property."
      ],
      [
        "2.2.4",
        "A thick liquid resists layers sliding past each other. Which concept does this illustrate?",
        "Viscosity",
        "Specific heat capacity",
        "Power",
        "Viscosity — resistance to fluid shear. A thick liquid resists layers sliding past each other."
      ],
      [
        "2.2.4",
        "Spreading a force over a larger surface reduces it. Which concept does this illustrate?",
        "Pressure",
        "Convection",
        "Radiation",
        "Pressure — normal force per unit area. Spreading a force over a larger surface reduces it."
      ],
      [
        "2.3",
        "Heat travels along a solid metal rod. Which concept does this illustrate?",
        "Conduction",
        "Specific heat capacity",
        "Radiation",
        "Conduction — thermal transfer through neighbouring particles. Heat travels along a solid metal rod."
      ],
      [
        "2.3",
        "A moving air stream carries energy away. Which concept does this illustrate?",
        "Convection",
        "Radiation",
        "Specific heat capacity",
        "Convection — heat transfer by bulk fluid motion. A moving air stream carries energy away."
      ],
      [
        "2.3",
        "Energy crosses an evacuated gap. Which concept does this illustrate?",
        "Radiation",
        "Pressure",
        "Refraction",
        "Radiation — thermal energy transfer by electromagnetic waves. Energy crosses an evacuated gap."
      ],
      [
        "2.3",
        "A large value means more energy for the same mass and temperature rise. Which concept does this illustrate?",
        "Specific heat capacity",
        "Latent heat",
        "Convection",
        "Specific heat capacity — heat per unit mass per degree without phase change. A large value means more energy for the same mass and temperature rise."
      ],
      [
        "2.3",
        "Ice melts at constant temperature while absorbing energy. Which concept does this illustrate?",
        "Latent heat",
        "Convection",
        "Frequency",
        "Latent heat — energy exchanged during a phase change. Ice melts at constant temperature while absorbing energy."
      ],
      [
        "2.4",
        "An immersed straight rod appears bent at the water surface. Which concept does this illustrate?",
        "Refraction",
        "Reflection",
        "Frequency",
        "Refraction — change of wave direction at an oblique speed boundary. An immersed straight rod appears bent at the water surface."
      ],
      [
        "2.4",
        "A mirror returns light at the incidence angle. Which concept does this illustrate?",
        "Reflection",
        "Frequency",
        "Refraction",
        "Reflection — return of a wave from a boundary. A mirror returns light at the incidence angle."
      ],
      [
        "2.4",
        "A prism splits white light into colours. Which concept does this illustrate?",
        "Dispersion",
        "Reflection",
        "Wavelength",
        "Dispersion — separation by wavelength-dependent refraction. A prism splits white light into colours."
      ],
      [
        "2.5",
        "A tone has a higher pitch at a higher cycle rate. Which concept does this illustrate?",
        "Frequency",
        "Amplitude",
        "Wavelength",
        "Frequency — cycles per second. A tone has a higher pitch at a higher cycle rate."
      ],
      [
        "2.5",
        "At unchanged wave speed it halves when frequency doubles. Which concept does this illustrate?",
        "Wavelength",
        "Radiation",
        "Specific heat capacity",
        "Wavelength — distance between adjacent crests. At unchanged wave speed it halves when frequency doubles."
      ],
      [
        "2.5",
        "A wave reaches farther from its mean position. Which concept does this illustrate?",
        "Amplitude",
        "Wavelength",
        "Refraction",
        "Amplitude — maximum displacement from equilibrium. A wave reaches farther from its mean position."
      ]
    ],
    [
      [
        "2.1",
        "Which observation best illustrates Electron?",
        "A neutral atom loses one and becomes positive.",
        "A mass moved to weaker gravity has less of this force.",
        "A reversal of direction changes its sign on a straight track.",
        "Electron — negatively charged atomic particle. A neutral atom loses one and becomes positive."
      ],
      [
        "2.1",
        "Which observation best illustrates Proton?",
        "Its count determines the chemical element.",
        "A prism splits white light into colours.",
        "A constant-speed turn still produces this inward quantity.",
        "Proton — positive nuclear particle. Its count determines the chemical element."
      ],
      [
        "2.1",
        "Which observation best illustrates Neutron?",
        "Its number differs between isotopes of one element.",
        "A moving air stream carries energy away.",
        "A reversal of direction changes its sign on a straight track.",
        "Neutron — uncharged nuclear particle. Its number differs between isotopes of one element."
      ],
      [
        "2.2.1",
        "A 50 N force acts at right angles to a 0.4 m arm. Find the turning moment.",
        "20 N·m",
        "16 N·m",
        "24 N·m",
        "50 × 0.4 → 20 N·m."
      ],
      [
        "2.2.1",
        "Which observation best illustrates Equilibrium?",
        "Opposing loads balance both translation and rotation.",
        "A mass moved to weaker gravity has less of this force.",
        "At unchanged wave speed it halves when frequency doubles.",
        "Equilibrium — zero resultant force and moment. Opposing loads balance both translation and rotation."
      ],
      [
        "2.2.2",
        "Which observation best illustrates Velocity?",
        "A reversal of direction changes its sign on a straight track.",
        "A prism splits white light into colours.",
        "A thick liquid resists layers sliding past each other.",
        "Velocity — rate of change of displacement. A reversal of direction changes its sign on a straight track."
      ],
      [
        "2.2.2",
        "Which observation best illustrates Acceleration?",
        "A constant-speed turn still produces this inward quantity.",
        "At unchanged wave speed it halves when frequency doubles.",
        "A mass moved to weaker gravity has less of this force.",
        "Acceleration — rate of change of velocity. A constant-speed turn still produces this inward quantity."
      ],
      [
        "2.2.3",
        "Which observation best illustrates Momentum?",
        "An impulse changes this vector.",
        "A large value means more energy for the same mass and temperature rise.",
        "Its count determines the chemical element.",
        "Momentum — mass multiplied by velocity. An impulse changes this vector."
      ],
      [
        "2.2.3",
        "Which observation best illustrates Kinetic energy?",
        "Doubling speed quadruples this energy.",
        "An immersed straight rod appears bent at the water surface.",
        "A moving air stream carries energy away.",
        "Kinetic energy — energy of motion. Doubling speed quadruples this energy."
      ],
      [
        "2.2.3",
        "Which observation best illustrates Power?",
        "Doing the same work in less time increases this quantity.",
        "An impulse changes this vector.",
        "Doubling speed quadruples this energy.",
        "Power — rate of energy transfer. Doing the same work in less time increases this quantity."
      ],
      [
        "2.2.3",
        "Which observation best illustrates Weight?",
        "A mass moved to weaker gravity has less of this force.",
        "A prism splits white light into colours.",
        "A reversal of direction changes its sign on a straight track.",
        "Weight — gravitational force. A mass moved to weaker gravity has less of this force."
      ],
      [
        "2.2.4",
        "An ideal incompressible stream flows at 3 m/s. The pipe diameter halves. Find the new speed.",
        "12 m/s",
        "9.6 m/s",
        "14.4 m/s",
        "Area falls to one quarter. Continuity gives 3 × 4 → 12 m/s."
      ],
      [
        "2.2.4",
        "Which observation best illustrates Viscosity?",
        "A thick liquid resists layers sliding past each other.",
        "An immersed straight rod appears bent at the water surface.",
        "Heat travels along a solid metal rod.",
        "Viscosity — resistance to fluid shear. A thick liquid resists layers sliding past each other."
      ],
      [
        "2.2.4",
        "Which observation best illustrates Pressure?",
        "Spreading a force over a larger surface reduces it.",
        "At unchanged wave speed it halves when frequency doubles.",
        "Ice melts at constant temperature while absorbing energy.",
        "Pressure — normal force per unit area. Spreading a force over a larger surface reduces it."
      ],
      [
        "2.3",
        "Which observation best illustrates Conduction?",
        "Heat travels along a solid metal rod.",
        "Doubling speed quadruples this energy.",
        "An impulse changes this vector.",
        "Conduction — thermal transfer through neighbouring particles. Heat travels along a solid metal rod."
      ],
      [
        "2.3",
        "Which observation best illustrates Convection?",
        "A moving air stream carries energy away.",
        "Energy crosses an evacuated gap.",
        "An impulse changes this vector.",
        "Convection — heat transfer by bulk fluid motion. A moving air stream carries energy away."
      ],
      [
        "2.3",
        "Which observation best illustrates Radiation?",
        "Energy crosses an evacuated gap.",
        "A moving air stream carries energy away.",
        "A reversal of direction changes its sign on a straight track.",
        "Radiation — thermal energy transfer by electromagnetic waves. Energy crosses an evacuated gap."
      ],
      [
        "2.3",
        "Which observation best illustrates Specific heat capacity?",
        "A large value means more energy for the same mass and temperature rise.",
        "A moving air stream carries energy away.",
        "Its count determines the chemical element.",
        "Specific heat capacity — heat per unit mass per degree without phase change. A large value means more energy for the same mass and temperature rise."
      ],
      [
        "2.3",
        "Which observation best illustrates Latent heat?",
        "Ice melts at constant temperature while absorbing energy.",
        "The same mass in half the volume doubles this property.",
        "A neutral atom loses one and becomes positive.",
        "Latent heat — energy exchanged during a phase change. Ice melts at constant temperature while absorbing energy."
      ],
      [
        "2.4",
        "Which observation best illustrates Refraction?",
        "An immersed straight rod appears bent at the water surface.",
        "The same mass in half the volume doubles this property.",
        "Opposing loads balance both translation and rotation.",
        "Refraction — change of wave direction at an oblique speed boundary. An immersed straight rod appears bent at the water surface."
      ],
      [
        "2.4",
        "Which observation best illustrates Reflection?",
        "A mirror returns light at the incidence angle.",
        "The same mass in half the volume doubles this property.",
        "A mass moved to weaker gravity has less of this force.",
        "Reflection — return of a wave from a boundary. A mirror returns light at the incidence angle."
      ],
      [
        "2.4",
        "Which observation best illustrates Dispersion?",
        "A prism splits white light into colours.",
        "Spreading a force over a larger surface reduces it.",
        "A tone has a higher pitch at a higher cycle rate.",
        "Dispersion — separation by wavelength-dependent refraction. A prism splits white light into colours."
      ],
      [
        "2.5",
        "Which observation best illustrates Frequency?",
        "A tone has a higher pitch at a higher cycle rate.",
        "A large value means more energy for the same mass and temperature rise.",
        "An impulse changes this vector.",
        "Frequency — cycles per second. A tone has a higher pitch at a higher cycle rate."
      ],
      [
        "2.5",
        "Which observation best illustrates Wavelength?",
        "At unchanged wave speed it halves when frequency doubles.",
        "Its number differs between isotopes of one element.",
        "Doubling speed quadruples this energy.",
        "Wavelength — distance between adjacent crests. At unchanged wave speed it halves when frequency doubles."
      ],
      [
        "2.5",
        "Which observation best illustrates Amplitude?",
        "A wave reaches farther from its mean position.",
        "Moving the same perpendicular force farther from a pivot increases it.",
        "Spreading a force over a larger surface reduces it.",
        "Amplitude — maximum displacement from equilibrium. A wave reaches farther from its mean position."
      ]
    ],
    [
      [
        "2.1",
        "Check the entries for Power, Electron, Kinetic energy. Which pairing needs correction?",
        "Electron — gravitational force",
        "Power — rate of energy transfer",
        "Kinetic energy — energy of motion",
        "The mismatched description belongs to Weight. Electron — negatively charged atomic particle. A neutral atom loses one and becomes positive."
      ],
      [
        "2.1",
        "Match these observations in order. (1) Its count determines the chemical element. (2) A constant-speed turn still produces this inward quantity.",
        "Proton → Acceleration",
        "Acceleration → Proton",
        "Equilibrium → Acceleration",
        "Proton — positive nuclear particle. Its count determines the chemical element. Acceleration — rate of change of velocity."
      ],
      [
        "2.1",
        "Check the entries for Moment, Neutron, Momentum. Which pairing needs correction?",
        "Neutron — change of wave direction at an oblique speed boundary",
        "Momentum — mass multiplied by velocity",
        "Moment — turning effect of a force",
        "The mismatched description belongs to Refraction. Neutron — uncharged nuclear particle. Its number differs between isotopes of one element."
      ],
      [
        "2.2.1",
        "Match these observations in order. (1) Moving the same perpendicular force farther from a pivot increases it. (2) Opposing loads balance both translation and rotation.",
        "Moment → Equilibrium",
        "Equilibrium → Moment",
        "Power → Equilibrium",
        "Moment — turning effect of a force. Moving the same perpendicular force farther from a pivot increases it. Equilibrium — zero resultant force and moment."
      ],
      [
        "2.2.1",
        "Check the entries for Equilibrium, Acceleration, Proton. Which pairing needs correction?",
        "Equilibrium — mass per unit volume",
        "Proton — positive nuclear particle",
        "Acceleration — rate of change of velocity",
        "The mismatched description belongs to Density. Equilibrium — zero resultant force and moment. Opposing loads balance both translation and rotation."
      ],
      [
        "2.2.2",
        "A cart accelerates uniformly from 2 to 12 m/s in 5 s. Find its displacement.",
        "35 m",
        "28 m",
        "42 m",
        "Mean speed = (2 + 12)/2 = 7 m/s. Multiply by 5 → 35 m."
      ],
      [
        "2.2.2",
        "Check the entries for Acceleration, Equilibrium, Momentum. Which pairing needs correction?",
        "Acceleration — energy exchanged during a phase change",
        "Momentum — mass multiplied by velocity",
        "Equilibrium — zero resultant force and moment",
        "The mismatched description belongs to Latent heat. Acceleration — rate of change of velocity. A constant-speed turn still produces this inward quantity."
      ],
      [
        "2.2.3",
        "Match these observations in order. (1) An impulse changes this vector. (2) Its number differs between isotopes of one element.",
        "Momentum → Neutron",
        "Neutron → Momentum",
        "Density → Neutron",
        "Momentum — mass multiplied by velocity. An impulse changes this vector. Neutron — uncharged nuclear particle."
      ],
      [
        "2.2.3",
        "Check the entries for Density, Kinetic energy, Momentum. Which pairing needs correction?",
        "Kinetic energy — turning effect of a force",
        "Density — mass per unit volume",
        "Momentum — mass multiplied by velocity",
        "The mismatched description belongs to Moment. Kinetic energy — energy of motion. Doubling speed quadruples this energy."
      ],
      [
        "2.2.3",
        "Match these observations in order. (1) Doing the same work in less time increases this quantity. (2) A reversal of direction changes its sign on a straight track.",
        "Power → Velocity",
        "Velocity → Power",
        "Pressure → Velocity",
        "Power — rate of energy transfer. Doing the same work in less time increases this quantity. Velocity — rate of change of displacement."
      ],
      [
        "2.2.3",
        "Check the entries for Kinetic energy, Density, Weight. Which pairing needs correction?",
        "Weight — distance between adjacent crests",
        "Density — mass per unit volume",
        "Kinetic energy — energy of motion",
        "The mismatched description belongs to Wavelength. Weight — gravitational force. A mass moved to weaker gravity has less of this force."
      ],
      [
        "2.2.4",
        "Match these observations in order. (1) The same mass in half the volume doubles this property. (2) Spreading a force over a larger surface reduces it.",
        "Density → Pressure",
        "Pressure → Density",
        "Convection → Pressure",
        "Density — mass per unit volume. The same mass in half the volume doubles this property. Pressure — normal force per unit area."
      ],
      [
        "2.2.4",
        "Check the entries for Radiation, Viscosity, Density. Which pairing needs correction?",
        "Viscosity — rate of change of displacement",
        "Radiation — thermal energy transfer by electromagnetic waves",
        "Density — mass per unit volume",
        "The mismatched description belongs to Velocity. Viscosity — resistance to fluid shear. A thick liquid resists layers sliding past each other."
      ],
      [
        "2.2.4",
        "Match these observations in order. (1) Spreading a force over a larger surface reduces it. (2) Doubling speed quadruples this energy.",
        "Pressure → Kinetic energy",
        "Kinetic energy → Pressure",
        "Convection → Kinetic energy",
        "Pressure — normal force per unit area. Spreading a force over a larger surface reduces it. Kinetic energy — energy of motion."
      ],
      [
        "2.3",
        "How much heat raises 3 kg of material by 8 K at 500 J/(kg·K), with no losses?",
        "12000 J",
        "9600 J",
        "14400 J",
        "3 × 500 × 8 → 12000 J."
      ],
      [
        "2.3",
        "Match these observations in order. (1) A moving air stream carries energy away. (2) The same mass in half the volume doubles this property.",
        "Convection → Density",
        "Density → Convection",
        "Conduction → Density",
        "Convection — heat transfer by bulk fluid motion. A moving air stream carries energy away. Density — mass per unit volume."
      ],
      [
        "2.3",
        "Check the entries for Radiation, Pressure, Specific heat capacity. Which pairing needs correction?",
        "Radiation — resistance to fluid shear",
        "Specific heat capacity — heat per unit mass per degree without phase change",
        "Pressure — normal force per unit area",
        "The mismatched description belongs to Viscosity. Radiation — thermal energy transfer by electromagnetic waves. Energy crosses an evacuated gap."
      ],
      [
        "2.3",
        "Match these observations in order. (1) A large value means more energy for the same mass and temperature rise. (2) A tone has a higher pitch at a higher cycle rate.",
        "Specific heat capacity → Frequency",
        "Frequency → Specific heat capacity",
        "Refraction → Frequency",
        "Specific heat capacity — heat per unit mass per degree without phase change. A large value means more energy for the same mass and temperature rise. Frequency — cycles per second."
      ],
      [
        "2.3",
        "Check the entries for Refraction, Convection, Latent heat. Which pairing needs correction?",
        "Latent heat — rate of change of velocity",
        "Convection — heat transfer by bulk fluid motion",
        "Refraction — change of wave direction at an oblique speed boundary",
        "The mismatched description belongs to Acceleration. Latent heat — energy exchanged during a phase change. Ice melts at constant temperature while absorbing energy."
      ],
      [
        "2.4",
        "Match these observations in order. (1) An immersed straight rod appears bent at the water surface. (2) A prism splits white light into colours.",
        "Refraction → Dispersion",
        "Dispersion → Refraction",
        "Convection → Dispersion",
        "Refraction — change of wave direction at an oblique speed boundary. An immersed straight rod appears bent at the water surface. Dispersion — separation by wavelength-dependent refraction."
      ],
      [
        "2.4",
        "Check the entries for Reflection, Wavelength, Radiation. Which pairing needs correction?",
        "Reflection — resistance to fluid shear",
        "Wavelength — distance between adjacent crests",
        "Radiation — thermal energy transfer by electromagnetic waves",
        "The mismatched description belongs to Viscosity. Reflection — return of a wave from a boundary. A mirror returns light at the incidence angle."
      ],
      [
        "2.4",
        "Match these observations in order. (1) A prism splits white light into colours. (2) An immersed straight rod appears bent at the water surface.",
        "Dispersion → Refraction",
        "Refraction → Dispersion",
        "Frequency → Refraction",
        "Dispersion — separation by wavelength-dependent refraction. A prism splits white light into colours. Refraction — change of wave direction at an oblique speed boundary."
      ],
      [
        "2.5",
        "Check the entries for Radiation, Frequency, Latent heat. Which pairing needs correction?",
        "Frequency — turning effect of a force",
        "Radiation — thermal energy transfer by electromagnetic waves",
        "Latent heat — energy exchanged during a phase change",
        "The mismatched description belongs to Moment. Frequency — cycles per second. A tone has a higher pitch at a higher cycle rate."
      ],
      [
        "2.5",
        "Match these observations in order. (1) At unchanged wave speed it halves when frequency doubles. (2) A large value means more energy for the same mass and temperature rise.",
        "Wavelength → Specific heat capacity",
        "Specific heat capacity → Wavelength",
        "Amplitude → Specific heat capacity",
        "Wavelength — distance between adjacent crests. At unchanged wave speed it halves when frequency doubles. Specific heat capacity — heat per unit mass per degree without phase change."
      ],
      [
        "2.5",
        "Check the entries for Latent heat, Amplitude, Specific heat capacity. Which pairing needs correction?",
        "Amplitude — rate of change of velocity",
        "Latent heat — energy exchanged during a phase change",
        "Specific heat capacity — heat per unit mass per degree without phase change",
        "The mismatched description belongs to Acceleration. Amplitude — maximum displacement from equilibrium. A wave reaches farther from its mean position."
      ]
    ],
    [
      [
        "2.1",
        "Which sequence identifies all three clues in order? I. A neutral atom loses one and becomes positive. II. turning effect of a force. III. Doing the same work in less time increases this quantity.",
        "Electron → Moment → Power",
        "Electron → Power → Moment",
        "Power → Electron → Moment",
        "1. Electron — negatively charged atomic particle. 2. Moment — turning effect of a force. 3. Power — rate of energy transfer."
      ],
      [
        "2.1",
        "Which sequence identifies all three clues in order? I. Its count determines the chemical element. II. negatively charged atomic particle. III. Doing the same work in less time increases this quantity.",
        "Proton → Electron → Power",
        "Power → Proton → Electron",
        "Proton → Power → Electron",
        "1. Proton — positive nuclear particle. 2. Electron — negatively charged atomic particle. 3. Power — rate of energy transfer."
      ],
      [
        "2.1",
        "Which sequence identifies all three clues in order? I. Its number differs between isotopes of one element. II. positive nuclear particle. III. Doing the same work in less time increases this quantity.",
        "Neutron → Proton → Power",
        "Proton → Power → Neutron",
        "Neutron → Power → Proton",
        "1. Neutron — uncharged nuclear particle. 2. Proton — positive nuclear particle. 3. Power — rate of energy transfer."
      ],
      [
        "2.2.1",
        "Which sequence identifies all three clues in order? I. Moving the same perpendicular force farther from a pivot increases it. II. rate of change of displacement. III. A thick liquid resists layers sliding past each other.",
        "Moment → Velocity → Viscosity",
        "Viscosity → Velocity → Moment",
        "Viscosity → Moment → Velocity",
        "1. Moment — turning effect of a force. 2. Velocity — rate of change of displacement. 3. Viscosity — resistance to fluid shear."
      ],
      [
        "2.2.1",
        "Which sequence identifies all three clues in order? I. Opposing loads balance both translation and rotation. II. rate of change of displacement. III. A thick liquid resists layers sliding past each other.",
        "Equilibrium → Velocity → Viscosity",
        "Viscosity → Velocity → Equilibrium",
        "Equilibrium → Viscosity → Velocity",
        "1. Equilibrium — zero resultant force and moment. 2. Velocity — rate of change of displacement. 3. Viscosity — resistance to fluid shear."
      ],
      [
        "2.2.2",
        "Which sequence identifies all three clues in order? I. A reversal of direction changes its sign on a straight track. II. turning effect of a force. III. The same mass in half the volume doubles this property.",
        "Velocity → Moment → Density",
        "Density → Velocity → Moment",
        "Velocity → Density → Moment",
        "1. Velocity — rate of change of displacement. 2. Moment — turning effect of a force. 3. Density — mass per unit volume."
      ],
      [
        "2.2.2",
        "Which sequence identifies all three clues in order? I. A constant-speed turn still produces this inward quantity. II. resistance to fluid shear. III. Moving the same perpendicular force farther from a pivot increases it.",
        "Acceleration → Viscosity → Moment",
        "Viscosity → Moment → Acceleration",
        "Moment → Acceleration → Viscosity",
        "1. Acceleration — rate of change of velocity. 2. Viscosity — resistance to fluid shear. 3. Moment — turning effect of a force."
      ],
      [
        "2.2.3",
        "A 6 kg body slows from 15 to 3 m/s in 4 s. Find the magnitude of the average net force.",
        "18 N",
        "14.4 N",
        "21.6 N",
        "6 × (15 − 3) ÷ 4 → 18 N."
      ],
      [
        "2.2.3",
        "Which sequence identifies all three clues in order? I. Doubling speed quadruples this energy. II. heat transfer by bulk fluid motion. III. A reversal of direction changes its sign on a straight track.",
        "Kinetic energy → Convection → Velocity",
        "Velocity → Convection → Kinetic energy",
        "Convection → Velocity → Kinetic energy",
        "1. Kinetic energy — energy of motion. 2. Convection — heat transfer by bulk fluid motion. 3. Velocity — rate of change of displacement."
      ],
      [
        "2.2.3",
        "Which sequence identifies all three clues in order? I. Doing the same work in less time increases this quantity. II. normal force per unit area. III. Moving the same perpendicular force farther from a pivot increases it.",
        "Power → Pressure → Moment",
        "Pressure → Power → Moment",
        "Moment → Pressure → Power",
        "1. Power — rate of energy transfer. 2. Pressure — normal force per unit area. 3. Moment — turning effect of a force."
      ],
      [
        "2.2.3",
        "Which sequence identifies all three clues in order? I. A mass moved to weaker gravity has less of this force. II. mass multiplied by velocity. III. A reversal of direction changes its sign on a straight track.",
        "Weight → Momentum → Velocity",
        "Momentum → Velocity → Weight",
        "Velocity → Momentum → Weight",
        "1. Weight — gravitational force. 2. Momentum — mass multiplied by velocity. 3. Velocity — rate of change of displacement."
      ],
      [
        "2.2.4",
        "Which sequence identifies all three clues in order? I. The same mass in half the volume doubles this property. II. thermal transfer through neighbouring particles. III. Energy crosses an evacuated gap.",
        "Density → Conduction → Radiation",
        "Density → Radiation → Conduction",
        "Conduction → Density → Radiation",
        "1. Density — mass per unit volume. 2. Conduction — thermal transfer through neighbouring particles. 3. Radiation — thermal energy transfer by electromagnetic waves."
      ],
      [
        "2.2.4",
        "Which sequence identifies all three clues in order? I. A thick liquid resists layers sliding past each other. II. rate of energy transfer. III. Heat travels along a solid metal rod.",
        "Viscosity → Power → Conduction",
        "Viscosity → Conduction → Power",
        "Conduction → Viscosity → Power",
        "1. Viscosity — resistance to fluid shear. 2. Power — rate of energy transfer. 3. Conduction — thermal transfer through neighbouring particles."
      ],
      [
        "2.2.4",
        "Which sequence identifies all three clues in order? I. Spreading a force over a larger surface reduces it. II. thermal energy transfer by electromagnetic waves. III. Doubling speed quadruples this energy.",
        "Pressure → Radiation → Kinetic energy",
        "Pressure → Kinetic energy → Radiation",
        "Radiation → Kinetic energy → Pressure",
        "1. Pressure — normal force per unit area. 2. Radiation — thermal energy transfer by electromagnetic waves. 3. Kinetic energy — energy of motion."
      ],
      [
        "2.3",
        "Which sequence identifies all three clues in order? I. Heat travels along a solid metal rod. II. energy exchanged during a phase change. III. A moving air stream carries energy away.",
        "Conduction → Latent heat → Convection",
        "Latent heat → Conduction → Convection",
        "Convection → Conduction → Latent heat",
        "1. Conduction — thermal transfer through neighbouring particles. 2. Latent heat — energy exchanged during a phase change. 3. Convection — heat transfer by bulk fluid motion."
      ],
      [
        "2.3",
        "Which sequence identifies all three clues in order? I. A moving air stream carries energy away. II. thermal energy transfer by electromagnetic waves. III. A thick liquid resists layers sliding past each other.",
        "Convection → Radiation → Viscosity",
        "Viscosity → Radiation → Convection",
        "Viscosity → Convection → Radiation",
        "1. Convection — heat transfer by bulk fluid motion. 2. Radiation — thermal energy transfer by electromagnetic waves. 3. Viscosity — resistance to fluid shear."
      ],
      [
        "2.3",
        "Which sequence identifies all three clues in order? I. Energy crosses an evacuated gap. II. heat per unit mass per degree without phase change. III. A thick liquid resists layers sliding past each other.",
        "Radiation → Specific heat capacity → Viscosity",
        "Radiation → Viscosity → Specific heat capacity",
        "Specific heat capacity → Viscosity → Radiation",
        "1. Radiation — thermal energy transfer by electromagnetic waves. 2. Specific heat capacity — heat per unit mass per degree without phase change. 3. Viscosity — resistance to fluid shear."
      ],
      [
        "2.3",
        "Which sequence identifies all three clues in order? I. A large value means more energy for the same mass and temperature rise. II. heat transfer by bulk fluid motion. III. Heat travels along a solid metal rod.",
        "Specific heat capacity → Convection → Conduction",
        "Specific heat capacity → Conduction → Convection",
        "Conduction → Specific heat capacity → Convection",
        "1. Specific heat capacity — heat per unit mass per degree without phase change. 2. Convection — heat transfer by bulk fluid motion. 3. Conduction — thermal transfer through neighbouring particles."
      ],
      [
        "2.3",
        "Which sequence identifies all three clues in order? I. Ice melts at constant temperature while absorbing energy. II. return of a wave from a boundary. III. At unchanged wave speed it halves when frequency doubles.",
        "Latent heat → Reflection → Wavelength",
        "Wavelength → Reflection → Latent heat",
        "Reflection → Latent heat → Wavelength",
        "1. Latent heat — energy exchanged during a phase change. 2. Reflection — return of a wave from a boundary. 3. Wavelength — distance between adjacent crests."
      ],
      [
        "2.4",
        "Which sequence identifies all three clues in order? I. An immersed straight rod appears bent at the water surface. II. thermal transfer through neighbouring particles. III. Spreading a force over a larger surface reduces it.",
        "Refraction → Conduction → Pressure",
        "Refraction → Pressure → Conduction",
        "Conduction → Refraction → Pressure",
        "1. Refraction — change of wave direction at an oblique speed boundary. 2. Conduction — thermal transfer through neighbouring particles. 3. Pressure — normal force per unit area."
      ],
      [
        "2.4",
        "Which sequence identifies all three clues in order? I. A mirror returns light at the incidence angle. II. heat transfer by bulk fluid motion. III. A wave reaches farther from its mean position.",
        "Reflection → Convection → Amplitude",
        "Amplitude → Reflection → Convection",
        "Reflection → Amplitude → Convection",
        "1. Reflection — return of a wave from a boundary. 2. Convection — heat transfer by bulk fluid motion. 3. Amplitude — maximum displacement from equilibrium."
      ],
      [
        "2.4",
        "Which sequence identifies all three clues in order? I. A prism splits white light into colours. II. change of wave direction at an oblique speed boundary. III. Energy crosses an evacuated gap.",
        "Dispersion → Refraction → Radiation",
        "Refraction → Dispersion → Radiation",
        "Radiation → Dispersion → Refraction",
        "1. Dispersion — separation by wavelength-dependent refraction. 2. Refraction — change of wave direction at an oblique speed boundary. 3. Radiation — thermal energy transfer by electromagnetic waves."
      ],
      [
        "2.5",
        "At a fixed wave speed of 330 m/s, a tone doubles from 110 Hz. Find the new wavelength.",
        "1.5 m",
        "1.2 m",
        "1.8 m",
        "330 ÷ (2 × 110) → 1.5 m."
      ],
      [
        "2.5",
        "Which sequence identifies all three clues in order? I. At unchanged wave speed it halves when frequency doubles. II. heat transfer by bulk fluid motion. III. A mirror returns light at the incidence angle.",
        "Wavelength → Convection → Reflection",
        "Wavelength → Reflection → Convection",
        "Reflection → Wavelength → Convection",
        "1. Wavelength — distance between adjacent crests. 2. Convection — heat transfer by bulk fluid motion. 3. Reflection — return of a wave from a boundary."
      ],
      [
        "2.5",
        "Which sequence identifies all three clues in order? I. A wave reaches farther from its mean position. II. energy exchanged during a phase change. III. Energy crosses an evacuated gap.",
        "Amplitude → Latent heat → Radiation",
        "Radiation → Latent heat → Amplitude",
        "Latent heat → Amplitude → Radiation",
        "1. Amplitude — maximum displacement from equilibrium. 2. Latent heat — energy exchanged during a phase change. 3. Radiation — thermal energy transfer by electromagnetic waves."
      ]
    ]
  ],
  "3": [
    [
      [
        "3.1",
        "Which term best fits this description? Net motion of mobile electrons.",
        "Electron drift",
        "Series circuit",
        "Induction",
        "Electron drift — net motion of mobile electrons. Negative carriers in a metal move opposite to conventional current."
      ],
      [
        "3.2",
        "Which term best fits this description? Accumulated imbalance of electric charge.",
        "Static charge",
        "Voltage",
        "Induction",
        "Static charge — accumulated imbalance of electric charge. A rubbed insulator retains an excess of electrons."
      ],
      [
        "3.3",
        "Which term best fits this description? Charge passing per second.",
        "Current",
        "Series circuit",
        "Cell",
        "Current — charge passing per second. An ammeter indicates the rate of charge flow."
      ],
      [
        "3.3",
        "Which term best fits this description? Energy transferred per coulomb.",
        "Voltage",
        "Current",
        "Induction",
        "Voltage — energy transferred per coulomb. Two points differ in electric potential."
      ],
      [
        "3.4",
        "Which term best fits this description? Emf produced by changing flux linkage.",
        "Induction",
        "Static charge",
        "Voltage",
        "Induction — emf produced by changing flux linkage. A moving magnet creates a voltage across a coil."
      ],
      [
        "3.5",
        "Which term best fits this description? Single electrochemical source.",
        "Cell",
        "Induction",
        "Parallel circuit",
        "Cell — single electrochemical source. Chemical reactions sustain a terminal potential."
      ],
      [
        "3.6",
        "Which term best fits this description? One path shared by all loads.",
        "Series circuit",
        "Parallel circuit",
        "Electrical power",
        "Series circuit — one path shared by all loads. Every component carries the same current with no branches."
      ],
      [
        "3.6",
        "Which term best fits this description? Branches across common nodes.",
        "Parallel circuit",
        "Induction",
        "Resistivity",
        "Parallel circuit — branches across common nodes. Every branch has the same terminal voltage."
      ],
      [
        "3.7",
        "Which term best fits this description? Material parameter in R = ρL/A.",
        "Resistivity",
        "Cell",
        "Series circuit",
        "Resistivity — material parameter in R = ρL/A. Samples have different resistance despite identical dimensions and temperature."
      ],
      [
        "3.8",
        "Which term best fits this description? Rate of electrical work.",
        "Electrical power",
        "Resistivity",
        "Capacitor",
        "Electrical power — rate of electrical work. A DC load draws more watts when current rises at fixed voltage."
      ],
      [
        "3.9",
        "Which term best fits this description? Electric field energy storage component.",
        "Capacitor",
        "Inductor",
        "Parallel circuit",
        "Capacitor — electric field energy storage component. Two conducting plates are separated by insulation."
      ],
      [
        "3.9",
        "Which term best fits this description? Insulating medium between capacitor plates.",
        "Dielectric",
        "Magnetic flux",
        "Resistivity",
        "Dielectric — insulating medium between capacitor plates. Polarisation increases capacitance for fixed plate geometry."
      ],
      [
        "3.10",
        "Which term best fits this description? Magnetic field integrated over an area.",
        "Magnetic flux",
        "DC motor",
        "Capacitor",
        "Magnetic flux — magnetic field integrated over an area. Turning a loop changes how much field crosses it."
      ],
      [
        "3.11",
        "Which term best fits this description? Magnetic energy storage component.",
        "Inductor",
        "RMS value",
        "Commutator",
        "Inductor — magnetic energy storage component. Its terminal voltage opposes current changes by induced emf."
      ],
      [
        "3.12",
        "Which term best fits this description? Device converting DC input to shaft work.",
        "DC motor",
        "RMS value",
        "Dielectric",
        "DC motor — device converting DC input to shaft work. Current in a magnetic field produces useful rotation."
      ],
      [
        "3.12",
        "Which term best fits this description? Mechanical switching assembly on a DC armature.",
        "Commutator",
        "DC motor",
        "Capacitive reactance",
        "Commutator — mechanical switching assembly on a DC armature. Rotating segments periodically reverse winding connections."
      ],
      [
        "3.13",
        "Which term best fits this description? Equivalent DC heating value.",
        "RMS value",
        "Inductor",
        "Commutator",
        "RMS value — equivalent DC heating value. A sine peak divided by √2 gives this voltage."
      ],
      [
        "3.13",
        "Which term best fits this description? Time for one complete cycle.",
        "Period",
        "Commutator",
        "RMS value",
        "Period — time for one complete cycle. Its reciprocal gives the frequency."
      ],
      [
        "3.14",
        "Which term best fits this description? AC opposition equal to 1/(2πfC).",
        "Capacitive reactance",
        "RMS value",
        "Low-pass filter",
        "Capacitive reactance — AC opposition equal to 1/(2πfC). Raising frequency reduces this opposition."
      ],
      [
        "3.14",
        "Which term best fits this description? AC opposition equal to 2πfL.",
        "Inductive reactance",
        "Transformer",
        "Capacitive reactance",
        "Inductive reactance — AC opposition equal to 2πfL. Raising frequency increases this opposition."
      ],
      [
        "3.15",
        "Which term best fits this description? Stationary magnetic coupling between windings.",
        "Transformer",
        "Low-pass filter",
        "Inductive reactance",
        "Transformer — stationary magnetic coupling between windings. AC voltage changes according to turns ratio."
      ],
      [
        "3.16",
        "Which term best fits this description? Network favouring lower frequencies.",
        "Low-pass filter",
        "Slip",
        "Transformer",
        "Low-pass filter — network favouring lower frequencies. Fast ripple is attenuated while slow changes remain."
      ],
      [
        "3.16",
        "Which term best fits this description? Network favouring higher frequencies.",
        "High-pass filter",
        "Inductive reactance",
        "Capacitive reactance",
        "High-pass filter — network favouring higher frequencies. A steady DC component is rejected while rapid changes pass."
      ],
      [
        "3.17",
        "Which term best fits this description? Rotating source of alternating voltage.",
        "Alternator",
        "High-pass filter",
        "Period",
        "Alternator — rotating source of alternating voltage. More pole pairs give more electrical cycles per shaft turn."
      ],
      [
        "3.18",
        "Which term best fits this description? Fractional speed difference from the rotating field.",
        "Slip",
        "Alternator",
        "High-pass filter",
        "Slip — fractional speed difference from the rotating field. An induction rotor runs slightly below synchronous speed under load."
      ]
    ],
    [
      [
        "3.1",
        "Negative carriers in a metal move opposite to conventional current. Which concept does this illustrate?",
        "Electron drift",
        "Induction",
        "Series circuit",
        "Electron drift — net motion of mobile electrons. Negative carriers in a metal move opposite to conventional current."
      ],
      [
        "3.2",
        "A rubbed insulator retains an excess of electrons. Which concept does this illustrate?",
        "Static charge",
        "Induction",
        "Parallel circuit",
        "Static charge — accumulated imbalance of electric charge. A rubbed insulator retains an excess of electrons."
      ],
      [
        "3.3",
        "An ammeter indicates the rate of charge flow. Which concept does this illustrate?",
        "Current",
        "Resistivity",
        "Cell",
        "Current — charge passing per second. An ammeter indicates the rate of charge flow."
      ],
      [
        "3.3",
        "Two points differ in electric potential. Which concept does this illustrate?",
        "Voltage",
        "Series circuit",
        "Static charge",
        "Voltage — energy transferred per coulomb. Two points differ in electric potential."
      ],
      [
        "3.4",
        "A moving magnet creates a voltage across a coil. Which concept does this illustrate?",
        "Induction",
        "Parallel circuit",
        "Current",
        "Induction — emf produced by changing flux linkage. A moving magnet creates a voltage across a coil."
      ],
      [
        "3.5",
        "Chemical reactions sustain a terminal potential. Which concept does this illustrate?",
        "Cell",
        "Series circuit",
        "Induction",
        "Cell — single electrochemical source. Chemical reactions sustain a terminal potential."
      ],
      [
        "3.6",
        "Every component carries the same current with no branches. Which concept does this illustrate?",
        "Series circuit",
        "Induction",
        "Parallel circuit",
        "Series circuit — one path shared by all loads. Every component carries the same current with no branches."
      ],
      [
        "3.6",
        "Every branch has the same terminal voltage. Which concept does this illustrate?",
        "Parallel circuit",
        "Induction",
        "Series circuit",
        "Parallel circuit — branches across common nodes. Every branch has the same terminal voltage."
      ],
      [
        "3.7",
        "Samples have different resistance despite identical dimensions and temperature. Which concept does this illustrate?",
        "Resistivity",
        "Parallel circuit",
        "Capacitor",
        "Resistivity — material parameter in R = ρL/A. Samples have different resistance despite identical dimensions and temperature."
      ],
      [
        "3.8",
        "A DC load draws more watts when current rises at fixed voltage. Which concept does this illustrate?",
        "Electrical power",
        "Cell",
        "Resistivity",
        "Electrical power — rate of electrical work. A DC load draws more watts when current rises at fixed voltage."
      ],
      [
        "3.9",
        "Two conducting plates are separated by insulation. Which concept does this illustrate?",
        "Capacitor",
        "Magnetic flux",
        "Inductor",
        "Capacitor — electric field energy storage component. Two conducting plates are separated by insulation."
      ],
      [
        "3.9",
        "Polarisation increases capacitance for fixed plate geometry. Which concept does this illustrate?",
        "Dielectric",
        "DC motor",
        "Electrical power",
        "Dielectric — insulating medium between capacitor plates. Polarisation increases capacitance for fixed plate geometry."
      ],
      [
        "3.10",
        "Turning a loop changes how much field crosses it. Which concept does this illustrate?",
        "Magnetic flux",
        "Inductor",
        "Electrical power",
        "Magnetic flux — magnetic field integrated over an area. Turning a loop changes how much field crosses it."
      ],
      [
        "3.11",
        "Its terminal voltage opposes current changes by induced emf. Which concept does this illustrate?",
        "Inductor",
        "Capacitor",
        "Electrical power",
        "Inductor — magnetic energy storage component. Its terminal voltage opposes current changes by induced emf."
      ],
      [
        "3.12",
        "Current in a magnetic field produces useful rotation. Which concept does this illustrate?",
        "DC motor",
        "Capacitor",
        "Dielectric",
        "DC motor — device converting DC input to shaft work. Current in a magnetic field produces useful rotation."
      ],
      [
        "3.12",
        "Rotating segments periodically reverse winding connections. Which concept does this illustrate?",
        "Commutator",
        "Magnetic flux",
        "Dielectric",
        "Commutator — mechanical switching assembly on a DC armature. Rotating segments periodically reverse winding connections."
      ],
      [
        "3.13",
        "A sine peak divided by √2 gives this voltage. Which concept does this illustrate?",
        "RMS value",
        "Period",
        "Inductor",
        "RMS value — equivalent DC heating value. A sine peak divided by √2 gives this voltage."
      ],
      [
        "3.13",
        "Its reciprocal gives the frequency. Which concept does this illustrate?",
        "Period",
        "DC motor",
        "RMS value",
        "Period — time for one complete cycle. Its reciprocal gives the frequency."
      ],
      [
        "3.14",
        "Raising frequency reduces this opposition. Which concept does this illustrate?",
        "Capacitive reactance",
        "Low-pass filter",
        "DC motor",
        "Capacitive reactance — AC opposition equal to 1/(2πfC). Raising frequency reduces this opposition."
      ],
      [
        "3.14",
        "Raising frequency increases this opposition. Which concept does this illustrate?",
        "Inductive reactance",
        "Capacitive reactance",
        "Low-pass filter",
        "Inductive reactance — AC opposition equal to 2πfL. Raising frequency increases this opposition."
      ],
      [
        "3.15",
        "AC voltage changes according to turns ratio. Which concept does this illustrate?",
        "Transformer",
        "Low-pass filter",
        "Inductive reactance",
        "Transformer — stationary magnetic coupling between windings. AC voltage changes according to turns ratio."
      ],
      [
        "3.16",
        "Fast ripple is attenuated while slow changes remain. Which concept does this illustrate?",
        "Low-pass filter",
        "Capacitive reactance",
        "Inductive reactance",
        "Low-pass filter — network favouring lower frequencies. Fast ripple is attenuated while slow changes remain."
      ],
      [
        "3.16",
        "A steady DC component is rejected while rapid changes pass. Which concept does this illustrate?",
        "High-pass filter",
        "RMS value",
        "Slip",
        "High-pass filter — network favouring higher frequencies. A steady DC component is rejected while rapid changes pass."
      ],
      [
        "3.17",
        "More pole pairs give more electrical cycles per shaft turn. Which concept does this illustrate?",
        "Alternator",
        "Low-pass filter",
        "RMS value",
        "Alternator — rotating source of alternating voltage. More pole pairs give more electrical cycles per shaft turn."
      ],
      [
        "3.18",
        "An induction rotor runs slightly below synchronous speed under load. Which concept does this illustrate?",
        "Slip",
        "RMS value",
        "Inductive reactance",
        "Slip — fractional speed difference from the rotating field. An induction rotor runs slightly below synchronous speed under load."
      ]
    ],
    [
      [
        "3.1",
        "Which observation best illustrates Electron drift?",
        "Negative carriers in a metal move opposite to conventional current.",
        "Every branch has the same terminal voltage.",
        "Two conducting plates are separated by insulation.",
        "Electron drift — net motion of mobile electrons. Negative carriers in a metal move opposite to conventional current."
      ],
      [
        "3.2",
        "Which observation best illustrates Static charge?",
        "A rubbed insulator retains an excess of electrons.",
        "Two conducting plates are separated by insulation.",
        "Samples have different resistance despite identical dimensions and temperature.",
        "Static charge — accumulated imbalance of electric charge. A rubbed insulator retains an excess of electrons."
      ],
      [
        "3.3",
        "Which observation best illustrates Current?",
        "An ammeter indicates the rate of charge flow.",
        "Chemical reactions sustain a terminal potential.",
        "More pole pairs give more electrical cycles per shaft turn.",
        "Current — charge passing per second. An ammeter indicates the rate of charge flow."
      ],
      [
        "3.3",
        "Which observation best illustrates Voltage?",
        "Two points differ in electric potential.",
        "Raising frequency reduces this opposition.",
        "A DC load draws more watts when current rises at fixed voltage.",
        "Voltage — energy transferred per coulomb. Two points differ in electric potential."
      ],
      [
        "3.4",
        "Which observation best illustrates Induction?",
        "A moving magnet creates a voltage across a coil.",
        "A rubbed insulator retains an excess of electrons.",
        "Polarisation increases capacitance for fixed plate geometry.",
        "Induction — emf produced by changing flux linkage. A moving magnet creates a voltage across a coil."
      ],
      [
        "3.5",
        "Which observation best illustrates Cell?",
        "Chemical reactions sustain a terminal potential.",
        "A moving magnet creates a voltage across a coil.",
        "An induction rotor runs slightly below synchronous speed under load.",
        "Cell — single electrochemical source. Chemical reactions sustain a terminal potential."
      ],
      [
        "3.6",
        "Two 12 Ω resistors are in parallel, in series with 2 Ω. Find total resistance.",
        "8 Ω",
        "6.4 Ω",
        "9.6 Ω",
        "Parallel pair = 6 Ω. Add 2 Ω → 8 Ω."
      ],
      [
        "3.6",
        "Which observation best illustrates Parallel circuit?",
        "Every branch has the same terminal voltage.",
        "Two points differ in electric potential.",
        "A DC load draws more watts when current rises at fixed voltage.",
        "Parallel circuit — branches across common nodes. Every branch has the same terminal voltage."
      ],
      [
        "3.7",
        "Which observation best illustrates Resistivity?",
        "Samples have different resistance despite identical dimensions and temperature.",
        "An induction rotor runs slightly below synchronous speed under load.",
        "Turning a loop changes how much field crosses it.",
        "Resistivity — material parameter in R = ρL/A. Samples have different resistance despite identical dimensions and temperature."
      ],
      [
        "3.8",
        "Which observation best illustrates Electrical power?",
        "A DC load draws more watts when current rises at fixed voltage.",
        "Every branch has the same terminal voltage.",
        "Current in a magnetic field produces useful rotation.",
        "Electrical power — rate of electrical work. A DC load draws more watts when current rises at fixed voltage."
      ],
      [
        "3.9",
        "Which observation best illustrates Capacitor?",
        "Two conducting plates are separated by insulation.",
        "Chemical reactions sustain a terminal potential.",
        "Negative carriers in a metal move opposite to conventional current.",
        "Capacitor — electric field energy storage component. Two conducting plates are separated by insulation."
      ],
      [
        "3.9",
        "Which observation best illustrates Dielectric?",
        "Polarisation increases capacitance for fixed plate geometry.",
        "AC voltage changes according to turns ratio.",
        "Turning a loop changes how much field crosses it.",
        "Dielectric — insulating medium between capacitor plates. Polarisation increases capacitance for fixed plate geometry."
      ],
      [
        "3.10",
        "Which observation best illustrates Magnetic flux?",
        "Turning a loop changes how much field crosses it.",
        "Every component carries the same current with no branches.",
        "Two points differ in electric potential.",
        "Magnetic flux — magnetic field integrated over an area. Turning a loop changes how much field crosses it."
      ],
      [
        "3.11",
        "Which observation best illustrates Inductor?",
        "Its terminal voltage opposes current changes by induced emf.",
        "A sine peak divided by √2 gives this voltage.",
        "An ammeter indicates the rate of charge flow.",
        "Inductor — magnetic energy storage component. Its terminal voltage opposes current changes by induced emf."
      ],
      [
        "3.12",
        "Which observation best illustrates DC motor?",
        "Current in a magnetic field produces useful rotation.",
        "A steady DC component is rejected while rapid changes pass.",
        "Every branch has the same terminal voltage.",
        "DC motor — device converting DC input to shaft work. Current in a magnetic field produces useful rotation."
      ],
      [
        "3.12",
        "Which observation best illustrates Commutator?",
        "Rotating segments periodically reverse winding connections.",
        "Raising frequency reduces this opposition.",
        "A rubbed insulator retains an excess of electrons.",
        "Commutator — mechanical switching assembly on a DC armature. Rotating segments periodically reverse winding connections."
      ],
      [
        "3.13",
        "Which observation best illustrates RMS value?",
        "A sine peak divided by √2 gives this voltage.",
        "Samples have different resistance despite identical dimensions and temperature.",
        "A steady DC component is rejected while rapid changes pass.",
        "RMS value — equivalent DC heating value. A sine peak divided by √2 gives this voltage."
      ],
      [
        "3.13",
        "Which observation best illustrates Period?",
        "Its reciprocal gives the frequency.",
        "Negative carriers in a metal move opposite to conventional current.",
        "Rotating segments periodically reverse winding connections.",
        "Period — time for one complete cycle. Its reciprocal gives the frequency."
      ],
      [
        "3.14",
        "Which observation best illustrates Capacitive reactance?",
        "Raising frequency reduces this opposition.",
        "Rotating segments periodically reverse winding connections.",
        "Every branch has the same terminal voltage.",
        "Capacitive reactance — AC opposition equal to 1/(2πfC). Raising frequency reduces this opposition."
      ],
      [
        "3.14",
        "Which observation best illustrates Inductive reactance?",
        "Raising frequency increases this opposition.",
        "Turning a loop changes how much field crosses it.",
        "A steady DC component is rejected while rapid changes pass.",
        "Inductive reactance — AC opposition equal to 2πfL. Raising frequency increases this opposition."
      ],
      [
        "3.15",
        "An ideal transformer receives 240 V and has a 4 to 1 primary-to-secondary turns ratio. A 15 Ω load is on its secondary. Find secondary current.",
        "4 A",
        "5 A",
        "3 A",
        "Secondary voltage is 60 V. Divide by 15 → 4 A."
      ],
      [
        "3.16",
        "Which observation best illustrates Low-pass filter?",
        "Fast ripple is attenuated while slow changes remain.",
        "A DC load draws more watts when current rises at fixed voltage.",
        "Negative carriers in a metal move opposite to conventional current.",
        "Low-pass filter — network favouring lower frequencies. Fast ripple is attenuated while slow changes remain."
      ],
      [
        "3.16",
        "Which observation best illustrates High-pass filter?",
        "A steady DC component is rejected while rapid changes pass.",
        "A sine peak divided by √2 gives this voltage.",
        "Two conducting plates are separated by insulation.",
        "High-pass filter — network favouring higher frequencies. A steady DC component is rejected while rapid changes pass."
      ],
      [
        "3.17",
        "Which observation best illustrates Alternator?",
        "More pole pairs give more electrical cycles per shaft turn.",
        "A sine peak divided by √2 gives this voltage.",
        "An induction rotor runs slightly below synchronous speed under load.",
        "Alternator — rotating source of alternating voltage. More pole pairs give more electrical cycles per shaft turn."
      ],
      [
        "3.18",
        "Which observation best illustrates induction motor slip?",
        "An induction rotor runs slightly below synchronous speed under load.",
        "Fast ripple is attenuated while slow changes remain.",
        "Chemical reactions sustain a terminal potential.",
        "Slip — fractional speed difference from the rotating field. An induction rotor runs slightly below synchronous speed under load."
      ]
    ],
    [
      [
        "3.1",
        "Check the entries for Electrical power, Electron drift, Current. Which pairing needs correction?",
        "Electron drift — material parameter in R = ρL/A",
        "Current — charge passing per second",
        "Electrical power — rate of electrical work",
        "The mismatched description belongs to Resistivity. Electron drift — net motion of mobile electrons. Negative carriers in a metal move opposite to conventional current."
      ],
      [
        "3.2",
        "Match these observations in order. (1) A rubbed insulator retains an excess of electrons. (2) An ammeter indicates the rate of charge flow.",
        "Static charge → Current",
        "Current → Static charge",
        "Electrical power → Current",
        "Static charge — accumulated imbalance of electric charge. A rubbed insulator retains an excess of electrons. Current — charge passing per second."
      ],
      [
        "3.3",
        "Check the entries for Static charge, Parallel circuit, Current. Which pairing needs correction?",
        "Current — mechanical switching assembly on a DC armature",
        "Static charge — accumulated imbalance of electric charge",
        "Parallel circuit — branches across common nodes",
        "The mismatched description belongs to Commutator. Current — charge passing per second. An ammeter indicates the rate of charge flow."
      ],
      [
        "3.3",
        "Match these observations in order. (1) Two points differ in electric potential. (2) A moving magnet creates a voltage across a coil.",
        "Voltage → Induction",
        "Induction → Voltage",
        "Parallel circuit → Induction",
        "Voltage — energy transferred per coulomb. Two points differ in electric potential. Induction — emf produced by changing flux linkage."
      ],
      [
        "3.4",
        "Check the entries for Parallel circuit, Series circuit, Induction. Which pairing needs correction?",
        "Induction — mechanical switching assembly on a DC armature",
        "Parallel circuit — branches across common nodes",
        "Series circuit — one path shared by all loads",
        "The mismatched description belongs to Commutator. Induction — emf produced by changing flux linkage. A moving magnet creates a voltage across a coil."
      ],
      [
        "3.5",
        "Match these observations in order. (1) Chemical reactions sustain a terminal potential. (2) Every component carries the same current with no branches.",
        "Cell → Series circuit",
        "Series circuit → Cell",
        "Induction → Series circuit",
        "Cell — single electrochemical source. Chemical reactions sustain a terminal potential. Series circuit — one path shared by all loads."
      ],
      [
        "3.6",
        "Check the entries for Series circuit, Dielectric, Cell. Which pairing needs correction?",
        "Series circuit — branches across common nodes",
        "Dielectric — insulating medium between capacitor plates",
        "Cell — single electrochemical source",
        "The mismatched description belongs to Parallel circuit. Series circuit — one path shared by all loads. Every component carries the same current with no branches."
      ],
      [
        "3.6",
        "Match these observations in order. (1) Every branch has the same terminal voltage. (2) Polarisation increases capacitance for fixed plate geometry.",
        "Parallel circuit → Dielectric",
        "Dielectric → Parallel circuit",
        "Resistivity → Dielectric",
        "Parallel circuit — branches across common nodes. Every branch has the same terminal voltage. Dielectric — insulating medium between capacitor plates."
      ],
      [
        "3.7",
        "Check the entries for Resistivity, Electrical power, Parallel circuit. Which pairing needs correction?",
        "Resistivity — mechanical switching assembly on a DC armature",
        "Electrical power — rate of electrical work",
        "Parallel circuit — branches across common nodes",
        "The mismatched description belongs to Commutator. Resistivity — material parameter in R = ρL/A. Samples have different resistance despite identical dimensions and temperature."
      ],
      [
        "3.8",
        "A 24 V DC supply feeds an 8 Ω resistor for 30 minutes. Find energy consumed.",
        "36 Wh",
        "28.8 Wh",
        "43.2 Wh",
        "P = 24²/8 = 72 W. Multiply by 0.5 h → 36 Wh."
      ],
      [
        "3.9",
        "Check the entries for Magnetic flux, Electrical power, Capacitor. Which pairing needs correction?",
        "Capacitor — accumulated imbalance of electric charge",
        "Magnetic flux — magnetic field integrated over an area",
        "Electrical power — rate of electrical work",
        "The mismatched description belongs to Static charge. Capacitor — electric field energy storage component. Two conducting plates are separated by insulation."
      ],
      [
        "3.9",
        "Match these observations in order. (1) Polarisation increases capacitance for fixed plate geometry. (2) Every branch has the same terminal voltage.",
        "Dielectric → Parallel circuit",
        "Parallel circuit → Dielectric",
        "Capacitor → Parallel circuit",
        "Dielectric — insulating medium between capacitor plates. Polarisation increases capacitance for fixed plate geometry. Parallel circuit — branches across common nodes."
      ],
      [
        "3.10",
        "Check the entries for Magnetic flux, Inductor, Parallel circuit. Which pairing needs correction?",
        "Magnetic flux — mechanical switching assembly on a DC armature",
        "Parallel circuit — branches across common nodes",
        "Inductor — magnetic energy storage component",
        "The mismatched description belongs to Commutator. Magnetic flux — magnetic field integrated over an area. Turning a loop changes how much field crosses it."
      ],
      [
        "3.11",
        "Match these observations in order. (1) Its terminal voltage opposes current changes by induced emf. (2) A DC load draws more watts when current rises at fixed voltage.",
        "Inductor → Electrical power",
        "Electrical power → Inductor",
        "Capacitor → Electrical power",
        "Inductor — magnetic energy storage component. Its terminal voltage opposes current changes by induced emf. Electrical power — rate of electrical work."
      ],
      [
        "3.12",
        "Check the entries for Magnetic flux, DC motor, Capacitive reactance. Which pairing needs correction?",
        "DC motor — electric field energy storage component",
        "Capacitive reactance — AC opposition equal to 1/(2πfC)",
        "Magnetic flux — magnetic field integrated over an area",
        "The mismatched description belongs to Capacitor. DC motor — device converting DC input to shaft work. Current in a magnetic field produces useful rotation."
      ],
      [
        "3.12",
        "Match these observations in order. (1) Rotating segments periodically reverse winding connections. (2) Raising frequency reduces this opposition.",
        "Commutator → Capacitive reactance",
        "Capacitive reactance → Commutator",
        "Dielectric → Capacitive reactance",
        "Commutator — mechanical switching assembly on a DC armature. Rotating segments periodically reverse winding connections. Capacitive reactance — AC opposition equal to 1/(2πfC)."
      ],
      [
        "3.13",
        "Check the entries for Period, RMS value, Inductor. Which pairing needs correction?",
        "RMS value — emf produced by changing flux linkage",
        "Period — time for one complete cycle",
        "Inductor — magnetic energy storage component",
        "The mismatched description belongs to Induction. RMS value — equivalent DC heating value. A sine peak divided by √2 gives this voltage."
      ],
      [
        "3.13",
        "Match these observations in order. (1) Its reciprocal gives the frequency. (2) Current in a magnetic field produces useful rotation.",
        "Period → DC motor",
        "DC motor → Period",
        "Transformer → DC motor",
        "Period — time for one complete cycle. Its reciprocal gives the frequency. DC motor — device converting DC input to shaft work."
      ],
      [
        "3.14",
        "Check the entries for Capacitive reactance, Low-pass filter, Inductive reactance. Which pairing needs correction?",
        "Capacitive reactance — device converting DC input to shaft work",
        "Inductive reactance — AC opposition equal to 2πfL",
        "Low-pass filter — network favouring lower frequencies",
        "The mismatched description belongs to DC motor. Capacitive reactance — AC opposition equal to 1/(2πfC). Raising frequency reduces this opposition."
      ],
      [
        "3.14",
        "Match these observations in order. (1) Raising frequency increases this opposition. (2) Fast ripple is attenuated while slow changes remain.",
        "Inductive reactance → Low-pass filter",
        "Low-pass filter → Inductive reactance",
        "RMS value → Low-pass filter",
        "Inductive reactance — AC opposition equal to 2πfL. Raising frequency increases this opposition. Low-pass filter — network favouring lower frequencies."
      ],
      [
        "3.15",
        "Check the entries for Commutator, Slip, Transformer. Which pairing needs correction?",
        "Transformer — network favouring lower frequencies",
        "Slip — fractional speed difference from the rotating field",
        "Commutator — mechanical switching assembly on a DC armature",
        "The mismatched description belongs to Low-pass filter. Transformer — stationary magnetic coupling between windings. AC voltage changes according to turns ratio."
      ],
      [
        "3.16",
        "Match these observations in order. (1) Fast ripple is attenuated while slow changes remain. (2) Rotating segments periodically reverse winding connections.",
        "Low-pass filter → Commutator",
        "Commutator → Low-pass filter",
        "Alternator → Commutator",
        "Low-pass filter — network favouring lower frequencies. Fast ripple is attenuated while slow changes remain. Commutator — mechanical switching assembly on a DC armature."
      ],
      [
        "3.16",
        "Check the entries for Commutator, Capacitive reactance, High-pass filter. Which pairing needs correction?",
        "High-pass filter — material parameter in R = ρL/A",
        "Capacitive reactance — AC opposition equal to 1/(2πfC)",
        "Commutator — mechanical switching assembly on a DC armature",
        "The mismatched description belongs to Resistivity. High-pass filter — network favouring higher frequencies. A steady DC component is rejected while rapid changes pass."
      ],
      [
        "3.17",
        "A 6-pole generator runs at 2,400 rpm. Find frequency.",
        "120 Hz",
        "96 Hz",
        "144 Hz",
        "Three pole pairs × 2,400/60 → 120 Hz."
      ],
      [
        "3.18",
        "Check the entries for Transformer, Slip, High-pass filter. Which pairing needs correction?",
        "Slip — electric field energy storage component",
        "High-pass filter — network favouring higher frequencies",
        "Transformer — stationary magnetic coupling between windings",
        "The mismatched description belongs to Capacitor. Slip — fractional speed difference from the rotating field. An induction rotor runs slightly below synchronous speed under load."
      ]
    ],
    [
      [
        "3.1",
        "Which sequence identifies all three clues in order? I. Negative carriers in a metal move opposite to conventional current. II. branches across common nodes. III. Samples have different resistance despite identical dimensions and temperature.",
        "Electron drift → Parallel circuit → Resistivity",
        "Parallel circuit → Electron drift → Resistivity",
        "Electron drift → Resistivity → Parallel circuit",
        "1. Electron drift — net motion of mobile electrons. 2. Parallel circuit — branches across common nodes. 3. Resistivity — material parameter in R = ρL/A."
      ],
      [
        "3.2",
        "Which sequence identifies all three clues in order? I. A rubbed insulator retains an excess of electrons. II. single electrochemical source. III. Negative carriers in a metal move opposite to conventional current.",
        "Static charge → Cell → Electron drift",
        "Cell → Static charge → Electron drift",
        "Electron drift → Static charge → Cell",
        "1. Static charge — accumulated imbalance of electric charge. 2. Cell — single electrochemical source. 3. Electron drift — net motion of mobile electrons."
      ],
      [
        "3.3",
        "Which sequence identifies all three clues in order? I. An ammeter indicates the rate of charge flow. II. energy transferred per coulomb. III. Every branch has the same terminal voltage.",
        "Current → Voltage → Parallel circuit",
        "Parallel circuit → Voltage → Current",
        "Voltage → Current → Parallel circuit",
        "1. Current — charge passing per second. 2. Voltage — energy transferred per coulomb. 3. Parallel circuit — branches across common nodes."
      ],
      [
        "3.3",
        "Which sequence identifies all three clues in order? I. Two points differ in electric potential. II. net motion of mobile electrons. III. A moving magnet creates a voltage across a coil.",
        "Voltage → Electron drift → Induction",
        "Electron drift → Voltage → Induction",
        "Voltage → Induction → Electron drift",
        "1. Voltage — energy transferred per coulomb. 2. Electron drift — net motion of mobile electrons. 3. Induction — emf produced by changing flux linkage."
      ],
      [
        "3.4",
        "Which sequence identifies all three clues in order? I. A moving magnet creates a voltage across a coil. II. rate of electrical work. III. Samples have different resistance despite identical dimensions and temperature.",
        "Induction → Electrical power → Resistivity",
        "Electrical power → Resistivity → Induction",
        "Electrical power → Induction → Resistivity",
        "1. Induction — emf produced by changing flux linkage. 2. Electrical power — rate of electrical work. 3. Resistivity — material parameter in R = ρL/A."
      ],
      [
        "3.5",
        "Which sequence identifies all three clues in order? I. Chemical reactions sustain a terminal potential. II. electric field energy storage component. III. An ammeter indicates the rate of charge flow.",
        "Cell → Capacitor → Current",
        "Capacitor → Cell → Current",
        "Capacitor → Current → Cell",
        "1. Cell — single electrochemical source. 2. Capacitor — electric field energy storage component. 3. Current — charge passing per second."
      ],
      [
        "3.6",
        "Which sequence identifies all three clues in order? I. Every component carries the same current with no branches. II. insulating medium between capacitor plates. III. Samples have different resistance despite identical dimensions and temperature.",
        "Series circuit → Dielectric → Resistivity",
        "Series circuit → Resistivity → Dielectric",
        "Resistivity → Series circuit → Dielectric",
        "1. Series circuit — one path shared by all loads. 2. Dielectric — insulating medium between capacitor plates. 3. Resistivity — material parameter in R = ρL/A."
      ],
      [
        "3.6",
        "Which sequence identifies all three clues in order? I. Every branch has the same terminal voltage. II. insulating medium between capacitor plates. III. Two points differ in electric potential.",
        "Parallel circuit → Dielectric → Voltage",
        "Parallel circuit → Voltage → Dielectric",
        "Dielectric → Voltage → Parallel circuit",
        "1. Parallel circuit — branches across common nodes. 2. Dielectric — insulating medium between capacitor plates. 3. Voltage — energy transferred per coulomb."
      ],
      [
        "3.7",
        "Which sequence identifies all three clues in order? I. Samples have different resistance despite identical dimensions and temperature. II. branches across common nodes. III. Two points differ in electric potential.",
        "Resistivity → Parallel circuit → Voltage",
        "Parallel circuit → Voltage → Resistivity",
        "Voltage → Parallel circuit → Resistivity",
        "1. Resistivity — material parameter in R = ρL/A. 2. Parallel circuit — branches across common nodes. 3. Voltage — energy transferred per coulomb."
      ],
      [
        "3.8",
        "Which sequence identifies all three clues in order? I. A DC load draws more watts when current rises at fixed voltage. II. one path shared by all loads. III. Every branch has the same terminal voltage.",
        "Electrical power → Series circuit → Parallel circuit",
        "Parallel circuit → Electrical power → Series circuit",
        "Electrical power → Parallel circuit → Series circuit",
        "1. Electrical power — rate of electrical work. 2. Series circuit — one path shared by all loads. 3. Parallel circuit — branches across common nodes."
      ],
      [
        "3.9",
        "Which sequence identifies all three clues in order? I. Two conducting plates are separated by insulation. II. single electrochemical source. III. A sine peak divided by √2 gives this voltage.",
        "Capacitor → Cell → RMS value",
        "Capacitor → RMS value → Cell",
        "RMS value → Capacitor → Cell",
        "1. Capacitor — electric field energy storage component. 2. Cell — single electrochemical source. 3. RMS value — equivalent DC heating value."
      ],
      [
        "3.9",
        "Which sequence identifies all three clues in order? I. Polarisation increases capacitance for fixed plate geometry. II. device converting DC input to shaft work. III. Two conducting plates are separated by insulation.",
        "Dielectric → DC motor → Capacitor",
        "DC motor → Capacitor → Dielectric",
        "DC motor → Dielectric → Capacitor",
        "1. Dielectric — insulating medium between capacitor plates. 2. DC motor — device converting DC input to shaft work. 3. Capacitor — electric field energy storage component."
      ],
      [
        "3.10",
        "Which sequence identifies all three clues in order? I. Turning a loop changes how much field crosses it. II. electric field energy storage component. III. Its reciprocal gives the frequency.",
        "Magnetic flux → Capacitor → Period",
        "Capacitor → Period → Magnetic flux",
        "Capacitor → Magnetic flux → Period",
        "1. Magnetic flux — magnetic field integrated over an area. 2. Capacitor — electric field energy storage component. 3. Period — time for one complete cycle."
      ],
      [
        "3.11",
        "Which sequence identifies all three clues in order? I. Its terminal voltage opposes current changes by induced emf. II. one path shared by all loads. III. A sine peak divided by √2 gives this voltage.",
        "Inductor → Series circuit → RMS value",
        "RMS value → Series circuit → Inductor",
        "Series circuit → Inductor → RMS value",
        "1. Inductor — magnetic energy storage component. 2. Series circuit — one path shared by all loads. 3. RMS value — equivalent DC heating value."
      ],
      [
        "3.12",
        "Which sequence identifies all three clues in order? I. Current in a magnetic field produces useful rotation. II. mechanical switching assembly on a DC armature. III. A sine peak divided by √2 gives this voltage.",
        "DC motor → Commutator → RMS value",
        "RMS value → DC motor → Commutator",
        "DC motor → RMS value → Commutator",
        "1. DC motor — device converting DC input to shaft work. 2. Commutator — mechanical switching assembly on a DC armature. 3. RMS value — equivalent DC heating value."
      ],
      [
        "3.12",
        "Which sequence identifies all three clues in order? I. Rotating segments periodically reverse winding connections. II. network favouring lower frequencies. III. A DC load draws more watts when current rises at fixed voltage.",
        "Commutator → Low-pass filter → Electrical power",
        "Low-pass filter → Electrical power → Commutator",
        "Low-pass filter → Commutator → Electrical power",
        "1. Commutator — mechanical switching assembly on a DC armature. 2. Low-pass filter — network favouring lower frequencies. 3. Electrical power — rate of electrical work."
      ],
      [
        "3.13",
        "Which sequence identifies all three clues in order? I. A sine peak divided by √2 gives this voltage. II. insulating medium between capacitor plates. III. Rotating segments periodically reverse winding connections.",
        "RMS value → Dielectric → Commutator",
        "Commutator → RMS value → Dielectric",
        "Dielectric → RMS value → Commutator",
        "1. RMS value — equivalent DC heating value. 2. Dielectric — insulating medium between capacitor plates. 3. Commutator — mechanical switching assembly on a DC armature."
      ],
      [
        "3.13",
        "Which sequence identifies all three clues in order? I. Its reciprocal gives the frequency. II. stationary magnetic coupling between windings. III. Raising frequency reduces this opposition.",
        "Period → Transformer → Capacitive reactance",
        "Transformer → Capacitive reactance → Period",
        "Period → Capacitive reactance → Transformer",
        "1. Period — time for one complete cycle. 2. Transformer — stationary magnetic coupling between windings. 3. Capacitive reactance — AC opposition equal to 1/(2πfC)."
      ],
      [
        "3.14",
        "A series RL circuit has 6 Ω resistance and 8 Ω reactance at 120 V RMS. Find RMS current.",
        "12 A",
        "9.6 A",
        "14.4 A",
        "Impedance = √(36 + 64) = 10 Ω. Divide 120 by 10 → 12 A."
      ],
      [
        "3.14",
        "Which sequence identifies all three clues in order? I. Raising frequency increases this opposition. II. device converting DC input to shaft work. III. Rotating segments periodically reverse winding connections.",
        "Inductive reactance → DC motor → Commutator",
        "Inductive reactance → Commutator → DC motor",
        "DC motor → Inductive reactance → Commutator",
        "1. Inductive reactance — AC opposition equal to 2πfL. 2. DC motor — device converting DC input to shaft work. 3. Commutator — mechanical switching assembly on a DC armature."
      ],
      [
        "3.15",
        "Which sequence identifies all three clues in order? I. AC voltage changes according to turns ratio. II. fractional speed difference from the rotating field. III. Raising frequency reduces this opposition.",
        "Transformer → Slip → Capacitive reactance",
        "Slip → Transformer → Capacitive reactance",
        "Capacitive reactance → Slip → Transformer",
        "1. Transformer — stationary magnetic coupling between windings. 2. Slip — fractional speed difference from the rotating field. 3. Capacitive reactance — AC opposition equal to 1/(2πfC)."
      ],
      [
        "3.16",
        "Which sequence identifies all three clues in order? I. Fast ripple is attenuated while slow changes remain. II. fractional speed difference from the rotating field. III. Raising frequency increases this opposition.",
        "Low-pass filter → Slip → Inductive reactance",
        "Slip → Inductive reactance → Low-pass filter",
        "Slip → Low-pass filter → Inductive reactance",
        "1. Low-pass filter — network favouring lower frequencies. 2. Slip — fractional speed difference from the rotating field. 3. Inductive reactance — AC opposition equal to 2πfL."
      ],
      [
        "3.16",
        "Which sequence identifies all three clues in order? I. A steady DC component is rejected while rapid changes pass. II. AC opposition equal to 2πfL. III. Current in a magnetic field produces useful rotation.",
        "High-pass filter → Inductive reactance → DC motor",
        "Inductive reactance → DC motor → High-pass filter",
        "DC motor → High-pass filter → Inductive reactance",
        "1. High-pass filter — network favouring higher frequencies. 2. Inductive reactance — AC opposition equal to 2πfL. 3. DC motor — device converting DC input to shaft work."
      ],
      [
        "3.17",
        "Which sequence identifies all three clues in order? I. More pole pairs give more electrical cycles per shaft turn. II. network favouring higher frequencies. III. Raising frequency reduces this opposition.",
        "Alternator → High-pass filter → Capacitive reactance",
        "Capacitive reactance → Alternator → High-pass filter",
        "High-pass filter → Capacitive reactance → Alternator",
        "1. Alternator — rotating source of alternating voltage. 2. High-pass filter — network favouring higher frequencies. 3. Capacitive reactance — AC opposition equal to 1/(2πfC)."
      ],
      [
        "3.18",
        "A four-pole 50 Hz induction motor turns at 1,440 rpm. Find slip as a percentage.",
        "4 %",
        "5 %",
        "3 %",
        "Synchronous speed = 120 × 50/4 = 1,500. Slip = 60/1,500 × 100 → 4 %."
      ]
    ]
  ],
  "4": [
    [
      [
        "4.1",
        "Which term best fits this description? Material with controllable carrier concentration.",
        "Semiconductor",
        "Zener diode",
        "Reverse bias",
        "Semiconductor — material with controllable carrier concentration. Doping strongly changes its conductivity."
      ],
      [
        "4.1",
        "Which term best fits this description? Electron-majority semiconductor.",
        "N-type material",
        "Semiconductor",
        "Forward bias",
        "N-type material — electron-majority semiconductor. Donor impurities supply mobile negative carriers."
      ],
      [
        "4.1",
        "Which term best fits this description? Hole-majority semiconductor.",
        "P-type material",
        "Zener diode",
        "Semiconductor",
        "P-type material — hole-majority semiconductor. Acceptor impurities increase mobile positive charge vacancies."
      ],
      [
        "4.1.1",
        "Which term best fits this description? Junction area depleted of mobile carriers.",
        "Depletion region",
        "LED",
        "Reverse bias",
        "Depletion region — junction area depleted of mobile carriers. Fixed ions create a barrier near a PN boundary."
      ],
      [
        "4.1.1",
        "Which term best fits this description? Junction polarity reducing the potential barrier.",
        "Forward bias",
        "Reverse bias",
        "Depletion region",
        "Forward bias — junction polarity reducing the potential barrier. The P side is positive relative to the N side."
      ],
      [
        "4.1.1",
        "Which term best fits this description? Junction polarity increasing the potential barrier.",
        "Reverse bias",
        "LED",
        "Photodiode",
        "Reverse bias — junction polarity increasing the potential barrier. The depletion zone widens with the P side negative."
      ],
      [
        "4.1.1",
        "Which term best fits this description? Diode designed for controlled reverse breakdown.",
        "Zener diode",
        "Full-wave bridge",
        "Forward bias",
        "Zener diode — diode designed for controlled reverse breakdown. A reverse voltage reference operates near breakdown."
      ],
      [
        "4.1.1",
        "Which term best fits this description? Light-emitting junction.",
        "LED",
        "Half-wave rectifier",
        "Reverse bias",
        "LED — light-emitting junction. Forward current produces visible photons in an indicator."
      ],
      [
        "4.1.1",
        "Which term best fits this description? Junction converting light into current.",
        "Photodiode",
        "Half-wave rectifier",
        "Zener diode",
        "Photodiode — junction converting light into current. A receiver senses incident optical power."
      ],
      [
        "4.1.1",
        "Which term best fits this description? Four-diode network using both AC halves.",
        "Full-wave bridge",
        "Zener diode",
        "Half-wave rectifier",
        "Full-wave bridge — four-diode network using both AC halves. The load receives two same-polarity pulses each input cycle."
      ],
      [
        "4.1.1",
        "Which term best fits this description? Circuit passing one input half-cycle.",
        "Half-wave rectifier",
        "MOSFET",
        "Photodiode",
        "Half-wave rectifier — circuit passing one input half-cycle. Only one pulse reaches the load each input cycle."
      ],
      [
        "4.1.2",
        "Which term best fits this description? Transistor with emitter base and collector.",
        "BJT",
        "Photodiode",
        "Cutoff",
        "BJT — transistor with emitter base and collector. A small base current controls a larger collector current."
      ],
      [
        "4.1.2",
        "Which term best fits this description? Transistor with an insulated gate.",
        "MOSFET",
        "Saturation",
        "Voltage gain",
        "MOSFET — transistor with an insulated gate. Gate voltage changes conduction between drain and source."
      ],
      [
        "4.1.2",
        "Which term best fits this description? Transistor switch state with negligible collector current.",
        "Cutoff",
        "Voltage gain",
        "Comparator",
        "Cutoff — transistor switch state with negligible collector current. A BJT behaves approximately like an open switch."
      ],
      [
        "4.1.2",
        "Which term best fits this description? Fully driven BJT switching state.",
        "Saturation",
        "Voltage gain",
        "Cutoff",
        "Saturation — fully driven BJT switching state. The conducting transistor has a small collector-emitter voltage."
      ],
      [
        "4.1.2",
        "Which term best fits this description? Ratio of output voltage to input voltage.",
        "Voltage gain",
        "Operational amplifier",
        "MOSFET",
        "Voltage gain — ratio of output voltage to input voltage. A 1 V signal becomes 8 V giving a ratio of eight."
      ],
      [
        "4.1.3",
        "Which term best fits this description? High-gain differential analogue building block.",
        "Operational amplifier",
        "Saturation",
        "Comparator",
        "Operational amplifier — high-gain differential analogue building block. External feedback sets the closed-loop amplification."
      ],
      [
        "4.1.3",
        "Which term best fits this description? Circuit comparing two signal levels.",
        "Comparator",
        "Operational amplifier",
        "Via",
        "Comparator — circuit comparing two signal levels. An output changes state as a threshold is crossed."
      ],
      [
        "4.1.3",
        "Which term best fits this description? Multiple electronic devices formed on one substrate.",
        "Integrated circuit",
        "Voltage gain",
        "Via",
        "Integrated circuit — multiple electronic devices formed on one substrate. Many transistors occupy a single chip."
      ],
      [
        "4.2",
        "Which term best fits this description? Conductive path along a circuit board layer.",
        "Copper trace",
        "Integrated circuit",
        "Comparator",
        "Copper trace — conductive path along a circuit board layer. A flat metallic track links two component pads."
      ],
      [
        "4.2",
        "Which term best fits this description? Plated connection between board layers.",
        "Via",
        "Feedback",
        "Error signal",
        "Via — plated connection between board layers. A signal moves from one copper plane to another through a hole."
      ],
      [
        "4.2",
        "Which term best fits this description? Protective coating over board conductors.",
        "Solder mask",
        "Via",
        "Actuator",
        "Solder mask — protective coating over board conductors. Exposed pads remain accessible while surrounding tracks are covered."
      ],
      [
        "4.3",
        "Which term best fits this description? Measurement returned to the control input.",
        "Feedback",
        "Integrated circuit",
        "Actuator",
        "Feedback — measurement returned to the control input. Actual position is sent back for comparison."
      ],
      [
        "4.3",
        "Which term best fits this description? Difference between demand and measured response.",
        "Error signal",
        "Feedback",
        "Via",
        "Error signal — difference between demand and measured response. A 25° command and 22° return produce a 3° difference."
      ],
      [
        "4.3",
        "Which term best fits this description? Element converting control energy into movement.",
        "Actuator",
        "Copper trace",
        "Feedback",
        "Actuator — element converting control energy into movement. An electrical command leads to mechanical displacement."
      ]
    ],
    [
      [
        "4.1",
        "Doping strongly changes its conductivity. Which concept does this illustrate?",
        "Semiconductor",
        "P-type material",
        "LED",
        "Semiconductor — material with controllable carrier concentration. Doping strongly changes its conductivity."
      ],
      [
        "4.1",
        "Donor impurities supply mobile negative carriers. Which concept does this illustrate?",
        "N-type material",
        "Reverse bias",
        "LED",
        "N-type material — electron-majority semiconductor. Donor impurities supply mobile negative carriers."
      ],
      [
        "4.1",
        "Acceptor impurities increase mobile positive charge vacancies. Which concept does this illustrate?",
        "P-type material",
        "Reverse bias",
        "LED",
        "P-type material — hole-majority semiconductor. Acceptor impurities increase mobile positive charge vacancies."
      ],
      [
        "4.1.1",
        "Fixed ions create a barrier near a PN boundary. Which concept does this illustrate?",
        "Depletion region",
        "Forward bias",
        "LED",
        "Depletion region — junction area depleted of mobile carriers. Fixed ions create a barrier near a PN boundary."
      ],
      [
        "4.1.1",
        "The P side is positive relative to the N side. Which concept does this illustrate?",
        "Forward bias",
        "Reverse bias",
        "LED",
        "Forward bias — junction polarity reducing the potential barrier. The P side is positive relative to the N side."
      ],
      [
        "4.1.1",
        "The depletion zone widens with the P side negative. Which concept does this illustrate?",
        "Reverse bias",
        "Photodiode",
        "P-type material",
        "Reverse bias — junction polarity increasing the potential barrier. The depletion zone widens with the P side negative."
      ],
      [
        "4.1.1",
        "A reverse voltage reference operates near breakdown. Which concept does this illustrate?",
        "Zener diode",
        "P-type material",
        "LED",
        "Zener diode — diode designed for controlled reverse breakdown. A reverse voltage reference operates near breakdown."
      ],
      [
        "4.1.1",
        "Forward current produces visible photons in an indicator. Which concept does this illustrate?",
        "LED",
        "Forward bias",
        "MOSFET",
        "LED — light-emitting junction. Forward current produces visible photons in an indicator."
      ],
      [
        "4.1.1",
        "A receiver senses incident optical power. Which concept does this illustrate?",
        "Photodiode",
        "BJT",
        "Full-wave bridge",
        "Photodiode — junction converting light into current. A receiver senses incident optical power."
      ],
      [
        "4.1.1",
        "The load receives two same-polarity pulses each input cycle. Which concept does this illustrate?",
        "Full-wave bridge",
        "BJT",
        "MOSFET",
        "Full-wave bridge — four-diode network using both AC halves. The load receives two same-polarity pulses each input cycle."
      ],
      [
        "4.1.1",
        "Only one pulse reaches the load each input cycle. Which concept does this illustrate?",
        "Half-wave rectifier",
        "Cutoff",
        "Photodiode",
        "Half-wave rectifier — circuit passing one input half-cycle. Only one pulse reaches the load each input cycle."
      ],
      [
        "4.1.2",
        "A small base current controls a larger collector current. Which concept does this illustrate?",
        "BJT",
        "Saturation",
        "Full-wave bridge",
        "BJT — transistor with emitter base and collector. A small base current controls a larger collector current."
      ],
      [
        "4.1.2",
        "Gate voltage changes conduction between drain and source. Which concept does this illustrate?",
        "MOSFET",
        "Cutoff",
        "Full-wave bridge",
        "MOSFET — transistor with an insulated gate. Gate voltage changes conduction between drain and source."
      ],
      [
        "4.1.2",
        "A BJT behaves approximately like an open switch. Which concept does this illustrate?",
        "Cutoff",
        "Comparator",
        "MOSFET",
        "Cutoff — transistor switch state with negligible collector current. A BJT behaves approximately like an open switch."
      ],
      [
        "4.1.2",
        "The conducting transistor has a small collector-emitter voltage. Which concept does this illustrate?",
        "Saturation",
        "Half-wave rectifier",
        "Voltage gain",
        "Saturation — fully driven BJT switching state. The conducting transistor has a small collector-emitter voltage."
      ],
      [
        "4.1.2",
        "A 1 V signal becomes 8 V giving a ratio of eight. Which concept does this illustrate?",
        "Voltage gain",
        "Cutoff",
        "Comparator",
        "Voltage gain — ratio of output voltage to input voltage. A 1 V signal becomes 8 V giving a ratio of eight."
      ],
      [
        "4.1.3",
        "External feedback sets the closed-loop amplification. Which concept does this illustrate?",
        "Operational amplifier",
        "MOSFET",
        "Voltage gain",
        "Operational amplifier — high-gain differential analogue building block. External feedback sets the closed-loop amplification."
      ],
      [
        "4.1.3",
        "An output changes state as a threshold is crossed. Which concept does this illustrate?",
        "Comparator",
        "Voltage gain",
        "MOSFET",
        "Comparator — circuit comparing two signal levels. An output changes state as a threshold is crossed."
      ],
      [
        "4.1.3",
        "Many transistors occupy a single chip. Which concept does this illustrate?",
        "Integrated circuit",
        "Via",
        "Operational amplifier",
        "Integrated circuit — multiple electronic devices formed on one substrate. Many transistors occupy a single chip."
      ],
      [
        "4.2",
        "A flat metallic track links two component pads. Which concept does this illustrate?",
        "Copper trace",
        "Voltage gain",
        "Feedback",
        "Copper trace — conductive path along a circuit board layer. A flat metallic track links two component pads."
      ],
      [
        "4.2",
        "A signal moves from one copper plane to another through a hole. Which concept does this illustrate?",
        "Via",
        "Copper trace",
        "Operational amplifier",
        "Via — plated connection between board layers. A signal moves from one copper plane to another through a hole."
      ],
      [
        "4.2",
        "Exposed pads remain accessible while surrounding tracks are covered. Which concept does this illustrate?",
        "Solder mask",
        "Operational amplifier",
        "Feedback",
        "Solder mask — protective coating over board conductors. Exposed pads remain accessible while surrounding tracks are covered."
      ],
      [
        "4.3",
        "Actual position is sent back for comparison. Which concept does this illustrate?",
        "Feedback",
        "Integrated circuit",
        "Solder mask",
        "Feedback — measurement returned to the control input. Actual position is sent back for comparison."
      ],
      [
        "4.3",
        "A 25° command and 22° return produce a 3° difference. Which concept does this illustrate?",
        "Error signal",
        "Via",
        "Feedback",
        "Error signal — difference between demand and measured response. A 25° command and 22° return produce a 3° difference."
      ],
      [
        "4.3",
        "An electrical command leads to mechanical displacement. Which concept does this illustrate?",
        "Actuator",
        "Integrated circuit",
        "Comparator",
        "Actuator — element converting control energy into movement. An electrical command leads to mechanical displacement."
      ]
    ],
    [
      [
        "4.1",
        "Which observation best illustrates Semiconductor?",
        "Doping strongly changes its conductivity.",
        "An output changes state as a threshold is crossed.",
        "A reverse voltage reference operates near breakdown.",
        "Semiconductor — material with controllable carrier concentration. Doping strongly changes its conductivity."
      ],
      [
        "4.1",
        "Which observation best illustrates N-type material?",
        "Donor impurities supply mobile negative carriers.",
        "Forward current produces visible photons in an indicator.",
        "An output changes state as a threshold is crossed.",
        "N-type material — electron-majority semiconductor. Donor impurities supply mobile negative carriers."
      ],
      [
        "4.1",
        "Which observation best illustrates P-type material?",
        "Acceptor impurities increase mobile positive charge vacancies.",
        "A flat metallic track links two component pads.",
        "Doping strongly changes its conductivity.",
        "P-type material — hole-majority semiconductor. Acceptor impurities increase mobile positive charge vacancies."
      ],
      [
        "4.1.1",
        "An ideal full-wave bridge is fed by a 400 Hz sine wave. Find the fundamental ripple frequency.",
        "800 Hz",
        "640 Hz",
        "960 Hz",
        "There are two pulses per cycle, 2 × 400 → 800 Hz."
      ],
      [
        "4.1.1",
        "A bridge has two 0.7 V conducting diodes per path. Input peak is 15 V. Estimate the load peak.",
        "13.6 V",
        "10.88 V",
        "16.32 V",
        "15 − 2 × 0.7 → 13.6 V."
      ],
      [
        "4.1.1",
        "Which observation best illustrates Reverse bias?",
        "The depletion zone widens with the P side negative.",
        "Acceptor impurities increase mobile positive charge vacancies.",
        "Doping strongly changes its conductivity.",
        "Reverse bias — junction polarity increasing the potential barrier. The depletion zone widens with the P side negative."
      ],
      [
        "4.1.1",
        "Which observation best illustrates Zener diode?",
        "A reverse voltage reference operates near breakdown.",
        "Fixed ions create a barrier near a PN boundary.",
        "A 1 V signal becomes 8 V giving a ratio of eight.",
        "Zener diode — diode designed for controlled reverse breakdown. A reverse voltage reference operates near breakdown."
      ],
      [
        "4.1.1",
        "Which observation best illustrates LED?",
        "Forward current produces visible photons in an indicator.",
        "A 1 V signal becomes 8 V giving a ratio of eight.",
        "Acceptor impurities increase mobile positive charge vacancies.",
        "LED — light-emitting junction. Forward current produces visible photons in an indicator."
      ],
      [
        "4.1.1",
        "Which observation best illustrates Photodiode?",
        "A receiver senses incident optical power.",
        "The load receives two same-polarity pulses each input cycle.",
        "Many transistors occupy a single chip.",
        "Photodiode — junction converting light into current. A receiver senses incident optical power."
      ],
      [
        "4.1.1",
        "Which observation best illustrates Full-wave bridge?",
        "The load receives two same-polarity pulses each input cycle.",
        "A reverse voltage reference operates near breakdown.",
        "The conducting transistor has a small collector-emitter voltage.",
        "Full-wave bridge — four-diode network using both AC halves. The load receives two same-polarity pulses each input cycle."
      ],
      [
        "4.1.1",
        "Which observation best illustrates Half-wave rectifier?",
        "Only one pulse reaches the load each input cycle.",
        "Gate voltage changes conduction between drain and source.",
        "Exposed pads remain accessible while surrounding tracks are covered.",
        "Half-wave rectifier — circuit passing one input half-cycle. Only one pulse reaches the load each input cycle."
      ],
      [
        "4.1.2",
        "Which observation best illustrates BJT?",
        "A small base current controls a larger collector current.",
        "Donor impurities supply mobile negative carriers.",
        "A 25° command and 22° return produce a 3° difference.",
        "BJT — transistor with emitter base and collector. A small base current controls a larger collector current."
      ],
      [
        "4.1.2",
        "Which observation best illustrates MOSFET?",
        "Gate voltage changes conduction between drain and source.",
        "External feedback sets the closed-loop amplification.",
        "A receiver senses incident optical power.",
        "MOSFET — transistor with an insulated gate. Gate voltage changes conduction between drain and source."
      ],
      [
        "4.1.2",
        "Which observation best illustrates Cutoff?",
        "A BJT behaves approximately like an open switch.",
        "Exposed pads remain accessible while surrounding tracks are covered.",
        "External feedback sets the closed-loop amplification.",
        "Cutoff — transistor switch state with negligible collector current. A BJT behaves approximately like an open switch."
      ],
      [
        "4.1.2",
        "Which observation best illustrates Saturation?",
        "The conducting transistor has a small collector-emitter voltage.",
        "A 25° command and 22° return produce a 3° difference.",
        "A receiver senses incident optical power.",
        "Saturation — fully driven BJT switching state. The conducting transistor has a small collector-emitter voltage."
      ],
      [
        "4.1.2",
        "Which observation best illustrates Voltage gain?",
        "A 1 V signal becomes 8 V giving a ratio of eight.",
        "The conducting transistor has a small collector-emitter voltage.",
        "The P side is positive relative to the N side.",
        "Voltage gain — ratio of output voltage to input voltage. A 1 V signal becomes 8 V giving a ratio of eight."
      ],
      [
        "4.1.3",
        "Which observation best illustrates Operational amplifier?",
        "External feedback sets the closed-loop amplification.",
        "Fixed ions create a barrier near a PN boundary.",
        "A 1 V signal becomes 8 V giving a ratio of eight.",
        "Operational amplifier — high-gain differential analogue building block. External feedback sets the closed-loop amplification."
      ],
      [
        "4.1.3",
        "Which observation best illustrates Comparator?",
        "An output changes state as a threshold is crossed.",
        "A receiver senses incident optical power.",
        "Exposed pads remain accessible while surrounding tracks are covered.",
        "Comparator — circuit comparing two signal levels. An output changes state as a threshold is crossed."
      ],
      [
        "4.1.3",
        "Which observation best illustrates Integrated circuit?",
        "Many transistors occupy a single chip.",
        "A reverse voltage reference operates near breakdown.",
        "Donor impurities supply mobile negative carriers.",
        "Integrated circuit — multiple electronic devices formed on one substrate. Many transistors occupy a single chip."
      ],
      [
        "4.2",
        "Which observation best illustrates Copper trace?",
        "A flat metallic track links two component pads.",
        "Forward current produces visible photons in an indicator.",
        "Doping strongly changes its conductivity.",
        "Copper trace — conductive path along a circuit board layer. A flat metallic track links two component pads."
      ],
      [
        "4.2",
        "Which observation best illustrates Via?",
        "A signal moves from one copper plane to another through a hole.",
        "Acceptor impurities increase mobile positive charge vacancies.",
        "Forward current produces visible photons in an indicator.",
        "Via — plated connection between board layers. A signal moves from one copper plane to another through a hole."
      ],
      [
        "4.2",
        "Which observation best illustrates Solder mask?",
        "Exposed pads remain accessible while surrounding tracks are covered.",
        "The depletion zone widens with the P side negative.",
        "Fixed ions create a barrier near a PN boundary.",
        "Solder mask — protective coating over board conductors. Exposed pads remain accessible while surrounding tracks are covered."
      ],
      [
        "4.3",
        "Which observation best illustrates Feedback?",
        "Actual position is sent back for comparison.",
        "Donor impurities supply mobile negative carriers.",
        "An output changes state as a threshold is crossed.",
        "Feedback — measurement returned to the control input. Actual position is sent back for comparison."
      ],
      [
        "4.3",
        "Which observation best illustrates Error signal?",
        "A 25° command and 22° return produce a 3° difference.",
        "A BJT behaves approximately like an open switch.",
        "A flat metallic track links two component pads.",
        "Error signal — difference between demand and measured response. A 25° command and 22° return produce a 3° difference."
      ],
      [
        "4.3",
        "Which observation best illustrates Actuator?",
        "An electrical command leads to mechanical displacement.",
        "Actual position is sent back for comparison.",
        "A receiver senses incident optical power.",
        "Actuator — element converting control energy into movement. An electrical command leads to mechanical displacement."
      ]
    ],
    [
      [
        "4.1",
        "Check the entries for Reverse bias, Depletion region, Semiconductor. Which pairing needs correction?",
        "Semiconductor — protective coating over board conductors",
        "Depletion region — junction area depleted of mobile carriers",
        "Reverse bias — junction polarity increasing the potential barrier",
        "The mismatched description belongs to Solder mask. Semiconductor — material with controllable carrier concentration. Doping strongly changes its conductivity."
      ],
      [
        "4.1",
        "Match these observations in order. (1) Donor impurities supply mobile negative carriers. (2) A receiver senses incident optical power.",
        "N-type material → Photodiode",
        "Photodiode → N-type material",
        "P-type material → Photodiode",
        "N-type material — electron-majority semiconductor. Donor impurities supply mobile negative carriers. Photodiode — junction converting light into current."
      ],
      [
        "4.1",
        "Check the entries for Reverse bias, Photodiode, P-type material. Which pairing needs correction?",
        "P-type material — four-diode network using both AC halves",
        "Photodiode — junction converting light into current",
        "Reverse bias — junction polarity increasing the potential barrier",
        "The mismatched description belongs to Full-wave bridge. P-type material — hole-majority semiconductor. Acceptor impurities increase mobile positive charge vacancies."
      ],
      [
        "4.1.1",
        "Match these observations in order. (1) Fixed ions create a barrier near a PN boundary. (2) The load receives two same-polarity pulses each input cycle.",
        "Depletion region → Full-wave bridge",
        "Full-wave bridge → Depletion region",
        "Reverse bias → Full-wave bridge",
        "Depletion region — junction area depleted of mobile carriers. Fixed ions create a barrier near a PN boundary. Full-wave bridge — four-diode network using both AC halves."
      ],
      [
        "4.1.1",
        "Check the entries for Forward bias, Photodiode, Zener diode. Which pairing needs correction?",
        "Forward bias — junction polarity increasing the potential barrier",
        "Zener diode — diode designed for controlled reverse breakdown",
        "Photodiode — junction converting light into current",
        "The mismatched description belongs to Reverse bias. Forward bias — junction polarity reducing the potential barrier. The P side is positive relative to the N side."
      ],
      [
        "4.1.1",
        "Match these observations in order. (1) The depletion zone widens with the P side negative. (2) A reverse voltage reference operates near breakdown.",
        "Reverse bias → Zener diode",
        "Zener diode → Reverse bias",
        "P-type material → Zener diode",
        "Reverse bias — junction polarity increasing the potential barrier. The depletion zone widens with the P side negative. Zener diode — diode designed for controlled reverse breakdown."
      ],
      [
        "4.1.1",
        "Check the entries for Full-wave bridge, Reverse bias, Zener diode. Which pairing needs correction?",
        "Zener diode — junction converting light into current",
        "Reverse bias — junction polarity increasing the potential barrier",
        "Full-wave bridge — four-diode network using both AC halves",
        "The mismatched description belongs to Photodiode. Zener diode — diode designed for controlled reverse breakdown. A reverse voltage reference operates near breakdown."
      ],
      [
        "4.1.1",
        "Match these observations in order. (1) Forward current produces visible photons in an indicator. (2) A receiver senses incident optical power.",
        "LED → Photodiode",
        "Photodiode → LED",
        "Reverse bias → Photodiode",
        "LED — light-emitting junction. Forward current produces visible photons in an indicator. Photodiode — junction converting light into current."
      ],
      [
        "4.1.1",
        "Check the entries for Photodiode, Half-wave rectifier, MOSFET. Which pairing needs correction?",
        "Photodiode — junction polarity increasing the potential barrier",
        "Half-wave rectifier — circuit passing one input half-cycle",
        "MOSFET — transistor with an insulated gate",
        "The mismatched description belongs to Reverse bias. Photodiode — junction converting light into current. A receiver senses incident optical power."
      ],
      [
        "4.1.1",
        "Match these observations in order. (1) The load receives two same-polarity pulses each input cycle. (2) Forward current produces visible photons in an indicator.",
        "Full-wave bridge → LED",
        "LED → Full-wave bridge",
        "Reverse bias → LED",
        "Full-wave bridge — four-diode network using both AC halves. The load receives two same-polarity pulses each input cycle. LED — light-emitting junction."
      ],
      [
        "4.1.1",
        "Check the entries for Zener diode, Reverse bias, Half-wave rectifier. Which pairing needs correction?",
        "Half-wave rectifier — plated connection between board layers",
        "Reverse bias — junction polarity increasing the potential barrier",
        "Zener diode — diode designed for controlled reverse breakdown",
        "The mismatched description belongs to Via. Half-wave rectifier — circuit passing one input half-cycle. Only one pulse reaches the load each input cycle."
      ],
      [
        "4.1.2",
        "A BJT in its active region has gain 80 and base current 0.25 mA. Estimate collector current.",
        "20 mA",
        "16 mA",
        "24 mA",
        "80 × 0.25 → 20 mA."
      ],
      [
        "4.1.2",
        "Check the entries for MOSFET, Photodiode, Half-wave rectifier. Which pairing needs correction?",
        "MOSFET — protective coating over board conductors",
        "Photodiode — junction converting light into current",
        "Half-wave rectifier — circuit passing one input half-cycle",
        "The mismatched description belongs to Solder mask. MOSFET — transistor with an insulated gate. Gate voltage changes conduction between drain and source."
      ],
      [
        "4.1.2",
        "Match these observations in order. (1) A BJT behaves approximately like an open switch. (2) An output changes state as a threshold is crossed.",
        "Cutoff → Comparator",
        "Comparator → Cutoff",
        "Full-wave bridge → Comparator",
        "Cutoff — transistor switch state with negligible collector current. A BJT behaves approximately like an open switch. Comparator — circuit comparing two signal levels."
      ],
      [
        "4.1.2",
        "Check the entries for Cutoff, Saturation, Integrated circuit. Which pairing needs correction?",
        "Saturation — light-emitting junction",
        "Integrated circuit — multiple electronic devices formed on one substrate",
        "Cutoff — transistor switch state with negligible collector current",
        "The mismatched description belongs to LED. Saturation — fully driven BJT switching state. The conducting transistor has a small collector-emitter voltage."
      ],
      [
        "4.1.2",
        "Match these observations in order. (1) A 1 V signal becomes 8 V giving a ratio of eight. (2) Gate voltage changes conduction between drain and source.",
        "Voltage gain → MOSFET",
        "MOSFET → Voltage gain",
        "Via → MOSFET",
        "Voltage gain — ratio of output voltage to input voltage. A 1 V signal becomes 8 V giving a ratio of eight. MOSFET — transistor with an insulated gate."
      ],
      [
        "4.1.3",
        "Two ideal non-inverting amplifier stages have gains 4 and 6. An input is 0.15 V. Find output without saturation.",
        "3.6 V",
        "2.88 V",
        "4.32 V",
        "0.15 × 4 × 6 → 3.6 V."
      ],
      [
        "4.1.3",
        "Match these observations in order. (1) An output changes state as a threshold is crossed. (2) The conducting transistor has a small collector-emitter voltage.",
        "Comparator → Saturation",
        "Saturation → Comparator",
        "Via → Saturation",
        "Comparator — circuit comparing two signal levels. An output changes state as a threshold is crossed. Saturation — fully driven BJT switching state."
      ],
      [
        "4.1.3",
        "Check the entries for Integrated circuit, Via, Copper trace. Which pairing needs correction?",
        "Integrated circuit — circuit comparing two signal levels",
        "Via — plated connection between board layers",
        "Copper trace — conductive path along a circuit board layer",
        "The mismatched description belongs to Comparator. Integrated circuit — multiple electronic devices formed on one substrate. Many transistors occupy a single chip."
      ],
      [
        "4.2",
        "Match these observations in order. (1) A flat metallic track links two component pads. (2) A 25° command and 22° return produce a 3° difference.",
        "Copper trace → Error signal",
        "Error signal → Copper trace",
        "Voltage gain → Error signal",
        "Copper trace — conductive path along a circuit board layer. A flat metallic track links two component pads. Error signal — difference between demand and measured response."
      ],
      [
        "4.2",
        "Check the entries for Actuator, Error signal, Via. Which pairing needs correction?",
        "Via — transistor with emitter base and collector",
        "Error signal — difference between demand and measured response",
        "Actuator — element converting control energy into movement",
        "The mismatched description belongs to BJT. Via — plated connection between board layers. A signal moves from one copper plane to another through a hole."
      ],
      [
        "4.2",
        "Match these observations in order. (1) Exposed pads remain accessible while surrounding tracks are covered. (2) A flat metallic track links two component pads.",
        "Solder mask → Copper trace",
        "Copper trace → Solder mask",
        "Error signal → Copper trace",
        "Solder mask — protective coating over board conductors. Exposed pads remain accessible while surrounding tracks are covered. Copper trace — conductive path along a circuit board layer."
      ],
      [
        "4.3",
        "Check the entries for Error signal, Feedback, Integrated circuit. Which pairing needs correction?",
        "Feedback — hole-majority semiconductor",
        "Error signal — difference between demand and measured response",
        "Integrated circuit — multiple electronic devices formed on one substrate",
        "The mismatched description belongs to P-type material. Feedback — measurement returned to the control input. Actual position is sent back for comparison."
      ],
      [
        "4.3",
        "Match these observations in order. (1) A 25° command and 22° return produce a 3° difference. (2) Exposed pads remain accessible while surrounding tracks are covered.",
        "Error signal → Solder mask",
        "Solder mask → Error signal",
        "Via → Solder mask",
        "Error signal — difference between demand and measured response. A 25° command and 22° return produce a 3° difference. Solder mask — protective coating over board conductors."
      ],
      [
        "4.3",
        "Check the entries for Integrated circuit, Via, Actuator. Which pairing needs correction?",
        "Actuator — junction converting light into current",
        "Via — plated connection between board layers",
        "Integrated circuit — multiple electronic devices formed on one substrate",
        "The mismatched description belongs to Photodiode. Actuator — element converting control energy into movement. An electrical command leads to mechanical displacement."
      ]
    ],
    [
      [
        "4.1",
        "Which sequence identifies all three clues in order? I. Doping strongly changes its conductivity. II. junction polarity reducing the potential barrier. III. Only one pulse reaches the load each input cycle.",
        "Semiconductor → Forward bias → Half-wave rectifier",
        "Semiconductor → Half-wave rectifier → Forward bias",
        "Half-wave rectifier → Forward bias → Semiconductor",
        "1. Semiconductor — material with controllable carrier concentration. 2. Forward bias — junction polarity reducing the potential barrier. 3. Half-wave rectifier — circuit passing one input half-cycle."
      ],
      [
        "4.1",
        "Which sequence identifies all three clues in order? I. Donor impurities supply mobile negative carriers. II. circuit passing one input half-cycle. III. The P side is positive relative to the N side.",
        "N-type material → Half-wave rectifier → Forward bias",
        "Forward bias → N-type material → Half-wave rectifier",
        "N-type material → Forward bias → Half-wave rectifier",
        "1. N-type material — electron-majority semiconductor. 2. Half-wave rectifier — circuit passing one input half-cycle. 3. Forward bias — junction polarity reducing the potential barrier."
      ],
      [
        "4.1",
        "Which sequence identifies all three clues in order? I. Acceptor impurities increase mobile positive charge vacancies. II. junction polarity increasing the potential barrier. III. The load receives two same-polarity pulses each input cycle.",
        "P-type material → Reverse bias → Full-wave bridge",
        "Reverse bias → Full-wave bridge → P-type material",
        "P-type material → Full-wave bridge → Reverse bias",
        "1. P-type material — hole-majority semiconductor. 2. Reverse bias — junction polarity increasing the potential barrier. 3. Full-wave bridge — four-diode network using both AC halves."
      ],
      [
        "4.1.1",
        "Which sequence identifies all three clues in order? I. Fixed ions create a barrier near a PN boundary. II. four-diode network using both AC halves. III. A small base current controls a larger collector current.",
        "Depletion region → Full-wave bridge → BJT",
        "Depletion region → BJT → Full-wave bridge",
        "Full-wave bridge → BJT → Depletion region",
        "1. Depletion region — junction area depleted of mobile carriers. 2. Full-wave bridge — four-diode network using both AC halves. 3. BJT — transistor with emitter base and collector."
      ],
      [
        "4.1.1",
        "Which sequence identifies all three clues in order? I. The P side is positive relative to the N side. II. junction converting light into current. III. Fixed ions create a barrier near a PN boundary.",
        "Forward bias → Photodiode → Depletion region",
        "Photodiode → Forward bias → Depletion region",
        "Depletion region → Photodiode → Forward bias",
        "1. Forward bias — junction polarity reducing the potential barrier. 2. Photodiode — junction converting light into current. 3. Depletion region — junction area depleted of mobile carriers."
      ],
      [
        "4.1.1",
        "Which sequence identifies all three clues in order? I. The depletion zone widens with the P side negative. II. junction converting light into current. III. Forward current produces visible photons in an indicator.",
        "Reverse bias → Photodiode → LED",
        "LED → Reverse bias → Photodiode",
        "Photodiode → Reverse bias → LED",
        "1. Reverse bias — junction polarity increasing the potential barrier. 2. Photodiode — junction converting light into current. 3. LED — light-emitting junction."
      ],
      [
        "4.1.1",
        "Which sequence identifies all three clues in order? I. A reverse voltage reference operates near breakdown. II. transistor with emitter base and collector. III. Acceptor impurities increase mobile positive charge vacancies.",
        "Zener diode → BJT → P-type material",
        "BJT → Zener diode → P-type material",
        "P-type material → BJT → Zener diode",
        "1. Zener diode — diode designed for controlled reverse breakdown. 2. BJT — transistor with emitter base and collector. 3. P-type material — hole-majority semiconductor."
      ],
      [
        "4.1.1",
        "Which sequence identifies all three clues in order? I. Forward current produces visible photons in an indicator. II. junction area depleted of mobile carriers. III. A reverse voltage reference operates near breakdown.",
        "LED → Depletion region → Zener diode",
        "Depletion region → LED → Zener diode",
        "Depletion region → Zener diode → LED",
        "1. LED — light-emitting junction. 2. Depletion region — junction area depleted of mobile carriers. 3. Zener diode — diode designed for controlled reverse breakdown."
      ],
      [
        "4.1.1",
        "Which sequence identifies all three clues in order? I. A receiver senses incident optical power. II. four-diode network using both AC halves. III. Gate voltage changes conduction between drain and source.",
        "Photodiode → Full-wave bridge → MOSFET",
        "Full-wave bridge → MOSFET → Photodiode",
        "Photodiode → MOSFET → Full-wave bridge",
        "1. Photodiode — junction converting light into current. 2. Full-wave bridge — four-diode network using both AC halves. 3. MOSFET — transistor with an insulated gate."
      ],
      [
        "4.1.1",
        "Which sequence identifies all three clues in order? I. The load receives two same-polarity pulses each input cycle. II. transistor with an insulated gate. III. The conducting transistor has a small collector-emitter voltage.",
        "Full-wave bridge → MOSFET → Saturation",
        "Full-wave bridge → Saturation → MOSFET",
        "Saturation → MOSFET → Full-wave bridge",
        "1. Full-wave bridge — four-diode network using both AC halves. 2. MOSFET — transistor with an insulated gate. 3. Saturation — fully driven BJT switching state."
      ],
      [
        "4.1.1",
        "Which sequence identifies all three clues in order? I. Only one pulse reaches the load each input cycle. II. ratio of output voltage to input voltage. III. External feedback sets the closed-loop amplification.",
        "Half-wave rectifier → Voltage gain → Operational amplifier",
        "Voltage gain → Operational amplifier → Half-wave rectifier",
        "Operational amplifier → Voltage gain → Half-wave rectifier",
        "1. Half-wave rectifier — circuit passing one input half-cycle. 2. Voltage gain — ratio of output voltage to input voltage. 3. Operational amplifier — high-gain differential analogue building block."
      ],
      [
        "4.1.2",
        "Which sequence identifies all three clues in order? I. A small base current controls a larger collector current. II. four-diode network using both AC halves. III. A BJT behaves approximately like an open switch.",
        "BJT → Full-wave bridge → Cutoff",
        "BJT → Cutoff → Full-wave bridge",
        "Cutoff → Full-wave bridge → BJT",
        "1. BJT — transistor with emitter base and collector. 2. Full-wave bridge — four-diode network using both AC halves. 3. Cutoff — transistor switch state with negligible collector current."
      ],
      [
        "4.1.2",
        "Which sequence identifies all three clues in order? I. Gate voltage changes conduction between drain and source. II. circuit passing one input half-cycle. III. An output changes state as a threshold is crossed.",
        "MOSFET → Half-wave rectifier → Comparator",
        "Comparator → MOSFET → Half-wave rectifier",
        "Half-wave rectifier → Comparator → MOSFET",
        "1. MOSFET — transistor with an insulated gate. 2. Half-wave rectifier — circuit passing one input half-cycle. 3. Comparator — circuit comparing two signal levels."
      ],
      [
        "4.1.2",
        "Which sequence identifies all three clues in order? I. A BJT behaves approximately like an open switch. II. multiple electronic devices formed on one substrate. III. The load receives two same-polarity pulses each input cycle.",
        "Cutoff → Integrated circuit → Full-wave bridge",
        "Integrated circuit → Full-wave bridge → Cutoff",
        "Cutoff → Full-wave bridge → Integrated circuit",
        "1. Cutoff — transistor switch state with negligible collector current. 2. Integrated circuit — multiple electronic devices formed on one substrate. 3. Full-wave bridge — four-diode network using both AC halves."
      ],
      [
        "4.1.2",
        "Which sequence identifies all three clues in order? I. The conducting transistor has a small collector-emitter voltage. II. junction converting light into current. III. A BJT behaves approximately like an open switch.",
        "Saturation → Photodiode → Cutoff",
        "Photodiode → Cutoff → Saturation",
        "Cutoff → Saturation → Photodiode",
        "1. Saturation — fully driven BJT switching state. 2. Photodiode — junction converting light into current. 3. Cutoff — transistor switch state with negligible collector current."
      ],
      [
        "4.1.2",
        "Which sequence identifies all three clues in order? I. A 1 V signal becomes 8 V giving a ratio of eight. II. multiple electronic devices formed on one substrate. III. Gate voltage changes conduction between drain and source.",
        "Voltage gain → Integrated circuit → MOSFET",
        "Integrated circuit → MOSFET → Voltage gain",
        "MOSFET → Integrated circuit → Voltage gain",
        "1. Voltage gain — ratio of output voltage to input voltage. 2. Integrated circuit — multiple electronic devices formed on one substrate. 3. MOSFET — transistor with an insulated gate."
      ],
      [
        "4.1.3",
        "Which sequence identifies all three clues in order? I. External feedback sets the closed-loop amplification. II. multiple electronic devices formed on one substrate. III. Gate voltage changes conduction between drain and source.",
        "Operational amplifier → Integrated circuit → MOSFET",
        "Operational amplifier → MOSFET → Integrated circuit",
        "Integrated circuit → MOSFET → Operational amplifier",
        "1. Operational amplifier — high-gain differential analogue building block. 2. Integrated circuit — multiple electronic devices formed on one substrate. 3. MOSFET — transistor with an insulated gate."
      ],
      [
        "4.1.3",
        "Which sequence identifies all three clues in order? I. An output changes state as a threshold is crossed. II. high-gain differential analogue building block. III. Gate voltage changes conduction between drain and source.",
        "Comparator → Operational amplifier → MOSFET",
        "Operational amplifier → MOSFET → Comparator",
        "Comparator → MOSFET → Operational amplifier",
        "1. Comparator — circuit comparing two signal levels. 2. Operational amplifier — high-gain differential analogue building block. 3. MOSFET — transistor with an insulated gate."
      ],
      [
        "4.1.3",
        "Which sequence identifies all three clues in order? I. Many transistors occupy a single chip. II. difference between demand and measured response. III. A BJT behaves approximately like an open switch.",
        "Integrated circuit → Error signal → Cutoff",
        "Cutoff → Integrated circuit → Error signal",
        "Error signal → Integrated circuit → Cutoff",
        "1. Integrated circuit — multiple electronic devices formed on one substrate. 2. Error signal — difference between demand and measured response. 3. Cutoff — transistor switch state with negligible collector current."
      ],
      [
        "4.2",
        "Which sequence identifies all three clues in order? I. A flat metallic track links two component pads. II. measurement returned to the control input. III. An output changes state as a threshold is crossed.",
        "Copper trace → Feedback → Comparator",
        "Comparator → Copper trace → Feedback",
        "Feedback → Copper trace → Comparator",
        "1. Copper trace — conductive path along a circuit board layer. 2. Feedback — measurement returned to the control input. 3. Comparator — circuit comparing two signal levels."
      ],
      [
        "4.2",
        "Which sequence identifies all three clues in order? I. A signal moves from one copper plane to another through a hole. II. element converting control energy into movement. III. Actual position is sent back for comparison.",
        "Via → Actuator → Feedback",
        "Feedback → Actuator → Via",
        "Feedback → Via → Actuator",
        "1. Via — plated connection between board layers. 2. Actuator — element converting control energy into movement. 3. Feedback — measurement returned to the control input."
      ],
      [
        "4.2",
        "Which sequence identifies all three clues in order? I. Exposed pads remain accessible while surrounding tracks are covered. II. difference between demand and measured response. III. An output changes state as a threshold is crossed.",
        "Solder mask → Error signal → Comparator",
        "Comparator → Error signal → Solder mask",
        "Error signal → Comparator → Solder mask",
        "1. Solder mask — protective coating over board conductors. 2. Error signal — difference between demand and measured response. 3. Comparator — circuit comparing two signal levels."
      ],
      [
        "4.3",
        "A servo receives a 34° demand and initially reports 19°. It then travels another 9° toward the demand. Find remaining error.",
        "6 degrees",
        "7 degrees",
        "5 degrees",
        "34 − (19 + 9) → 6 degrees."
      ],
      [
        "4.3",
        "Which sequence identifies all three clues in order? I. A 25° command and 22° return produce a 3° difference. II. circuit comparing two signal levels. III. An electrical command leads to mechanical displacement.",
        "Error signal → Comparator → Actuator",
        "Error signal → Actuator → Comparator",
        "Comparator → Actuator → Error signal",
        "1. Error signal — difference between demand and measured response. 2. Comparator — circuit comparing two signal levels. 3. Actuator — element converting control energy into movement."
      ],
      [
        "4.3",
        "Which sequence identifies all three clues in order? I. An electrical command leads to mechanical displacement. II. difference between demand and measured response. III. A flat metallic track links two component pads.",
        "Actuator → Error signal → Copper trace",
        "Error signal → Copper trace → Actuator",
        "Copper trace → Error signal → Actuator",
        "1. Actuator — element converting control energy into movement. 2. Error signal — difference between demand and measured response. 3. Copper trace — conductive path along a circuit board layer."
      ]
    ]
  ],
  "5": [
    [
      [
        "5.1",
        "Which term best fits this description? Electronic presentation of flight information.",
        "Electronic flight instrument system",
        "Hexadecimal",
        "DAC",
        "Electronic flight instrument system — electronic presentation of flight information. Multiple flight indications appear on integrated screens."
      ],
      [
        "5.2",
        "Which term best fits this description? Base-two notation.",
        "Binary",
        "Octal",
        "ADC",
        "Binary — base-two notation. Only the symbols zero and one are used."
      ],
      [
        "5.2",
        "Which term best fits this description? Base-sixteen notation.",
        "Hexadecimal",
        "Quantisation",
        "Binary",
        "Hexadecimal — base-sixteen notation. A single digit can represent four bits."
      ],
      [
        "5.2",
        "Which term best fits this description? Base-eight notation.",
        "Octal",
        "Electronic flight instrument system",
        "Hexadecimal",
        "Octal — base-eight notation. Each digit corresponds to three binary positions."
      ],
      [
        "5.3",
        "Which term best fits this description? Converter from continuous voltage to a numeric code.",
        "ADC",
        "AND gate",
        "Data bus",
        "ADC — converter from continuous voltage to a numeric code. A sensor voltage is sampled for a computer."
      ],
      [
        "5.3",
        "Which term best fits this description? Converter from digital code to analogue level.",
        "DAC",
        "Data bus",
        "Quantisation",
        "DAC — converter from digital code to analogue level. A binary command produces a proportional voltage."
      ],
      [
        "5.3",
        "Which term best fits this description? Assignment of samples to discrete levels.",
        "Quantisation",
        "AND gate",
        "ADC",
        "Quantisation — assignment of samples to discrete levels. Nearby voltages fall into the same digital bin."
      ],
      [
        "5.4",
        "Which term best fits this description? Shared communication path for messages.",
        "Data bus",
        "DAC",
        "AND gate",
        "Data bus — shared communication path for messages. Several units exchange labelled information over a common link."
      ],
      [
        "5.5",
        "Which term best fits this description? Two-input logic high only for 11.",
        "AND gate",
        "NOT gate",
        "XOR gate",
        "AND gate — two-input logic high only for 11. Both permissions must be present for a high output."
      ],
      [
        "5.5",
        "Which term best fits this description? Two-input logic low only for 00.",
        "OR gate",
        "AND gate",
        "NOT gate",
        "OR gate — two-input logic low only for 00. Either or both inputs can produce a high."
      ],
      [
        "5.5",
        "Which term best fits this description? Two-input logic high for unequal inputs.",
        "XOR gate",
        "NOT gate",
        "RAM",
        "XOR gate — two-input logic high for unequal inputs. The output falls when the second high input joins the first."
      ],
      [
        "5.5",
        "Which term best fits this description? Single-input logic inverter.",
        "NOT gate",
        "Program counter",
        "RAM",
        "NOT gate — single-input logic inverter. A low input becomes high and a high input becomes low."
      ],
      [
        "5.6",
        "Which term best fits this description? Volatile working memory in a typical computer.",
        "RAM",
        "Flip-flop",
        "XOR gate",
        "RAM — volatile working memory in a typical computer. Temporary calculation data disappears without power."
      ],
      [
        "5.6",
        "Which term best fits this description? Nonvolatile read-only storage.",
        "ROM",
        "Flip-flop",
        "XOR gate",
        "ROM — nonvolatile read-only storage. Fixed instructions remain available after shutdown."
      ],
      [
        "5.7",
        "Which term best fits this description? Register tracking instruction address.",
        "Program counter",
        "Time division multiplexing",
        "NOT gate",
        "Program counter — register tracking instruction address. A branch changes the next instruction location."
      ],
      [
        "5.7",
        "Which term best fits this description? Processor block for calculations and logic.",
        "Arithmetic logic unit",
        "Time division multiplexing",
        "ROM",
        "Arithmetic logic unit — processor block for calculations and logic. Addition and bit comparisons occur here."
      ],
      [
        "5.8",
        "Which term best fits this description? Bistable storage element.",
        "Flip-flop",
        "Program counter",
        "Time division multiplexing",
        "Flip-flop — bistable storage element. One bit is retained between clock events."
      ],
      [
        "5.9",
        "Which term best fits this description? Sharing a link through repeating slots.",
        "Time division multiplexing",
        "Refresh rate",
        "Flip-flop",
        "Time division multiplexing — sharing a link through repeating slots. Each source transmits during its allocated time window."
      ],
      [
        "5.10",
        "Which term best fits this description? Light-guiding dielectric transmission medium.",
        "Optical fibre",
        "Flip-flop",
        "ESD",
        "Optical fibre — light-guiding dielectric transmission medium. A signal travels by internal reflection in a core."
      ],
      [
        "5.11",
        "Which term best fits this description? Display modulating light using liquid crystals.",
        "LCD",
        "Flip-flop",
        "Configuration control",
        "LCD — display modulating light using liquid crystals. A backlight shines through controlled pixel cells."
      ],
      [
        "5.11",
        "Which term best fits this description? Number of display updates per second.",
        "Refresh rate",
        "Optical fibre",
        "LCD",
        "Refresh rate — number of display updates per second. A monitor redraws its picture sixty times each second."
      ],
      [
        "5.12",
        "Which term best fits this description? Sudden movement of accumulated static charge.",
        "ESD",
        "Electromagnetic interference",
        "LCD",
        "ESD — sudden movement of accumulated static charge. A brief discharge causes latent semiconductor damage."
      ],
      [
        "5.13",
        "Which term best fits this description? Managed identification of approved software versions.",
        "Configuration control",
        "ESD",
        "Optical fibre",
        "Configuration control — managed identification of approved software versions. A unit record links installed software to an applicable release."
      ],
      [
        "5.14",
        "Which term best fits this description? Unwanted electromagnetic disturbance.",
        "Electromagnetic interference",
        "ESD",
        "LCD",
        "Electromagnetic interference — unwanted electromagnetic disturbance. A neighbouring electrical system couples noise into a signal."
      ],
      [
        "5.15",
        "Which term best fits this description? Main flight display for attitude and air data.",
        "PFD",
        "Optical fibre",
        "Refresh rate",
        "PFD — main flight display for attitude and air data. A pilot reads altitude and attitude on the same principal screen."
      ]
    ],
    [
      [
        "5.1",
        "Multiple flight indications appear on integrated screens. Which concept does this illustrate?",
        "Electronic flight instrument system",
        "Octal",
        "ADC",
        "Electronic flight instrument system — electronic presentation of flight information. Multiple flight indications appear on integrated screens."
      ],
      [
        "5.2",
        "Only the symbols zero and one are used. Which concept does this illustrate?",
        "Binary",
        "Electronic flight instrument system",
        "Hexadecimal",
        "Binary — base-two notation. Only the symbols zero and one are used."
      ],
      [
        "5.2",
        "A single digit can represent four bits. Which concept does this illustrate?",
        "Hexadecimal",
        "Binary",
        "DAC",
        "Hexadecimal — base-sixteen notation. A single digit can represent four bits."
      ],
      [
        "5.2",
        "Each digit corresponds to three binary positions. Which concept does this illustrate?",
        "Octal",
        "Electronic flight instrument system",
        "Hexadecimal",
        "Octal — base-eight notation. Each digit corresponds to three binary positions."
      ],
      [
        "5.3",
        "A sensor voltage is sampled for a computer. Which concept does this illustrate?",
        "ADC",
        "Hexadecimal",
        "Binary",
        "ADC — converter from continuous voltage to a numeric code. A sensor voltage is sampled for a computer."
      ],
      [
        "5.3",
        "A binary command produces a proportional voltage. Which concept does this illustrate?",
        "DAC",
        "Quantisation",
        "Data bus",
        "DAC — converter from digital code to analogue level. A binary command produces a proportional voltage."
      ],
      [
        "5.3",
        "Nearby voltages fall into the same digital bin. Which concept does this illustrate?",
        "Quantisation",
        "DAC",
        "ADC",
        "Quantisation — assignment of samples to discrete levels. Nearby voltages fall into the same digital bin."
      ],
      [
        "5.4",
        "Several units exchange labelled information over a common link. Which concept does this illustrate?",
        "Data bus",
        "Quantisation",
        "OR gate",
        "Data bus — shared communication path for messages. Several units exchange labelled information over a common link."
      ],
      [
        "5.5",
        "Both permissions must be present for a high output. Which concept does this illustrate?",
        "AND gate",
        "OR gate",
        "Quantisation",
        "AND gate — two-input logic high only for 11. Both permissions must be present for a high output."
      ],
      [
        "5.5",
        "Either or both inputs can produce a high. Which concept does this illustrate?",
        "OR gate",
        "Quantisation",
        "DAC",
        "OR gate — two-input logic low only for 00. Either or both inputs can produce a high."
      ],
      [
        "5.5",
        "The output falls when the second high input joins the first. Which concept does this illustrate?",
        "XOR gate",
        "NOT gate",
        "ROM",
        "XOR gate — two-input logic high for unequal inputs. The output falls when the second high input joins the first."
      ],
      [
        "5.5",
        "A low input becomes high and a high input becomes low. Which concept does this illustrate?",
        "NOT gate",
        "AND gate",
        "ROM",
        "NOT gate — single-input logic inverter. A low input becomes high and a high input becomes low."
      ],
      [
        "5.6",
        "Temporary calculation data disappears without power. Which concept does this illustrate?",
        "RAM",
        "Flip-flop",
        "XOR gate",
        "RAM — volatile working memory in a typical computer. Temporary calculation data disappears without power."
      ],
      [
        "5.6",
        "Fixed instructions remain available after shutdown. Which concept does this illustrate?",
        "ROM",
        "Program counter",
        "NOT gate",
        "ROM — nonvolatile read-only storage. Fixed instructions remain available after shutdown."
      ],
      [
        "5.7",
        "A branch changes the next instruction location. Which concept does this illustrate?",
        "Program counter",
        "Optical fibre",
        "XOR gate",
        "Program counter — register tracking instruction address. A branch changes the next instruction location."
      ],
      [
        "5.7",
        "Addition and bit comparisons occur here. Which concept does this illustrate?",
        "Arithmetic logic unit",
        "Time division multiplexing",
        "NOT gate",
        "Arithmetic logic unit — processor block for calculations and logic. Addition and bit comparisons occur here."
      ],
      [
        "5.8",
        "One bit is retained between clock events. Which concept does this illustrate?",
        "Flip-flop",
        "ESD",
        "Optical fibre",
        "Flip-flop — bistable storage element. One bit is retained between clock events."
      ],
      [
        "5.9",
        "Each source transmits during its allocated time window. Which concept does this illustrate?",
        "Time division multiplexing",
        "Refresh rate",
        "LCD",
        "Time division multiplexing — sharing a link through repeating slots. Each source transmits during its allocated time window."
      ],
      [
        "5.10",
        "A signal travels by internal reflection in a core. Which concept does this illustrate?",
        "Optical fibre",
        "Time division multiplexing",
        "ROM",
        "Optical fibre — light-guiding dielectric transmission medium. A signal travels by internal reflection in a core."
      ],
      [
        "5.11",
        "A backlight shines through controlled pixel cells. Which concept does this illustrate?",
        "LCD",
        "Optical fibre",
        "PFD",
        "LCD — display modulating light using liquid crystals. A backlight shines through controlled pixel cells."
      ],
      [
        "5.11",
        "A monitor redraws its picture sixty times each second. Which concept does this illustrate?",
        "Refresh rate",
        "Electromagnetic interference",
        "Configuration control",
        "Refresh rate — number of display updates per second. A monitor redraws its picture sixty times each second."
      ],
      [
        "5.12",
        "A brief discharge causes latent semiconductor damage. Which concept does this illustrate?",
        "ESD",
        "Refresh rate",
        "Time division multiplexing",
        "ESD — sudden movement of accumulated static charge. A brief discharge causes latent semiconductor damage."
      ],
      [
        "5.13",
        "A unit record links installed software to an applicable release. Which concept does this illustrate?",
        "Configuration control",
        "LCD",
        "Optical fibre",
        "Configuration control — managed identification of approved software versions. A unit record links installed software to an applicable release."
      ],
      [
        "5.14",
        "A neighbouring electrical system couples noise into a signal. Which concept does this illustrate?",
        "Electromagnetic interference",
        "Time division multiplexing",
        "Refresh rate",
        "Electromagnetic interference — unwanted electromagnetic disturbance. A neighbouring electrical system couples noise into a signal."
      ],
      [
        "5.15",
        "A pilot reads altitude and attitude on the same principal screen. Which concept does this illustrate?",
        "PFD",
        "Configuration control",
        "LCD",
        "PFD — main flight display for attitude and air data. A pilot reads altitude and attitude on the same principal screen."
      ]
    ],
    [
      [
        "5.1",
        "Which observation best illustrates Electronic flight instrument system?",
        "Multiple flight indications appear on integrated screens.",
        "Both permissions must be present for a high output.",
        "A backlight shines through controlled pixel cells.",
        "Electronic flight instrument system — electronic presentation of flight information. Multiple flight indications appear on integrated screens."
      ],
      [
        "5.2",
        "Convert hexadecimal 3F to decimal.",
        "63",
        "65",
        "62",
        "3 × 16 + 15 → 63."
      ],
      [
        "5.2",
        "Which observation best illustrates Hexadecimal?",
        "A single digit can represent four bits.",
        "A monitor redraws its picture sixty times each second.",
        "A branch changes the next instruction location.",
        "Hexadecimal — base-sixteen notation. A single digit can represent four bits."
      ],
      [
        "5.2",
        "Which observation best illustrates Octal?",
        "Each digit corresponds to three binary positions.",
        "Each source transmits during its allocated time window.",
        "A pilot reads altitude and attitude on the same principal screen.",
        "Octal — base-eight notation. Each digit corresponds to three binary positions."
      ],
      [
        "5.3",
        "Which observation best illustrates ADC?",
        "A sensor voltage is sampled for a computer.",
        "Multiple flight indications appear on integrated screens.",
        "A binary command produces a proportional voltage.",
        "ADC — converter from continuous voltage to a numeric code. A sensor voltage is sampled for a computer."
      ],
      [
        "5.3",
        "Which observation best illustrates DAC?",
        "A binary command produces a proportional voltage.",
        "One bit is retained between clock events.",
        "Multiple flight indications appear on integrated screens.",
        "DAC — converter from digital code to analogue level. A binary command produces a proportional voltage."
      ],
      [
        "5.3",
        "Which observation best illustrates Quantisation?",
        "Nearby voltages fall into the same digital bin.",
        "Temporary calculation data disappears without power.",
        "A sensor voltage is sampled for a computer.",
        "Quantisation — assignment of samples to discrete levels. Nearby voltages fall into the same digital bin."
      ],
      [
        "5.4",
        "Which observation best illustrates Data bus?",
        "Several units exchange labelled information over a common link.",
        "A pilot reads altitude and attitude on the same principal screen.",
        "Nearby voltages fall into the same digital bin.",
        "Data bus — shared communication path for messages. Several units exchange labelled information over a common link."
      ],
      [
        "5.5",
        "Which observation best illustrates AND gate?",
        "Both permissions must be present for a high output.",
        "A low input becomes high and a high input becomes low.",
        "A unit record links installed software to an applicable release.",
        "AND gate — two-input logic high only for 11. Both permissions must be present for a high output."
      ],
      [
        "5.5",
        "Which observation best illustrates OR gate?",
        "Either or both inputs can produce a high.",
        "Several units exchange labelled information over a common link.",
        "Multiple flight indications appear on integrated screens.",
        "OR gate — two-input logic low only for 00. Either or both inputs can produce a high."
      ],
      [
        "5.5",
        "Which observation best illustrates XOR gate?",
        "The output falls when the second high input joins the first.",
        "A branch changes the next instruction location.",
        "Several units exchange labelled information over a common link.",
        "XOR gate — two-input logic high for unequal inputs. The output falls when the second high input joins the first."
      ],
      [
        "5.5",
        "Which observation best illustrates NOT gate?",
        "A low input becomes high and a high input becomes low.",
        "Each source transmits during its allocated time window.",
        "A sensor voltage is sampled for a computer.",
        "NOT gate — single-input logic inverter. A low input becomes high and a high input becomes low."
      ],
      [
        "5.6",
        "Which observation best illustrates RAM?",
        "Temporary calculation data disappears without power.",
        "Each digit corresponds to three binary positions.",
        "A low input becomes high and a high input becomes low.",
        "RAM — volatile working memory in a typical computer. Temporary calculation data disappears without power."
      ],
      [
        "5.6",
        "Which observation best illustrates ROM?",
        "Fixed instructions remain available after shutdown.",
        "Temporary calculation data disappears without power.",
        "Addition and bit comparisons occur here.",
        "ROM — nonvolatile read-only storage. Fixed instructions remain available after shutdown."
      ],
      [
        "5.7",
        "Which observation best illustrates Program counter?",
        "A branch changes the next instruction location.",
        "Fixed instructions remain available after shutdown.",
        "Both permissions must be present for a high output.",
        "Program counter — register tracking instruction address. A branch changes the next instruction location."
      ],
      [
        "5.7",
        "Which observation best illustrates Arithmetic logic unit?",
        "Addition and bit comparisons occur here.",
        "A sensor voltage is sampled for a computer.",
        "A branch changes the next instruction location.",
        "Arithmetic logic unit — processor block for calculations and logic. Addition and bit comparisons occur here."
      ],
      [
        "5.8",
        "Which observation best illustrates Flip-flop?",
        "One bit is retained between clock events.",
        "A unit record links installed software to an applicable release.",
        "A single digit can represent four bits.",
        "Flip-flop — bistable storage element. One bit is retained between clock events."
      ],
      [
        "5.9",
        "Which observation best illustrates Time division multiplexing?",
        "Each source transmits during its allocated time window.",
        "Several units exchange labelled information over a common link.",
        "Multiple flight indications appear on integrated screens.",
        "Time division multiplexing — sharing a link through repeating slots. Each source transmits during its allocated time window."
      ],
      [
        "5.10",
        "Which observation best illustrates Optical fibre?",
        "A signal travels by internal reflection in a core.",
        "A sensor voltage is sampled for a computer.",
        "A binary command produces a proportional voltage.",
        "Optical fibre — light-guiding dielectric transmission medium. A signal travels by internal reflection in a core."
      ],
      [
        "5.11",
        "A 640 by 480 monochrome frame uses one bit per pixel without padding. How many bytes are needed?",
        "38400 bytes",
        "30720 bytes",
        "46080 bytes",
        "640 × 480 ÷ 8 → 38400 bytes."
      ],
      [
        "5.11",
        "Which observation best illustrates Refresh rate?",
        "A monitor redraws its picture sixty times each second.",
        "Nearby voltages fall into the same digital bin.",
        "Multiple flight indications appear on integrated screens.",
        "Refresh rate — number of display updates per second. A monitor redraws its picture sixty times each second."
      ],
      [
        "5.12",
        "Which observation best illustrates ESD?",
        "A brief discharge causes latent semiconductor damage.",
        "Each digit corresponds to three binary positions.",
        "The output falls when the second high input joins the first.",
        "ESD — sudden movement of accumulated static charge. A brief discharge causes latent semiconductor damage."
      ],
      [
        "5.13",
        "Which observation best illustrates Configuration control?",
        "A unit record links installed software to an applicable release.",
        "Nearby voltages fall into the same digital bin.",
        "A brief discharge causes latent semiconductor damage.",
        "Configuration control — managed identification of approved software versions. A unit record links installed software to an applicable release."
      ],
      [
        "5.14",
        "Which observation best illustrates Electromagnetic interference?",
        "A neighbouring electrical system couples noise into a signal.",
        "A branch changes the next instruction location.",
        "Each digit corresponds to three binary positions.",
        "Electromagnetic interference — unwanted electromagnetic disturbance. A neighbouring electrical system couples noise into a signal."
      ],
      [
        "5.15",
        "Which observation best illustrates PFD?",
        "A pilot reads altitude and attitude on the same principal screen.",
        "A monitor redraws its picture sixty times each second.",
        "Fixed instructions remain available after shutdown.",
        "PFD — main flight display for attitude and air data. A pilot reads altitude and attitude on the same principal screen."
      ]
    ],
    [
      [
        "5.1",
        "Check the entries for Electronic flight instrument system, Binary, Octal. Which pairing needs correction?",
        "Electronic flight instrument system — unwanted electromagnetic disturbance",
        "Octal — base-eight notation",
        "Binary — base-two notation",
        "The mismatched description belongs to Electromagnetic interference. Electronic flight instrument system — electronic presentation of flight information. Multiple flight indications appear on integrated screens."
      ],
      [
        "5.2",
        "The binary number 10110 is shifted left one position without overflow. Find its decimal value.",
        "44",
        "46",
        "43",
        "10110 is 22. One left shift doubles it → 44."
      ],
      [
        "5.2",
        "Check the entries for AND gate, Electronic flight instrument system, Hexadecimal. Which pairing needs correction?",
        "Hexadecimal — shared communication path for messages",
        "Electronic flight instrument system — electronic presentation of flight information",
        "AND gate — two-input logic high only for 11",
        "The mismatched description belongs to Data bus. Hexadecimal — base-sixteen notation. A single digit can represent four bits."
      ],
      [
        "5.2",
        "Match these observations in order. (1) Each digit corresponds to three binary positions. (2) A single digit can represent four bits.",
        "Octal → Hexadecimal",
        "Hexadecimal → Octal",
        "Quantisation → Hexadecimal",
        "Octal — base-eight notation. Each digit corresponds to three binary positions. Hexadecimal — base-sixteen notation."
      ],
      [
        "5.3",
        "A 10-bit ideal uniform ADC spans 5.12 V. Find bin width in millivolts.",
        "5 mV",
        "6 mV",
        "4 mV",
        "5,120 mV ÷ 1,024 codes → 5 mV."
      ],
      [
        "5.3",
        "Match these observations in order. (1) A binary command produces a proportional voltage. (2) Nearby voltages fall into the same digital bin.",
        "DAC → Quantisation",
        "Quantisation → DAC",
        "ADC → Quantisation",
        "DAC — converter from digital code to analogue level. A binary command produces a proportional voltage. Quantisation — assignment of samples to discrete levels."
      ],
      [
        "5.3",
        "Check the entries for Quantisation, Octal, Binary. Which pairing needs correction?",
        "Quantisation — volatile working memory in a typical computer",
        "Octal — base-eight notation",
        "Binary — base-two notation",
        "The mismatched description belongs to RAM. Quantisation — assignment of samples to discrete levels. Nearby voltages fall into the same digital bin."
      ],
      [
        "5.4",
        "Match these observations in order. (1) Several units exchange labelled information over a common link. (2) Nearby voltages fall into the same digital bin.",
        "Data bus → Quantisation",
        "Quantisation → Data bus",
        "ADC → Quantisation",
        "Data bus — shared communication path for messages. Several units exchange labelled information over a common link. Quantisation — assignment of samples to discrete levels."
      ],
      [
        "5.5",
        "Check the entries for OR gate, RAM, AND gate. Which pairing needs correction?",
        "AND gate — base-eight notation",
        "OR gate — two-input logic low only for 00",
        "RAM — volatile working memory in a typical computer",
        "The mismatched description belongs to Octal. AND gate — two-input logic high only for 11. Both permissions must be present for a high output."
      ],
      [
        "5.5",
        "Match these observations in order. (1) Either or both inputs can produce a high. (2) Both permissions must be present for a high output.",
        "OR gate → AND gate",
        "AND gate → OR gate",
        "Data bus → AND gate",
        "OR gate — two-input logic low only for 00. Either or both inputs can produce a high. AND gate — two-input logic high only for 11."
      ],
      [
        "5.5",
        "Check the entries for ROM, NOT gate, XOR gate. Which pairing needs correction?",
        "XOR gate — sudden movement of accumulated static charge",
        "ROM — nonvolatile read-only storage",
        "NOT gate — single-input logic inverter",
        "The mismatched description belongs to ESD. XOR gate — two-input logic high for unequal inputs. The output falls when the second high input joins the first."
      ],
      [
        "5.5",
        "Match these observations in order. (1) A low input becomes high and a high input becomes low. (2) Nearby voltages fall into the same digital bin.",
        "NOT gate → Quantisation",
        "Quantisation → NOT gate",
        "Data bus → Quantisation",
        "NOT gate — single-input logic inverter. A low input becomes high and a high input becomes low. Quantisation — assignment of samples to discrete levels."
      ],
      [
        "5.6",
        "Check the entries for RAM, Arithmetic logic unit, Time division multiplexing. Which pairing needs correction?",
        "RAM — converter from continuous voltage to a numeric code",
        "Time division multiplexing — sharing a link through repeating slots",
        "Arithmetic logic unit — processor block for calculations and logic",
        "The mismatched description belongs to ADC. RAM — volatile working memory in a typical computer. Temporary calculation data disappears without power."
      ],
      [
        "5.6",
        "Match these observations in order. (1) Fixed instructions remain available after shutdown. (2) Each source transmits during its allocated time window.",
        "ROM → Time division multiplexing",
        "Time division multiplexing → ROM",
        "Flip-flop → Time division multiplexing",
        "ROM — nonvolatile read-only storage. Fixed instructions remain available after shutdown. Time division multiplexing — sharing a link through repeating slots."
      ],
      [
        "5.7",
        "Check the entries for Flip-flop, Program counter, ROM. Which pairing needs correction?",
        "Program counter — shared communication path for messages",
        "Flip-flop — bistable storage element",
        "ROM — nonvolatile read-only storage",
        "The mismatched description belongs to Data bus. Program counter — register tracking instruction address. A branch changes the next instruction location."
      ],
      [
        "5.7",
        "Match these observations in order. (1) Addition and bit comparisons occur here. (2) Each source transmits during its allocated time window.",
        "Arithmetic logic unit → Time division multiplexing",
        "Time division multiplexing → Arithmetic logic unit",
        "NOT gate → Time division multiplexing",
        "Arithmetic logic unit — processor block for calculations and logic. Addition and bit comparisons occur here. Time division multiplexing — sharing a link through repeating slots."
      ],
      [
        "5.8",
        "Check the entries for LCD, Flip-flop, ESD. Which pairing needs correction?",
        "Flip-flop — electronic presentation of flight information",
        "LCD — display modulating light using liquid crystals",
        "ESD — sudden movement of accumulated static charge",
        "The mismatched description belongs to Electronic flight instrument system. Flip-flop — bistable storage element. One bit is retained between clock events."
      ],
      [
        "5.9",
        "Match these observations in order. (1) Each source transmits during its allocated time window. (2) A signal travels by internal reflection in a core.",
        "Time division multiplexing → Optical fibre",
        "Optical fibre → Time division multiplexing",
        "ROM → Optical fibre",
        "Time division multiplexing — sharing a link through repeating slots. Each source transmits during its allocated time window. Optical fibre — light-guiding dielectric transmission medium."
      ],
      [
        "5.10",
        "Check the entries for Optical fibre, Program counter, Flip-flop. Which pairing needs correction?",
        "Optical fibre — shared communication path for messages",
        "Flip-flop — bistable storage element",
        "Program counter — register tracking instruction address",
        "The mismatched description belongs to Data bus. Optical fibre — light-guiding dielectric transmission medium. A signal travels by internal reflection in a core."
      ],
      [
        "5.11",
        "Match these observations in order. (1) A backlight shines through controlled pixel cells. (2) A pilot reads altitude and attitude on the same principal screen.",
        "LCD → PFD",
        "PFD → LCD",
        "Time division multiplexing → PFD",
        "LCD — display modulating light using liquid crystals. A backlight shines through controlled pixel cells. PFD — main flight display for attitude and air data."
      ],
      [
        "5.11",
        "Check the entries for Refresh rate, Electromagnetic interference, Arithmetic logic unit. Which pairing needs correction?",
        "Refresh rate — sudden movement of accumulated static charge",
        "Electromagnetic interference — unwanted electromagnetic disturbance",
        "Arithmetic logic unit — processor block for calculations and logic",
        "The mismatched description belongs to ESD. Refresh rate — number of display updates per second. A monitor redraws its picture sixty times each second."
      ],
      [
        "5.12",
        "Match these observations in order. (1) A brief discharge causes latent semiconductor damage. (2) A pilot reads altitude and attitude on the same principal screen.",
        "ESD → PFD",
        "PFD → ESD",
        "Flip-flop → PFD",
        "ESD — sudden movement of accumulated static charge. A brief discharge causes latent semiconductor damage. PFD — main flight display for attitude and air data."
      ],
      [
        "5.13",
        "Check the entries for PFD, Configuration control, LCD. Which pairing needs correction?",
        "Configuration control — sudden movement of accumulated static charge",
        "LCD — display modulating light using liquid crystals",
        "PFD — main flight display for attitude and air data",
        "The mismatched description belongs to ESD. Configuration control — managed identification of approved software versions. A unit record links installed software to an applicable release."
      ],
      [
        "5.14",
        "Match these observations in order. (1) A neighbouring electrical system couples noise into a signal. (2) A backlight shines through controlled pixel cells.",
        "Electromagnetic interference → LCD",
        "LCD → Electromagnetic interference",
        "Configuration control → LCD",
        "Electromagnetic interference — unwanted electromagnetic disturbance. A neighbouring electrical system couples noise into a signal. LCD — display modulating light using liquid crystals."
      ],
      [
        "5.15",
        "Check the entries for PFD, Configuration control, Refresh rate. Which pairing needs correction?",
        "PFD — unwanted electromagnetic disturbance",
        "Refresh rate — number of display updates per second",
        "Configuration control — managed identification of approved software versions",
        "The mismatched description belongs to Electromagnetic interference. PFD — main flight display for attitude and air data. A pilot reads altitude and attitude on the same principal screen."
      ]
    ],
    [
      [
        "5.1",
        "Which sequence identifies all three clues in order? I. Multiple flight indications appear on integrated screens. II. base-eight notation. III. A sensor voltage is sampled for a computer.",
        "Electronic flight instrument system → Octal → ADC",
        "ADC → Octal → Electronic flight instrument system",
        "Octal → Electronic flight instrument system → ADC",
        "1. Electronic flight instrument system — electronic presentation of flight information. 2. Octal — base-eight notation. 3. ADC — converter from continuous voltage to a numeric code."
      ],
      [
        "5.2",
        "Which sequence identifies all three clues in order? I. Only the symbols zero and one are used. II. converter from digital code to analogue level. III. Several units exchange labelled information over a common link.",
        "Binary → DAC → Data bus",
        "Data bus → Binary → DAC",
        "DAC → Binary → Data bus",
        "1. Binary — base-two notation. 2. DAC — converter from digital code to analogue level. 3. Data bus — shared communication path for messages."
      ],
      [
        "5.2",
        "Which sequence identifies all three clues in order? I. A single digit can represent four bits. II. two-input logic high for unequal inputs. III. Fixed instructions remain available after shutdown.",
        "Hexadecimal → XOR gate → ROM",
        "XOR gate → Hexadecimal → ROM",
        "ROM → Hexadecimal → XOR gate",
        "1. Hexadecimal — base-sixteen notation. 2. XOR gate — two-input logic high for unequal inputs. 3. ROM — nonvolatile read-only storage."
      ],
      [
        "5.2",
        "Which sequence identifies all three clues in order? I. Each digit corresponds to three binary positions. II. base-sixteen notation. III. Both permissions must be present for a high output.",
        "Octal → Hexadecimal → AND gate",
        "AND gate → Hexadecimal → Octal",
        "AND gate → Octal → Hexadecimal",
        "1. Octal — base-eight notation. 2. Hexadecimal — base-sixteen notation. 3. AND gate — two-input logic high only for 11."
      ],
      [
        "5.3",
        "Which sequence identifies all three clues in order? I. A sensor voltage is sampled for a computer. II. base-eight notation. III. The output falls when the second high input joins the first.",
        "ADC → Octal → XOR gate",
        "XOR gate → ADC → Octal",
        "XOR gate → Octal → ADC",
        "1. ADC — converter from continuous voltage to a numeric code. 2. Octal — base-eight notation. 3. XOR gate — two-input logic high for unequal inputs."
      ],
      [
        "5.3",
        "Which sequence identifies all three clues in order? I. A binary command produces a proportional voltage. II. base-two notation. III. Multiple flight indications appear on integrated screens.",
        "DAC → Binary → Electronic flight instrument system",
        "Binary → DAC → Electronic flight instrument system",
        "Electronic flight instrument system → DAC → Binary",
        "1. DAC — converter from digital code to analogue level. 2. Binary — base-two notation. 3. Electronic flight instrument system — electronic presentation of flight information."
      ],
      [
        "5.3",
        "Which sequence identifies all three clues in order? I. Nearby voltages fall into the same digital bin. II. base-sixteen notation. III. A sensor voltage is sampled for a computer.",
        "Quantisation → Hexadecimal → ADC",
        "ADC → Quantisation → Hexadecimal",
        "Hexadecimal → Quantisation → ADC",
        "1. Quantisation — assignment of samples to discrete levels. 2. Hexadecimal — base-sixteen notation. 3. ADC — converter from continuous voltage to a numeric code."
      ],
      [
        "5.4",
        "Which sequence identifies all three clues in order? I. Several units exchange labelled information over a common link. II. base-eight notation. III. Temporary calculation data disappears without power.",
        "Data bus → Octal → RAM",
        "Octal → RAM → Data bus",
        "Octal → Data bus → RAM",
        "1. Data bus — shared communication path for messages. 2. Octal — base-eight notation. 3. RAM — volatile working memory in a typical computer."
      ],
      [
        "5.5",
        "Which sequence identifies all three clues in order? I. Both permissions must be present for a high output. II. base-eight notation. III. Fixed instructions remain available after shutdown.",
        "AND gate → Octal → ROM",
        "AND gate → ROM → Octal",
        "ROM → AND gate → Octal",
        "1. AND gate — two-input logic high only for 11. 2. Octal — base-eight notation. 3. ROM — nonvolatile read-only storage."
      ],
      [
        "5.5",
        "Which sequence identifies all three clues in order? I. Either or both inputs can produce a high. II. register tracking instruction address. III. Several units exchange labelled information over a common link.",
        "OR gate → Program counter → Data bus",
        "Program counter → OR gate → Data bus",
        "OR gate → Data bus → Program counter",
        "1. OR gate — two-input logic low only for 00. 2. Program counter — register tracking instruction address. 3. Data bus — shared communication path for messages."
      ],
      [
        "5.5",
        "Which sequence identifies all three clues in order? I. The output falls when the second high input joins the first. II. two-input logic low only for 00. III. A branch changes the next instruction location.",
        "XOR gate → OR gate → Program counter",
        "XOR gate → Program counter → OR gate",
        "OR gate → XOR gate → Program counter",
        "1. XOR gate — two-input logic high for unequal inputs. 2. OR gate — two-input logic low only for 00. 3. Program counter — register tracking instruction address."
      ],
      [
        "5.5",
        "Which sequence identifies all three clues in order? I. A low input becomes high and a high input becomes low. II. bistable storage element. III. Each source transmits during its allocated time window.",
        "NOT gate → Flip-flop → Time division multiplexing",
        "Flip-flop → Time division multiplexing → NOT gate",
        "Flip-flop → NOT gate → Time division multiplexing",
        "1. NOT gate — single-input logic inverter. 2. Flip-flop — bistable storage element. 3. Time division multiplexing — sharing a link through repeating slots."
      ],
      [
        "5.6",
        "Which sequence identifies all three clues in order? I. Temporary calculation data disappears without power. II. bistable storage element. III. Both permissions must be present for a high output.",
        "RAM → Flip-flop → AND gate",
        "AND gate → Flip-flop → RAM",
        "Flip-flop → RAM → AND gate",
        "1. RAM — volatile working memory in a typical computer. 2. Flip-flop — bistable storage element. 3. AND gate — two-input logic high only for 11."
      ],
      [
        "5.6",
        "Which sequence identifies all three clues in order? I. Fixed instructions remain available after shutdown. II. volatile working memory in a typical computer. III. A low input becomes high and a high input becomes low.",
        "ROM → RAM → NOT gate",
        "RAM → NOT gate → ROM",
        "ROM → NOT gate → RAM",
        "1. ROM — nonvolatile read-only storage. 2. RAM — volatile working memory in a typical computer. 3. NOT gate — single-input logic inverter."
      ],
      [
        "5.7",
        "Which sequence identifies all three clues in order? I. A branch changes the next instruction location. II. bistable storage element. III. A low input becomes high and a high input becomes low.",
        "Program counter → Flip-flop → NOT gate",
        "Flip-flop → NOT gate → Program counter",
        "Flip-flop → Program counter → NOT gate",
        "1. Program counter — register tracking instruction address. 2. Flip-flop — bistable storage element. 3. NOT gate — single-input logic inverter."
      ],
      [
        "5.7",
        "Which sequence identifies all three clues in order? I. Addition and bit comparisons occur here. II. display modulating light using liquid crystals. III. One bit is retained between clock events.",
        "Arithmetic logic unit → LCD → Flip-flop",
        "Flip-flop → LCD → Arithmetic logic unit",
        "Flip-flop → Arithmetic logic unit → LCD",
        "1. Arithmetic logic unit — processor block for calculations and logic. 2. LCD — display modulating light using liquid crystals. 3. Flip-flop — bistable storage element."
      ],
      [
        "5.8",
        "Which sequence identifies all three clues in order? I. One bit is retained between clock events. II. volatile working memory in a typical computer. III. Each source transmits during its allocated time window.",
        "Flip-flop → RAM → Time division multiplexing",
        "RAM → Flip-flop → Time division multiplexing",
        "Time division multiplexing → Flip-flop → RAM",
        "1. Flip-flop — bistable storage element. 2. RAM — volatile working memory in a typical computer. 3. Time division multiplexing — sharing a link through repeating slots."
      ],
      [
        "5.9",
        "An ideal 96 kbit/s time-division link shares capacity equally among eight channels. Each channel uses 25% of its allocation for overhead. Find payload rate per channel.",
        "9 kbit/s",
        "7.2 kbit/s",
        "10.8 kbit/s",
        "96 ÷ 8 × 0.75 → 9 kbit/s."
      ],
      [
        "5.10",
        "Which sequence identifies all three clues in order? I. A signal travels by internal reflection in a core. II. display modulating light using liquid crystals. III. A branch changes the next instruction location.",
        "Optical fibre → LCD → Program counter",
        "LCD → Program counter → Optical fibre",
        "Optical fibre → Program counter → LCD",
        "1. Optical fibre — light-guiding dielectric transmission medium. 2. LCD — display modulating light using liquid crystals. 3. Program counter — register tracking instruction address."
      ],
      [
        "5.11",
        "Which sequence identifies all three clues in order? I. A backlight shines through controlled pixel cells. II. nonvolatile read-only storage. III. Each source transmits during its allocated time window.",
        "LCD → ROM → Time division multiplexing",
        "LCD → Time division multiplexing → ROM",
        "ROM → LCD → Time division multiplexing",
        "1. LCD — display modulating light using liquid crystals. 2. ROM — nonvolatile read-only storage. 3. Time division multiplexing — sharing a link through repeating slots."
      ],
      [
        "5.11",
        "Which sequence identifies all three clues in order? I. A monitor redraws its picture sixty times each second. II. sharing a link through repeating slots. III. One bit is retained between clock events.",
        "Refresh rate → Time division multiplexing → Flip-flop",
        "Time division multiplexing → Refresh rate → Flip-flop",
        "Refresh rate → Flip-flop → Time division multiplexing",
        "1. Refresh rate — number of display updates per second. 2. Time division multiplexing — sharing a link through repeating slots. 3. Flip-flop — bistable storage element."
      ],
      [
        "5.12",
        "Which sequence identifies all three clues in order? I. A brief discharge causes latent semiconductor damage. II. light-guiding dielectric transmission medium. III. A monitor redraws its picture sixty times each second.",
        "ESD → Optical fibre → Refresh rate",
        "ESD → Refresh rate → Optical fibre",
        "Optical fibre → ESD → Refresh rate",
        "1. ESD — sudden movement of accumulated static charge. 2. Optical fibre — light-guiding dielectric transmission medium. 3. Refresh rate — number of display updates per second."
      ],
      [
        "5.13",
        "Which sequence identifies all three clues in order? I. A unit record links installed software to an applicable release. II. processor block for calculations and logic. III. A backlight shines through controlled pixel cells.",
        "Configuration control → Arithmetic logic unit → LCD",
        "LCD → Configuration control → Arithmetic logic unit",
        "Configuration control → LCD → Arithmetic logic unit",
        "1. Configuration control — managed identification of approved software versions. 2. Arithmetic logic unit — processor block for calculations and logic. 3. LCD — display modulating light using liquid crystals."
      ],
      [
        "5.14",
        "Which sequence identifies all three clues in order? I. A neighbouring electrical system couples noise into a signal. II. sudden movement of accumulated static charge. III. One bit is retained between clock events.",
        "Electromagnetic interference → ESD → Flip-flop",
        "ESD → Electromagnetic interference → Flip-flop",
        "Flip-flop → Electromagnetic interference → ESD",
        "1. Electromagnetic interference — unwanted electromagnetic disturbance. 2. ESD — sudden movement of accumulated static charge. 3. Flip-flop — bistable storage element."
      ],
      [
        "5.15",
        "Which sequence identifies all three clues in order? I. A pilot reads altitude and attitude on the same principal screen. II. bistable storage element. III. A neighbouring electrical system couples noise into a signal.",
        "PFD → Flip-flop → Electromagnetic interference",
        "Flip-flop → Electromagnetic interference → PFD",
        "Electromagnetic interference → PFD → Flip-flop",
        "1. PFD — main flight display for attitude and air data. 2. Flip-flop — bistable storage element. 3. Electromagnetic interference — unwanted electromagnetic disturbance."
      ]
    ]
  ],
  "6": [
    [
      [
        "6.1",
        "Which term best fits this description? Metallic material based on iron.",
        "Ferrous alloy",
        "Specific strength",
        "Matrix",
        "Ferrous alloy — metallic material based on iron. Steel belongs to this family even when alloyed with chromium."
      ],
      [
        "6.1",
        "Which term best fits this description? Resistance to local indentation.",
        "Hardness",
        "Toughness",
        "Ferrous alloy",
        "Hardness — resistance to local indentation. A surface resists a permanent impression."
      ],
      [
        "6.1",
        "Which term best fits this description? Capacity to absorb energy before fracture.",
        "Toughness",
        "Aluminium alloy",
        "Ferrous alloy",
        "Toughness — capacity to absorb energy before fracture. A specimen absorbs considerable impact energy before breaking."
      ],
      [
        "6.1",
        "Which term best fits this description? Ability to deform plastically in tension.",
        "Ductility",
        "Matrix",
        "Hardness",
        "Ductility — ability to deform plastically in tension. A metal can be drawn into thin wire."
      ],
      [
        "6.2",
        "Which term best fits this description? Strength divided by density.",
        "Specific strength",
        "Aluminium alloy",
        "Ductility",
        "Specific strength — strength divided by density. Two alloys are compared for strength relative to mass per volume."
      ],
      [
        "6.2",
        "Which term best fits this description? Light alloy based on the element Al.",
        "Aluminium alloy",
        "Specific strength",
        "Ductility",
        "Aluminium alloy — light alloy based on the element Al. A low-density structural metal has aluminium as its principal constituent."
      ],
      [
        "6.3.1",
        "Which term best fits this description? Continuous phase surrounding reinforcement.",
        "Matrix",
        "Ductility",
        "Fabric covering",
        "Matrix — continuous phase surrounding reinforcement. A polymer binds fibres and transfers shear between them."
      ],
      [
        "6.3.1",
        "Which term best fits this description? Separation of bonded laminate layers.",
        "Delamination",
        "Grain",
        "Fabric covering",
        "Delamination — separation of bonded laminate layers. Adjacent plies lose their bond internally."
      ],
      [
        "6.3.1",
        "Which term best fits this description? Light layer separating load-bearing skins.",
        "Sandwich core",
        "Grain",
        "Delamination",
        "Sandwich core — light layer separating load-bearing skins. Skin spacing increases bending stiffness with little added mass."
      ],
      [
        "6.3.2",
        "Which term best fits this description? Direction of wood fibres.",
        "Grain",
        "Delamination",
        "Sandwich core",
        "Grain — direction of wood fibres. Strength changes when load is turned across the fibres."
      ],
      [
        "6.3.3",
        "Which term best fits this description? Tensioned surface over supporting members.",
        "Fabric covering",
        "Grain",
        "Pitting",
        "Fabric covering — tensioned surface over supporting members. A membrane transfers pressure to underlying ribs."
      ],
      [
        "6.4",
        "Which term best fits this description? Electrochemical attack between connected unlike metals.",
        "Galvanic corrosion",
        "Grain",
        "Pitting",
        "Galvanic corrosion — electrochemical attack between connected unlike metals. Dissimilar metals share an electrolyte and one becomes anodic."
      ],
      [
        "6.4",
        "Which term best fits this description? Highly localised corrosion forming cavities.",
        "Pitting",
        "Fabric covering",
        "Pitch",
        "Pitting — highly localised corrosion forming cavities. Deep small holes appear with little surrounding metal loss."
      ],
      [
        "6.4",
        "Which term best fits this description? Electrode where oxidation occurs.",
        "Anode",
        "Fabric covering",
        "Galvanic corrosion",
        "Anode — electrode where oxidation occurs. Metal atoms lose electrons and enter solution."
      ],
      [
        "6.5.1",
        "Which term best fits this description? Axial spacing of corresponding adjacent thread points.",
        "Pitch",
        "Galvanic corrosion",
        "Stud",
        "Pitch — axial spacing of corresponding adjacent thread points. Five successive crests span four of these intervals."
      ],
      [
        "6.5.1",
        "Which term best fits this description? Axial travel per complete turn.",
        "Lead",
        "Stud",
        "Pitting",
        "Lead — axial travel per complete turn. A double-start screw advances twice the pitch in one revolution."
      ],
      [
        "6.5.2",
        "Which term best fits this description? Typically headless threaded fastener.",
        "Stud",
        "Lead",
        "Pitch",
        "Stud — typically headless threaded fastener. A threaded projection receives a nut at its exposed end."
      ],
      [
        "6.5.3",
        "Which term best fits this description? Retention by mechanical obstruction.",
        "Positive locking",
        "Stud",
        "Union",
        "Positive locking — retention by mechanical obstruction. A physical stop prevents free rotation."
      ],
      [
        "6.5.4",
        "Which term best fits this description? Permanent fastener with a formed closing head.",
        "Rivet",
        "Stud",
        "Positive locking",
        "Rivet — permanent fastener with a formed closing head. Sheet loads transfer through a permanently upset shank."
      ],
      [
        "6.6",
        "Which term best fits this description? Fitting joining fluid line sections.",
        "Union",
        "Positive locking",
        "Stud",
        "Union — fitting joining fluid line sections. Two tube ends meet at a separable sealed joint."
      ],
      [
        "6.7",
        "Which term best fits this description? Change in force per unit deflection.",
        "Spring stiffness",
        "Thrust bearing",
        "Rivet",
        "Spring stiffness — change in force per unit deflection. A straight force versus displacement graph has this slope."
      ],
      [
        "6.8",
        "Which term best fits this description? Bearing intended for axial force.",
        "Thrust bearing",
        "Rivet",
        "Control cable",
        "Thrust bearing — bearing intended for axial force. The supported load acts along the shaft."
      ],
      [
        "6.9",
        "Which term best fits this description? Motion transmission through meshing toothed wheels.",
        "Gear train",
        "Cable shield",
        "Spring stiffness",
        "Gear train — motion transmission through meshing toothed wheels. A larger driven wheel turns more slowly than its smaller driver."
      ],
      [
        "6.10",
        "Which term best fits this description? Flexible tensile transmission element.",
        "Control cable",
        "Cable shield",
        "Gear train",
        "Control cable — flexible tensile transmission element. Pulling force follows a curved route around pulleys."
      ],
      [
        "6.11",
        "Which term best fits this description? Conducting screen around signal conductors.",
        "Cable shield",
        "Thrust bearing",
        "Rivet",
        "Cable shield — conducting screen around signal conductors. An outer braid reduces electromagnetic coupling."
      ]
    ],
    [
      [
        "6.1",
        "Steel belongs to this family even when alloyed with chromium. Which concept does this illustrate?",
        "Ferrous alloy",
        "Toughness",
        "Ductility",
        "Ferrous alloy — metallic material based on iron. Steel belongs to this family even when alloyed with chromium."
      ],
      [
        "6.1",
        "A surface resists a permanent impression. Which concept does this illustrate?",
        "Hardness",
        "Toughness",
        "Ferrous alloy",
        "Hardness — resistance to local indentation. A surface resists a permanent impression."
      ],
      [
        "6.1",
        "A specimen absorbs considerable impact energy before breaking. Which concept does this illustrate?",
        "Toughness",
        "Aluminium alloy",
        "Hardness",
        "Toughness — capacity to absorb energy before fracture. A specimen absorbs considerable impact energy before breaking."
      ],
      [
        "6.1",
        "A metal can be drawn into thin wire. Which concept does this illustrate?",
        "Ductility",
        "Specific strength",
        "Sandwich core",
        "Ductility — ability to deform plastically in tension. A metal can be drawn into thin wire."
      ],
      [
        "6.2",
        "Two alloys are compared for strength relative to mass per volume. Which concept does this illustrate?",
        "Specific strength",
        "Matrix",
        "Sandwich core",
        "Specific strength — strength divided by density. Two alloys are compared for strength relative to mass per volume."
      ],
      [
        "6.2",
        "A low-density structural metal has aluminium as its principal constituent. Which concept does this illustrate?",
        "Aluminium alloy",
        "Matrix",
        "Sandwich core",
        "Aluminium alloy — light alloy based on the element Al. A low-density structural metal has aluminium as its principal constituent."
      ],
      [
        "6.3.1",
        "A polymer binds fibres and transfers shear between them. Which concept does this illustrate?",
        "Matrix",
        "Hardness",
        "Fabric covering",
        "Matrix — continuous phase surrounding reinforcement. A polymer binds fibres and transfers shear between them."
      ],
      [
        "6.3.1",
        "Adjacent plies lose their bond internally. Which concept does this illustrate?",
        "Delamination",
        "Fabric covering",
        "Galvanic corrosion",
        "Delamination — separation of bonded laminate layers. Adjacent plies lose their bond internally."
      ],
      [
        "6.3.1",
        "Skin spacing increases bending stiffness with little added mass. Which concept does this illustrate?",
        "Sandwich core",
        "Fabric covering",
        "Galvanic corrosion",
        "Sandwich core — light layer separating load-bearing skins. Skin spacing increases bending stiffness with little added mass."
      ],
      [
        "6.3.2",
        "Strength changes when load is turned across the fibres. Which concept does this illustrate?",
        "Grain",
        "Pitch",
        "Galvanic corrosion",
        "Grain — direction of wood fibres. Strength changes when load is turned across the fibres."
      ],
      [
        "6.3.3",
        "A membrane transfers pressure to underlying ribs. Which concept does this illustrate?",
        "Fabric covering",
        "Pitting",
        "Pitch",
        "Fabric covering — tensioned surface over supporting members. A membrane transfers pressure to underlying ribs."
      ],
      [
        "6.4",
        "Dissimilar metals share an electrolyte and one becomes anodic. Which concept does this illustrate?",
        "Galvanic corrosion",
        "Lead",
        "Delamination",
        "Galvanic corrosion — electrochemical attack between connected unlike metals. Dissimilar metals share an electrolyte and one becomes anodic."
      ],
      [
        "6.4",
        "Deep small holes appear with little surrounding metal loss. Which concept does this illustrate?",
        "Pitting",
        "Grain",
        "Lead",
        "Pitting — highly localised corrosion forming cavities. Deep small holes appear with little surrounding metal loss."
      ],
      [
        "6.4",
        "Metal atoms lose electrons and enter solution. Which concept does this illustrate?",
        "Anode",
        "Positive locking",
        "Pitch",
        "Anode — electrode where oxidation occurs. Metal atoms lose electrons and enter solution."
      ],
      [
        "6.5.1",
        "Five successive crests span four of these intervals. Which concept does this illustrate?",
        "Pitch",
        "Anode",
        "Positive locking",
        "Pitch — axial spacing of corresponding adjacent thread points. Five successive crests span four of these intervals."
      ],
      [
        "6.5.1",
        "A double-start screw advances twice the pitch in one revolution. Which concept does this illustrate?",
        "Lead",
        "Galvanic corrosion",
        "Pitch",
        "Lead — axial travel per complete turn. A double-start screw advances twice the pitch in one revolution."
      ],
      [
        "6.5.2",
        "A threaded projection receives a nut at its exposed end. Which concept does this illustrate?",
        "Stud",
        "Pitch",
        "Union",
        "Stud — typically headless threaded fastener. A threaded projection receives a nut at its exposed end."
      ],
      [
        "6.5.3",
        "A physical stop prevents free rotation. Which concept does this illustrate?",
        "Positive locking",
        "Rivet",
        "Stud",
        "Positive locking — retention by mechanical obstruction. A physical stop prevents free rotation."
      ],
      [
        "6.5.4",
        "Sheet loads transfer through a permanently upset shank. Which concept does this illustrate?",
        "Rivet",
        "Positive locking",
        "Stud",
        "Rivet — permanent fastener with a formed closing head. Sheet loads transfer through a permanently upset shank."
      ],
      [
        "6.6",
        "Two tube ends meet at a separable sealed joint. Which concept does this illustrate?",
        "Union",
        "Positive locking",
        "Thrust bearing",
        "Union — fitting joining fluid line sections. Two tube ends meet at a separable sealed joint."
      ],
      [
        "6.7",
        "A straight force versus displacement graph has this slope. Which concept does this illustrate?",
        "Spring stiffness",
        "Positive locking",
        "Rivet",
        "Spring stiffness — change in force per unit deflection. A straight force versus displacement graph has this slope."
      ],
      [
        "6.8",
        "The supported load acts along the shaft. Which concept does this illustrate?",
        "Thrust bearing",
        "Cable shield",
        "Union",
        "Thrust bearing — bearing intended for axial force. The supported load acts along the shaft."
      ],
      [
        "6.9",
        "A larger driven wheel turns more slowly than its smaller driver. Which concept does this illustrate?",
        "Gear train",
        "Spring stiffness",
        "Union",
        "Gear train — motion transmission through meshing toothed wheels. A larger driven wheel turns more slowly than its smaller driver."
      ],
      [
        "6.10",
        "Pulling force follows a curved route around pulleys. Which concept does this illustrate?",
        "Control cable",
        "Gear train",
        "Positive locking",
        "Control cable — flexible tensile transmission element. Pulling force follows a curved route around pulleys."
      ],
      [
        "6.11",
        "An outer braid reduces electromagnetic coupling. Which concept does this illustrate?",
        "Cable shield",
        "Spring stiffness",
        "Stud",
        "Cable shield — conducting screen around signal conductors. An outer braid reduces electromagnetic coupling."
      ]
    ],
    [
      [
        "6.1",
        "Which observation best illustrates Ferrous alloy?",
        "Steel belongs to this family even when alloyed with chromium.",
        "A surface resists a permanent impression.",
        "Sheet loads transfer through a permanently upset shank.",
        "Ferrous alloy — metallic material based on iron. Steel belongs to this family even when alloyed with chromium."
      ],
      [
        "6.1",
        "Which observation best illustrates Hardness?",
        "A surface resists a permanent impression.",
        "Strength changes when load is turned across the fibres.",
        "Sheet loads transfer through a permanently upset shank.",
        "Hardness — resistance to local indentation. A surface resists a permanent impression."
      ],
      [
        "6.1",
        "Which observation best illustrates Toughness?",
        "A specimen absorbs considerable impact energy before breaking.",
        "A double-start screw advances twice the pitch in one revolution.",
        "A surface resists a permanent impression.",
        "Toughness — capacity to absorb energy before fracture. A specimen absorbs considerable impact energy before breaking."
      ],
      [
        "6.1",
        "Which observation best illustrates Ductility?",
        "A metal can be drawn into thin wire.",
        "Sheet loads transfer through a permanently upset shank.",
        "A specimen absorbs considerable impact energy before breaking.",
        "Ductility — ability to deform plastically in tension. A metal can be drawn into thin wire."
      ],
      [
        "6.2",
        "Which observation best illustrates Specific strength?",
        "Two alloys are compared for strength relative to mass per volume.",
        "Deep small holes appear with little surrounding metal loss.",
        "An outer braid reduces electromagnetic coupling.",
        "Specific strength — strength divided by density. Two alloys are compared for strength relative to mass per volume."
      ],
      [
        "6.2",
        "Which observation best illustrates Aluminium alloy?",
        "A low-density structural metal has aluminium as its principal constituent.",
        "Pulling force follows a curved route around pulleys.",
        "Adjacent plies lose their bond internally.",
        "Aluminium alloy — light alloy based on the element Al. A low-density structural metal has aluminium as its principal constituent."
      ],
      [
        "6.3.1",
        "Which observation best illustrates Matrix?",
        "A polymer binds fibres and transfers shear between them.",
        "A membrane transfers pressure to underlying ribs.",
        "A straight force versus displacement graph has this slope.",
        "Matrix — continuous phase surrounding reinforcement. A polymer binds fibres and transfers shear between them."
      ],
      [
        "6.3.1",
        "Which observation best illustrates Delamination?",
        "Adjacent plies lose their bond internally.",
        "A metal can be drawn into thin wire.",
        "A double-start screw advances twice the pitch in one revolution.",
        "Delamination — separation of bonded laminate layers. Adjacent plies lose their bond internally."
      ],
      [
        "6.3.1",
        "Which observation best illustrates Sandwich core?",
        "Skin spacing increases bending stiffness with little added mass.",
        "A low-density structural metal has aluminium as its principal constituent.",
        "The supported load acts along the shaft.",
        "Sandwich core — light layer separating load-bearing skins. Skin spacing increases bending stiffness with little added mass."
      ],
      [
        "6.3.2",
        "Which observation best illustrates Grain?",
        "Strength changes when load is turned across the fibres.",
        "Adjacent plies lose their bond internally.",
        "Two alloys are compared for strength relative to mass per volume.",
        "Grain — direction of wood fibres. Strength changes when load is turned across the fibres."
      ],
      [
        "6.3.3",
        "Which observation best illustrates Fabric covering?",
        "A membrane transfers pressure to underlying ribs.",
        "Deep small holes appear with little surrounding metal loss.",
        "A polymer binds fibres and transfers shear between them.",
        "Fabric covering — tensioned surface over supporting members. A membrane transfers pressure to underlying ribs."
      ],
      [
        "6.4",
        "Which observation best illustrates Galvanic corrosion?",
        "Dissimilar metals share an electrolyte and one becomes anodic.",
        "A threaded projection receives a nut at its exposed end.",
        "A larger driven wheel turns more slowly than its smaller driver.",
        "Galvanic corrosion — electrochemical attack between connected unlike metals. Dissimilar metals share an electrolyte and one becomes anodic."
      ],
      [
        "6.4",
        "Which observation best illustrates Pitting?",
        "Deep small holes appear with little surrounding metal loss.",
        "Sheet loads transfer through a permanently upset shank.",
        "A threaded projection receives a nut at its exposed end.",
        "Pitting — highly localised corrosion forming cavities. Deep small holes appear with little surrounding metal loss."
      ],
      [
        "6.4",
        "Which observation best illustrates Anode?",
        "Metal atoms lose electrons and enter solution.",
        "A metal can be drawn into thin wire.",
        "A larger driven wheel turns more slowly than its smaller driver.",
        "Anode — electrode where oxidation occurs. Metal atoms lose electrons and enter solution."
      ],
      [
        "6.5.1",
        "A double-start thread has a pitch of 1.25 mm. What axial movement corresponds to six turns?",
        "15 mm",
        "12 mm",
        "18 mm",
        "Lead = 2 × 1.25. Multiply by six → 15 mm."
      ],
      [
        "6.5.1",
        "Which observation best illustrates Lead?",
        "A double-start screw advances twice the pitch in one revolution.",
        "A straight force versus displacement graph has this slope.",
        "A threaded projection receives a nut at its exposed end.",
        "Lead — axial travel per complete turn. A double-start screw advances twice the pitch in one revolution."
      ],
      [
        "6.5.2",
        "Which observation best illustrates Stud?",
        "A threaded projection receives a nut at its exposed end.",
        "Adjacent plies lose their bond internally.",
        "A larger driven wheel turns more slowly than its smaller driver.",
        "Stud — typically headless threaded fastener. A threaded projection receives a nut at its exposed end."
      ],
      [
        "6.5.3",
        "Which observation best illustrates Positive locking?",
        "A physical stop prevents free rotation.",
        "Metal atoms lose electrons and enter solution.",
        "A specimen absorbs considerable impact energy before breaking.",
        "Positive locking — retention by mechanical obstruction. A physical stop prevents free rotation."
      ],
      [
        "6.5.4",
        "Which observation best illustrates Rivet?",
        "Sheet loads transfer through a permanently upset shank.",
        "Metal atoms lose electrons and enter solution.",
        "Pulling force follows a curved route around pulleys.",
        "Rivet — permanent fastener with a formed closing head. Sheet loads transfer through a permanently upset shank."
      ],
      [
        "6.6",
        "Which observation best illustrates Union?",
        "Two tube ends meet at a separable sealed joint.",
        "A surface resists a permanent impression.",
        "Metal atoms lose electrons and enter solution.",
        "Union — fitting joining fluid line sections. Two tube ends meet at a separable sealed joint."
      ],
      [
        "6.7",
        "Which observation best illustrates Spring stiffness?",
        "A straight force versus displacement graph has this slope.",
        "Adjacent plies lose their bond internally.",
        "Skin spacing increases bending stiffness with little added mass.",
        "Spring stiffness — change in force per unit deflection. A straight force versus displacement graph has this slope."
      ],
      [
        "6.8",
        "Which observation best illustrates Thrust bearing?",
        "The supported load acts along the shaft.",
        "A polymer binds fibres and transfers shear between them.",
        "A threaded projection receives a nut at its exposed end.",
        "Thrust bearing — bearing intended for axial force. The supported load acts along the shaft."
      ],
      [
        "6.9",
        "Which observation best illustrates Gear train?",
        "A larger driven wheel turns more slowly than its smaller driver.",
        "A polymer binds fibres and transfers shear between them.",
        "A membrane transfers pressure to underlying ribs.",
        "Gear train — motion transmission through meshing toothed wheels. A larger driven wheel turns more slowly than its smaller driver."
      ],
      [
        "6.10",
        "Which observation best illustrates Control cable?",
        "Pulling force follows a curved route around pulleys.",
        "A straight force versus displacement graph has this slope.",
        "A physical stop prevents free rotation.",
        "Control cable — flexible tensile transmission element. Pulling force follows a curved route around pulleys."
      ],
      [
        "6.11",
        "A connection has resistance 0.04 Ω. Current rises from 2 to 5 A. Find the increase in heating power.",
        "0.84 W",
        "0.672 W",
        "1.008 W",
        "(5² − 2²) × 0.04 → 0.84 W."
      ]
    ],
    [
      [
        "6.1",
        "Check the entries for Sandwich core, Ferrous alloy, Matrix. Which pairing needs correction?",
        "Ferrous alloy — light alloy based on the element Al",
        "Matrix — continuous phase surrounding reinforcement",
        "Sandwich core — light layer separating load-bearing skins",
        "The mismatched description belongs to Aluminium alloy. Ferrous alloy — metallic material based on iron. Steel belongs to this family even when alloyed with chromium."
      ],
      [
        "6.1",
        "Match these observations in order. (1) A surface resists a permanent impression. (2) Adjacent plies lose their bond internally.",
        "Hardness → Delamination",
        "Delamination → Hardness",
        "Ferrous alloy → Delamination",
        "Hardness — resistance to local indentation. A surface resists a permanent impression. Delamination — separation of bonded laminate layers."
      ],
      [
        "6.1",
        "Check the entries for Aluminium alloy, Toughness, Specific strength. Which pairing needs correction?",
        "Toughness — resistance to local indentation",
        "Specific strength — strength divided by density",
        "Aluminium alloy — light alloy based on the element Al",
        "The mismatched description belongs to Hardness. Toughness — capacity to absorb energy before fracture. A specimen absorbs considerable impact energy before breaking."
      ],
      [
        "6.1",
        "Match these observations in order. (1) A metal can be drawn into thin wire. (2) A specimen absorbs considerable impact energy before breaking.",
        "Ductility → Toughness",
        "Toughness → Ductility",
        "Aluminium alloy → Toughness",
        "Ductility — ability to deform plastically in tension. A metal can be drawn into thin wire. Toughness — capacity to absorb energy before fracture."
      ],
      [
        "6.2",
        "Check the entries for Sandwich core, Specific strength, Ductility. Which pairing needs correction?",
        "Specific strength — axial travel per complete turn",
        "Ductility — ability to deform plastically in tension",
        "Sandwich core — light layer separating load-bearing skins",
        "The mismatched description belongs to Lead. Specific strength — strength divided by density. Two alloys are compared for strength relative to mass per volume."
      ],
      [
        "6.2",
        "Match these observations in order. (1) A low-density structural metal has aluminium as its principal constituent. (2) Adjacent plies lose their bond internally.",
        "Aluminium alloy → Delamination",
        "Delamination → Aluminium alloy",
        "Toughness → Delamination",
        "Aluminium alloy — light alloy based on the element Al. A low-density structural metal has aluminium as its principal constituent. Delamination — separation of bonded laminate layers."
      ],
      [
        "6.3.1",
        "Check the entries for Toughness, Aluminium alloy, Matrix. Which pairing needs correction?",
        "Matrix — permanent fastener with a formed closing head",
        "Aluminium alloy — light alloy based on the element Al",
        "Toughness — capacity to absorb energy before fracture",
        "The mismatched description belongs to Rivet. Matrix — continuous phase surrounding reinforcement. A polymer binds fibres and transfers shear between them."
      ],
      [
        "6.3.1",
        "Match these observations in order. (1) Adjacent plies lose their bond internally. (2) Dissimilar metals share an electrolyte and one becomes anodic.",
        "Delamination → Galvanic corrosion",
        "Galvanic corrosion → Delamination",
        "Aluminium alloy → Galvanic corrosion",
        "Delamination — separation of bonded laminate layers. Adjacent plies lose their bond internally. Galvanic corrosion — electrochemical attack between connected unlike metals."
      ],
      [
        "6.3.1",
        "Check the entries for Delamination, Specific strength, Sandwich core. Which pairing needs correction?",
        "Sandwich core — metallic material based on iron",
        "Delamination — separation of bonded laminate layers",
        "Specific strength — strength divided by density",
        "The mismatched description belongs to Ferrous alloy. Sandwich core — light layer separating load-bearing skins. Skin spacing increases bending stiffness with little added mass."
      ],
      [
        "6.3.2",
        "Match these observations in order. (1) Strength changes when load is turned across the fibres. (2) Five successive crests span four of these intervals.",
        "Grain → Pitch",
        "Pitch → Grain",
        "Matrix → Pitch",
        "Grain — direction of wood fibres. Strength changes when load is turned across the fibres. Pitch — axial spacing of corresponding adjacent thread points."
      ],
      [
        "6.3.3",
        "Check the entries for Pitch, Anode, Fabric covering. Which pairing needs correction?",
        "Fabric covering — typically headless threaded fastener",
        "Anode — electrode where oxidation occurs",
        "Pitch — axial spacing of corresponding adjacent thread points",
        "The mismatched description belongs to Stud. Fabric covering — tensioned surface over supporting members. A membrane transfers pressure to underlying ribs."
      ],
      [
        "6.4",
        "Match these observations in order. (1) Dissimilar metals share an electrolyte and one becomes anodic. (2) A membrane transfers pressure to underlying ribs.",
        "Galvanic corrosion → Fabric covering",
        "Fabric covering → Galvanic corrosion",
        "Anode → Fabric covering",
        "Galvanic corrosion — electrochemical attack between connected unlike metals. Dissimilar metals share an electrolyte and one becomes anodic. Fabric covering — tensioned surface over supporting members."
      ],
      [
        "6.4",
        "Check the entries for Lead, Sandwich core, Pitting. Which pairing needs correction?",
        "Pitting — resistance to local indentation",
        "Sandwich core — light layer separating load-bearing skins",
        "Lead — axial travel per complete turn",
        "The mismatched description belongs to Hardness. Pitting — highly localised corrosion forming cavities. Deep small holes appear with little surrounding metal loss."
      ],
      [
        "6.4",
        "Match these observations in order. (1) Metal atoms lose electrons and enter solution. (2) Sheet loads transfer through a permanently upset shank.",
        "Anode → Rivet",
        "Rivet → Anode",
        "Fabric covering → Rivet",
        "Anode — electrode where oxidation occurs. Metal atoms lose electrons and enter solution. Rivet — permanent fastener with a formed closing head."
      ],
      [
        "6.5.1",
        "Check the entries for Pitch, Rivet, Anode. Which pairing needs correction?",
        "Pitch — separation of bonded laminate layers",
        "Anode — electrode where oxidation occurs",
        "Rivet — permanent fastener with a formed closing head",
        "The mismatched description belongs to Delamination. Pitch — axial spacing of corresponding adjacent thread points. Five successive crests span four of these intervals."
      ],
      [
        "6.5.1",
        "Match these observations in order. (1) A double-start screw advances twice the pitch in one revolution. (2) Metal atoms lose electrons and enter solution.",
        "Lead → Anode",
        "Anode → Lead",
        "Spring stiffness → Anode",
        "Lead — axial travel per complete turn. A double-start screw advances twice the pitch in one revolution. Anode — electrode where oxidation occurs."
      ],
      [
        "6.5.2",
        "Check the entries for Lead, Stud, Spring stiffness. Which pairing needs correction?",
        "Stud — retention by mechanical obstruction",
        "Lead — axial travel per complete turn",
        "Spring stiffness — change in force per unit deflection",
        "The mismatched description belongs to Positive locking. Stud — typically headless threaded fastener. A threaded projection receives a nut at its exposed end."
      ],
      [
        "6.5.3",
        "Match these observations in order. (1) A physical stop prevents free rotation. (2) Two tube ends meet at a separable sealed joint.",
        "Positive locking → Union",
        "Union → Positive locking",
        "Stud → Union",
        "Positive locking — retention by mechanical obstruction. A physical stop prevents free rotation. Union — fitting joining fluid line sections."
      ],
      [
        "6.5.4",
        "Check the entries for Rivet, Spring stiffness, Control cable. Which pairing needs correction?",
        "Rivet — light layer separating load-bearing skins",
        "Control cable — flexible tensile transmission element",
        "Spring stiffness — change in force per unit deflection",
        "The mismatched description belongs to Sandwich core. Rivet — permanent fastener with a formed closing head. Sheet loads transfer through a permanently upset shank."
      ],
      [
        "6.6",
        "Match these observations in order. (1) Two tube ends meet at a separable sealed joint. (2) Pulling force follows a curved route around pulleys.",
        "Union → Control cable",
        "Control cable → Union",
        "Lead → Control cable",
        "Union — fitting joining fluid line sections. Two tube ends meet at a separable sealed joint. Control cable — flexible tensile transmission element."
      ],
      [
        "6.7",
        "A linear spring deflects 4 mm under 60 N from unloaded length. What load produces 7 mm total deflection?",
        "105 N",
        "84 N",
        "126 N",
        "Stiffness = 60/4 = 15 N/mm. Multiply by 7 → 105 N."
      ],
      [
        "6.8",
        "Match these observations in order. (1) The supported load acts along the shaft. (2) A larger driven wheel turns more slowly than its smaller driver.",
        "Thrust bearing → Gear train",
        "Gear train → Thrust bearing",
        "Control cable → Gear train",
        "Thrust bearing — bearing intended for axial force. The supported load acts along the shaft. Gear train — motion transmission through meshing toothed wheels."
      ],
      [
        "6.9",
        "Check the entries for Gear train, Cable shield, Positive locking. Which pairing needs correction?",
        "Gear train — resistance to local indentation",
        "Cable shield — conducting screen around signal conductors",
        "Positive locking — retention by mechanical obstruction",
        "The mismatched description belongs to Hardness. Gear train — motion transmission through meshing toothed wheels. A larger driven wheel turns more slowly than its smaller driver."
      ],
      [
        "6.10",
        "Match these observations in order. (1) Pulling force follows a curved route around pulleys. (2) A threaded projection receives a nut at its exposed end.",
        "Control cable → Stud",
        "Stud → Control cable",
        "Gear train → Stud",
        "Control cable — flexible tensile transmission element. Pulling force follows a curved route around pulleys. Stud — typically headless threaded fastener."
      ],
      [
        "6.11",
        "Check the entries for Control cable, Stud, Cable shield. Which pairing needs correction?",
        "Cable shield — permanent fastener with a formed closing head",
        "Control cable — flexible tensile transmission element",
        "Stud — typically headless threaded fastener",
        "The mismatched description belongs to Rivet. Cable shield — conducting screen around signal conductors. An outer braid reduces electromagnetic coupling."
      ]
    ],
    [
      [
        "6.1",
        "Which sequence identifies all three clues in order? I. Steel belongs to this family even when alloyed with chromium. II. light alloy based on the element Al. III. Dissimilar metals share an electrolyte and one becomes anodic.",
        "Ferrous alloy → Aluminium alloy → Galvanic corrosion",
        "Galvanic corrosion → Aluminium alloy → Ferrous alloy",
        "Aluminium alloy → Galvanic corrosion → Ferrous alloy",
        "1. Ferrous alloy — metallic material based on iron. 2. Aluminium alloy — light alloy based on the element Al. 3. Galvanic corrosion — electrochemical attack between connected unlike metals."
      ],
      [
        "6.1",
        "Which sequence identifies all three clues in order? I. A surface resists a permanent impression. II. light layer separating load-bearing skins. III. A low-density structural metal has aluminium as its principal constituent.",
        "Hardness → Sandwich core → Aluminium alloy",
        "Aluminium alloy → Sandwich core → Hardness",
        "Aluminium alloy → Hardness → Sandwich core",
        "1. Hardness — resistance to local indentation. 2. Sandwich core — light layer separating load-bearing skins. 3. Aluminium alloy — light alloy based on the element Al."
      ],
      [
        "6.1",
        "Which sequence identifies all three clues in order? I. A specimen absorbs considerable impact energy before breaking. II. direction of wood fibres. III. Steel belongs to this family even when alloyed with chromium.",
        "Toughness → Grain → Ferrous alloy",
        "Toughness → Ferrous alloy → Grain",
        "Ferrous alloy → Toughness → Grain",
        "1. Toughness — capacity to absorb energy before fracture. 2. Grain — direction of wood fibres. 3. Ferrous alloy — metallic material based on iron."
      ],
      [
        "6.1",
        "Which sequence identifies all three clues in order? I. A metal can be drawn into thin wire. II. metallic material based on iron. III. Two alloys are compared for strength relative to mass per volume.",
        "Ductility → Ferrous alloy → Specific strength",
        "Ferrous alloy → Specific strength → Ductility",
        "Ductility → Specific strength → Ferrous alloy",
        "1. Ductility — ability to deform plastically in tension. 2. Ferrous alloy — metallic material based on iron. 3. Specific strength — strength divided by density."
      ],
      [
        "6.2",
        "Which sequence identifies all three clues in order? I. Two alloys are compared for strength relative to mass per volume. II. ability to deform plastically in tension. III. A membrane transfers pressure to underlying ribs.",
        "Specific strength → Ductility → Fabric covering",
        "Fabric covering → Ductility → Specific strength",
        "Ductility → Fabric covering → Specific strength",
        "1. Specific strength — strength divided by density. 2. Ductility — ability to deform plastically in tension. 3. Fabric covering — tensioned surface over supporting members."
      ],
      [
        "6.2",
        "Which sequence identifies all three clues in order? I. A low-density structural metal has aluminium as its principal constituent. II. continuous phase surrounding reinforcement. III. Deep small holes appear with little surrounding metal loss.",
        "Aluminium alloy → Matrix → Pitting",
        "Aluminium alloy → Pitting → Matrix",
        "Matrix → Aluminium alloy → Pitting",
        "1. Aluminium alloy — light alloy based on the element Al. 2. Matrix — continuous phase surrounding reinforcement. 3. Pitting — highly localised corrosion forming cavities."
      ],
      [
        "6.3.1",
        "Which sequence identifies all three clues in order? I. A polymer binds fibres and transfers shear between them. II. light layer separating load-bearing skins. III. A membrane transfers pressure to underlying ribs.",
        "Matrix → Sandwich core → Fabric covering",
        "Fabric covering → Matrix → Sandwich core",
        "Matrix → Fabric covering → Sandwich core",
        "1. Matrix — continuous phase surrounding reinforcement. 2. Sandwich core — light layer separating load-bearing skins. 3. Fabric covering — tensioned surface over supporting members."
      ],
      [
        "6.3.1",
        "Which sequence identifies all three clues in order? I. Adjacent plies lose their bond internally. II. electrode where oxidation occurs. III. Dissimilar metals share an electrolyte and one becomes anodic.",
        "Delamination → Anode → Galvanic corrosion",
        "Galvanic corrosion → Anode → Delamination",
        "Anode → Delamination → Galvanic corrosion",
        "1. Delamination — separation of bonded laminate layers. 2. Anode — electrode where oxidation occurs. 3. Galvanic corrosion — electrochemical attack between connected unlike metals."
      ],
      [
        "6.3.1",
        "Which sequence identifies all three clues in order? I. Skin spacing increases bending stiffness with little added mass. II. direction of wood fibres. III. Two alloys are compared for strength relative to mass per volume.",
        "Sandwich core → Grain → Specific strength",
        "Grain → Sandwich core → Specific strength",
        "Specific strength → Sandwich core → Grain",
        "1. Sandwich core — light layer separating load-bearing skins. 2. Grain — direction of wood fibres. 3. Specific strength — strength divided by density."
      ],
      [
        "6.3.2",
        "Which sequence identifies all three clues in order? I. Strength changes when load is turned across the fibres. II. electrode where oxidation occurs. III. Skin spacing increases bending stiffness with little added mass.",
        "Grain → Anode → Sandwich core",
        "Sandwich core → Anode → Grain",
        "Anode → Sandwich core → Grain",
        "1. Grain — direction of wood fibres. 2. Anode — electrode where oxidation occurs. 3. Sandwich core — light layer separating load-bearing skins."
      ],
      [
        "6.3.3",
        "Which sequence identifies all three clues in order? I. A membrane transfers pressure to underlying ribs. II. typically headless threaded fastener. III. Strength changes when load is turned across the fibres.",
        "Fabric covering → Stud → Grain",
        "Stud → Fabric covering → Grain",
        "Stud → Grain → Fabric covering",
        "1. Fabric covering — tensioned surface over supporting members. 2. Stud — typically headless threaded fastener. 3. Grain — direction of wood fibres."
      ],
      [
        "6.4",
        "Which sequence identifies all three clues in order? I. Dissimilar metals share an electrolyte and one becomes anodic. II. typically headless threaded fastener. III. Two alloys are compared for strength relative to mass per volume.",
        "Galvanic corrosion → Stud → Specific strength",
        "Stud → Specific strength → Galvanic corrosion",
        "Stud → Galvanic corrosion → Specific strength",
        "1. Galvanic corrosion — electrochemical attack between connected unlike metals. 2. Stud — typically headless threaded fastener. 3. Specific strength — strength divided by density."
      ],
      [
        "6.4",
        "Which sequence identifies all three clues in order? I. Deep small holes appear with little surrounding metal loss. II. axial travel per complete turn. III. Skin spacing increases bending stiffness with little added mass.",
        "Pitting → Lead → Sandwich core",
        "Lead → Sandwich core → Pitting",
        "Lead → Pitting → Sandwich core",
        "1. Pitting — highly localised corrosion forming cavities. 2. Lead — axial travel per complete turn. 3. Sandwich core — light layer separating load-bearing skins."
      ],
      [
        "6.4",
        "Which sequence identifies all three clues in order? I. Metal atoms lose electrons and enter solution. II. light layer separating load-bearing skins. III. Two tube ends meet at a separable sealed joint.",
        "Anode → Sandwich core → Union",
        "Union → Sandwich core → Anode",
        "Sandwich core → Anode → Union",
        "1. Anode — electrode where oxidation occurs. 2. Sandwich core — light layer separating load-bearing skins. 3. Union — fitting joining fluid line sections."
      ],
      [
        "6.5.1",
        "Which sequence identifies all three clues in order? I. Five successive crests span four of these intervals. II. permanent fastener with a formed closing head. III. A membrane transfers pressure to underlying ribs.",
        "Pitch → Rivet → Fabric covering",
        "Pitch → Fabric covering → Rivet",
        "Fabric covering → Pitch → Rivet",
        "1. Pitch — axial spacing of corresponding adjacent thread points. 2. Rivet — permanent fastener with a formed closing head. 3. Fabric covering — tensioned surface over supporting members."
      ],
      [
        "6.5.1",
        "Which sequence identifies all three clues in order? I. A double-start screw advances twice the pitch in one revolution. II. electrochemical attack between connected unlike metals. III. The supported load acts along the shaft.",
        "Lead → Galvanic corrosion → Thrust bearing",
        "Thrust bearing → Galvanic corrosion → Lead",
        "Galvanic corrosion → Lead → Thrust bearing",
        "1. Lead — axial travel per complete turn. 2. Galvanic corrosion — electrochemical attack between connected unlike metals. 3. Thrust bearing — bearing intended for axial force."
      ],
      [
        "6.5.2",
        "Which sequence identifies all three clues in order? I. A threaded projection receives a nut at its exposed end. II. electrode where oxidation occurs. III. Two tube ends meet at a separable sealed joint.",
        "Stud → Anode → Union",
        "Union → Anode → Stud",
        "Union → Stud → Anode",
        "1. Stud — typically headless threaded fastener. 2. Anode — electrode where oxidation occurs. 3. Union — fitting joining fluid line sections."
      ],
      [
        "6.5.3",
        "Which sequence identifies all three clues in order? I. A physical stop prevents free rotation. II. change in force per unit deflection. III. Dissimilar metals share an electrolyte and one becomes anodic.",
        "Positive locking → Spring stiffness → Galvanic corrosion",
        "Galvanic corrosion → Spring stiffness → Positive locking",
        "Galvanic corrosion → Positive locking → Spring stiffness",
        "1. Positive locking — retention by mechanical obstruction. 2. Spring stiffness — change in force per unit deflection. 3. Galvanic corrosion — electrochemical attack between connected unlike metals."
      ],
      [
        "6.5.4",
        "Which sequence identifies all three clues in order? I. Sheet loads transfer through a permanently upset shank. II. retention by mechanical obstruction. III. Pulling force follows a curved route around pulleys.",
        "Rivet → Positive locking → Control cable",
        "Rivet → Control cable → Positive locking",
        "Positive locking → Rivet → Control cable",
        "1. Rivet — permanent fastener with a formed closing head. 2. Positive locking — retention by mechanical obstruction. 3. Control cable — flexible tensile transmission element."
      ],
      [
        "6.6",
        "Which sequence identifies all three clues in order? I. Two tube ends meet at a separable sealed joint. II. flexible tensile transmission element. III. Metal atoms lose electrons and enter solution.",
        "Union → Control cable → Anode",
        "Anode → Union → Control cable",
        "Control cable → Union → Anode",
        "1. Union — fitting joining fluid line sections. 2. Control cable — flexible tensile transmission element. 3. Anode — electrode where oxidation occurs."
      ],
      [
        "6.7",
        "Which sequence identifies all three clues in order? I. A straight force versus displacement graph has this slope. II. permanent fastener with a formed closing head. III. A threaded projection receives a nut at its exposed end.",
        "Spring stiffness → Rivet → Stud",
        "Rivet → Spring stiffness → Stud",
        "Spring stiffness → Stud → Rivet",
        "1. Spring stiffness — change in force per unit deflection. 2. Rivet — permanent fastener with a formed closing head. 3. Stud — typically headless threaded fastener."
      ],
      [
        "6.8",
        "Which sequence identifies all three clues in order? I. The supported load acts along the shaft. II. axial spacing of corresponding adjacent thread points. III. A double-start screw advances twice the pitch in one revolution.",
        "Thrust bearing → Pitch → Lead",
        "Lead → Thrust bearing → Pitch",
        "Pitch → Thrust bearing → Lead",
        "1. Thrust bearing — bearing intended for axial force. 2. Pitch — axial spacing of corresponding adjacent thread points. 3. Lead — axial travel per complete turn."
      ],
      [
        "6.9",
        "A 15-tooth gear at 1,200 rpm drives a 45-tooth gear. Its shaft drives a second stage with a 2 to 1 reduction. Find final rpm.",
        "200 rpm",
        "160 rpm",
        "240 rpm",
        "1,200 × 15/45 ÷ 2 → 200 rpm."
      ],
      [
        "6.10",
        "Which sequence identifies all three clues in order? I. Pulling force follows a curved route around pulleys. II. motion transmission through meshing toothed wheels. III. Sheet loads transfer through a permanently upset shank.",
        "Control cable → Gear train → Rivet",
        "Control cable → Rivet → Gear train",
        "Rivet → Control cable → Gear train",
        "1. Control cable — flexible tensile transmission element. 2. Gear train — motion transmission through meshing toothed wheels. 3. Rivet — permanent fastener with a formed closing head."
      ],
      [
        "6.11",
        "Which sequence identifies all three clues in order? I. An outer braid reduces electromagnetic coupling. II. axial travel per complete turn. III. Deep small holes appear with little surrounding metal loss.",
        "Cable shield → Lead → Pitting",
        "Pitting → Lead → Cable shield",
        "Lead → Pitting → Cable shield",
        "1. Cable shield — conducting screen around signal conductors. 2. Lead — axial travel per complete turn. 3. Pitting — highly localised corrosion forming cavities."
      ]
    ]
  ],
  "7": [
    [
      [
        "7.1",
        "Which term best fits this description? Potential source of harm.",
        "Hazard",
        "Tool accountability",
        "Precision",
        "Hazard — potential source of harm. A loose object presents a possible trip source."
      ],
      [
        "7.1",
        "Which term best fits this description? Combination of likelihood and consequence.",
        "Risk",
        "Resolution",
        "Hazard",
        "Risk — combination of likelihood and consequence. An assessment weighs probability against severity."
      ],
      [
        "7.2",
        "Which term best fits this description? Tracking of issued and returned tools.",
        "Tool accountability",
        "Risk",
        "Calibration",
        "Tool accountability — tracking of issued and returned tools. A visible empty tool position prompts a reconciliation check."
      ],
      [
        "7.3",
        "Which term best fits this description? Smallest distinguishable indication change.",
        "Resolution",
        "Accuracy",
        "Risk",
        "Resolution — smallest distinguishable indication change. A digital readout changes in increments of 0.01 mm."
      ],
      [
        "7.3",
        "Which term best fits this description? Closeness to a reference value.",
        "Accuracy",
        "Precision",
        "Calibration",
        "Accuracy — closeness to a reference value. A measured dimension agrees closely with the known standard."
      ],
      [
        "7.3",
        "Which term best fits this description? Agreement among repeated readings.",
        "Precision",
        "Clearance fit",
        "Calibration",
        "Precision — agreement among repeated readings. Five readings cluster tightly despite a common bias."
      ],
      [
        "7.3",
        "Which term best fits this description? Comparison with a measurement standard.",
        "Calibration",
        "Installation drawing",
        "Schematic",
        "Calibration — comparison with a measurement standard. Known dimensions are compared with the instrument response."
      ],
      [
        "7.5",
        "Which term best fits this description? Drawing emphasising functional connections.",
        "Schematic",
        "Installation drawing",
        "Interference fit",
        "Schematic — drawing emphasising functional connections. Electrical relationships appear without true physical locations."
      ],
      [
        "7.5",
        "Which term best fits this description? Drawing showing physical placement.",
        "Installation drawing",
        "Accuracy",
        "EWIS",
        "Installation drawing — drawing showing physical placement. A view locates components relative to brackets and structure."
      ],
      [
        "7.6",
        "Which term best fits this description? Fit retaining space between mating surfaces.",
        "Clearance fit",
        "EWIS",
        "Schematic",
        "Clearance fit — fit retaining space between mating surfaces. The minimum bore exceeds the maximum shaft diameter."
      ],
      [
        "7.6",
        "Which term best fits this description? Fit with dimensional overlap before assembly.",
        "Interference fit",
        "Schematic",
        "Installation drawing",
        "Interference fit — fit with dimensional overlap before assembly. The smallest shaft exceeds the largest bore."
      ],
      [
        "7.7",
        "Which term best fits this description? Aircraft electrical wiring interconnection system.",
        "EWIS",
        "Interference fit",
        "Edge distance",
        "EWIS — aircraft electrical wiring interconnection system. Wire bundles and associated supports form part of this system."
      ],
      [
        "7.8",
        "Which term best fits this description? Centre distance along a rivet row.",
        "Rivet pitch",
        "Interference fit",
        "Edge distance",
        "Rivet pitch — centre distance along a rivet row. An interval is measured between adjacent hole centres."
      ],
      [
        "7.8",
        "Which term best fits this description? Hole-centre to nearest sheet edge distance.",
        "Edge distance",
        "Interference fit",
        "Bearing cage",
        "Edge distance — hole-centre to nearest sheet edge distance. The margin is referenced to the centre of the outer hole."
      ],
      [
        "7.9",
        "Which term best fits this description? Fluid line accommodating relative movement.",
        "Flexible hose",
        "Bearing cage",
        "Spring deflection",
        "Flexible hose — fluid line accommodating relative movement. Two connected components move slightly relative to each other."
      ],
      [
        "7.10",
        "Which term best fits this description? Change from unloaded length.",
        "Spring deflection",
        "Rivet pitch",
        "Backlash",
        "Spring deflection — change from unloaded length. A spring shortens by 4 mm under an applied force."
      ],
      [
        "7.11",
        "Which term best fits this description? Separator for rolling elements.",
        "Bearing cage",
        "Spring deflection",
        "Edge distance",
        "Bearing cage — separator for rolling elements. Adjacent balls are kept spaced around the races."
      ],
      [
        "7.12",
        "Which term best fits this description? Lost motion due to clearance at tooth flanks.",
        "Backlash",
        "Bearing cage",
        "Additive manufacturing",
        "Backlash — lost motion due to clearance at tooth flanks. Input reverses briefly before output begins to turn."
      ],
      [
        "7.13",
        "Which term best fits this description? Grooved wheel redirecting cable tension.",
        "Pulley",
        "Bearing cage",
        "Neutral layer",
        "Pulley — grooved wheel redirecting cable tension. A flexible run turns around a guide wheel."
      ],
      [
        "7.14.1",
        "Which term best fits this description? Region of negligible longitudinal strain during bending.",
        "Neutral layer",
        "Disbond",
        "Additive manufacturing",
        "Neutral layer — region of negligible longitudinal strain during bending. Outer material stretches and inner material compresses around it."
      ],
      [
        "7.14.2",
        "Which term best fits this description? Loss of adhesion at a bonded interface.",
        "Disbond",
        "Backlash",
        "Traceability",
        "Disbond — loss of adhesion at a bonded interface. A sandwich face separates from its core."
      ],
      [
        "7.14.3",
        "Which term best fits this description? Building geometry by depositing successive layers.",
        "Additive manufacturing",
        "Handover",
        "Neutral layer",
        "Additive manufacturing — building geometry by depositing successive layers. A digital model is sliced into thin build sections."
      ],
      [
        "7.16",
        "Which term best fits this description? Reference for signed balance arms.",
        "Datum",
        "Handover",
        "Pulley",
        "Datum — reference for signed balance arms. Longitudinal distances are measured from a defined zero plane."
      ],
      [
        "7.18",
        "Which term best fits this description? Link between item identity and recorded history.",
        "Traceability",
        "Pulley",
        "Handover",
        "Traceability — link between item identity and recorded history. A serial number connects a component to its records."
      ],
      [
        "7.21",
        "Which term best fits this description? Transfer of task status between teams.",
        "Handover",
        "Datum",
        "Additive manufacturing",
        "Handover — transfer of task status between teams. Incoming staff learn what is complete and what remains open."
      ]
    ],
    [
      [
        "7.1",
        "A loose object presents a possible trip source. Which concept does this illustrate?",
        "Hazard",
        "Precision",
        "Schematic",
        "Hazard — potential source of harm. A loose object presents a possible trip source."
      ],
      [
        "7.1",
        "An assessment weighs probability against severity. Which concept does this illustrate?",
        "Risk",
        "Schematic",
        "Hazard",
        "Risk — combination of likelihood and consequence. An assessment weighs probability against severity."
      ],
      [
        "7.2",
        "A visible empty tool position prompts a reconciliation check. Which concept does this illustrate?",
        "Tool accountability",
        "Accuracy",
        "Precision",
        "Tool accountability — tracking of issued and returned tools. A visible empty tool position prompts a reconciliation check."
      ],
      [
        "7.3",
        "A digital readout changes in increments of 0.01 mm. Which concept does this illustrate?",
        "Resolution",
        "Schematic",
        "Tool accountability",
        "Resolution — smallest distinguishable indication change. A digital readout changes in increments of 0.01 mm."
      ],
      [
        "7.3",
        "A measured dimension agrees closely with the known standard. Which concept does this illustrate?",
        "Accuracy",
        "Resolution",
        "Hazard",
        "Accuracy — closeness to a reference value. A measured dimension agrees closely with the known standard."
      ],
      [
        "7.3",
        "Five readings cluster tightly despite a common bias. Which concept does this illustrate?",
        "Precision",
        "Tool accountability",
        "Installation drawing",
        "Precision — agreement among repeated readings. Five readings cluster tightly despite a common bias."
      ],
      [
        "7.3",
        "Known dimensions are compared with the instrument response. Which concept does this illustrate?",
        "Calibration",
        "Schematic",
        "Tool accountability",
        "Calibration — comparison with a measurement standard. Known dimensions are compared with the instrument response."
      ],
      [
        "7.5",
        "Electrical relationships appear without true physical locations. Which concept does this illustrate?",
        "Schematic",
        "Clearance fit",
        "Precision",
        "Schematic — drawing emphasising functional connections. Electrical relationships appear without true physical locations."
      ],
      [
        "7.5",
        "A view locates components relative to brackets and structure. Which concept does this illustrate?",
        "Installation drawing",
        "EWIS",
        "Clearance fit",
        "Installation drawing — drawing showing physical placement. A view locates components relative to brackets and structure."
      ],
      [
        "7.6",
        "The minimum bore exceeds the maximum shaft diameter. Which concept does this illustrate?",
        "Clearance fit",
        "Installation drawing",
        "EWIS",
        "Clearance fit — fit retaining space between mating surfaces. The minimum bore exceeds the maximum shaft diameter."
      ],
      [
        "7.6",
        "The smallest shaft exceeds the largest bore. Which concept does this illustrate?",
        "Interference fit",
        "Rivet pitch",
        "Installation drawing",
        "Interference fit — fit with dimensional overlap before assembly. The smallest shaft exceeds the largest bore."
      ],
      [
        "7.7",
        "Wire bundles and associated supports form part of this system. Which concept does this illustrate?",
        "EWIS",
        "Rivet pitch",
        "Interference fit",
        "EWIS — aircraft electrical wiring interconnection system. Wire bundles and associated supports form part of this system."
      ],
      [
        "7.8",
        "An interval is measured between adjacent hole centres. Which concept does this illustrate?",
        "Rivet pitch",
        "Installation drawing",
        "Flexible hose",
        "Rivet pitch — centre distance along a rivet row. An interval is measured between adjacent hole centres."
      ],
      [
        "7.8",
        "The margin is referenced to the centre of the outer hole. Which concept does this illustrate?",
        "Edge distance",
        "Interference fit",
        "Rivet pitch",
        "Edge distance — hole-centre to nearest sheet edge distance. The margin is referenced to the centre of the outer hole."
      ],
      [
        "7.9",
        "Two connected components move slightly relative to each other. Which concept does this illustrate?",
        "Flexible hose",
        "Interference fit",
        "Backlash",
        "Flexible hose — fluid line accommodating relative movement. Two connected components move slightly relative to each other."
      ],
      [
        "7.10",
        "A spring shortens by 4 mm under an applied force. Which concept does this illustrate?",
        "Spring deflection",
        "Pulley",
        "Rivet pitch",
        "Spring deflection — change from unloaded length. A spring shortens by 4 mm under an applied force."
      ],
      [
        "7.11",
        "Adjacent balls are kept spaced around the races. Which concept does this illustrate?",
        "Bearing cage",
        "Rivet pitch",
        "Backlash",
        "Bearing cage — separator for rolling elements. Adjacent balls are kept spaced around the races."
      ],
      [
        "7.12",
        "Input reverses briefly before output begins to turn. Which concept does this illustrate?",
        "Backlash",
        "Flexible hose",
        "Bearing cage",
        "Backlash — lost motion due to clearance at tooth flanks. Input reverses briefly before output begins to turn."
      ],
      [
        "7.13",
        "A flexible run turns around a guide wheel. Which concept does this illustrate?",
        "Pulley",
        "Traceability",
        "Additive manufacturing",
        "Pulley — grooved wheel redirecting cable tension. A flexible run turns around a guide wheel."
      ],
      [
        "7.14.1",
        "Outer material stretches and inner material compresses around it. Which concept does this illustrate?",
        "Neutral layer",
        "Datum",
        "Backlash",
        "Neutral layer — region of negligible longitudinal strain during bending. Outer material stretches and inner material compresses around it."
      ],
      [
        "7.14.2",
        "A sandwich face separates from its core. Which concept does this illustrate?",
        "Disbond",
        "Bearing cage",
        "Handover",
        "Disbond — loss of adhesion at a bonded interface. A sandwich face separates from its core."
      ],
      [
        "7.14.3",
        "A digital model is sliced into thin build sections. Which concept does this illustrate?",
        "Additive manufacturing",
        "Backlash",
        "Neutral layer",
        "Additive manufacturing — building geometry by depositing successive layers. A digital model is sliced into thin build sections."
      ],
      [
        "7.16",
        "Longitudinal distances are measured from a defined zero plane. Which concept does this illustrate?",
        "Datum",
        "Handover",
        "Additive manufacturing",
        "Datum — reference for signed balance arms. Longitudinal distances are measured from a defined zero plane."
      ],
      [
        "7.18",
        "A serial number connects a component to its records. Which concept does this illustrate?",
        "Traceability",
        "Datum",
        "Bearing cage",
        "Traceability — link between item identity and recorded history. A serial number connects a component to its records."
      ],
      [
        "7.21",
        "Incoming staff learn what is complete and what remains open. Which concept does this illustrate?",
        "Handover",
        "Disbond",
        "Bearing cage",
        "Handover — transfer of task status between teams. Incoming staff learn what is complete and what remains open."
      ]
    ],
    [
      [
        "7.1",
        "Which observation best illustrates Hazard?",
        "A loose object presents a possible trip source.",
        "A spring shortens by 4 mm under an applied force.",
        "A flexible run turns around a guide wheel.",
        "Hazard — potential source of harm. A loose object presents a possible trip source."
      ],
      [
        "7.1",
        "Which observation best illustrates Risk?",
        "An assessment weighs probability against severity.",
        "Outer material stretches and inner material compresses around it.",
        "A digital model is sliced into thin build sections.",
        "Risk — combination of likelihood and consequence. An assessment weighs probability against severity."
      ],
      [
        "7.2",
        "Which observation best illustrates Tool accountability?",
        "A visible empty tool position prompts a reconciliation check.",
        "A digital readout changes in increments of 0.01 mm.",
        "A digital model is sliced into thin build sections.",
        "Tool accountability — tracking of issued and returned tools. A visible empty tool position prompts a reconciliation check."
      ],
      [
        "7.3",
        "Which observation best illustrates Resolution?",
        "A digital readout changes in increments of 0.01 mm.",
        "The smallest shaft exceeds the largest bore.",
        "Outer material stretches and inner material compresses around it.",
        "Resolution — smallest distinguishable indication change. A digital readout changes in increments of 0.01 mm."
      ],
      [
        "7.3",
        "Which observation best illustrates Accuracy?",
        "A measured dimension agrees closely with the known standard.",
        "A flexible run turns around a guide wheel.",
        "The margin is referenced to the centre of the outer hole.",
        "Accuracy — closeness to a reference value. A measured dimension agrees closely with the known standard."
      ],
      [
        "7.3",
        "Which observation best illustrates Precision?",
        "Five readings cluster tightly despite a common bias.",
        "The minimum bore exceeds the maximum shaft diameter.",
        "Adjacent balls are kept spaced around the races.",
        "Precision — agreement among repeated readings. Five readings cluster tightly despite a common bias."
      ],
      [
        "7.3",
        "Which observation best illustrates Calibration?",
        "Known dimensions are compared with the instrument response.",
        "A loose object presents a possible trip source.",
        "Two connected components move slightly relative to each other.",
        "Calibration — comparison with a measurement standard. Known dimensions are compared with the instrument response."
      ],
      [
        "7.5",
        "A part drawn at 1 to 5 is 80 mm on the original drawing. A copy is reduced to 75% size. What is the actual part length?",
        "400 mm",
        "320 mm",
        "480 mm",
        "Use the original drawing length. 80 × 5 → 400 mm."
      ],
      [
        "7.5",
        "Which observation best illustrates Installation drawing?",
        "A view locates components relative to brackets and structure.",
        "Known dimensions are compared with the instrument response.",
        "A sandwich face separates from its core.",
        "Installation drawing — drawing showing physical placement. A view locates components relative to brackets and structure."
      ],
      [
        "7.6",
        "Which observation best illustrates Clearance fit?",
        "The minimum bore exceeds the maximum shaft diameter.",
        "Input reverses briefly before output begins to turn.",
        "Adjacent balls are kept spaced around the races.",
        "Clearance fit — fit retaining space between mating surfaces. The minimum bore exceeds the maximum shaft diameter."
      ],
      [
        "7.6",
        "Which observation best illustrates Interference fit?",
        "The smallest shaft exceeds the largest bore.",
        "Two connected components move slightly relative to each other.",
        "A measured dimension agrees closely with the known standard.",
        "Interference fit — fit with dimensional overlap before assembly. The smallest shaft exceeds the largest bore."
      ],
      [
        "7.7",
        "Which observation best illustrates EWIS?",
        "Wire bundles and associated supports form part of this system.",
        "A loose object presents a possible trip source.",
        "Longitudinal distances are measured from a defined zero plane.",
        "EWIS — aircraft electrical wiring interconnection system. Wire bundles and associated supports form part of this system."
      ],
      [
        "7.8",
        "Which observation best illustrates Rivet pitch?",
        "An interval is measured between adjacent hole centres.",
        "Known dimensions are compared with the instrument response.",
        "A serial number connects a component to its records.",
        "Rivet pitch — centre distance along a rivet row. An interval is measured between adjacent hole centres."
      ],
      [
        "7.8",
        "Which observation best illustrates Edge distance?",
        "The margin is referenced to the centre of the outer hole.",
        "A serial number connects a component to its records.",
        "A digital model is sliced into thin build sections.",
        "Edge distance — hole-centre to nearest sheet edge distance. The margin is referenced to the centre of the outer hole."
      ],
      [
        "7.9",
        "Which observation best illustrates Flexible hose?",
        "Two connected components move slightly relative to each other.",
        "Electrical relationships appear without true physical locations.",
        "Input reverses briefly before output begins to turn.",
        "Flexible hose — fluid line accommodating relative movement. Two connected components move slightly relative to each other."
      ],
      [
        "7.10",
        "Which observation best illustrates Spring deflection?",
        "A spring shortens by 4 mm under an applied force.",
        "A sandwich face separates from its core.",
        "A view locates components relative to brackets and structure.",
        "Spring deflection — change from unloaded length. A spring shortens by 4 mm under an applied force."
      ],
      [
        "7.11",
        "Which observation best illustrates Bearing cage?",
        "Adjacent balls are kept spaced around the races.",
        "Five readings cluster tightly despite a common bias.",
        "Known dimensions are compared with the instrument response.",
        "Bearing cage — separator for rolling elements. Adjacent balls are kept spaced around the races."
      ],
      [
        "7.12",
        "Which observation best illustrates Backlash?",
        "Input reverses briefly before output begins to turn.",
        "Wire bundles and associated supports form part of this system.",
        "Electrical relationships appear without true physical locations.",
        "Backlash — lost motion due to clearance at tooth flanks. Input reverses briefly before output begins to turn."
      ],
      [
        "7.13",
        "Which observation best illustrates Pulley?",
        "A flexible run turns around a guide wheel.",
        "An assessment weighs probability against severity.",
        "A serial number connects a component to its records.",
        "Pulley — grooved wheel redirecting cable tension. A flexible run turns around a guide wheel."
      ],
      [
        "7.14.1",
        "Which observation best illustrates Neutral layer?",
        "Outer material stretches and inner material compresses around it.",
        "The smallest shaft exceeds the largest bore.",
        "Electrical relationships appear without true physical locations.",
        "Neutral layer — region of negligible longitudinal strain during bending. Outer material stretches and inner material compresses around it."
      ],
      [
        "7.14.2",
        "Which observation best illustrates Disbond?",
        "A sandwich face separates from its core.",
        "Wire bundles and associated supports form part of this system.",
        "A flexible run turns around a guide wheel.",
        "Disbond — loss of adhesion at a bonded interface. A sandwich face separates from its core."
      ],
      [
        "7.14.3",
        "Which observation best illustrates Additive manufacturing?",
        "A digital model is sliced into thin build sections.",
        "Two connected components move slightly relative to each other.",
        "A view locates components relative to brackets and structure.",
        "Additive manufacturing — building geometry by depositing successive layers. A digital model is sliced into thin build sections."
      ],
      [
        "7.16",
        "A mass of 20 kg is at arm 2 m and 30 kg at arm 4 m. Find their combined CG arm.",
        "3.2 m",
        "2.56 m",
        "3.84 m",
        "(20 × 2 + 30 × 4) ÷ 50 → 3.2 m."
      ],
      [
        "7.18",
        "Which observation best illustrates Traceability?",
        "A serial number connects a component to its records.",
        "A sandwich face separates from its core.",
        "The minimum bore exceeds the maximum shaft diameter.",
        "Traceability — link between item identity and recorded history. A serial number connects a component to its records."
      ],
      [
        "7.21",
        "Which observation best illustrates Handover?",
        "Incoming staff learn what is complete and what remains open.",
        "A digital model is sliced into thin build sections.",
        "The margin is referenced to the centre of the outer hole.",
        "Handover — transfer of task status between teams. Incoming staff learn what is complete and what remains open."
      ]
    ],
    [
      [
        "7.1",
        "Check the entries for Installation drawing, Precision, Hazard. Which pairing needs correction?",
        "Hazard — aircraft electrical wiring interconnection system",
        "Installation drawing — drawing showing physical placement",
        "Precision — agreement among repeated readings",
        "The mismatched description belongs to EWIS. Hazard — potential source of harm. A loose object presents a possible trip source."
      ],
      [
        "7.1",
        "Match these observations in order. (1) An assessment weighs probability against severity. (2) Five readings cluster tightly despite a common bias.",
        "Risk → Precision",
        "Precision → Risk",
        "Tool accountability → Precision",
        "Risk — combination of likelihood and consequence. An assessment weighs probability against severity. Precision — agreement among repeated readings."
      ],
      [
        "7.2",
        "Check the entries for Installation drawing, Tool accountability, Calibration. Which pairing needs correction?",
        "Tool accountability — fluid line accommodating relative movement",
        "Calibration — comparison with a measurement standard",
        "Installation drawing — drawing showing physical placement",
        "The mismatched description belongs to Flexible hose. Tool accountability — tracking of issued and returned tools. A visible empty tool position prompts a reconciliation check."
      ],
      [
        "7.3",
        "Match these observations in order. (1) A digital readout changes in increments of 0.01 mm. (2) Electrical relationships appear without true physical locations.",
        "Resolution → Schematic",
        "Schematic → Resolution",
        "Risk → Schematic",
        "Resolution — smallest distinguishable indication change. A digital readout changes in increments of 0.01 mm. Schematic — drawing emphasising functional connections."
      ],
      [
        "7.3",
        "Check the entries for Hazard, Accuracy, Resolution. Which pairing needs correction?",
        "Accuracy — fit with dimensional overlap before assembly",
        "Resolution — smallest distinguishable indication change",
        "Hazard — potential source of harm",
        "The mismatched description belongs to Interference fit. Accuracy — closeness to a reference value. A measured dimension agrees closely with the known standard."
      ],
      [
        "7.3",
        "Match these observations in order. (1) Five readings cluster tightly despite a common bias. (2) A measured dimension agrees closely with the known standard.",
        "Precision → Accuracy",
        "Accuracy → Precision",
        "Interference fit → Accuracy",
        "Precision — agreement among repeated readings. Five readings cluster tightly despite a common bias. Accuracy — closeness to a reference value."
      ],
      [
        "7.3",
        "Check the entries for Clearance fit, Precision, Calibration. Which pairing needs correction?",
        "Calibration — change from unloaded length",
        "Precision — agreement among repeated readings",
        "Clearance fit — fit retaining space between mating surfaces",
        "The mismatched description belongs to Spring deflection. Calibration — comparison with a measurement standard. Known dimensions are compared with the instrument response."
      ],
      [
        "7.5",
        "Match these observations in order. (1) Electrical relationships appear without true physical locations. (2) The minimum bore exceeds the maximum shaft diameter.",
        "Schematic → Clearance fit",
        "Clearance fit → Schematic",
        "Accuracy → Clearance fit",
        "Schematic — drawing emphasising functional connections. Electrical relationships appear without true physical locations. Clearance fit — fit retaining space between mating surfaces."
      ],
      [
        "7.5",
        "Check the entries for Calibration, Installation drawing, Resolution. Which pairing needs correction?",
        "Installation drawing — combination of likelihood and consequence",
        "Calibration — comparison with a measurement standard",
        "Resolution — smallest distinguishable indication change",
        "The mismatched description belongs to Risk. Installation drawing — drawing showing physical placement. A view locates components relative to brackets and structure."
      ],
      [
        "7.6",
        "A hole is 20.00 ± 0.03 mm and a shaft is 19.90 ± 0.02 mm. Find minimum diametral clearance.",
        "0.05 mm",
        "0.04 mm",
        "0.06 mm",
        "Smallest hole minus largest shaft = 19.97 − 19.92 → 0.05 mm."
      ],
      [
        "7.6",
        "Check the entries for Interference fit, Clearance fit, EWIS. Which pairing needs correction?",
        "Interference fit — agreement among repeated readings",
        "Clearance fit — fit retaining space between mating surfaces",
        "EWIS — aircraft electrical wiring interconnection system",
        "The mismatched description belongs to Precision. Interference fit — fit with dimensional overlap before assembly. The smallest shaft exceeds the largest bore."
      ],
      [
        "7.7",
        "Match these observations in order. (1) Wire bundles and associated supports form part of this system. (2) A spring shortens by 4 mm under an applied force.",
        "EWIS → Spring deflection",
        "Spring deflection → EWIS",
        "Flexible hose → Spring deflection",
        "EWIS — aircraft electrical wiring interconnection system. Wire bundles and associated supports form part of this system. Spring deflection — change from unloaded length."
      ],
      [
        "7.8",
        "Check the entries for Flexible hose, Rivet pitch, Edge distance. Which pairing needs correction?",
        "Rivet pitch — transfer of task status between teams",
        "Flexible hose — fluid line accommodating relative movement",
        "Edge distance — hole-centre to nearest sheet edge distance",
        "The mismatched description belongs to Handover. Rivet pitch — centre distance along a rivet row. An interval is measured between adjacent hole centres."
      ],
      [
        "7.8",
        "Match these observations in order. (1) The margin is referenced to the centre of the outer hole. (2) The minimum bore exceeds the maximum shaft diameter.",
        "Edge distance → Clearance fit",
        "Clearance fit → Edge distance",
        "EWIS → Clearance fit",
        "Edge distance — hole-centre to nearest sheet edge distance. The margin is referenced to the centre of the outer hole. Clearance fit — fit retaining space between mating surfaces."
      ],
      [
        "7.9",
        "Check the entries for Edge distance, Flexible hose, EWIS. Which pairing needs correction?",
        "Flexible hose — closeness to a reference value",
        "EWIS — aircraft electrical wiring interconnection system",
        "Edge distance — hole-centre to nearest sheet edge distance",
        "The mismatched description belongs to Accuracy. Flexible hose — fluid line accommodating relative movement. Two connected components move slightly relative to each other."
      ],
      [
        "7.10",
        "Match these observations in order. (1) A spring shortens by 4 mm under an applied force. (2) The smallest shaft exceeds the largest bore.",
        "Spring deflection → Interference fit",
        "Interference fit → Spring deflection",
        "Pulley → Interference fit",
        "Spring deflection — change from unloaded length. A spring shortens by 4 mm under an applied force. Interference fit — fit with dimensional overlap before assembly."
      ],
      [
        "7.11",
        "Check the entries for Neutral layer, Bearing cage, Flexible hose. Which pairing needs correction?",
        "Bearing cage — link between item identity and recorded history",
        "Neutral layer — region of negligible longitudinal strain during bending",
        "Flexible hose — fluid line accommodating relative movement",
        "The mismatched description belongs to Traceability. Bearing cage — separator for rolling elements. Adjacent balls are kept spaced around the races."
      ],
      [
        "7.12",
        "Match these observations in order. (1) Input reverses briefly before output begins to turn. (2) Outer material stretches and inner material compresses around it.",
        "Backlash → Neutral layer",
        "Neutral layer → Backlash",
        "Edge distance → Neutral layer",
        "Backlash — lost motion due to clearance at tooth flanks. Input reverses briefly before output begins to turn. Neutral layer — region of negligible longitudinal strain during bending."
      ],
      [
        "7.13",
        "Check the entries for Disbond, Pulley, Bearing cage. Which pairing needs correction?",
        "Pulley — smallest distinguishable indication change",
        "Disbond — loss of adhesion at a bonded interface",
        "Bearing cage — separator for rolling elements",
        "The mismatched description belongs to Resolution. Pulley — grooved wheel redirecting cable tension. A flexible run turns around a guide wheel."
      ],
      [
        "7.14.1",
        "Match these observations in order. (1) Outer material stretches and inner material compresses around it. (2) Longitudinal distances are measured from a defined zero plane.",
        "Neutral layer → Datum",
        "Datum → Neutral layer",
        "Pulley → Datum",
        "Neutral layer — region of negligible longitudinal strain during bending. Outer material stretches and inner material compresses around it. Datum — reference for signed balance arms."
      ],
      [
        "7.14.2",
        "Check the entries for Handover, Disbond, Backlash. Which pairing needs correction?",
        "Disbond — separator for rolling elements",
        "Handover — transfer of task status between teams",
        "Backlash — lost motion due to clearance at tooth flanks",
        "The mismatched description belongs to Bearing cage. Disbond — loss of adhesion at a bonded interface. A sandwich face separates from its core."
      ],
      [
        "7.14.3",
        "Match these observations in order. (1) A digital model is sliced into thin build sections. (2) Outer material stretches and inner material compresses around it.",
        "Additive manufacturing → Neutral layer",
        "Neutral layer → Additive manufacturing",
        "Datum → Neutral layer",
        "Additive manufacturing — building geometry by depositing successive layers. A digital model is sliced into thin build sections. Neutral layer — region of negligible longitudinal strain during bending."
      ],
      [
        "7.16",
        "A 10 kg item moves 3 m aft within a 600 kg total mass. Find the aft CG movement in centimetres.",
        "5 cm",
        "6 cm",
        "4 cm",
        "10 × 3 ÷ 600 = 0.05 m. Multiply by 100 → 5 cm."
      ],
      [
        "7.18",
        "Match these observations in order. (1) A serial number connects a component to its records. (2) A digital model is sliced into thin build sections.",
        "Traceability → Additive manufacturing",
        "Additive manufacturing → Traceability",
        "Neutral layer → Additive manufacturing",
        "Traceability — link between item identity and recorded history. A serial number connects a component to its records. Additive manufacturing — building geometry by depositing successive layers."
      ],
      [
        "7.21",
        "Check the entries for Datum, Handover, Bearing cage. Which pairing needs correction?",
        "Handover — fit retaining space between mating surfaces",
        "Bearing cage — separator for rolling elements",
        "Datum — reference for signed balance arms",
        "The mismatched description belongs to Clearance fit. Handover — transfer of task status between teams. Incoming staff learn what is complete and what remains open."
      ]
    ],
    [
      [
        "7.1",
        "Which sequence identifies all three clues in order? I. A loose object presents a possible trip source. II. closeness to a reference value. III. A digital readout changes in increments of 0.01 mm.",
        "Hazard → Accuracy → Resolution",
        "Accuracy → Hazard → Resolution",
        "Accuracy → Resolution → Hazard",
        "1. Hazard — potential source of harm. 2. Accuracy — closeness to a reference value. 3. Resolution — smallest distinguishable indication change."
      ],
      [
        "7.1",
        "Which sequence identifies all three clues in order? I. An assessment weighs probability against severity. II. aircraft electrical wiring interconnection system. III. A measured dimension agrees closely with the known standard.",
        "Risk → EWIS → Accuracy",
        "EWIS → Accuracy → Risk",
        "EWIS → Risk → Accuracy",
        "1. Risk — combination of likelihood and consequence. 2. EWIS — aircraft electrical wiring interconnection system. 3. Accuracy — closeness to a reference value."
      ],
      [
        "7.2",
        "Which sequence identifies all three clues in order? I. A visible empty tool position prompts a reconciliation check. II. aircraft electrical wiring interconnection system. III. A measured dimension agrees closely with the known standard.",
        "Tool accountability → EWIS → Accuracy",
        "Accuracy → Tool accountability → EWIS",
        "EWIS → Tool accountability → Accuracy",
        "1. Tool accountability — tracking of issued and returned tools. 2. EWIS — aircraft electrical wiring interconnection system. 3. Accuracy — closeness to a reference value."
      ],
      [
        "7.3",
        "Which sequence identifies all three clues in order? I. A digital readout changes in increments of 0.01 mm. II. tracking of issued and returned tools. III. A measured dimension agrees closely with the known standard.",
        "Resolution → Tool accountability → Accuracy",
        "Tool accountability → Resolution → Accuracy",
        "Accuracy → Tool accountability → Resolution",
        "1. Resolution — smallest distinguishable indication change. 2. Tool accountability — tracking of issued and returned tools. 3. Accuracy — closeness to a reference value."
      ],
      [
        "7.3",
        "Which sequence identifies all three clues in order? I. A measured dimension agrees closely with the known standard. II. tracking of issued and returned tools. III. The smallest shaft exceeds the largest bore.",
        "Accuracy → Tool accountability → Interference fit",
        "Interference fit → Accuracy → Tool accountability",
        "Accuracy → Interference fit → Tool accountability",
        "1. Accuracy — closeness to a reference value. 2. Tool accountability — tracking of issued and returned tools. 3. Interference fit — fit with dimensional overlap before assembly."
      ],
      [
        "7.3",
        "Which sequence identifies all three clues in order? I. Five readings cluster tightly despite a common bias. II. closeness to a reference value. III. An assessment weighs probability against severity.",
        "Precision → Accuracy → Risk",
        "Precision → Risk → Accuracy",
        "Accuracy → Risk → Precision",
        "1. Precision — agreement among repeated readings. 2. Accuracy — closeness to a reference value. 3. Risk — combination of likelihood and consequence."
      ],
      [
        "7.3",
        "Which sequence identifies all three clues in order? I. Known dimensions are compared with the instrument response. II. combination of likelihood and consequence. III. Five readings cluster tightly despite a common bias.",
        "Calibration → Risk → Precision",
        "Calibration → Precision → Risk",
        "Risk → Precision → Calibration",
        "1. Calibration — comparison with a measurement standard. 2. Risk — combination of likelihood and consequence. 3. Precision — agreement among repeated readings."
      ],
      [
        "7.5",
        "Which sequence identifies all three clues in order? I. Electrical relationships appear without true physical locations. II. fit retaining space between mating surfaces. III. A digital readout changes in increments of 0.01 mm.",
        "Schematic → Clearance fit → Resolution",
        "Clearance fit → Schematic → Resolution",
        "Resolution → Schematic → Clearance fit",
        "1. Schematic — drawing emphasising functional connections. 2. Clearance fit — fit retaining space between mating surfaces. 3. Resolution — smallest distinguishable indication change."
      ],
      [
        "7.5",
        "Which sequence identifies all three clues in order? I. A view locates components relative to brackets and structure. II. agreement among repeated readings. III. The margin is referenced to the centre of the outer hole.",
        "Installation drawing → Precision → Edge distance",
        "Edge distance → Installation drawing → Precision",
        "Precision → Edge distance → Installation drawing",
        "1. Installation drawing — drawing showing physical placement. 2. Precision — agreement among repeated readings. 3. Edge distance — hole-centre to nearest sheet edge distance."
      ],
      [
        "7.6",
        "Which sequence identifies all three clues in order? I. The minimum bore exceeds the maximum shaft diameter. II. smallest distinguishable indication change. III. A spring shortens by 4 mm under an applied force.",
        "Clearance fit → Resolution → Spring deflection",
        "Spring deflection → Resolution → Clearance fit",
        "Spring deflection → Clearance fit → Resolution",
        "1. Clearance fit — fit retaining space between mating surfaces. 2. Resolution — smallest distinguishable indication change. 3. Spring deflection — change from unloaded length."
      ],
      [
        "7.6",
        "Which sequence identifies all three clues in order? I. The smallest shaft exceeds the largest bore. II. agreement among repeated readings. III. Known dimensions are compared with the instrument response.",
        "Interference fit → Precision → Calibration",
        "Interference fit → Calibration → Precision",
        "Precision → Interference fit → Calibration",
        "1. Interference fit — fit with dimensional overlap before assembly. 2. Precision — agreement among repeated readings. 3. Calibration — comparison with a measurement standard."
      ],
      [
        "7.7",
        "Which sequence identifies all three clues in order? I. Wire bundles and associated supports form part of this system. II. fit with dimensional overlap before assembly. III. Input reverses briefly before output begins to turn.",
        "EWIS → Interference fit → Backlash",
        "Backlash → EWIS → Interference fit",
        "EWIS → Backlash → Interference fit",
        "1. EWIS — aircraft electrical wiring interconnection system. 2. Interference fit — fit with dimensional overlap before assembly. 3. Backlash — lost motion due to clearance at tooth flanks."
      ],
      [
        "7.8",
        "Nine rivet centres have 18 mm pitch. Add a 12 mm margin at both ends. Find total length.",
        "168 mm",
        "134.4 mm",
        "201.6 mm",
        "Eight intervals × 18 plus two margins × 12 → 168 mm."
      ],
      [
        "7.8",
        "Which sequence identifies all three clues in order? I. The margin is referenced to the centre of the outer hole. II. comparison with a measurement standard. III. An interval is measured between adjacent hole centres.",
        "Edge distance → Calibration → Rivet pitch",
        "Calibration → Rivet pitch → Edge distance",
        "Rivet pitch → Edge distance → Calibration",
        "1. Edge distance — hole-centre to nearest sheet edge distance. 2. Calibration — comparison with a measurement standard. 3. Rivet pitch — centre distance along a rivet row."
      ],
      [
        "7.9",
        "Which sequence identifies all three clues in order? I. Two connected components move slightly relative to each other. II. centre distance along a rivet row. III. Wire bundles and associated supports form part of this system.",
        "Flexible hose → Rivet pitch → EWIS",
        "EWIS → Flexible hose → Rivet pitch",
        "EWIS → Rivet pitch → Flexible hose",
        "1. Flexible hose — fluid line accommodating relative movement. 2. Rivet pitch — centre distance along a rivet row. 3. EWIS — aircraft electrical wiring interconnection system."
      ],
      [
        "7.10",
        "Which sequence identifies all three clues in order? I. A spring shortens by 4 mm under an applied force. II. region of negligible longitudinal strain during bending. III. A flexible run turns around a guide wheel.",
        "Spring deflection → Neutral layer → Pulley",
        "Neutral layer → Pulley → Spring deflection",
        "Neutral layer → Spring deflection → Pulley",
        "1. Spring deflection — change from unloaded length. 2. Neutral layer — region of negligible longitudinal strain during bending. 3. Pulley — grooved wheel redirecting cable tension."
      ],
      [
        "7.11",
        "Which sequence identifies all three clues in order? I. Adjacent balls are kept spaced around the races. II. aircraft electrical wiring interconnection system. III. The smallest shaft exceeds the largest bore.",
        "Bearing cage → EWIS → Interference fit",
        "Interference fit → Bearing cage → EWIS",
        "EWIS → Interference fit → Bearing cage",
        "1. Bearing cage — separator for rolling elements. 2. EWIS — aircraft electrical wiring interconnection system. 3. Interference fit — fit with dimensional overlap before assembly."
      ],
      [
        "7.12",
        "Which sequence identifies all three clues in order? I. Input reverses briefly before output begins to turn. II. fluid line accommodating relative movement. III. An interval is measured between adjacent hole centres.",
        "Backlash → Flexible hose → Rivet pitch",
        "Flexible hose → Backlash → Rivet pitch",
        "Rivet pitch → Flexible hose → Backlash",
        "1. Backlash — lost motion due to clearance at tooth flanks. 2. Flexible hose — fluid line accommodating relative movement. 3. Rivet pitch — centre distance along a rivet row."
      ],
      [
        "7.13",
        "Which sequence identifies all three clues in order? I. A flexible run turns around a guide wheel. II. fluid line accommodating relative movement. III. Longitudinal distances are measured from a defined zero plane.",
        "Pulley → Flexible hose → Datum",
        "Flexible hose → Pulley → Datum",
        "Flexible hose → Datum → Pulley",
        "1. Pulley — grooved wheel redirecting cable tension. 2. Flexible hose — fluid line accommodating relative movement. 3. Datum — reference for signed balance arms."
      ],
      [
        "7.14.1",
        "Which sequence identifies all three clues in order? I. Outer material stretches and inner material compresses around it. II. hole-centre to nearest sheet edge distance. III. A spring shortens by 4 mm under an applied force.",
        "Neutral layer → Edge distance → Spring deflection",
        "Neutral layer → Spring deflection → Edge distance",
        "Spring deflection → Neutral layer → Edge distance",
        "1. Neutral layer — region of negligible longitudinal strain during bending. 2. Edge distance — hole-centre to nearest sheet edge distance. 3. Spring deflection — change from unloaded length."
      ],
      [
        "7.14.2",
        "Which sequence identifies all three clues in order? I. A sandwich face separates from its core. II. region of negligible longitudinal strain during bending. III. A digital model is sliced into thin build sections.",
        "Disbond → Neutral layer → Additive manufacturing",
        "Neutral layer → Additive manufacturing → Disbond",
        "Additive manufacturing → Disbond → Neutral layer",
        "1. Disbond — loss of adhesion at a bonded interface. 2. Neutral layer — region of negligible longitudinal strain during bending. 3. Additive manufacturing — building geometry by depositing successive layers."
      ],
      [
        "7.14.3",
        "Which sequence identifies all three clues in order? I. A digital model is sliced into thin build sections. II. lost motion due to clearance at tooth flanks. III. Outer material stretches and inner material compresses around it.",
        "Additive manufacturing → Backlash → Neutral layer",
        "Neutral layer → Additive manufacturing → Backlash",
        "Backlash → Neutral layer → Additive manufacturing",
        "1. Additive manufacturing — building geometry by depositing successive layers. 2. Backlash — lost motion due to clearance at tooth flanks. 3. Neutral layer — region of negligible longitudinal strain during bending."
      ],
      [
        "7.16",
        "Which sequence identifies all three clues in order? I. Longitudinal distances are measured from a defined zero plane. II. hole-centre to nearest sheet edge distance. III. Incoming staff learn what is complete and what remains open.",
        "Datum → Edge distance → Handover",
        "Handover → Datum → Edge distance",
        "Datum → Handover → Edge distance",
        "1. Datum — reference for signed balance arms. 2. Edge distance — hole-centre to nearest sheet edge distance. 3. Handover — transfer of task status between teams."
      ],
      [
        "7.18",
        "Which sequence identifies all three clues in order? I. A serial number connects a component to its records. II. grooved wheel redirecting cable tension. III. A sandwich face separates from its core.",
        "Traceability → Pulley → Disbond",
        "Disbond → Pulley → Traceability",
        "Pulley → Traceability → Disbond",
        "1. Traceability — link between item identity and recorded history. 2. Pulley — grooved wheel redirecting cable tension. 3. Disbond — loss of adhesion at a bonded interface."
      ],
      [
        "7.21",
        "Which sequence identifies all three clues in order? I. Incoming staff learn what is complete and what remains open. II. building geometry by depositing successive layers. III. Input reverses briefly before output begins to turn.",
        "Handover → Additive manufacturing → Backlash",
        "Additive manufacturing → Backlash → Handover",
        "Additive manufacturing → Handover → Backlash",
        "1. Handover — transfer of task status between teams. 2. Additive manufacturing — building geometry by depositing successive layers. 3. Backlash — lost motion due to clearance at tooth flanks."
      ]
    ]
  ],
  "8": [
    [
      [
        "8.1",
        "Which term best fits this description? Local thermodynamic pressure of air.",
        "Static pressure",
        "Camber",
        "Chord line",
        "Static pressure — local thermodynamic pressure of air. A suitable static port senses surrounding pressure."
      ],
      [
        "8.1",
        "Which term best fits this description? One half density times speed squared.",
        "Dynamic pressure",
        "Angle of attack",
        "Static pressure",
        "Dynamic pressure — one half density times speed squared. At constant density doubling speed quadruples this pressure."
      ],
      [
        "8.1",
        "Which term best fits this description? Air mass per unit volume.",
        "Air density",
        "Camber",
        "Angle of attack",
        "Air density — air mass per unit volume. Equal volumes of air contain different masses at different atmospheric states."
      ],
      [
        "8.2",
        "Which term best fits this description? Straight line joining leading and trailing edges.",
        "Chord line",
        "Air density",
        "Angle of attack",
        "Chord line — straight line joining leading and trailing edges. An aerofoil reference line connects its two edges directly."
      ],
      [
        "8.2",
        "Which term best fits this description? Curvature of an aerofoil mean line relative to the chord.",
        "Camber",
        "Air density",
        "Angle of attack",
        "Camber — curvature of an aerofoil mean line relative to the chord. A change in mean-line shape alters the lift characteristic."
      ],
      [
        "8.2",
        "Which term best fits this description? Angle between chord and relative airflow.",
        "Angle of attack",
        "Angle of incidence",
        "Camber",
        "Angle of attack — angle between chord and relative airflow. A changed flow direction changes this angle at fixed aircraft attitude."
      ],
      [
        "8.2",
        "Which term best fits this description? Fixed wing chord angle relative to the aircraft reference line.",
        "Angle of incidence",
        "Chord line",
        "Angle of attack",
        "Angle of incidence — fixed wing chord angle relative to the aircraft reference line. A wing mounting angle is specified relative to a fuselage datum."
      ],
      [
        "8.2",
        "Which term best fits this description? Aerodynamic force component normal to free-stream flow.",
        "Lift",
        "Induced drag",
        "Camber",
        "Lift — aerodynamic force component normal to free-stream flow. The force component rotates with the tilted lift vector in a bank."
      ],
      [
        "8.2",
        "Which term best fits this description? Aerodynamic force parallel to relative airflow.",
        "Drag",
        "Skin friction",
        "Boundary layer",
        "Drag — aerodynamic force parallel to relative airflow. A force component opposes travel through air."
      ],
      [
        "8.2",
        "Which term best fits this description? Drag associated with finite-wing lift generation.",
        "Induced drag",
        "Drag",
        "Lift",
        "Induced drag — drag associated with finite-wing lift generation. Trailing vortices and downwash accompany this drag."
      ],
      [
        "8.2",
        "Which term best fits this description? Viscous resistance along a surface.",
        "Skin friction",
        "Boundary layer",
        "Stall",
        "Skin friction — viscous resistance along a surface. Air shearing within the boundary layer resists motion."
      ],
      [
        "8.2",
        "Which term best fits this description? Near-surface region with a strong velocity gradient.",
        "Boundary layer",
        "Drag",
        "Flow separation",
        "Boundary layer — near-surface region with a strong velocity gradient. Air speed changes from the wall value to the external flow value."
      ],
      [
        "8.2",
        "Which term best fits this description? Orderly flow with little transverse mixing.",
        "Laminar flow",
        "Skin friction",
        "Boundary layer",
        "Laminar flow — orderly flow with little transverse mixing. Smooth adjacent layers move with little interchange."
      ],
      [
        "8.2",
        "Which term best fits this description? Detachment of near-wall flow.",
        "Flow separation",
        "Skin friction",
        "Boundary layer",
        "Flow separation — detachment of near-wall flow. An adverse pressure gradient leads to a detached flow region."
      ],
      [
        "8.3",
        "Which term best fits this description? Loss of lift effectiveness beyond critical angle of attack.",
        "Stall",
        "Boundary layer",
        "Aspect ratio",
        "Stall — loss of lift effectiveness beyond critical angle of attack. Increasing incidence to local flow beyond the lift peak produces extensive separation."
      ],
      [
        "8.3",
        "Which term best fits this description? Ratio of aerodynamic lift to weight in a simple turn.",
        "Load factor",
        "Stall",
        "Boundary layer",
        "Load factor — ratio of aerodynamic lift to weight in a simple turn. A level 60-degree bank requires a ratio of two."
      ],
      [
        "8.3",
        "Which term best fits this description? Span squared divided by wing area.",
        "Aspect ratio",
        "Critical Mach number",
        "Stall",
        "Aspect ratio — span squared divided by wing area. A long narrow wing gives a high value of this planform ratio."
      ],
      [
        "8.4",
        "Which term best fits this description? Flow speed divided by local sound speed.",
        "Mach number",
        "Stall",
        "Load factor",
        "Mach number — flow speed divided by local sound speed. Equal true speeds give different ratios as sound speed changes."
      ],
      [
        "8.4",
        "Which term best fits this description? Thin compressive region with abrupt flow changes.",
        "Shock wave",
        "Aspect ratio",
        "Mach number",
        "Shock wave — thin compressive region with abrupt flow changes. Supersonic flow encounters a sudden pressure rise."
      ],
      [
        "8.4",
        "Which term best fits this description? Free-stream Mach when local sonic flow first appears.",
        "Critical Mach number",
        "Pitch",
        "Aspect ratio",
        "Critical Mach number — free-stream Mach when local sonic flow first appears. One point reaches Mach one before the undisturbed stream does."
      ],
      [
        "8.5",
        "Which term best fits this description? Rotation about the longitudinal axis.",
        "Roll",
        "Static stability",
        "Critical Mach number",
        "Roll — rotation about the longitudinal axis. One wing rises while the other descends."
      ],
      [
        "8.5",
        "Which term best fits this description? Rotation about the lateral axis.",
        "Pitch",
        "Dynamic stability",
        "Roll",
        "Pitch — rotation about the lateral axis. The nose rotates upward relative to the tail."
      ],
      [
        "8.5",
        "Which term best fits this description? Rotation about the vertical body axis.",
        "Yaw",
        "Mach number",
        "Static stability",
        "Yaw — rotation about the vertical body axis. The nose swings to one side."
      ],
      [
        "8.5",
        "Which term best fits this description? Initial tendency following a displacement.",
        "Static stability",
        "Pitch",
        "Critical Mach number",
        "Static stability — initial tendency following a displacement. An immediate restoring moment appears after disturbance."
      ],
      [
        "8.5",
        "Which term best fits this description? Evolution of a disturbed response over time.",
        "Dynamic stability",
        "Yaw",
        "Critical Mach number",
        "Dynamic stability — evolution of a disturbed response over time. Successive oscillation peaks decrease in amplitude."
      ]
    ],
    [
      [
        "8.1",
        "A suitable static port senses surrounding pressure. Which concept does this illustrate?",
        "Static pressure",
        "Angle of attack",
        "Chord line",
        "Static pressure — local thermodynamic pressure of air. A suitable static port senses surrounding pressure."
      ],
      [
        "8.1",
        "At constant density doubling speed quadruples this pressure. Which concept does this illustrate?",
        "Dynamic pressure",
        "Camber",
        "Chord line",
        "Dynamic pressure — one half density times speed squared. At constant density doubling speed quadruples this pressure."
      ],
      [
        "8.1",
        "Equal volumes of air contain different masses at different atmospheric states. Which concept does this illustrate?",
        "Air density",
        "Static pressure",
        "Angle of attack",
        "Air density — air mass per unit volume. Equal volumes of air contain different masses at different atmospheric states."
      ],
      [
        "8.2",
        "An aerofoil reference line connects its two edges directly. Which concept does this illustrate?",
        "Chord line",
        "Camber",
        "Lift",
        "Chord line — straight line joining leading and trailing edges. An aerofoil reference line connects its two edges directly."
      ],
      [
        "8.2",
        "A change in mean-line shape alters the lift characteristic. Which concept does this illustrate?",
        "Camber",
        "Angle of incidence",
        "Static pressure",
        "Camber — curvature of an aerofoil mean line relative to the chord. A change in mean-line shape alters the lift characteristic."
      ],
      [
        "8.2",
        "A changed flow direction changes this angle at fixed aircraft attitude. Which concept does this illustrate?",
        "Angle of attack",
        "Dynamic pressure",
        "Chord line",
        "Angle of attack — angle between chord and relative airflow. A changed flow direction changes this angle at fixed aircraft attitude."
      ],
      [
        "8.2",
        "A wing mounting angle is specified relative to a fuselage datum. Which concept does this illustrate?",
        "Angle of incidence",
        "Chord line",
        "Angle of attack",
        "Angle of incidence — fixed wing chord angle relative to the aircraft reference line. A wing mounting angle is specified relative to a fuselage datum."
      ],
      [
        "8.2",
        "The force component rotates with the tilted lift vector in a bank. Which concept does this illustrate?",
        "Lift",
        "Skin friction",
        "Induced drag",
        "Lift — aerodynamic force component normal to free-stream flow. The force component rotates with the tilted lift vector in a bank."
      ],
      [
        "8.2",
        "A force component opposes travel through air. Which concept does this illustrate?",
        "Drag",
        "Skin friction",
        "Angle of attack",
        "Drag — aerodynamic force parallel to relative airflow. A force component opposes travel through air."
      ],
      [
        "8.2",
        "Trailing vortices and downwash accompany this drag. Which concept does this illustrate?",
        "Induced drag",
        "Skin friction",
        "Camber",
        "Induced drag — drag associated with finite-wing lift generation. Trailing vortices and downwash accompany this drag."
      ],
      [
        "8.2",
        "Air shearing within the boundary layer resists motion. Which concept does this illustrate?",
        "Skin friction",
        "Laminar flow",
        "Induced drag",
        "Skin friction — viscous resistance along a surface. Air shearing within the boundary layer resists motion."
      ],
      [
        "8.2",
        "Air speed changes from the wall value to the external flow value. Which concept does this illustrate?",
        "Boundary layer",
        "Laminar flow",
        "Flow separation",
        "Boundary layer — near-surface region with a strong velocity gradient. Air speed changes from the wall value to the external flow value."
      ],
      [
        "8.2",
        "Smooth adjacent layers move with little interchange. Which concept does this illustrate?",
        "Laminar flow",
        "Induced drag",
        "Drag",
        "Laminar flow — orderly flow with little transverse mixing. Smooth adjacent layers move with little interchange."
      ],
      [
        "8.2",
        "An adverse pressure gradient leads to a detached flow region. Which concept does this illustrate?",
        "Flow separation",
        "Boundary layer",
        "Mach number",
        "Flow separation — detachment of near-wall flow. An adverse pressure gradient leads to a detached flow region."
      ],
      [
        "8.3",
        "Increasing incidence to local flow beyond the lift peak produces extensive separation. Which concept does this illustrate?",
        "Stall",
        "Skin friction",
        "Aspect ratio",
        "Stall — loss of lift effectiveness beyond critical angle of attack. Increasing incidence to local flow beyond the lift peak produces extensive separation."
      ],
      [
        "8.3",
        "A level 60-degree bank requires a ratio of two. Which concept does this illustrate?",
        "Load factor",
        "Laminar flow",
        "Critical Mach number",
        "Load factor — ratio of aerodynamic lift to weight in a simple turn. A level 60-degree bank requires a ratio of two."
      ],
      [
        "8.3",
        "A long narrow wing gives a high value of this planform ratio. Which concept does this illustrate?",
        "Aspect ratio",
        "Critical Mach number",
        "Pitch",
        "Aspect ratio — span squared divided by wing area. A long narrow wing gives a high value of this planform ratio."
      ],
      [
        "8.4",
        "Equal true speeds give different ratios as sound speed changes. Which concept does this illustrate?",
        "Mach number",
        "Shock wave",
        "Yaw",
        "Mach number — flow speed divided by local sound speed. Equal true speeds give different ratios as sound speed changes."
      ],
      [
        "8.4",
        "Supersonic flow encounters a sudden pressure rise. Which concept does this illustrate?",
        "Shock wave",
        "Yaw",
        "Load factor",
        "Shock wave — thin compressive region with abrupt flow changes. Supersonic flow encounters a sudden pressure rise."
      ],
      [
        "8.4",
        "One point reaches Mach one before the undisturbed stream does. Which concept does this illustrate?",
        "Critical Mach number",
        "Static stability",
        "Load factor",
        "Critical Mach number — free-stream Mach when local sonic flow first appears. One point reaches Mach one before the undisturbed stream does."
      ],
      [
        "8.5",
        "One wing rises while the other descends. Which concept does this illustrate?",
        "Roll",
        "Pitch",
        "Shock wave",
        "Roll — rotation about the longitudinal axis. One wing rises while the other descends."
      ],
      [
        "8.5",
        "The nose rotates upward relative to the tail. Which concept does this illustrate?",
        "Pitch",
        "Shock wave",
        "Static stability",
        "Pitch — rotation about the lateral axis. The nose rotates upward relative to the tail."
      ],
      [
        "8.5",
        "The nose swings to one side. Which concept does this illustrate?",
        "Yaw",
        "Mach number",
        "Pitch",
        "Yaw — rotation about the vertical body axis. The nose swings to one side."
      ],
      [
        "8.5",
        "An immediate restoring moment appears after disturbance. Which concept does this illustrate?",
        "Static stability",
        "Critical Mach number",
        "Shock wave",
        "Static stability — initial tendency following a displacement. An immediate restoring moment appears after disturbance."
      ],
      [
        "8.5",
        "Successive oscillation peaks decrease in amplitude. Which concept does this illustrate?",
        "Dynamic stability",
        "Mach number",
        "Shock wave",
        "Dynamic stability — evolution of a disturbed response over time. Successive oscillation peaks decrease in amplitude."
      ]
    ],
    [
      [
        "8.1",
        "Air density is 1.2 kg/m³. Find dynamic pressure at 40 m/s.",
        "960 Pa",
        "768 Pa",
        "1152 Pa",
        "0.5 × 1.2 × 40² → 960 Pa."
      ],
      [
        "8.1",
        "Which observation best illustrates Dynamic pressure?",
        "At constant density doubling speed quadruples this pressure.",
        "An adverse pressure gradient leads to a detached flow region.",
        "Air shearing within the boundary layer resists motion.",
        "Dynamic pressure — one half density times speed squared. At constant density doubling speed quadruples this pressure."
      ],
      [
        "8.1",
        "Which observation best illustrates Air density?",
        "Equal volumes of air contain different masses at different atmospheric states.",
        "The force component rotates with the tilted lift vector in a bank.",
        "Smooth adjacent layers move with little interchange.",
        "Air density — air mass per unit volume. Equal volumes of air contain different masses at different atmospheric states."
      ],
      [
        "8.2",
        "Which observation best illustrates Chord line?",
        "An aerofoil reference line connects its two edges directly.",
        "A changed flow direction changes this angle at fixed aircraft attitude.",
        "Equal true speeds give different ratios as sound speed changes.",
        "Chord line — straight line joining leading and trailing edges. An aerofoil reference line connects its two edges directly."
      ],
      [
        "8.2",
        "Which observation best illustrates Camber?",
        "A change in mean-line shape alters the lift characteristic.",
        "Supersonic flow encounters a sudden pressure rise.",
        "An adverse pressure gradient leads to a detached flow region.",
        "Camber — curvature of an aerofoil mean line relative to the chord. A change in mean-line shape alters the lift characteristic."
      ],
      [
        "8.2",
        "Which observation best illustrates Angle of attack?",
        "A changed flow direction changes this angle at fixed aircraft attitude.",
        "Supersonic flow encounters a sudden pressure rise.",
        "An aerofoil reference line connects its two edges directly.",
        "Angle of attack — angle between chord and relative airflow. A changed flow direction changes this angle at fixed aircraft attitude."
      ],
      [
        "8.2",
        "Which observation best illustrates Angle of incidence?",
        "A wing mounting angle is specified relative to a fuselage datum.",
        "Air shearing within the boundary layer resists motion.",
        "A change in mean-line shape alters the lift characteristic.",
        "Angle of incidence — fixed wing chord angle relative to the aircraft reference line. A wing mounting angle is specified relative to a fuselage datum."
      ],
      [
        "8.2",
        "Which observation best illustrates Lift?",
        "The force component rotates with the tilted lift vector in a bank.",
        "Successive oscillation peaks decrease in amplitude.",
        "Trailing vortices and downwash accompany this drag.",
        "Lift — aerodynamic force component normal to free-stream flow. The force component rotates with the tilted lift vector in a bank."
      ],
      [
        "8.2",
        "Which observation best illustrates Drag?",
        "A force component opposes travel through air.",
        "One point reaches Mach one before the undisturbed stream does.",
        "A changed flow direction changes this angle at fixed aircraft attitude.",
        "Drag — aerodynamic force parallel to relative airflow. A force component opposes travel through air."
      ],
      [
        "8.2",
        "Which observation best illustrates Induced drag?",
        "Trailing vortices and downwash accompany this drag.",
        "Air shearing within the boundary layer resists motion.",
        "An adverse pressure gradient leads to a detached flow region.",
        "Induced drag — drag associated with finite-wing lift generation. Trailing vortices and downwash accompany this drag."
      ],
      [
        "8.2",
        "Which observation best illustrates Skin friction?",
        "Air shearing within the boundary layer resists motion.",
        "Smooth adjacent layers move with little interchange.",
        "An immediate restoring moment appears after disturbance.",
        "Skin friction — viscous resistance along a surface. Air shearing within the boundary layer resists motion."
      ],
      [
        "8.2",
        "Which observation best illustrates Boundary layer?",
        "Air speed changes from the wall value to the external flow value.",
        "At constant density doubling speed quadruples this pressure.",
        "An adverse pressure gradient leads to a detached flow region.",
        "Boundary layer — near-surface region with a strong velocity gradient. Air speed changes from the wall value to the external flow value."
      ],
      [
        "8.2",
        "Which observation best illustrates Laminar flow?",
        "Smooth adjacent layers move with little interchange.",
        "One wing rises while the other descends.",
        "A changed flow direction changes this angle at fixed aircraft attitude.",
        "Laminar flow — orderly flow with little transverse mixing. Smooth adjacent layers move with little interchange."
      ],
      [
        "8.2",
        "Which observation best illustrates Flow separation?",
        "An adverse pressure gradient leads to a detached flow region.",
        "At constant density doubling speed quadruples this pressure.",
        "A suitable static port senses surrounding pressure.",
        "Flow separation — detachment of near-wall flow. An adverse pressure gradient leads to a detached flow region."
      ],
      [
        "8.3",
        "A wing has span 24 m and area 72 m². Find aspect ratio.",
        "8",
        "10",
        "7",
        "24² ÷ 72 → 8."
      ],
      [
        "8.3",
        "Which observation best illustrates Load factor?",
        "A level 60-degree bank requires a ratio of two.",
        "Increasing incidence to local flow beyond the lift peak produces extensive separation.",
        "At constant density doubling speed quadruples this pressure.",
        "Load factor — ratio of aerodynamic lift to weight in a simple turn. A level 60-degree bank requires a ratio of two."
      ],
      [
        "8.3",
        "Which observation best illustrates Aspect ratio?",
        "A long narrow wing gives a high value of this planform ratio.",
        "A force component opposes travel through air.",
        "A change in mean-line shape alters the lift characteristic.",
        "Aspect ratio — span squared divided by wing area. A long narrow wing gives a high value of this planform ratio."
      ],
      [
        "8.4",
        "Which observation best illustrates Mach number?",
        "Equal true speeds give different ratios as sound speed changes.",
        "The nose swings to one side.",
        "An adverse pressure gradient leads to a detached flow region.",
        "Mach number — flow speed divided by local sound speed. Equal true speeds give different ratios as sound speed changes."
      ],
      [
        "8.4",
        "Which observation best illustrates Shock wave?",
        "Supersonic flow encounters a sudden pressure rise.",
        "A suitable static port senses surrounding pressure.",
        "The nose rotates upward relative to the tail.",
        "Shock wave — thin compressive region with abrupt flow changes. Supersonic flow encounters a sudden pressure rise."
      ],
      [
        "8.4",
        "Which observation best illustrates Critical Mach number?",
        "One point reaches Mach one before the undisturbed stream does.",
        "The force component rotates with the tilted lift vector in a bank.",
        "The nose rotates upward relative to the tail.",
        "Critical Mach number — free-stream Mach when local sonic flow first appears. One point reaches Mach one before the undisturbed stream does."
      ],
      [
        "8.5",
        "Which observation best illustrates Roll?",
        "One wing rises while the other descends.",
        "Air speed changes from the wall value to the external flow value.",
        "A suitable static port senses surrounding pressure.",
        "Roll — rotation about the longitudinal axis. One wing rises while the other descends."
      ],
      [
        "8.5",
        "Which observation best illustrates Pitch?",
        "The nose rotates upward relative to the tail.",
        "Smooth adjacent layers move with little interchange.",
        "Increasing incidence to local flow beyond the lift peak produces extensive separation.",
        "Pitch — rotation about the lateral axis. The nose rotates upward relative to the tail."
      ],
      [
        "8.5",
        "Which observation best illustrates Yaw?",
        "The nose swings to one side.",
        "Smooth adjacent layers move with little interchange.",
        "An immediate restoring moment appears after disturbance.",
        "Yaw — rotation about the vertical body axis. The nose swings to one side."
      ],
      [
        "8.5",
        "Which observation best illustrates Static stability?",
        "An immediate restoring moment appears after disturbance.",
        "An aerofoil reference line connects its two edges directly.",
        "Successive oscillation peaks decrease in amplitude.",
        "Static stability — initial tendency following a displacement. An immediate restoring moment appears after disturbance."
      ],
      [
        "8.5",
        "Which observation best illustrates Dynamic stability?",
        "Successive oscillation peaks decrease in amplitude.",
        "At constant density doubling speed quadruples this pressure.",
        "Trailing vortices and downwash accompany this drag.",
        "Dynamic stability — evolution of a disturbed response over time. Successive oscillation peaks decrease in amplitude."
      ]
    ],
    [
      [
        "8.1",
        "Check the entries for Static pressure, Camber, Chord line. Which pairing needs correction?",
        "Static pressure — rotation about the vertical body axis",
        "Camber — curvature of an aerofoil mean line relative to the chord",
        "Chord line — straight line joining leading and trailing edges",
        "The mismatched description belongs to Yaw. Static pressure — local thermodynamic pressure of air. A suitable static port senses surrounding pressure."
      ],
      [
        "8.1",
        "Match these observations in order. (1) At constant density doubling speed quadruples this pressure. (2) A wing mounting angle is specified relative to a fuselage datum.",
        "Dynamic pressure → Angle of incidence",
        "Angle of incidence → Dynamic pressure",
        "Induced drag → Angle of incidence",
        "Dynamic pressure — one half density times speed squared. At constant density doubling speed quadruples this pressure. Angle of incidence — fixed wing chord angle relative to the aircraft reference line."
      ],
      [
        "8.1",
        "Check the entries for Air density, Camber, Induced drag. Which pairing needs correction?",
        "Air density — one half density times speed squared",
        "Induced drag — drag associated with finite-wing lift generation",
        "Camber — curvature of an aerofoil mean line relative to the chord",
        "The mismatched description belongs to Dynamic pressure. Air density — air mass per unit volume. Equal volumes of air contain different masses at different atmospheric states."
      ],
      [
        "8.2",
        "At 30 m/s, density 1.2 kg/m³, area 10 m² and lift coefficient 0.5, find lift.",
        "2700 N",
        "2160 N",
        "3240 N",
        "0.5 × 1.2 × 30² × 10 × 0.5 → 2700 N."
      ],
      [
        "8.2",
        "Check the entries for Chord line, Camber, Static pressure. Which pairing needs correction?",
        "Camber — detachment of near-wall flow",
        "Chord line — straight line joining leading and trailing edges",
        "Static pressure — local thermodynamic pressure of air",
        "The mismatched description belongs to Flow separation. Camber — curvature of an aerofoil mean line relative to the chord. A change in mean-line shape alters the lift characteristic."
      ],
      [
        "8.2",
        "Match these observations in order. (1) A changed flow direction changes this angle at fixed aircraft attitude. (2) The force component rotates with the tilted lift vector in a bank.",
        "Angle of attack → Lift",
        "Lift → Angle of attack",
        "Camber → Lift",
        "Angle of attack — angle between chord and relative airflow. A changed flow direction changes this angle at fixed aircraft attitude. Lift — aerodynamic force component normal to free-stream flow."
      ],
      [
        "8.2",
        "Check the entries for Boundary layer, Skin friction, Angle of incidence. Which pairing needs correction?",
        "Angle of incidence — initial tendency following a displacement",
        "Boundary layer — near-surface region with a strong velocity gradient",
        "Skin friction — viscous resistance along a surface",
        "The mismatched description belongs to Static stability. Angle of incidence — fixed wing chord angle relative to the aircraft reference line. A wing mounting angle is specified relative to a fuselage datum."
      ],
      [
        "8.2",
        "Match these observations in order. (1) The force component rotates with the tilted lift vector in a bank. (2) A force component opposes travel through air.",
        "Lift → Drag",
        "Drag → Lift",
        "Induced drag → Drag",
        "Lift — aerodynamic force component normal to free-stream flow. The force component rotates with the tilted lift vector in a bank. Drag — aerodynamic force parallel to relative airflow."
      ],
      [
        "8.2",
        "Check the entries for Camber, Lift, Drag. Which pairing needs correction?",
        "Drag — near-surface region with a strong velocity gradient",
        "Camber — curvature of an aerofoil mean line relative to the chord",
        "Lift — aerodynamic force component normal to free-stream flow",
        "The mismatched description belongs to Boundary layer. Drag — aerodynamic force parallel to relative airflow. A force component opposes travel through air."
      ],
      [
        "8.2",
        "Match these observations in order. (1) Trailing vortices and downwash accompany this drag. (2) The force component rotates with the tilted lift vector in a bank.",
        "Induced drag → Lift",
        "Lift → Induced drag",
        "Drag → Lift",
        "Induced drag — drag associated with finite-wing lift generation. Trailing vortices and downwash accompany this drag. Lift — aerodynamic force component normal to free-stream flow."
      ],
      [
        "8.2",
        "Check the entries for Skin friction, Laminar flow, Flow separation. Which pairing needs correction?",
        "Skin friction — rotation about the longitudinal axis",
        "Laminar flow — orderly flow with little transverse mixing",
        "Flow separation — detachment of near-wall flow",
        "The mismatched description belongs to Roll. Skin friction — viscous resistance along a surface. Air shearing within the boundary layer resists motion."
      ],
      [
        "8.2",
        "Match these observations in order. (1) Air speed changes from the wall value to the external flow value. (2) An adverse pressure gradient leads to a detached flow region.",
        "Boundary layer → Flow separation",
        "Flow separation → Boundary layer",
        "Aspect ratio → Flow separation",
        "Boundary layer — near-surface region with a strong velocity gradient. Air speed changes from the wall value to the external flow value. Flow separation — detachment of near-wall flow."
      ],
      [
        "8.2",
        "Check the entries for Load factor, Laminar flow, Aspect ratio. Which pairing needs correction?",
        "Laminar flow — local thermodynamic pressure of air",
        "Aspect ratio — span squared divided by wing area",
        "Load factor — ratio of aerodynamic lift to weight in a simple turn",
        "The mismatched description belongs to Static pressure. Laminar flow — orderly flow with little transverse mixing. Smooth adjacent layers move with little interchange."
      ],
      [
        "8.2",
        "Match these observations in order. (1) An adverse pressure gradient leads to a detached flow region. (2) A level 60-degree bank requires a ratio of two.",
        "Flow separation → Load factor",
        "Load factor → Flow separation",
        "Induced drag → Load factor",
        "Flow separation — detachment of near-wall flow. An adverse pressure gradient leads to a detached flow region. Load factor — ratio of aerodynamic lift to weight in a simple turn."
      ],
      [
        "8.3",
        "Check the entries for Boundary layer, Stall, Critical Mach number. Which pairing needs correction?",
        "Stall — aerodynamic force parallel to relative airflow",
        "Critical Mach number — free-stream Mach when local sonic flow first appears",
        "Boundary layer — near-surface region with a strong velocity gradient",
        "The mismatched description belongs to Drag. Stall — loss of lift effectiveness beyond critical angle of attack. Increasing incidence to local flow beyond the lift peak produces extensive separation."
      ],
      [
        "8.3",
        "Match these observations in order. (1) A level 60-degree bank requires a ratio of two. (2) A long narrow wing gives a high value of this planform ratio.",
        "Load factor → Aspect ratio",
        "Aspect ratio → Load factor",
        "Shock wave → Aspect ratio",
        "Load factor — ratio of aerodynamic lift to weight in a simple turn. A level 60-degree bank requires a ratio of two. Aspect ratio — span squared divided by wing area."
      ],
      [
        "8.3",
        "Check the entries for Flow separation, Pitch, Aspect ratio. Which pairing needs correction?",
        "Aspect ratio — aerodynamic force parallel to relative airflow",
        "Pitch — rotation about the lateral axis",
        "Flow separation — detachment of near-wall flow",
        "The mismatched description belongs to Drag. Aspect ratio — span squared divided by wing area. A long narrow wing gives a high value of this planform ratio."
      ],
      [
        "8.4",
        "Local sound speed is 320 m/s. At Mach 0.75 find speed in km/h.",
        "864 km/h",
        "691.2 km/h",
        "1036.8 km/h",
        "0.75 × 320 × 3.6 → 864 km/h."
      ],
      [
        "8.4",
        "Check the entries for Shock wave, Stall, Roll. Which pairing needs correction?",
        "Shock wave — straight line joining leading and trailing edges",
        "Stall — loss of lift effectiveness beyond critical angle of attack",
        "Roll — rotation about the longitudinal axis",
        "The mismatched description belongs to Chord line. Shock wave — thin compressive region with abrupt flow changes. Supersonic flow encounters a sudden pressure rise."
      ],
      [
        "8.4",
        "Match these observations in order. (1) One point reaches Mach one before the undisturbed stream does. (2) An adverse pressure gradient leads to a detached flow region.",
        "Critical Mach number → Flow separation",
        "Flow separation → Critical Mach number",
        "Roll → Flow separation",
        "Critical Mach number — free-stream Mach when local sonic flow first appears. One point reaches Mach one before the undisturbed stream does. Flow separation — detachment of near-wall flow."
      ],
      [
        "8.5",
        "Check the entries for Yaw, Roll, Aspect ratio. Which pairing needs correction?",
        "Roll — one half density times speed squared",
        "Aspect ratio — span squared divided by wing area",
        "Yaw — rotation about the vertical body axis",
        "The mismatched description belongs to Dynamic pressure. Roll — rotation about the longitudinal axis. One wing rises while the other descends."
      ],
      [
        "8.5",
        "Match these observations in order. (1) The nose rotates upward relative to the tail. (2) The nose swings to one side.",
        "Pitch → Yaw",
        "Yaw → Pitch",
        "Load factor → Yaw",
        "Pitch — rotation about the lateral axis. The nose rotates upward relative to the tail. Yaw — rotation about the vertical body axis."
      ],
      [
        "8.5",
        "Check the entries for Shock wave, Roll, Yaw. Which pairing needs correction?",
        "Yaw — ratio of aerodynamic lift to weight in a simple turn",
        "Roll — rotation about the longitudinal axis",
        "Shock wave — thin compressive region with abrupt flow changes",
        "The mismatched description belongs to Load factor. Yaw — rotation about the vertical body axis. The nose swings to one side."
      ],
      [
        "8.5",
        "Match these observations in order. (1) An immediate restoring moment appears after disturbance. (2) Supersonic flow encounters a sudden pressure rise.",
        "Static stability → Shock wave",
        "Shock wave → Static stability",
        "Aspect ratio → Shock wave",
        "Static stability — initial tendency following a displacement. An immediate restoring moment appears after disturbance. Shock wave — thin compressive region with abrupt flow changes."
      ],
      [
        "8.5",
        "Check the entries for Dynamic stability, Load factor, Yaw. Which pairing needs correction?",
        "Dynamic stability — curvature of an aerofoil mean line relative to the chord",
        "Load factor — ratio of aerodynamic lift to weight in a simple turn",
        "Yaw — rotation about the vertical body axis",
        "The mismatched description belongs to Camber. Dynamic stability — evolution of a disturbed response over time. Successive oscillation peaks decrease in amplitude."
      ]
    ],
    [
      [
        "8.1",
        "Which sequence identifies all three clues in order? I. A suitable static port senses surrounding pressure. II. angle between chord and relative airflow. III. The force component rotates with the tilted lift vector in a bank.",
        "Static pressure → Angle of attack → Lift",
        "Lift → Static pressure → Angle of attack",
        "Lift → Angle of attack → Static pressure",
        "1. Static pressure — local thermodynamic pressure of air. 2. Angle of attack — angle between chord and relative airflow. 3. Lift — aerodynamic force component normal to free-stream flow."
      ],
      [
        "8.1",
        "Which sequence identifies all three clues in order? I. At constant density doubling speed quadruples this pressure. II. near-surface region with a strong velocity gradient. III. A changed flow direction changes this angle at fixed aircraft attitude.",
        "Dynamic pressure → Boundary layer → Angle of attack",
        "Angle of attack → Dynamic pressure → Boundary layer",
        "Boundary layer → Dynamic pressure → Angle of attack",
        "1. Dynamic pressure — one half density times speed squared. 2. Boundary layer — near-surface region with a strong velocity gradient. 3. Angle of attack — angle between chord and relative airflow."
      ],
      [
        "8.1",
        "Which sequence identifies all three clues in order? I. Equal volumes of air contain different masses at different atmospheric states. II. aerodynamic force component normal to free-stream flow. III. Trailing vortices and downwash accompany this drag.",
        "Air density → Lift → Induced drag",
        "Lift → Air density → Induced drag",
        "Lift → Induced drag → Air density",
        "1. Air density — air mass per unit volume. 2. Lift — aerodynamic force component normal to free-stream flow. 3. Induced drag — drag associated with finite-wing lift generation."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. An aerofoil reference line connects its two edges directly. II. orderly flow with little transverse mixing. III. Air speed changes from the wall value to the external flow value.",
        "Chord line → Laminar flow → Boundary layer",
        "Laminar flow → Boundary layer → Chord line",
        "Chord line → Boundary layer → Laminar flow",
        "1. Chord line — straight line joining leading and trailing edges. 2. Laminar flow — orderly flow with little transverse mixing. 3. Boundary layer — near-surface region with a strong velocity gradient."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. A change in mean-line shape alters the lift characteristic. II. orderly flow with little transverse mixing. III. At constant density doubling speed quadruples this pressure.",
        "Camber → Laminar flow → Dynamic pressure",
        "Dynamic pressure → Camber → Laminar flow",
        "Dynamic pressure → Laminar flow → Camber",
        "1. Camber — curvature of an aerofoil mean line relative to the chord. 2. Laminar flow — orderly flow with little transverse mixing. 3. Dynamic pressure — one half density times speed squared."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. A changed flow direction changes this angle at fixed aircraft attitude. II. one half density times speed squared. III. Trailing vortices and downwash accompany this drag.",
        "Angle of attack → Dynamic pressure → Induced drag",
        "Dynamic pressure → Angle of attack → Induced drag",
        "Induced drag → Angle of attack → Dynamic pressure",
        "1. Angle of attack — angle between chord and relative airflow. 2. Dynamic pressure — one half density times speed squared. 3. Induced drag — drag associated with finite-wing lift generation."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. A wing mounting angle is specified relative to a fuselage datum. II. aerodynamic force component normal to free-stream flow. III. A force component opposes travel through air.",
        "Angle of incidence → Lift → Drag",
        "Drag → Lift → Angle of incidence",
        "Lift → Drag → Angle of incidence",
        "1. Angle of incidence — fixed wing chord angle relative to the aircraft reference line. 2. Lift — aerodynamic force component normal to free-stream flow. 3. Drag — aerodynamic force parallel to relative airflow."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. The force component rotates with the tilted lift vector in a bank. II. near-surface region with a strong velocity gradient. III. A changed flow direction changes this angle at fixed aircraft attitude.",
        "Lift → Boundary layer → Angle of attack",
        "Lift → Angle of attack → Boundary layer",
        "Angle of attack → Lift → Boundary layer",
        "1. Lift — aerodynamic force component normal to free-stream flow. 2. Boundary layer — near-surface region with a strong velocity gradient. 3. Angle of attack — angle between chord and relative airflow."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. A force component opposes travel through air. II. detachment of near-wall flow. III. An aerofoil reference line connects its two edges directly.",
        "Drag → Flow separation → Chord line",
        "Drag → Chord line → Flow separation",
        "Chord line → Drag → Flow separation",
        "1. Drag — aerodynamic force parallel to relative airflow. 2. Flow separation — detachment of near-wall flow. 3. Chord line — straight line joining leading and trailing edges."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. Trailing vortices and downwash accompany this drag. II. loss of lift effectiveness beyond critical angle of attack. III. A change in mean-line shape alters the lift characteristic.",
        "Induced drag → Stall → Camber",
        "Stall → Induced drag → Camber",
        "Camber → Induced drag → Stall",
        "1. Induced drag — drag associated with finite-wing lift generation. 2. Stall — loss of lift effectiveness beyond critical angle of attack. 3. Camber — curvature of an aerofoil mean line relative to the chord."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. Air shearing within the boundary layer resists motion. II. fixed wing chord angle relative to the aircraft reference line. III. The force component rotates with the tilted lift vector in a bank.",
        "Skin friction → Angle of incidence → Lift",
        "Angle of incidence → Skin friction → Lift",
        "Skin friction → Lift → Angle of incidence",
        "1. Skin friction — viscous resistance along a surface. 2. Angle of incidence — fixed wing chord angle relative to the aircraft reference line. 3. Lift — aerodynamic force component normal to free-stream flow."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. Air speed changes from the wall value to the external flow value. II. aerodynamic force component normal to free-stream flow. III. A force component opposes travel through air.",
        "Boundary layer → Lift → Drag",
        "Drag → Boundary layer → Lift",
        "Lift → Boundary layer → Drag",
        "1. Boundary layer — near-surface region with a strong velocity gradient. 2. Lift — aerodynamic force component normal to free-stream flow. 3. Drag — aerodynamic force parallel to relative airflow."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. Smooth adjacent layers move with little interchange. II. aerodynamic force component normal to free-stream flow. III. Equal true speeds give different ratios as sound speed changes.",
        "Laminar flow → Lift → Mach number",
        "Lift → Laminar flow → Mach number",
        "Laminar flow → Mach number → Lift",
        "1. Laminar flow — orderly flow with little transverse mixing. 2. Lift — aerodynamic force component normal to free-stream flow. 3. Mach number — flow speed divided by local sound speed."
      ],
      [
        "8.2",
        "Which sequence identifies all three clues in order? I. An adverse pressure gradient leads to a detached flow region. II. span squared divided by wing area. III. A force component opposes travel through air.",
        "Flow separation → Aspect ratio → Drag",
        "Flow separation → Drag → Aspect ratio",
        "Aspect ratio → Flow separation → Drag",
        "1. Flow separation — detachment of near-wall flow. 2. Aspect ratio — span squared divided by wing area. 3. Drag — aerodynamic force parallel to relative airflow."
      ],
      [
        "8.3",
        "A 12,000 N aircraft is in a steady coordinated level turn at 60° bank. Find lift.",
        "24000 N",
        "19200 N",
        "28800 N",
        "Lift × cos 60° equals weight. Divide 12,000 by 0.5 → 24000 N."
      ],
      [
        "8.3",
        "Which sequence identifies all three clues in order? I. A level 60-degree bank requires a ratio of two. II. near-surface region with a strong velocity gradient. III. Increasing incidence to local flow beyond the lift peak produces extensive separation.",
        "Load factor → Boundary layer → Stall",
        "Load factor → Stall → Boundary layer",
        "Boundary layer → Load factor → Stall",
        "1. Load factor — ratio of aerodynamic lift to weight in a simple turn. 2. Boundary layer — near-surface region with a strong velocity gradient. 3. Stall — loss of lift effectiveness beyond critical angle of attack."
      ],
      [
        "8.3",
        "Which sequence identifies all three clues in order? I. A long narrow wing gives a high value of this planform ratio. II. ratio of aerodynamic lift to weight in a simple turn. III. Equal true speeds give different ratios as sound speed changes.",
        "Aspect ratio → Load factor → Mach number",
        "Load factor → Aspect ratio → Mach number",
        "Mach number → Load factor → Aspect ratio",
        "1. Aspect ratio — span squared divided by wing area. 2. Load factor — ratio of aerodynamic lift to weight in a simple turn. 3. Mach number — flow speed divided by local sound speed."
      ],
      [
        "8.4",
        "Which sequence identifies all three clues in order? I. Equal true speeds give different ratios as sound speed changes. II. rotation about the longitudinal axis. III. A long narrow wing gives a high value of this planform ratio.",
        "Mach number → Roll → Aspect ratio",
        "Mach number → Aspect ratio → Roll",
        "Roll → Aspect ratio → Mach number",
        "1. Mach number — flow speed divided by local sound speed. 2. Roll — rotation about the longitudinal axis. 3. Aspect ratio — span squared divided by wing area."
      ],
      [
        "8.4",
        "Which sequence identifies all three clues in order? I. Supersonic flow encounters a sudden pressure rise. II. ratio of aerodynamic lift to weight in a simple turn. III. An immediate restoring moment appears after disturbance.",
        "Shock wave → Load factor → Static stability",
        "Static stability → Shock wave → Load factor",
        "Load factor → Shock wave → Static stability",
        "1. Shock wave — thin compressive region with abrupt flow changes. 2. Load factor — ratio of aerodynamic lift to weight in a simple turn. 3. Static stability — initial tendency following a displacement."
      ],
      [
        "8.4",
        "Which sequence identifies all three clues in order? I. One point reaches Mach one before the undisturbed stream does. II. orderly flow with little transverse mixing. III. An adverse pressure gradient leads to a detached flow region.",
        "Critical Mach number → Laminar flow → Flow separation",
        "Flow separation → Laminar flow → Critical Mach number",
        "Flow separation → Critical Mach number → Laminar flow",
        "1. Critical Mach number — free-stream Mach when local sonic flow first appears. 2. Laminar flow — orderly flow with little transverse mixing. 3. Flow separation — detachment of near-wall flow."
      ],
      [
        "8.5",
        "Which sequence identifies all three clues in order? I. One wing rises while the other descends. II. thin compressive region with abrupt flow changes. III. An adverse pressure gradient leads to a detached flow region.",
        "Roll → Shock wave → Flow separation",
        "Shock wave → Roll → Flow separation",
        "Flow separation → Shock wave → Roll",
        "1. Roll — rotation about the longitudinal axis. 2. Shock wave — thin compressive region with abrupt flow changes. 3. Flow separation — detachment of near-wall flow."
      ],
      [
        "8.5",
        "Which sequence identifies all three clues in order? I. The nose rotates upward relative to the tail. II. orderly flow with little transverse mixing. III. A long narrow wing gives a high value of this planform ratio.",
        "Pitch → Laminar flow → Aspect ratio",
        "Aspect ratio → Laminar flow → Pitch",
        "Aspect ratio → Pitch → Laminar flow",
        "1. Pitch — rotation about the lateral axis. 2. Laminar flow — orderly flow with little transverse mixing. 3. Aspect ratio — span squared divided by wing area."
      ],
      [
        "8.5",
        "Which sequence identifies all three clues in order? I. The nose swings to one side. II. thin compressive region with abrupt flow changes. III. One point reaches Mach one before the undisturbed stream does.",
        "Yaw → Shock wave → Critical Mach number",
        "Critical Mach number → Shock wave → Yaw",
        "Critical Mach number → Yaw → Shock wave",
        "1. Yaw — rotation about the vertical body axis. 2. Shock wave — thin compressive region with abrupt flow changes. 3. Critical Mach number — free-stream Mach when local sonic flow first appears."
      ],
      [
        "8.5",
        "Which sequence identifies all three clues in order? I. An immediate restoring moment appears after disturbance. II. evolution of a disturbed response over time. III. Supersonic flow encounters a sudden pressure rise.",
        "Static stability → Dynamic stability → Shock wave",
        "Dynamic stability → Static stability → Shock wave",
        "Shock wave → Dynamic stability → Static stability",
        "1. Static stability — initial tendency following a displacement. 2. Dynamic stability — evolution of a disturbed response over time. 3. Shock wave — thin compressive region with abrupt flow changes."
      ],
      [
        "8.5",
        "Which sequence identifies all three clues in order? I. Successive oscillation peaks decrease in amplitude. II. initial tendency following a displacement. III. The nose swings to one side.",
        "Dynamic stability → Static stability → Yaw",
        "Yaw → Dynamic stability → Static stability",
        "Static stability → Dynamic stability → Yaw",
        "1. Dynamic stability — evolution of a disturbed response over time. 2. Static stability — initial tendency following a displacement. 3. Yaw — rotation about the vertical body axis."
      ]
    ]
  ],
  "9": [
    [
      [
        "9.1",
        "Which term best fits this description? Interaction between a person and physical equipment.",
        "Liveware–hardware",
        "Prospective memory",
        "Liveware–liveware",
        "Liveware–hardware — interaction between a person and physical equipment. Two adjacent controls have confusingly similar shapes."
      ],
      [
        "9.1",
        "Which term best fits this description? Interaction with procedures and written instructions.",
        "Liveware–software",
        "Prospective memory",
        "Liveware–hardware",
        "Liveware–software — interaction with procedures and written instructions. A checklist uses an ambiguous sentence."
      ],
      [
        "9.1",
        "Which term best fits this description? Interaction with physical surroundings.",
        "Liveware–environment",
        "Liveware–software",
        "Working memory",
        "Liveware–environment — interaction with physical surroundings. Workplace temperature distracts a technician."
      ],
      [
        "9.1",
        "Which term best fits this description? Interaction between people.",
        "Liveware–liveware",
        "Selective attention",
        "Liveware–software",
        "Liveware–liveware — interaction between people. Two colleagues misunderstand each other during a briefing."
      ],
      [
        "9.2",
        "Which term best fits this description? Short-term mental workspace.",
        "Working memory",
        "Liveware–software",
        "Liveware–environment",
        "Working memory — short-term mental workspace. A student temporarily retains numbers while calculating."
      ],
      [
        "9.2",
        "Which term best fits this description? Remembering to perform a future action.",
        "Prospective memory",
        "Liveware–environment",
        "Liveware–liveware",
        "Prospective memory — remembering to perform a future action. A person recalls a planned check after lunch."
      ],
      [
        "9.2",
        "Which term best fits this description? Prioritising some stimuli over others.",
        "Selective attention",
        "Authority gradient",
        "Prospective memory",
        "Selective attention — prioritising some stimuli over others. One voice is followed among many conversations."
      ],
      [
        "9.2",
        "Which term best fits this description? Excessive focus excluding relevant cues.",
        "Attentional tunnelling",
        "Prospective memory",
        "Conformity",
        "Attentional tunnelling — excessive focus excluding relevant cues. Fixation on a single reading hides another important indication."
      ],
      [
        "9.2",
        "Which term best fits this description? Internal daily timing cycle.",
        "Circadian rhythm",
        "Fatigue",
        "Authority gradient",
        "Circadian rhythm — internal daily timing cycle. Alertness varies predictably across a 24-hour period."
      ],
      [
        "9.3",
        "Which term best fits this description? Influence of hierarchical differences on communication.",
        "Authority gradient",
        "Time pressure",
        "Social loafing",
        "Authority gradient — influence of hierarchical differences on communication. A junior colleague hesitates to question a senior decision."
      ],
      [
        "9.3",
        "Which term best fits this description? Adjusting judgement to agree with the group.",
        "Conformity",
        "Fatigue",
        "Attentional tunnelling",
        "Conformity — adjusting judgement to agree with the group. An individual abandons an independent answer to match peers."
      ],
      [
        "9.3",
        "Which term best fits this description? Reduced individual effort in shared work.",
        "Social loafing",
        "Time pressure",
        "Circadian rhythm",
        "Social loafing — reduced individual effort in shared work. A member contributes less because effort is pooled."
      ],
      [
        "9.4",
        "Which term best fits this description? Reduced capacity following inadequate recovery.",
        "Fatigue",
        "Conformity",
        "Circadian rhythm",
        "Fatigue — reduced capacity following inadequate recovery. Repeated short sleep is followed by slower responses."
      ],
      [
        "9.4",
        "Which term best fits this description? Perceived shortage of time relative to demand.",
        "Time pressure",
        "Fatigue",
        "Glare",
        "Time pressure — perceived shortage of time relative to demand. An approaching deadline encourages rushed judgement."
      ],
      [
        "9.5",
        "Which term best fits this description? One sound making another harder to hear.",
        "Masking",
        "Vigilance decrement",
        "Glare",
        "Masking — one sound making another harder to hear. Background machinery obscures a spoken syllable."
      ],
      [
        "9.5",
        "Which term best fits this description? Unwanted brightness reducing useful contrast.",
        "Glare",
        "Masking",
        "Vigilance decrement",
        "Glare — unwanted brightness reducing useful contrast. A reflection hides a faint display symbol."
      ],
      [
        "9.6",
        "Which term best fits this description? Fall in detection performance during prolonged monitoring.",
        "Vigilance decrement",
        "Masking",
        "Glare",
        "Vigilance decrement — fall in detection performance during prolonged monitoring. Rare signals are increasingly missed during a monotonous watch."
      ],
      [
        "9.7",
        "Which term best fits this description? Receiver repeating the message content.",
        "Read-back",
        "Slip",
        "Vigilance decrement",
        "Read-back — receiver repeating the message content. The receiver repeats a bay number for the sender to check."
      ],
      [
        "9.7",
        "Which term best fits this description? Exchange ending with verification of understanding.",
        "Closed-loop communication",
        "Read-back",
        "Masking",
        "Closed-loop communication — exchange ending with verification of understanding. A sender checks the repeat and confirms it matches the instruction."
      ],
      [
        "9.8",
        "Which term best fits this description? Execution error despite a correct intention.",
        "Slip",
        "Lapse",
        "Mistake",
        "Slip — execution error despite a correct intention. Someone means to select A but accidentally touches B."
      ],
      [
        "9.8",
        "Which term best fits this description? Unintentional memory failure.",
        "Lapse",
        "Mistake",
        "Safety assurance",
        "Lapse — unintentional memory failure. A planned action is forgotten after an interruption."
      ],
      [
        "9.8",
        "Which term best fits this description? Incorrect plan or judgement carried out as intended.",
        "Mistake",
        "Closed-loop communication",
        "Lapse",
        "Mistake — incorrect plan or judgement carried out as intended. A person deliberately chooses the wrong formula believing it is correct."
      ],
      [
        "9.8",
        "Which term best fits this description? Intentional departure from a known rule.",
        "Violation",
        "Mistake",
        "Complacency",
        "Violation — intentional departure from a known rule. A person knowingly ignores a required step."
      ],
      [
        "9.9",
        "Which term best fits this description? Monitoring whether risk controls remain effective.",
        "Safety assurance",
        "Violation",
        "Mistake",
        "Safety assurance — monitoring whether risk controls remain effective. Later observations test whether a change reduced the problem."
      ],
      [
        "9.10",
        "Which term best fits this description? Excessive confidence after repeated success.",
        "Complacency",
        "Slip",
        "Lapse",
        "Complacency — excessive confidence after repeated success. A familiar task receives less scrutiny because it has always gone well."
      ]
    ],
    [
      [
        "9.1",
        "Two adjacent controls have confusingly similar shapes. Which concept does this illustrate?",
        "Liveware–hardware",
        "Working memory",
        "Attentional tunnelling",
        "Liveware–hardware — interaction between a person and physical equipment. Two adjacent controls have confusingly similar shapes."
      ],
      [
        "9.1",
        "A checklist uses an ambiguous sentence. Which concept does this illustrate?",
        "Liveware–software",
        "Working memory",
        "Liveware–hardware",
        "Liveware–software — interaction with procedures and written instructions. A checklist uses an ambiguous sentence."
      ],
      [
        "9.1",
        "Workplace temperature distracts a technician. Which concept does this illustrate?",
        "Liveware–environment",
        "Authority gradient",
        "Prospective memory",
        "Liveware–environment — interaction with physical surroundings. Workplace temperature distracts a technician."
      ],
      [
        "9.1",
        "Two colleagues misunderstand each other during a briefing. Which concept does this illustrate?",
        "Liveware–liveware",
        "Prospective memory",
        "Circadian rhythm",
        "Liveware–liveware — interaction between people. Two colleagues misunderstand each other during a briefing."
      ],
      [
        "9.2",
        "A student temporarily retains numbers while calculating. Which concept does this illustrate?",
        "Working memory",
        "Prospective memory",
        "Liveware–liveware",
        "Working memory — short-term mental workspace. A student temporarily retains numbers while calculating."
      ],
      [
        "9.2",
        "A person recalls a planned check after lunch. Which concept does this illustrate?",
        "Prospective memory",
        "Conformity",
        "Liveware–environment",
        "Prospective memory — remembering to perform a future action. A person recalls a planned check after lunch."
      ],
      [
        "9.2",
        "One voice is followed among many conversations. Which concept does this illustrate?",
        "Selective attention",
        "Prospective memory",
        "Liveware–environment",
        "Selective attention — prioritising some stimuli over others. One voice is followed among many conversations."
      ],
      [
        "9.2",
        "Fixation on a single reading hides another important indication. Which concept does this illustrate?",
        "Attentional tunnelling",
        "Conformity",
        "Liveware–liveware",
        "Attentional tunnelling — excessive focus excluding relevant cues. Fixation on a single reading hides another important indication."
      ],
      [
        "9.2",
        "Alertness varies predictably across a 24-hour period. Which concept does this illustrate?",
        "Circadian rhythm",
        "Attentional tunnelling",
        "Conformity",
        "Circadian rhythm — internal daily timing cycle. Alertness varies predictably across a 24-hour period."
      ],
      [
        "9.3",
        "A junior colleague hesitates to question a senior decision. Which concept does this illustrate?",
        "Authority gradient",
        "Selective attention",
        "Social loafing",
        "Authority gradient — influence of hierarchical differences on communication. A junior colleague hesitates to question a senior decision."
      ],
      [
        "9.3",
        "An individual abandons an independent answer to match peers. Which concept does this illustrate?",
        "Conformity",
        "Selective attention",
        "Masking",
        "Conformity — adjusting judgement to agree with the group. An individual abandons an independent answer to match peers."
      ],
      [
        "9.3",
        "A member contributes less because effort is pooled. Which concept does this illustrate?",
        "Social loafing",
        "Attentional tunnelling",
        "Conformity",
        "Social loafing — reduced individual effort in shared work. A member contributes less because effort is pooled."
      ],
      [
        "9.4",
        "Repeated short sleep is followed by slower responses. Which concept does this illustrate?",
        "Fatigue",
        "Masking",
        "Social loafing",
        "Fatigue — reduced capacity following inadequate recovery. Repeated short sleep is followed by slower responses."
      ],
      [
        "9.4",
        "An approaching deadline encourages rushed judgement. Which concept does this illustrate?",
        "Time pressure",
        "Social loafing",
        "Conformity",
        "Time pressure — perceived shortage of time relative to demand. An approaching deadline encourages rushed judgement."
      ],
      [
        "9.5",
        "Background machinery obscures a spoken syllable. Which concept does this illustrate?",
        "Masking",
        "Vigilance decrement",
        "Conformity",
        "Masking — one sound making another harder to hear. Background machinery obscures a spoken syllable."
      ],
      [
        "9.5",
        "A reflection hides a faint display symbol. Which concept does this illustrate?",
        "Glare",
        "Masking",
        "Vigilance decrement",
        "Glare — unwanted brightness reducing useful contrast. A reflection hides a faint display symbol."
      ],
      [
        "9.6",
        "Rare signals are increasingly missed during a monotonous watch. Which concept does this illustrate?",
        "Vigilance decrement",
        "Masking",
        "Slip",
        "Vigilance decrement — fall in detection performance during prolonged monitoring. Rare signals are increasingly missed during a monotonous watch."
      ],
      [
        "9.7",
        "The receiver repeats a bay number for the sender to check. Which concept does this illustrate?",
        "Read-back",
        "Glare",
        "Time pressure",
        "Read-back — receiver repeating the message content. The receiver repeats a bay number for the sender to check."
      ],
      [
        "9.7",
        "A sender checks the repeat and confirms it matches the instruction. Which concept does this illustrate?",
        "Closed-loop communication",
        "Masking",
        "Lapse",
        "Closed-loop communication — exchange ending with verification of understanding. A sender checks the repeat and confirms it matches the instruction."
      ],
      [
        "9.8",
        "Someone means to select A but accidentally touches B. Which concept does this illustrate?",
        "Slip",
        "Read-back",
        "Glare",
        "Slip — execution error despite a correct intention. Someone means to select A but accidentally touches B."
      ],
      [
        "9.8",
        "A planned action is forgotten after an interruption. Which concept does this illustrate?",
        "Lapse",
        "Read-back",
        "Vigilance decrement",
        "Lapse — unintentional memory failure. A planned action is forgotten after an interruption."
      ],
      [
        "9.8",
        "A person deliberately chooses the wrong formula believing it is correct. Which concept does this illustrate?",
        "Mistake",
        "Safety assurance",
        "Complacency",
        "Mistake — incorrect plan or judgement carried out as intended. A person deliberately chooses the wrong formula believing it is correct."
      ],
      [
        "9.8",
        "A person knowingly ignores a required step. Which concept does this illustrate?",
        "Violation",
        "Closed-loop communication",
        "Lapse",
        "Violation — intentional departure from a known rule. A person knowingly ignores a required step."
      ],
      [
        "9.9",
        "Later observations test whether a change reduced the problem. Which concept does this illustrate?",
        "Safety assurance",
        "Closed-loop communication",
        "Complacency",
        "Safety assurance — monitoring whether risk controls remain effective. Later observations test whether a change reduced the problem."
      ],
      [
        "9.10",
        "A familiar task receives less scrutiny because it has always gone well. Which concept does this illustrate?",
        "Complacency",
        "Safety assurance",
        "Vigilance decrement",
        "Complacency — excessive confidence after repeated success. A familiar task receives less scrutiny because it has always gone well."
      ]
    ],
    [
      [
        "9.1",
        "Which observation best illustrates Liveware–hardware?",
        "Two adjacent controls have confusingly similar shapes.",
        "A planned action is forgotten after an interruption.",
        "A member contributes less because effort is pooled.",
        "Liveware–hardware — interaction between a person and physical equipment. Two adjacent controls have confusingly similar shapes."
      ],
      [
        "9.1",
        "Which observation best illustrates Liveware–software?",
        "A checklist uses an ambiguous sentence.",
        "Repeated short sleep is followed by slower responses.",
        "An approaching deadline encourages rushed judgement.",
        "Liveware–software — interaction with procedures and written instructions. A checklist uses an ambiguous sentence."
      ],
      [
        "9.1",
        "Which observation best illustrates Liveware–environment?",
        "Workplace temperature distracts a technician.",
        "Later observations test whether a change reduced the problem.",
        "A reflection hides a faint display symbol.",
        "Liveware–environment — interaction with physical surroundings. Workplace temperature distracts a technician."
      ],
      [
        "9.1",
        "Which observation best illustrates Liveware–liveware?",
        "Two colleagues misunderstand each other during a briefing.",
        "A student temporarily retains numbers while calculating.",
        "An approaching deadline encourages rushed judgement.",
        "Liveware–liveware — interaction between people. Two colleagues misunderstand each other during a briefing."
      ],
      [
        "9.2",
        "Which observation best illustrates Working memory?",
        "A student temporarily retains numbers while calculating.",
        "One voice is followed among many conversations.",
        "Repeated short sleep is followed by slower responses.",
        "Working memory — short-term mental workspace. A student temporarily retains numbers while calculating."
      ],
      [
        "9.2",
        "Which observation best illustrates Prospective memory?",
        "A person recalls a planned check after lunch.",
        "A person deliberately chooses the wrong formula believing it is correct.",
        "An individual abandons an independent answer to match peers.",
        "Prospective memory — remembering to perform a future action. A person recalls a planned check after lunch."
      ],
      [
        "9.2",
        "Which observation best illustrates Selective attention?",
        "One voice is followed among many conversations.",
        "The receiver repeats a bay number for the sender to check.",
        "A sender checks the repeat and confirms it matches the instruction.",
        "Selective attention — prioritising some stimuli over others. One voice is followed among many conversations."
      ],
      [
        "9.2",
        "Which observation best illustrates Attentional tunnelling?",
        "Fixation on a single reading hides another important indication.",
        "A reflection hides a faint display symbol.",
        "A checklist uses an ambiguous sentence.",
        "Attentional tunnelling — excessive focus excluding relevant cues. Fixation on a single reading hides another important indication."
      ],
      [
        "9.2",
        "Which observation best illustrates Circadian rhythm?",
        "Alertness varies predictably across a 24-hour period.",
        "A sender checks the repeat and confirms it matches the instruction.",
        "A student temporarily retains numbers while calculating.",
        "Circadian rhythm — internal daily timing cycle. Alertness varies predictably across a 24-hour period."
      ],
      [
        "9.3",
        "Which observation best illustrates Authority gradient?",
        "A junior colleague hesitates to question a senior decision.",
        "Later observations test whether a change reduced the problem.",
        "The receiver repeats a bay number for the sender to check.",
        "Authority gradient — influence of hierarchical differences on communication. A junior colleague hesitates to question a senior decision."
      ],
      [
        "9.3",
        "Which observation best illustrates Conformity?",
        "An individual abandons an independent answer to match peers.",
        "A reflection hides a faint display symbol.",
        "A person knowingly ignores a required step.",
        "Conformity — adjusting judgement to agree with the group. An individual abandons an independent answer to match peers."
      ],
      [
        "9.3",
        "Which observation best illustrates Social loafing?",
        "A member contributes less because effort is pooled.",
        "Workplace temperature distracts a technician.",
        "A person recalls a planned check after lunch.",
        "Social loafing — reduced individual effort in shared work. A member contributes less because effort is pooled."
      ],
      [
        "9.4",
        "Which observation best illustrates Fatigue?",
        "Repeated short sleep is followed by slower responses.",
        "A sender checks the repeat and confirms it matches the instruction.",
        "Rare signals are increasingly missed during a monotonous watch.",
        "Fatigue — reduced capacity following inadequate recovery. Repeated short sleep is followed by slower responses."
      ],
      [
        "9.4",
        "Which observation best illustrates Time pressure?",
        "An approaching deadline encourages rushed judgement.",
        "Two adjacent controls have confusingly similar shapes.",
        "The receiver repeats a bay number for the sender to check.",
        "Time pressure — perceived shortage of time relative to demand. An approaching deadline encourages rushed judgement."
      ],
      [
        "9.5",
        "Which observation best illustrates Masking?",
        "Background machinery obscures a spoken syllable.",
        "A person recalls a planned check after lunch.",
        "Later observations test whether a change reduced the problem.",
        "Masking — one sound making another harder to hear. Background machinery obscures a spoken syllable."
      ],
      [
        "9.5",
        "Which observation best illustrates Glare?",
        "A reflection hides a faint display symbol.",
        "Two colleagues misunderstand each other during a briefing.",
        "Background machinery obscures a spoken syllable.",
        "Glare — unwanted brightness reducing useful contrast. A reflection hides a faint display symbol."
      ],
      [
        "9.6",
        "Which observation best illustrates Vigilance decrement?",
        "Rare signals are increasingly missed during a monotonous watch.",
        "Later observations test whether a change reduced the problem.",
        "A planned action is forgotten after an interruption.",
        "Vigilance decrement — fall in detection performance during prolonged monitoring. Rare signals are increasingly missed during a monotonous watch."
      ],
      [
        "9.7",
        "Which observation best illustrates Read-back?",
        "The receiver repeats a bay number for the sender to check.",
        "Background machinery obscures a spoken syllable.",
        "A person knowingly ignores a required step.",
        "Read-back — receiver repeating the message content. The receiver repeats a bay number for the sender to check."
      ],
      [
        "9.7",
        "Which observation best illustrates Closed-loop communication?",
        "A sender checks the repeat and confirms it matches the instruction.",
        "Someone means to select A but accidentally touches B.",
        "Fixation on a single reading hides another important indication.",
        "Closed-loop communication — exchange ending with verification of understanding. A sender checks the repeat and confirms it matches the instruction."
      ],
      [
        "9.8",
        "Which observation best illustrates Slip?",
        "Someone means to select A but accidentally touches B.",
        "Alertness varies predictably across a 24-hour period.",
        "A planned action is forgotten after an interruption.",
        "Slip — execution error despite a correct intention. Someone means to select A but accidentally touches B."
      ],
      [
        "9.8",
        "Which observation best illustrates Lapse?",
        "A planned action is forgotten after an interruption.",
        "An individual abandons an independent answer to match peers.",
        "A familiar task receives less scrutiny because it has always gone well.",
        "Lapse — unintentional memory failure. A planned action is forgotten after an interruption."
      ],
      [
        "9.8",
        "Which observation best illustrates Mistake?",
        "A person deliberately chooses the wrong formula believing it is correct.",
        "Alertness varies predictably across a 24-hour period.",
        "Two colleagues misunderstand each other during a briefing.",
        "Mistake — incorrect plan or judgement carried out as intended. A person deliberately chooses the wrong formula believing it is correct."
      ],
      [
        "9.8",
        "Which observation best illustrates Violation?",
        "A person knowingly ignores a required step.",
        "Repeated short sleep is followed by slower responses.",
        "A student temporarily retains numbers while calculating.",
        "Violation — intentional departure from a known rule. A person knowingly ignores a required step."
      ],
      [
        "9.9",
        "Which observation best illustrates Safety assurance?",
        "Later observations test whether a change reduced the problem.",
        "Background machinery obscures a spoken syllable.",
        "A person deliberately chooses the wrong formula believing it is correct.",
        "Safety assurance — monitoring whether risk controls remain effective. Later observations test whether a change reduced the problem."
      ],
      [
        "9.10",
        "Which observation best illustrates Complacency?",
        "A familiar task receives less scrutiny because it has always gone well.",
        "A reflection hides a faint display symbol.",
        "Two colleagues misunderstand each other during a briefing.",
        "Complacency — excessive confidence after repeated success. A familiar task receives less scrutiny because it has always gone well."
      ]
    ],
    [
      [
        "9.1",
        "Check the entries for Liveware–hardware, Attentional tunnelling, Authority gradient. Which pairing needs correction?",
        "Liveware–hardware — interaction with procedures and written instructions",
        "Attentional tunnelling — excessive focus excluding relevant cues",
        "Authority gradient — influence of hierarchical differences on communication",
        "The mismatched description belongs to Liveware–software. Liveware–hardware — interaction between a person and physical equipment. Two adjacent controls have confusingly similar shapes."
      ],
      [
        "9.1",
        "Match these observations in order. (1) A checklist uses an ambiguous sentence. (2) A person recalls a planned check after lunch.",
        "Liveware–software → Prospective memory",
        "Prospective memory → Liveware–software",
        "Working memory → Prospective memory",
        "Liveware–software — interaction with procedures and written instructions. A checklist uses an ambiguous sentence. Prospective memory — remembering to perform a future action."
      ],
      [
        "9.1",
        "Check the entries for Selective attention, Authority gradient, Liveware–environment. Which pairing needs correction?",
        "Liveware–environment — fall in detection performance during prolonged monitoring",
        "Selective attention — prioritising some stimuli over others",
        "Authority gradient — influence of hierarchical differences on communication",
        "The mismatched description belongs to Vigilance decrement. Liveware–environment — interaction with physical surroundings. Workplace temperature distracts a technician."
      ],
      [
        "9.1",
        "Match these observations in order. (1) Two colleagues misunderstand each other during a briefing. (2) A checklist uses an ambiguous sentence.",
        "Liveware–liveware → Liveware–software",
        "Liveware–software → Liveware–liveware",
        "Working memory → Liveware–software",
        "Liveware–liveware — interaction between people. Two colleagues misunderstand each other during a briefing. Liveware–software — interaction with procedures and written instructions."
      ],
      [
        "9.2",
        "Check the entries for Attentional tunnelling, Selective attention, Working memory. Which pairing needs correction?",
        "Working memory — unintentional memory failure",
        "Attentional tunnelling — excessive focus excluding relevant cues",
        "Selective attention — prioritising some stimuli over others",
        "The mismatched description belongs to Lapse. Working memory — short-term mental workspace. A student temporarily retains numbers while calculating."
      ],
      [
        "9.2",
        "Match these observations in order. (1) A person recalls a planned check after lunch. (2) One voice is followed among many conversations.",
        "Prospective memory → Selective attention",
        "Selective attention → Prospective memory",
        "Liveware–software → Selective attention",
        "Prospective memory — remembering to perform a future action. A person recalls a planned check after lunch. Selective attention — prioritising some stimuli over others."
      ],
      [
        "9.2",
        "Check the entries for Selective attention, Attentional tunnelling, Circadian rhythm. Which pairing needs correction?",
        "Selective attention — fall in detection performance during prolonged monitoring",
        "Circadian rhythm — internal daily timing cycle",
        "Attentional tunnelling — excessive focus excluding relevant cues",
        "The mismatched description belongs to Vigilance decrement. Selective attention — prioritising some stimuli over others. One voice is followed among many conversations."
      ],
      [
        "9.2",
        "Match these observations in order. (1) Fixation on a single reading hides another important indication. (2) One voice is followed among many conversations.",
        "Attentional tunnelling → Selective attention",
        "Selective attention → Attentional tunnelling",
        "Authority gradient → Selective attention",
        "Attentional tunnelling — excessive focus excluding relevant cues. Fixation on a single reading hides another important indication. Selective attention — prioritising some stimuli over others."
      ],
      [
        "9.2",
        "Check the entries for Working memory, Fatigue, Circadian rhythm. Which pairing needs correction?",
        "Circadian rhythm — interaction between a person and physical equipment",
        "Fatigue — reduced capacity following inadequate recovery",
        "Working memory — short-term mental workspace",
        "The mismatched description belongs to Liveware–hardware. Circadian rhythm — internal daily timing cycle. Alertness varies predictably across a 24-hour period."
      ],
      [
        "9.3",
        "Match these observations in order. (1) A junior colleague hesitates to question a senior decision. (2) An individual abandons an independent answer to match peers.",
        "Authority gradient → Conformity",
        "Conformity → Authority gradient",
        "Social loafing → Conformity",
        "Authority gradient — influence of hierarchical differences on communication. A junior colleague hesitates to question a senior decision. Conformity — adjusting judgement to agree with the group."
      ],
      [
        "9.3",
        "Check the entries for Circadian rhythm, Conformity, Authority gradient. Which pairing needs correction?",
        "Conformity — perceived shortage of time relative to demand",
        "Circadian rhythm — internal daily timing cycle",
        "Authority gradient — influence of hierarchical differences on communication",
        "The mismatched description belongs to Time pressure. Conformity — adjusting judgement to agree with the group. An individual abandons an independent answer to match peers."
      ],
      [
        "9.3",
        "Match these observations in order. (1) A member contributes less because effort is pooled. (2) Background machinery obscures a spoken syllable.",
        "Social loafing → Masking",
        "Masking → Social loafing",
        "Circadian rhythm → Masking",
        "Social loafing — reduced individual effort in shared work. A member contributes less because effort is pooled. Masking — one sound making another harder to hear."
      ],
      [
        "9.4",
        "Check the entries for Attentional tunnelling, Glare, Fatigue. Which pairing needs correction?",
        "Fatigue — exchange ending with verification of understanding",
        "Glare — unwanted brightness reducing useful contrast",
        "Attentional tunnelling — excessive focus excluding relevant cues",
        "The mismatched description belongs to Closed-loop communication. Fatigue — reduced capacity following inadequate recovery. Repeated short sleep is followed by slower responses."
      ],
      [
        "9.4",
        "Match these observations in order. (1) An approaching deadline encourages rushed judgement. (2) A junior colleague hesitates to question a senior decision.",
        "Time pressure → Authority gradient",
        "Authority gradient → Time pressure",
        "Glare → Authority gradient",
        "Time pressure — perceived shortage of time relative to demand. An approaching deadline encourages rushed judgement. Authority gradient — influence of hierarchical differences on communication."
      ],
      [
        "9.5",
        "Check the entries for Time pressure, Masking, Social loafing. Which pairing needs correction?",
        "Masking — interaction with physical surroundings",
        "Time pressure — perceived shortage of time relative to demand",
        "Social loafing — reduced individual effort in shared work",
        "The mismatched description belongs to Liveware–environment. Masking — one sound making another harder to hear. Background machinery obscures a spoken syllable."
      ],
      [
        "9.5",
        "Match these observations in order. (1) A reflection hides a faint display symbol. (2) Rare signals are increasingly missed during a monotonous watch.",
        "Glare → Vigilance decrement",
        "Vigilance decrement → Glare",
        "Time pressure → Vigilance decrement",
        "Glare — unwanted brightness reducing useful contrast. A reflection hides a faint display symbol. Vigilance decrement — fall in detection performance during prolonged monitoring."
      ],
      [
        "9.6",
        "Check the entries for Vigilance decrement, Masking, Closed-loop communication. Which pairing needs correction?",
        "Vigilance decrement — interaction with physical surroundings",
        "Closed-loop communication — exchange ending with verification of understanding",
        "Masking — one sound making another harder to hear",
        "The mismatched description belongs to Liveware–environment. Vigilance decrement — fall in detection performance during prolonged monitoring. Rare signals are increasingly missed during a monotonous watch."
      ],
      [
        "9.7",
        "Match these observations in order. (1) The receiver repeats a bay number for the sender to check. (2) Background machinery obscures a spoken syllable.",
        "Read-back → Masking",
        "Masking → Read-back",
        "Lapse → Masking",
        "Read-back — receiver repeating the message content. The receiver repeats a bay number for the sender to check. Masking — one sound making another harder to hear."
      ],
      [
        "9.7",
        "Check the entries for Closed-loop communication, Vigilance decrement, Glare. Which pairing needs correction?",
        "Closed-loop communication — excessive confidence after repeated success",
        "Glare — unwanted brightness reducing useful contrast",
        "Vigilance decrement — fall in detection performance during prolonged monitoring",
        "The mismatched description belongs to Complacency. Closed-loop communication — exchange ending with verification of understanding. A sender checks the repeat and confirms it matches the instruction."
      ],
      [
        "9.8",
        "Match these observations in order. (1) Someone means to select A but accidentally touches B. (2) A reflection hides a faint display symbol.",
        "Slip → Glare",
        "Glare → Slip",
        "Mistake → Glare",
        "Slip — execution error despite a correct intention. Someone means to select A but accidentally touches B. Glare — unwanted brightness reducing useful contrast."
      ],
      [
        "9.8",
        "Check the entries for Safety assurance, Lapse, Read-back. Which pairing needs correction?",
        "Lapse — prioritising some stimuli over others",
        "Read-back — receiver repeating the message content",
        "Safety assurance — monitoring whether risk controls remain effective",
        "The mismatched description belongs to Selective attention. Lapse — unintentional memory failure. A planned action is forgotten after an interruption."
      ],
      [
        "9.8",
        "Match these observations in order. (1) A person deliberately chooses the wrong formula believing it is correct. (2) The receiver repeats a bay number for the sender to check.",
        "Mistake → Read-back",
        "Read-back → Mistake",
        "Lapse → Read-back",
        "Mistake — incorrect plan or judgement carried out as intended. A person deliberately chooses the wrong formula believing it is correct. Read-back — receiver repeating the message content."
      ],
      [
        "9.8",
        "Check the entries for Closed-loop communication, Violation, Mistake. Which pairing needs correction?",
        "Violation — perceived shortage of time relative to demand",
        "Mistake — incorrect plan or judgement carried out as intended",
        "Closed-loop communication — exchange ending with verification of understanding",
        "The mismatched description belongs to Time pressure. Violation — intentional departure from a known rule. A person knowingly ignores a required step."
      ],
      [
        "9.9",
        "Match these observations in order. (1) Later observations test whether a change reduced the problem. (2) Someone means to select A but accidentally touches B.",
        "Safety assurance → Slip",
        "Slip → Safety assurance",
        "Violation → Slip",
        "Safety assurance — monitoring whether risk controls remain effective. Later observations test whether a change reduced the problem. Slip — execution error despite a correct intention."
      ],
      [
        "9.10",
        "Check the entries for Slip, Complacency, Violation. Which pairing needs correction?",
        "Complacency — interaction with procedures and written instructions",
        "Violation — intentional departure from a known rule",
        "Slip — execution error despite a correct intention",
        "The mismatched description belongs to Liveware–software. Complacency — excessive confidence after repeated success. A familiar task receives less scrutiny because it has always gone well."
      ]
    ],
    [
      [
        "9.1",
        "Which sequence identifies all three clues in order? I. Two adjacent controls have confusingly similar shapes. II. prioritising some stimuli over others. III. A checklist uses an ambiguous sentence.",
        "Liveware–hardware → Selective attention → Liveware–software",
        "Liveware–software → Selective attention → Liveware–hardware",
        "Liveware–hardware → Liveware–software → Selective attention",
        "1. Liveware–hardware — interaction between a person and physical equipment. 2. Selective attention — prioritising some stimuli over others. 3. Liveware–software — interaction with procedures and written instructions."
      ],
      [
        "9.1",
        "Which sequence identifies all three clues in order? I. A checklist uses an ambiguous sentence. II. interaction between a person and physical equipment. III. Two colleagues misunderstand each other during a briefing.",
        "Liveware–software → Liveware–hardware → Liveware–liveware",
        "Liveware–hardware → Liveware–software → Liveware–liveware",
        "Liveware–hardware → Liveware–liveware → Liveware–software",
        "1. Liveware–software — interaction with procedures and written instructions. 2. Liveware–hardware — interaction between a person and physical equipment. 3. Liveware–liveware — interaction between people."
      ],
      [
        "9.1",
        "Which sequence identifies all three clues in order? I. Workplace temperature distracts a technician. II. excessive focus excluding relevant cues. III. A junior colleague hesitates to question a senior decision.",
        "Liveware–environment → Attentional tunnelling → Authority gradient",
        "Attentional tunnelling → Liveware–environment → Authority gradient",
        "Attentional tunnelling → Authority gradient → Liveware–environment",
        "1. Liveware–environment — interaction with physical surroundings. 2. Attentional tunnelling — excessive focus excluding relevant cues. 3. Authority gradient — influence of hierarchical differences on communication."
      ],
      [
        "9.1",
        "Which sequence identifies all three clues in order? I. Two colleagues misunderstand each other during a briefing. II. remembering to perform a future action. III. A student temporarily retains numbers while calculating.",
        "Liveware–liveware → Prospective memory → Working memory",
        "Prospective memory → Liveware–liveware → Working memory",
        "Working memory → Prospective memory → Liveware–liveware",
        "1. Liveware–liveware — interaction between people. 2. Prospective memory — remembering to perform a future action. 3. Working memory — short-term mental workspace."
      ],
      [
        "9.2",
        "Which sequence identifies all three clues in order? I. A student temporarily retains numbers while calculating. II. prioritising some stimuli over others. III. Workplace temperature distracts a technician.",
        "Working memory → Selective attention → Liveware–environment",
        "Liveware–environment → Selective attention → Working memory",
        "Working memory → Liveware–environment → Selective attention",
        "1. Working memory — short-term mental workspace. 2. Selective attention — prioritising some stimuli over others. 3. Liveware–environment — interaction with physical surroundings."
      ],
      [
        "9.2",
        "Which sequence identifies all three clues in order? I. A person recalls a planned check after lunch. II. interaction between people. III. A member contributes less because effort is pooled.",
        "Prospective memory → Liveware–liveware → Social loafing",
        "Liveware–liveware → Prospective memory → Social loafing",
        "Social loafing → Prospective memory → Liveware–liveware",
        "1. Prospective memory — remembering to perform a future action. 2. Liveware–liveware — interaction between people. 3. Social loafing — reduced individual effort in shared work."
      ],
      [
        "9.2",
        "Which sequence identifies all three clues in order? I. One voice is followed among many conversations. II. excessive focus excluding relevant cues. III. A student temporarily retains numbers while calculating.",
        "Selective attention → Attentional tunnelling → Working memory",
        "Attentional tunnelling → Selective attention → Working memory",
        "Working memory → Attentional tunnelling → Selective attention",
        "1. Selective attention — prioritising some stimuli over others. 2. Attentional tunnelling — excessive focus excluding relevant cues. 3. Working memory — short-term mental workspace."
      ],
      [
        "9.2",
        "Which sequence identifies all three clues in order? I. Fixation on a single reading hides another important indication. II. interaction with procedures and written instructions. III. A person recalls a planned check after lunch.",
        "Attentional tunnelling → Liveware–software → Prospective memory",
        "Attentional tunnelling → Prospective memory → Liveware–software",
        "Liveware–software → Attentional tunnelling → Prospective memory",
        "1. Attentional tunnelling — excessive focus excluding relevant cues. 2. Liveware–software — interaction with procedures and written instructions. 3. Prospective memory — remembering to perform a future action."
      ],
      [
        "9.2",
        "Which sequence identifies all three clues in order? I. Alertness varies predictably across a 24-hour period. II. short-term mental workspace. III. A reflection hides a faint display symbol.",
        "Circadian rhythm → Working memory → Glare",
        "Glare → Circadian rhythm → Working memory",
        "Working memory → Glare → Circadian rhythm",
        "1. Circadian rhythm — internal daily timing cycle. 2. Working memory — short-term mental workspace. 3. Glare — unwanted brightness reducing useful contrast."
      ],
      [
        "9.3",
        "Which sequence identifies all three clues in order? I. A junior colleague hesitates to question a senior decision. II. remembering to perform a future action. III. A member contributes less because effort is pooled.",
        "Authority gradient → Prospective memory → Social loafing",
        "Prospective memory → Authority gradient → Social loafing",
        "Authority gradient → Social loafing → Prospective memory",
        "1. Authority gradient — influence of hierarchical differences on communication. 2. Prospective memory — remembering to perform a future action. 3. Social loafing — reduced individual effort in shared work."
      ],
      [
        "9.3",
        "Which sequence identifies all three clues in order? I. An individual abandons an independent answer to match peers. II. reduced capacity following inadequate recovery. III. Alertness varies predictably across a 24-hour period.",
        "Conformity → Fatigue → Circadian rhythm",
        "Circadian rhythm → Fatigue → Conformity",
        "Fatigue → Circadian rhythm → Conformity",
        "1. Conformity — adjusting judgement to agree with the group. 2. Fatigue — reduced capacity following inadequate recovery. 3. Circadian rhythm — internal daily timing cycle."
      ],
      [
        "9.3",
        "Which sequence identifies all three clues in order? I. A member contributes less because effort is pooled. II. fall in detection performance during prolonged monitoring. III. Background machinery obscures a spoken syllable.",
        "Social loafing → Vigilance decrement → Masking",
        "Masking → Vigilance decrement → Social loafing",
        "Vigilance decrement → Social loafing → Masking",
        "1. Social loafing — reduced individual effort in shared work. 2. Vigilance decrement — fall in detection performance during prolonged monitoring. 3. Masking — one sound making another harder to hear."
      ],
      [
        "9.4",
        "Which sequence identifies all three clues in order? I. Repeated short sleep is followed by slower responses. II. internal daily timing cycle. III. A sender checks the repeat and confirms it matches the instruction.",
        "Fatigue → Circadian rhythm → Closed-loop communication",
        "Fatigue → Closed-loop communication → Circadian rhythm",
        "Circadian rhythm → Fatigue → Closed-loop communication",
        "1. Fatigue — reduced capacity following inadequate recovery. 2. Circadian rhythm — internal daily timing cycle. 3. Closed-loop communication — exchange ending with verification of understanding."
      ],
      [
        "9.4",
        "Which sequence identifies all three clues in order? I. An approaching deadline encourages rushed judgement. II. execution error despite a correct intention. III. Repeated short sleep is followed by slower responses.",
        "Time pressure → Slip → Fatigue",
        "Fatigue → Time pressure → Slip",
        "Time pressure → Fatigue → Slip",
        "1. Time pressure — perceived shortage of time relative to demand. 2. Slip — execution error despite a correct intention. 3. Fatigue — reduced capacity following inadequate recovery."
      ],
      [
        "9.5",
        "Which sequence identifies all three clues in order? I. Background machinery obscures a spoken syllable. II. exchange ending with verification of understanding. III. An individual abandons an independent answer to match peers.",
        "Masking → Closed-loop communication → Conformity",
        "Conformity → Closed-loop communication → Masking",
        "Closed-loop communication → Conformity → Masking",
        "1. Masking — one sound making another harder to hear. 2. Closed-loop communication — exchange ending with verification of understanding. 3. Conformity — adjusting judgement to agree with the group."
      ],
      [
        "9.5",
        "Which sequence identifies all three clues in order? I. A reflection hides a faint display symbol. II. influence of hierarchical differences on communication. III. A planned action is forgotten after an interruption.",
        "Glare → Authority gradient → Lapse",
        "Authority gradient → Lapse → Glare",
        "Lapse → Authority gradient → Glare",
        "1. Glare — unwanted brightness reducing useful contrast. 2. Authority gradient — influence of hierarchical differences on communication. 3. Lapse — unintentional memory failure."
      ],
      [
        "9.6",
        "Which sequence identifies all three clues in order? I. Rare signals are increasingly missed during a monotonous watch. II. exchange ending with verification of understanding. III. An approaching deadline encourages rushed judgement.",
        "Vigilance decrement → Closed-loop communication → Time pressure",
        "Time pressure → Closed-loop communication → Vigilance decrement",
        "Vigilance decrement → Time pressure → Closed-loop communication",
        "1. Vigilance decrement — fall in detection performance during prolonged monitoring. 2. Closed-loop communication — exchange ending with verification of understanding. 3. Time pressure — perceived shortage of time relative to demand."
      ],
      [
        "9.7",
        "Which sequence identifies all three clues in order? I. The receiver repeats a bay number for the sender to check. II. reduced capacity following inadequate recovery. III. A person deliberately chooses the wrong formula believing it is correct.",
        "Read-back → Fatigue → Mistake",
        "Fatigue → Mistake → Read-back",
        "Fatigue → Read-back → Mistake",
        "1. Read-back — receiver repeating the message content. 2. Fatigue — reduced capacity following inadequate recovery. 3. Mistake — incorrect plan or judgement carried out as intended."
      ],
      [
        "9.7",
        "Which sequence identifies all three clues in order? I. A sender checks the repeat and confirms it matches the instruction. II. unintentional memory failure. III. A familiar task receives less scrutiny because it has always gone well.",
        "Closed-loop communication → Lapse → Complacency",
        "Lapse → Closed-loop communication → Complacency",
        "Complacency → Lapse → Closed-loop communication",
        "1. Closed-loop communication — exchange ending with verification of understanding. 2. Lapse — unintentional memory failure. 3. Complacency — excessive confidence after repeated success."
      ],
      [
        "9.8",
        "Which sequence identifies all three clues in order? I. Someone means to select A but accidentally touches B. II. intentional departure from a known rule. III. A planned action is forgotten after an interruption.",
        "Slip → Violation → Lapse",
        "Slip → Lapse → Violation",
        "Lapse → Slip → Violation",
        "1. Slip — execution error despite a correct intention. 2. Violation — intentional departure from a known rule. 3. Lapse — unintentional memory failure."
      ],
      [
        "9.8",
        "Which sequence identifies all three clues in order? I. A planned action is forgotten after an interruption. II. fall in detection performance during prolonged monitoring. III. A sender checks the repeat and confirms it matches the instruction.",
        "Lapse → Vigilance decrement → Closed-loop communication",
        "Vigilance decrement → Lapse → Closed-loop communication",
        "Lapse → Closed-loop communication → Vigilance decrement",
        "1. Lapse — unintentional memory failure. 2. Vigilance decrement — fall in detection performance during prolonged monitoring. 3. Closed-loop communication — exchange ending with verification of understanding."
      ],
      [
        "9.8",
        "Which sequence identifies all three clues in order? I. A person deliberately chooses the wrong formula believing it is correct. II. one sound making another harder to hear. III. Repeated short sleep is followed by slower responses.",
        "Mistake → Masking → Fatigue",
        "Masking → Mistake → Fatigue",
        "Mistake → Fatigue → Masking",
        "1. Mistake — incorrect plan or judgement carried out as intended. 2. Masking — one sound making another harder to hear. 3. Fatigue — reduced capacity following inadequate recovery."
      ],
      [
        "9.8",
        "Which sequence identifies all three clues in order? I. A person knowingly ignores a required step. II. unintentional memory failure. III. Someone means to select A but accidentally touches B.",
        "Violation → Lapse → Slip",
        "Slip → Lapse → Violation",
        "Violation → Slip → Lapse",
        "1. Violation — intentional departure from a known rule. 2. Lapse — unintentional memory failure. 3. Slip — execution error despite a correct intention."
      ],
      [
        "9.9",
        "Which sequence identifies all three clues in order? I. Later observations test whether a change reduced the problem. II. unwanted brightness reducing useful contrast. III. The receiver repeats a bay number for the sender to check.",
        "Safety assurance → Glare → Read-back",
        "Read-back → Safety assurance → Glare",
        "Safety assurance → Read-back → Glare",
        "1. Safety assurance — monitoring whether risk controls remain effective. 2. Glare — unwanted brightness reducing useful contrast. 3. Read-back — receiver repeating the message content."
      ],
      [
        "9.10",
        "Which sequence identifies all three clues in order? I. A familiar task receives less scrutiny because it has always gone well. II. execution error despite a correct intention. III. An approaching deadline encourages rushed judgement.",
        "Complacency → Slip → Time pressure",
        "Slip → Complacency → Time pressure",
        "Complacency → Time pressure → Slip",
        "1. Complacency — excessive confidence after repeated success. 2. Slip — execution error despite a correct intention. 3. Time pressure — perceived shortage of time relative to demand."
      ]
    ]
  ],
  "10": [
    [
      [
        "10.1",
        "Which term best fits this description? Location of Part-66 in the continuing airworthiness regulation.",
        "Annex III of Regulation 1321/2014",
        "GM",
        "B1.2",
        "Annex III of Regulation 1321/2014 — location of Part-66 in the continuing airworthiness regulation. A reader seeks the annex containing maintenance licence requirements."
      ],
      [
        "10.1",
        "Which term best fits this description? Location of Part-147 in the continuing airworthiness regulation.",
        "Annex IV of Regulation 1321/2014",
        "AMC",
        "Annex III of Regulation 1321/2014",
        "Annex IV of Regulation 1321/2014 — location of Part-147 in the continuing airworthiness regulation. A reader needs the annex on approved maintenance training organisations."
      ],
      [
        "10.1",
        "Which term best fits this description? Acceptable means of compliance.",
        "AMC",
        "Annex IV of Regulation 1321/2014",
        "Annex III of Regulation 1321/2014",
        "AMC — acceptable means of compliance. Guidance describes an accepted way to demonstrate conformity with a rule."
      ],
      [
        "10.1",
        "Which term best fits this description? Guidance material.",
        "GM",
        "B1.3",
        "B1.2",
        "GM — guidance material. An explanatory publication helps interpret a requirement."
      ],
      [
        "10.2",
        "Which term best fits this description? Licence subcategory for turbine aeroplanes.",
        "B1.1",
        "B1.2",
        "B1.4",
        "B1.1 — licence subcategory for turbine aeroplanes. A learner selects the B1 stream for jet aeroplanes."
      ],
      [
        "10.2",
        "Which term best fits this description? Licence subcategory for piston aeroplanes.",
        "B1.2",
        "B2",
        "AMC",
        "B1.2 — licence subcategory for piston aeroplanes. A learner selects the B1 stream for reciprocating-engine aeroplanes."
      ],
      [
        "10.2",
        "Which term best fits this description? Licence subcategory for turbine helicopters.",
        "B1.3",
        "B2",
        "B1.2",
        "B1.3 — licence subcategory for turbine helicopters. A learner selects the B1 stream for turboshaft helicopters."
      ],
      [
        "10.2",
        "Which term best fits this description? Licence subcategory for piston helicopters.",
        "B1.4",
        "B1.3",
        "B1.1",
        "B1.4 — licence subcategory for piston helicopters. A learner selects the B1 stream for reciprocating-engine helicopters."
      ],
      [
        "10.2",
        "Which term best fits this description? Avionics and electrical maintenance licence category distinct from B2L.",
        "B2",
        "B1.4",
        "B1.3",
        "B2 — avionics and electrical maintenance licence category distinct from B2L. A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category."
      ],
      [
        "10.2",
        "Which term best fits this description? Organisation-issued scope for certifying duties.",
        "Certification authorisation",
        "B2",
        "MOE",
        "Certification authorisation — organisation-issued scope for certifying duties. An employer records the activities a qualified individual may certify within its approval."
      ],
      [
        "10.3",
        "Which term best fits this description? Approved maintenance organisation requirements in Annex II.",
        "Part-145",
        "MOE",
        "B1.3",
        "Part-145 — approved maintenance organisation requirements in Annex II. An organisation seeks the regulatory Part governing a Part-145 maintenance approval."
      ],
      [
        "10.3",
        "Which term best fits this description? Maintenance organisation exposition.",
        "MOE",
        "Certification authorisation",
        "MEL",
        "MOE — maintenance organisation exposition. An approved maintenance organisation describes its structure and procedures in its exposition."
      ],
      [
        "10.4",
        "Which term best fits this description? Individuals exercising eligible certification privileges independently.",
        "Independent certifying staff",
        "MEL",
        "Certificate of airworthiness",
        "Independent certifying staff — individuals exercising eligible certification privileges independently. A question concerns individual certification outside a maintenance organisation under applicable conditions."
      ],
      [
        "10.5",
        "Which term best fits this description? Operator-specific minimum equipment list.",
        "MEL",
        "MOE",
        "Part-145",
        "MEL — operator-specific minimum equipment list. An operator consults its own approved equipment dispatch provisions."
      ],
      [
        "10.5",
        "Which term best fits this description? Master minimum equipment list.",
        "MMEL",
        "Certificate of airworthiness",
        "MOE",
        "MMEL — master minimum equipment list. An operator needs the master basis from which its specific list is developed."
      ],
      [
        "10.6",
        "Which term best fits this description? Approval associated with a type design.",
        "Type certificate",
        "CAMO",
        "MEL",
        "Type certificate — approval associated with a type design. A question concerns the approved design rather than a particular airframe."
      ],
      [
        "10.6",
        "Which term best fits this description? Airworthiness certificate for an individual aircraft.",
        "Certificate of airworthiness",
        "MMEL",
        "Airworthiness directive",
        "Certificate of airworthiness — airworthiness certificate for an individual aircraft. A document concerns one identified aircraft rather than the design family."
      ],
      [
        "10.7",
        "Which term best fits this description? Continuing airworthiness management organisation.",
        "CAMO",
        "Type certificate",
        "Certificate of airworthiness",
        "CAMO — continuing airworthiness management organisation. An organisation manages ongoing airworthiness tasks under Part-CAMO."
      ],
      [
        "10.7",
        "Which term best fits this description? Mandatory measure addressing an unsafe condition within its applicability.",
        "Airworthiness directive",
        "Corrective action",
        "Certificate of airworthiness",
        "Airworthiness directive — mandatory measure addressing an unsafe condition within its applicability. An authority mandates action for identified affected products."
      ],
      [
        "10.7",
        "Which term best fits this description? Organised schedule of applicable maintenance tasks and intervals.",
        "Aircraft maintenance programme",
        "CAMO",
        "Certificate of airworthiness",
        "Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals. Planned tasks are listed with their recurring intervals."
      ],
      [
        "10.8",
        "Which term best fits this description? Action resolving a detected nonconformity itself.",
        "Correction",
        "Bilateral agreement",
        "Integrity",
        "Correction — action resolving a detected nonconformity itself. An individual incorrect record is corrected."
      ],
      [
        "10.8",
        "Which term best fits this description? Action addressing the cause of a nonconformity.",
        "Corrective action",
        "Airworthiness directive",
        "Integrity",
        "Corrective action — action addressing the cause of a nonconformity. A process is changed to prevent recurrence across future records."
      ],
      [
        "10.9",
        "Which term best fits this description? Arrangement defining recognition between jurisdictions.",
        "Bilateral agreement",
        "Corrective action",
        "Aircraft maintenance programme",
        "Bilateral agreement — arrangement defining recognition between jurisdictions. The acceptance of foreign approvals depends on agreed scope between authorities."
      ],
      [
        "10.10",
        "Which term best fits this description? Protection against improper modification of information.",
        "Integrity",
        "Corrective action",
        "Bilateral agreement",
        "Integrity — protection against improper modification of information. A record is changed without authorisation."
      ],
      [
        "10.10",
        "Which term best fits this description? Information being accessible when legitimately required.",
        "Availability",
        "Bilateral agreement",
        "Integrity",
        "Availability — information being accessible when legitimately required. A service outage prevents authorised staff reading current documents."
      ]
    ],
    [
      [
        "10.1",
        "A reader seeks the annex containing maintenance licence requirements. Which concept does this illustrate?",
        "Annex III of Regulation 1321/2014",
        "GM",
        "B2",
        "Annex III of Regulation 1321/2014 — location of Part-66 in the continuing airworthiness regulation. A reader seeks the annex containing maintenance licence requirements."
      ],
      [
        "10.1",
        "A reader needs the annex on approved maintenance training organisations. Which concept does this illustrate?",
        "Annex IV of Regulation 1321/2014",
        "B1.2",
        "AMC",
        "Annex IV of Regulation 1321/2014 — location of Part-147 in the continuing airworthiness regulation. A reader needs the annex on approved maintenance training organisations."
      ],
      [
        "10.1",
        "Guidance describes an accepted way to demonstrate conformity with a rule. Which concept does this illustrate?",
        "AMC",
        "B1.1",
        "B1.2",
        "AMC — acceptable means of compliance. Guidance describes an accepted way to demonstrate conformity with a rule."
      ],
      [
        "10.1",
        "An explanatory publication helps interpret a requirement. Which concept does this illustrate?",
        "GM",
        "B1.1",
        "B1.2",
        "GM — guidance material. An explanatory publication helps interpret a requirement."
      ],
      [
        "10.2",
        "A learner selects the B1 stream for jet aeroplanes. Which concept does this illustrate?",
        "B1.1",
        "GM",
        "B2",
        "B1.1 — licence subcategory for turbine aeroplanes. A learner selects the B1 stream for jet aeroplanes."
      ],
      [
        "10.2",
        "A learner selects the B1 stream for reciprocating-engine aeroplanes. Which concept does this illustrate?",
        "B1.2",
        "B2",
        "B1.4",
        "B1.2 — licence subcategory for piston aeroplanes. A learner selects the B1 stream for reciprocating-engine aeroplanes."
      ],
      [
        "10.2",
        "A learner selects the B1 stream for turboshaft helicopters. Which concept does this illustrate?",
        "B1.3",
        "GM",
        "AMC",
        "B1.3 — licence subcategory for turbine helicopters. A learner selects the B1 stream for turboshaft helicopters."
      ],
      [
        "10.2",
        "A learner selects the B1 stream for reciprocating-engine helicopters. Which concept does this illustrate?",
        "B1.4",
        "MOE",
        "B1.3",
        "B1.4 — licence subcategory for piston helicopters. A learner selects the B1 stream for reciprocating-engine helicopters."
      ],
      [
        "10.2",
        "A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category. Which concept does this illustrate?",
        "B2",
        "B1.1",
        "B1.2",
        "B2 — avionics and electrical maintenance licence category distinct from B2L. A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category."
      ],
      [
        "10.2",
        "An employer records the activities a qualified individual may certify within its approval. Which concept does this illustrate?",
        "Certification authorisation",
        "B2",
        "Independent certifying staff",
        "Certification authorisation — organisation-issued scope for certifying duties. An employer records the activities a qualified individual may certify within its approval."
      ],
      [
        "10.3",
        "An organisation seeks the regulatory Part governing a Part-145 maintenance approval. Which concept does this illustrate?",
        "Part-145",
        "MMEL",
        "B1.3",
        "Part-145 — approved maintenance organisation requirements in Annex II. An organisation seeks the regulatory Part governing a Part-145 maintenance approval."
      ],
      [
        "10.3",
        "An approved maintenance organisation describes its structure and procedures in its exposition. Which concept does this illustrate?",
        "MOE",
        "Independent certifying staff",
        "MMEL",
        "MOE — maintenance organisation exposition. An approved maintenance organisation describes its structure and procedures in its exposition."
      ],
      [
        "10.4",
        "A question concerns individual certification outside a maintenance organisation under applicable conditions. Which concept does this illustrate?",
        "Independent certifying staff",
        "B1.4",
        "Type certificate",
        "Independent certifying staff — individuals exercising eligible certification privileges independently. A question concerns individual certification outside a maintenance organisation under applicable conditions."
      ],
      [
        "10.5",
        "An operator consults its own approved equipment dispatch provisions. Which concept does this illustrate?",
        "MEL",
        "CAMO",
        "MMEL",
        "MEL — operator-specific minimum equipment list. An operator consults its own approved equipment dispatch provisions."
      ],
      [
        "10.5",
        "An operator needs the master basis from which its specific list is developed. Which concept does this illustrate?",
        "MMEL",
        "MOE",
        "MEL",
        "MMEL — master minimum equipment list. An operator needs the master basis from which its specific list is developed."
      ],
      [
        "10.6",
        "A question concerns the approved design rather than a particular airframe. Which concept does this illustrate?",
        "Type certificate",
        "MEL",
        "Correction",
        "Type certificate — approval associated with a type design. A question concerns the approved design rather than a particular airframe."
      ],
      [
        "10.6",
        "A document concerns one identified aircraft rather than the design family. Which concept does this illustrate?",
        "Certificate of airworthiness",
        "Correction",
        "CAMO",
        "Certificate of airworthiness — airworthiness certificate for an individual aircraft. A document concerns one identified aircraft rather than the design family."
      ],
      [
        "10.7",
        "An organisation manages ongoing airworthiness tasks under Part-CAMO. Which concept does this illustrate?",
        "CAMO",
        "Aircraft maintenance programme",
        "Certificate of airworthiness",
        "CAMO — continuing airworthiness management organisation. An organisation manages ongoing airworthiness tasks under Part-CAMO."
      ],
      [
        "10.7",
        "An authority mandates action for identified affected products. Which concept does this illustrate?",
        "Airworthiness directive",
        "Aircraft maintenance programme",
        "Corrective action",
        "Airworthiness directive — mandatory measure addressing an unsafe condition within its applicability. An authority mandates action for identified affected products."
      ],
      [
        "10.7",
        "Planned tasks are listed with their recurring intervals. Which concept does this illustrate?",
        "Aircraft maintenance programme",
        "Bilateral agreement",
        "Correction",
        "Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals. Planned tasks are listed with their recurring intervals."
      ],
      [
        "10.8",
        "An individual incorrect record is corrected. Which concept does this illustrate?",
        "Correction",
        "Corrective action",
        "Availability",
        "Correction — action resolving a detected nonconformity itself. An individual incorrect record is corrected."
      ],
      [
        "10.8",
        "A process is changed to prevent recurrence across future records. Which concept does this illustrate?",
        "Corrective action",
        "Correction",
        "Bilateral agreement",
        "Corrective action — action addressing the cause of a nonconformity. A process is changed to prevent recurrence across future records."
      ],
      [
        "10.9",
        "The acceptance of foreign approvals depends on agreed scope between authorities. Which concept does this illustrate?",
        "Bilateral agreement",
        "Airworthiness directive",
        "Integrity",
        "Bilateral agreement — arrangement defining recognition between jurisdictions. The acceptance of foreign approvals depends on agreed scope between authorities."
      ],
      [
        "10.10",
        "A record is changed without authorisation. Which concept does this illustrate?",
        "Integrity",
        "Aircraft maintenance programme",
        "Availability",
        "Integrity — protection against improper modification of information. A record is changed without authorisation."
      ],
      [
        "10.10",
        "A service outage prevents authorised staff reading current documents. Which concept does this illustrate?",
        "Availability",
        "Integrity",
        "Aircraft maintenance programme",
        "Availability — information being accessible when legitimately required. A service outage prevents authorised staff reading current documents."
      ]
    ],
    [
      [
        "10.1",
        "Which observation best illustrates Annex III of Regulation 1321/2014?",
        "A reader seeks the annex containing maintenance licence requirements.",
        "An employer records the activities a qualified individual may certify within its approval.",
        "An explanatory publication helps interpret a requirement.",
        "Annex III of Regulation 1321/2014 — location of Part-66 in the continuing airworthiness regulation. A reader seeks the annex containing maintenance licence requirements."
      ],
      [
        "10.1",
        "Which observation best illustrates Annex IV of Regulation 1321/2014?",
        "A reader needs the annex on approved maintenance training organisations.",
        "A service outage prevents authorised staff reading current documents.",
        "A process is changed to prevent recurrence across future records.",
        "Annex IV of Regulation 1321/2014 — location of Part-147 in the continuing airworthiness regulation. A reader needs the annex on approved maintenance training organisations."
      ],
      [
        "10.1",
        "Which observation best illustrates AMC?",
        "Guidance describes an accepted way to demonstrate conformity with a rule.",
        "An operator needs the master basis from which its specific list is developed.",
        "A document concerns one identified aircraft rather than the design family.",
        "AMC — acceptable means of compliance. Guidance describes an accepted way to demonstrate conformity with a rule."
      ],
      [
        "10.1",
        "Which observation best illustrates GM?",
        "An explanatory publication helps interpret a requirement.",
        "A reader needs the annex on approved maintenance training organisations.",
        "An employer records the activities a qualified individual may certify within its approval.",
        "GM — guidance material. An explanatory publication helps interpret a requirement."
      ],
      [
        "10.2",
        "Which observation best illustrates B1.1?",
        "A learner selects the B1 stream for jet aeroplanes.",
        "A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category.",
        "An organisation manages ongoing airworthiness tasks under Part-CAMO.",
        "B1.1 — licence subcategory for turbine aeroplanes. A learner selects the B1 stream for jet aeroplanes."
      ],
      [
        "10.2",
        "Which observation best illustrates B1.2?",
        "A learner selects the B1 stream for reciprocating-engine aeroplanes.",
        "Planned tasks are listed with their recurring intervals.",
        "The acceptance of foreign approvals depends on agreed scope between authorities.",
        "B1.2 — licence subcategory for piston aeroplanes. A learner selects the B1 stream for reciprocating-engine aeroplanes."
      ],
      [
        "10.2",
        "Which observation best illustrates B1.3?",
        "A learner selects the B1 stream for turboshaft helicopters.",
        "An explanatory publication helps interpret a requirement.",
        "Planned tasks are listed with their recurring intervals.",
        "B1.3 — licence subcategory for turbine helicopters. A learner selects the B1 stream for turboshaft helicopters."
      ],
      [
        "10.2",
        "Which observation best illustrates B1.4?",
        "A learner selects the B1 stream for reciprocating-engine helicopters.",
        "A question concerns individual certification outside a maintenance organisation under applicable conditions.",
        "An operator needs the master basis from which its specific list is developed.",
        "B1.4 — licence subcategory for piston helicopters. A learner selects the B1 stream for reciprocating-engine helicopters."
      ],
      [
        "10.2",
        "Which observation best illustrates B2?",
        "A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category.",
        "An explanatory publication helps interpret a requirement.",
        "A document concerns one identified aircraft rather than the design family.",
        "B2 — avionics and electrical maintenance licence category distinct from B2L. A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category."
      ],
      [
        "10.2",
        "Which observation best illustrates Certification authorisation?",
        "An employer records the activities a qualified individual may certify within its approval.",
        "A learner selects the B1 stream for reciprocating-engine helicopters.",
        "A learner selects the B1 stream for jet aeroplanes.",
        "Certification authorisation — organisation-issued scope for certifying duties. An employer records the activities a qualified individual may certify within its approval."
      ],
      [
        "10.3",
        "Which observation best illustrates Part-145?",
        "An organisation seeks the regulatory Part governing a Part-145 maintenance approval.",
        "A process is changed to prevent recurrence across future records.",
        "An employer records the activities a qualified individual may certify within its approval.",
        "Part-145 — approved maintenance organisation requirements in Annex II. An organisation seeks the regulatory Part governing a Part-145 maintenance approval."
      ],
      [
        "10.3",
        "Which observation best illustrates MOE?",
        "An approved maintenance organisation describes its structure and procedures in its exposition.",
        "The acceptance of foreign approvals depends on agreed scope between authorities.",
        "A reader seeks the annex containing maintenance licence requirements.",
        "MOE — maintenance organisation exposition. An approved maintenance organisation describes its structure and procedures in its exposition."
      ],
      [
        "10.4",
        "Which observation best illustrates Independent certifying staff?",
        "A question concerns individual certification outside a maintenance organisation under applicable conditions.",
        "A reader needs the annex on approved maintenance training organisations.",
        "An operator needs the master basis from which its specific list is developed.",
        "Independent certifying staff — individuals exercising eligible certification privileges independently. A question concerns individual certification outside a maintenance organisation under applicable conditions."
      ],
      [
        "10.5",
        "Which observation best illustrates MEL?",
        "An operator consults its own approved equipment dispatch provisions.",
        "A learner selects the B1 stream for turboshaft helicopters.",
        "A process is changed to prevent recurrence across future records.",
        "MEL — operator-specific minimum equipment list. An operator consults its own approved equipment dispatch provisions."
      ],
      [
        "10.5",
        "Which observation best illustrates MMEL?",
        "An operator needs the master basis from which its specific list is developed.",
        "An organisation manages ongoing airworthiness tasks under Part-CAMO.",
        "A reader needs the annex on approved maintenance training organisations.",
        "MMEL — master minimum equipment list. An operator needs the master basis from which its specific list is developed."
      ],
      [
        "10.6",
        "Which observation best illustrates Type certificate?",
        "A question concerns the approved design rather than a particular airframe.",
        "A process is changed to prevent recurrence across future records.",
        "An employer records the activities a qualified individual may certify within its approval.",
        "Type certificate — approval associated with a type design. A question concerns the approved design rather than a particular airframe."
      ],
      [
        "10.6",
        "Which observation best illustrates Certificate of airworthiness?",
        "A document concerns one identified aircraft rather than the design family.",
        "A learner selects the B1 stream for reciprocating-engine aeroplanes.",
        "An employer records the activities a qualified individual may certify within its approval.",
        "Certificate of airworthiness — airworthiness certificate for an individual aircraft. A document concerns one identified aircraft rather than the design family."
      ],
      [
        "10.7",
        "Which observation best illustrates CAMO?",
        "An organisation manages ongoing airworthiness tasks under Part-CAMO.",
        "A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category.",
        "A reader seeks the annex containing maintenance licence requirements.",
        "CAMO — continuing airworthiness management organisation. An organisation manages ongoing airworthiness tasks under Part-CAMO."
      ],
      [
        "10.7",
        "Which observation best illustrates Airworthiness directive?",
        "An authority mandates action for identified affected products.",
        "An individual incorrect record is corrected.",
        "A question concerns the approved design rather than a particular airframe.",
        "Airworthiness directive — mandatory measure addressing an unsafe condition within its applicability. An authority mandates action for identified affected products."
      ],
      [
        "10.7",
        "Which observation best illustrates Aircraft maintenance programme?",
        "Planned tasks are listed with their recurring intervals.",
        "An approved maintenance organisation describes its structure and procedures in its exposition.",
        "An organisation manages ongoing airworthiness tasks under Part-CAMO.",
        "Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals. Planned tasks are listed with their recurring intervals."
      ],
      [
        "10.8",
        "Which observation best illustrates Correction?",
        "An individual incorrect record is corrected.",
        "An organisation seeks the regulatory Part governing a Part-145 maintenance approval.",
        "An authority mandates action for identified affected products.",
        "Correction — action resolving a detected nonconformity itself. An individual incorrect record is corrected."
      ],
      [
        "10.8",
        "Which observation best illustrates Corrective action?",
        "A process is changed to prevent recurrence across future records.",
        "A record is changed without authorisation.",
        "An explanatory publication helps interpret a requirement.",
        "Corrective action — action addressing the cause of a nonconformity. A process is changed to prevent recurrence across future records."
      ],
      [
        "10.9",
        "Which observation best illustrates Bilateral agreement?",
        "The acceptance of foreign approvals depends on agreed scope between authorities.",
        "A learner selects the B1 stream for turboshaft helicopters.",
        "A process is changed to prevent recurrence across future records.",
        "Bilateral agreement — arrangement defining recognition between jurisdictions. The acceptance of foreign approvals depends on agreed scope between authorities."
      ],
      [
        "10.10",
        "Which observation best illustrates Integrity?",
        "A record is changed without authorisation.",
        "A process is changed to prevent recurrence across future records.",
        "An explanatory publication helps interpret a requirement.",
        "Integrity — protection against improper modification of information. A record is changed without authorisation."
      ],
      [
        "10.10",
        "Which observation best illustrates Availability?",
        "A service outage prevents authorised staff reading current documents.",
        "An approved maintenance organisation describes its structure and procedures in its exposition.",
        "An organisation manages ongoing airworthiness tasks under Part-CAMO.",
        "Availability — information being accessible when legitimately required. A service outage prevents authorised staff reading current documents."
      ]
    ],
    [
      [
        "10.1",
        "Check the entries for GM, B1.4, Annex III of Regulation 1321/2014. Which pairing needs correction?",
        "Annex III of Regulation 1321/2014 — organisation-issued scope for certifying duties",
        "GM — guidance material",
        "B1.4 — licence subcategory for piston helicopters",
        "The mismatched description belongs to Certification authorisation. Annex III of Regulation 1321/2014 — location of Part-66 in the continuing airworthiness regulation. A reader seeks the annex containing maintenance licence requirements."
      ],
      [
        "10.1",
        "Match these observations in order. (1) A reader needs the annex on approved maintenance training organisations. (2) A reader seeks the annex containing maintenance licence requirements.",
        "Annex IV of Regulation 1321/2014 → Annex III of Regulation 1321/2014",
        "Annex III of Regulation 1321/2014 → Annex IV of Regulation 1321/2014",
        "GM → Annex III of Regulation 1321/2014",
        "Annex IV of Regulation 1321/2014 — location of Part-147 in the continuing airworthiness regulation. A reader needs the annex on approved maintenance training organisations. Annex III of Regulation 1321/2014 — location of Part-66 in the continuing airworthiness regulation."
      ],
      [
        "10.1",
        "Check the entries for AMC, B1.1, B1.3. Which pairing needs correction?",
        "AMC — location of Part-147 in the continuing airworthiness regulation",
        "B1.1 — licence subcategory for turbine aeroplanes",
        "B1.3 — licence subcategory for turbine helicopters",
        "The mismatched description belongs to Annex IV of Regulation 1321/2014. AMC — acceptable means of compliance. Guidance describes an accepted way to demonstrate conformity with a rule."
      ],
      [
        "10.1",
        "Match these observations in order. (1) An explanatory publication helps interpret a requirement. (2) A learner selects the B1 stream for reciprocating-engine helicopters.",
        "GM → B1.4",
        "B1.4 → GM",
        "B1.1 → B1.4",
        "GM — guidance material. An explanatory publication helps interpret a requirement. B1.4 — licence subcategory for piston helicopters."
      ],
      [
        "10.2",
        "Check the entries for Certification authorisation, B1.2, B1.1. Which pairing needs correction?",
        "B1.1 — operator-specific minimum equipment list",
        "Certification authorisation — organisation-issued scope for certifying duties",
        "B1.2 — licence subcategory for piston aeroplanes",
        "The mismatched description belongs to MEL. B1.1 — licence subcategory for turbine aeroplanes. A learner selects the B1 stream for jet aeroplanes."
      ],
      [
        "10.2",
        "Match these observations in order. (1) A learner selects the B1 stream for reciprocating-engine aeroplanes. (2) A learner selects the B1 stream for jet aeroplanes.",
        "B1.2 → B1.1",
        "B1.1 → B1.2",
        "Certification authorisation → B1.1",
        "B1.2 — licence subcategory for piston aeroplanes. A learner selects the B1 stream for reciprocating-engine aeroplanes. B1.1 — licence subcategory for turbine aeroplanes."
      ],
      [
        "10.2",
        "Check the entries for B2, Part-145, B1.3. Which pairing needs correction?",
        "B1.3 — protection against improper modification of information",
        "Part-145 — approved maintenance organisation requirements in Annex II",
        "B2 — avionics and electrical maintenance licence category distinct from B2L",
        "The mismatched description belongs to Integrity. B1.3 — licence subcategory for turbine helicopters. A learner selects the B1 stream for turboshaft helicopters."
      ],
      [
        "10.2",
        "Match these observations in order. (1) A learner selects the B1 stream for reciprocating-engine helicopters. (2) A question concerns individual certification outside a maintenance organisation under applicable conditions.",
        "B1.4 → Independent certifying staff",
        "Independent certifying staff → B1.4",
        "B1.2 → Independent certifying staff",
        "B1.4 — licence subcategory for piston helicopters. A learner selects the B1 stream for reciprocating-engine helicopters. Independent certifying staff — individuals exercising eligible certification privileges independently."
      ],
      [
        "10.2",
        "Check the entries for B2, MEL, B1.3. Which pairing needs correction?",
        "B2 — approval associated with a type design",
        "MEL — operator-specific minimum equipment list",
        "B1.3 — licence subcategory for turbine helicopters",
        "The mismatched description belongs to Type certificate. B2 — avionics and electrical maintenance licence category distinct from B2L. A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category."
      ],
      [
        "10.2",
        "Match these observations in order. (1) An employer records the activities a qualified individual may certify within its approval. (2) An approved maintenance organisation describes its structure and procedures in its exposition.",
        "Certification authorisation → MOE",
        "MOE → Certification authorisation",
        "B1.4 → MOE",
        "Certification authorisation — organisation-issued scope for certifying duties. An employer records the activities a qualified individual may certify within its approval. MOE — maintenance organisation exposition."
      ],
      [
        "10.3",
        "Check the entries for B1.4, Part-145, B2. Which pairing needs correction?",
        "Part-145 — action addressing the cause of a nonconformity",
        "B1.4 — licence subcategory for piston helicopters",
        "B2 — avionics and electrical maintenance licence category distinct from B2L",
        "The mismatched description belongs to Corrective action. Part-145 — approved maintenance organisation requirements in Annex II. An organisation seeks the regulatory Part governing a Part-145 maintenance approval."
      ],
      [
        "10.3",
        "Match these observations in order. (1) An approved maintenance organisation describes its structure and procedures in its exposition. (2) A learner selects the B1 stream for reciprocating-engine aeroplanes.",
        "MOE → B1.2",
        "B1.2 → MOE",
        "MMEL → B1.2",
        "MOE — maintenance organisation exposition. An approved maintenance organisation describes its structure and procedures in its exposition. B1.2 — licence subcategory for piston aeroplanes."
      ],
      [
        "10.4",
        "Check the entries for Independent certifying staff, Certification authorisation, B2. Which pairing needs correction?",
        "Independent certifying staff — action resolving a detected nonconformity itself",
        "B2 — avionics and electrical maintenance licence category distinct from B2L",
        "Certification authorisation — organisation-issued scope for certifying duties",
        "The mismatched description belongs to Correction. Independent certifying staff — individuals exercising eligible certification privileges independently. A question concerns individual certification outside a maintenance organisation under applicable conditions."
      ],
      [
        "10.5",
        "Match these observations in order. (1) An operator consults its own approved equipment dispatch provisions. (2) An employer records the activities a qualified individual may certify within its approval.",
        "MEL → Certification authorisation",
        "Certification authorisation → MEL",
        "Part-145 → Certification authorisation",
        "MEL — operator-specific minimum equipment list. An operator consults its own approved equipment dispatch provisions. Certification authorisation — organisation-issued scope for certifying duties."
      ],
      [
        "10.5",
        "Check the entries for MMEL, Independent certifying staff, Certificate of airworthiness. Which pairing needs correction?",
        "MMEL — avionics and electrical maintenance licence category distinct from B2L",
        "Independent certifying staff — individuals exercising eligible certification privileges independently",
        "Certificate of airworthiness — airworthiness certificate for an individual aircraft",
        "The mismatched description belongs to B2. MMEL — master minimum equipment list. An operator needs the master basis from which its specific list is developed."
      ],
      [
        "10.6",
        "Match these observations in order. (1) A question concerns the approved design rather than a particular airframe. (2) An operator consults its own approved equipment dispatch provisions.",
        "Type certificate → MEL",
        "MEL → Type certificate",
        "Airworthiness directive → MEL",
        "Type certificate — approval associated with a type design. A question concerns the approved design rather than a particular airframe. MEL — operator-specific minimum equipment list."
      ],
      [
        "10.6",
        "Check the entries for MMEL, Aircraft maintenance programme, Certificate of airworthiness. Which pairing needs correction?",
        "Certificate of airworthiness — acceptable means of compliance",
        "MMEL — master minimum equipment list",
        "Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals",
        "The mismatched description belongs to AMC. Certificate of airworthiness — airworthiness certificate for an individual aircraft. A document concerns one identified aircraft rather than the design family."
      ],
      [
        "10.7",
        "Match these observations in order. (1) An organisation manages ongoing airworthiness tasks under Part-CAMO. (2) An individual incorrect record is corrected.",
        "CAMO → Correction",
        "Correction → CAMO",
        "Aircraft maintenance programme → Correction",
        "CAMO — continuing airworthiness management organisation. An organisation manages ongoing airworthiness tasks under Part-CAMO. Correction — action resolving a detected nonconformity itself."
      ],
      [
        "10.7",
        "Check the entries for CAMO, Airworthiness directive, Correction. Which pairing needs correction?",
        "Airworthiness directive — action addressing the cause of a nonconformity",
        "CAMO — continuing airworthiness management organisation",
        "Correction — action resolving a detected nonconformity itself",
        "The mismatched description belongs to Corrective action. Airworthiness directive — mandatory measure addressing an unsafe condition within its applicability. An authority mandates action for identified affected products."
      ],
      [
        "10.7",
        "Match these observations in order. (1) Planned tasks are listed with their recurring intervals. (2) A process is changed to prevent recurrence across future records.",
        "Aircraft maintenance programme → Corrective action",
        "Corrective action → Aircraft maintenance programme",
        "MMEL → Corrective action",
        "Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals. Planned tasks are listed with their recurring intervals. Corrective action — action addressing the cause of a nonconformity."
      ],
      [
        "10.8",
        "Check the entries for Airworthiness directive, Certificate of airworthiness, Correction. Which pairing needs correction?",
        "Correction — guidance material",
        "Certificate of airworthiness — airworthiness certificate for an individual aircraft",
        "Airworthiness directive — mandatory measure addressing an unsafe condition within its applicability",
        "The mismatched description belongs to GM. Correction — action resolving a detected nonconformity itself. An individual incorrect record is corrected."
      ],
      [
        "10.8",
        "Match these observations in order. (1) A process is changed to prevent recurrence across future records. (2) An individual incorrect record is corrected.",
        "Corrective action → Correction",
        "Correction → Corrective action",
        "Aircraft maintenance programme → Correction",
        "Corrective action — action addressing the cause of a nonconformity. A process is changed to prevent recurrence across future records. Correction — action resolving a detected nonconformity itself."
      ],
      [
        "10.9",
        "Check the entries for Type certificate, Aircraft maintenance programme, Bilateral agreement. Which pairing needs correction?",
        "Bilateral agreement — avionics and electrical maintenance licence category distinct from B2L",
        "Type certificate — approval associated with a type design",
        "Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals",
        "The mismatched description belongs to B2. Bilateral agreement — arrangement defining recognition between jurisdictions. The acceptance of foreign approvals depends on agreed scope between authorities."
      ],
      [
        "10.10",
        "Match these observations in order. (1) A record is changed without authorisation. (2) A document concerns one identified aircraft rather than the design family.",
        "Integrity → Certificate of airworthiness",
        "Certificate of airworthiness → Integrity",
        "Availability → Certificate of airworthiness",
        "Integrity — protection against improper modification of information. A record is changed without authorisation. Certificate of airworthiness — airworthiness certificate for an individual aircraft."
      ],
      [
        "10.10",
        "Check the entries for Availability, Certificate of airworthiness, Corrective action. Which pairing needs correction?",
        "Availability — action resolving a detected nonconformity itself",
        "Corrective action — action addressing the cause of a nonconformity",
        "Certificate of airworthiness — airworthiness certificate for an individual aircraft",
        "The mismatched description belongs to Correction. Availability — information being accessible when legitimately required. A service outage prevents authorised staff reading current documents."
      ]
    ],
    [
      [
        "10.1",
        "Which sequence identifies all three clues in order? I. A reader seeks the annex containing maintenance licence requirements. II. individuals exercising eligible certification privileges independently. III. An organisation seeks the regulatory Part governing a Part-145 maintenance approval.",
        "Annex III of Regulation 1321/2014 → Independent certifying staff → Part-145",
        "Annex III of Regulation 1321/2014 → Part-145 → Independent certifying staff",
        "Independent certifying staff → Part-145 → Annex III of Regulation 1321/2014",
        "1. Annex III of Regulation 1321/2014 — location of Part-66 in the continuing airworthiness regulation. 2. Independent certifying staff — individuals exercising eligible certification privileges independently. 3. Part-145 — approved maintenance organisation requirements in Annex II."
      ],
      [
        "10.1",
        "Which sequence identifies all three clues in order? I. A reader needs the annex on approved maintenance training organisations. II. licence subcategory for piston aeroplanes. III. An organisation seeks the regulatory Part governing a Part-145 maintenance approval.",
        "Annex IV of Regulation 1321/2014 → B1.2 → Part-145",
        "B1.2 → Annex IV of Regulation 1321/2014 → Part-145",
        "Part-145 → Annex IV of Regulation 1321/2014 → B1.2",
        "1. Annex IV of Regulation 1321/2014 — location of Part-147 in the continuing airworthiness regulation. 2. B1.2 — licence subcategory for piston aeroplanes. 3. Part-145 — approved maintenance organisation requirements in Annex II."
      ],
      [
        "10.1",
        "Which sequence identifies all three clues in order? I. Guidance describes an accepted way to demonstrate conformity with a rule. II. guidance material. III. A reader needs the annex on approved maintenance training organisations.",
        "AMC → GM → Annex IV of Regulation 1321/2014",
        "AMC → Annex IV of Regulation 1321/2014 → GM",
        "Annex IV of Regulation 1321/2014 → GM → AMC",
        "1. AMC — acceptable means of compliance. 2. GM — guidance material. 3. Annex IV of Regulation 1321/2014 — location of Part-147 in the continuing airworthiness regulation."
      ],
      [
        "10.1",
        "Which sequence identifies all three clues in order? I. An explanatory publication helps interpret a requirement. II. individuals exercising eligible certification privileges independently. III. A learner selects the B1 stream for reciprocating-engine helicopters.",
        "GM → Independent certifying staff → B1.4",
        "B1.4 → GM → Independent certifying staff",
        "B1.4 → Independent certifying staff → GM",
        "1. GM — guidance material. 2. Independent certifying staff — individuals exercising eligible certification privileges independently. 3. B1.4 — licence subcategory for piston helicopters."
      ],
      [
        "10.2",
        "Which sequence identifies all three clues in order? I. A learner selects the B1 stream for jet aeroplanes. II. location of Part-147 in the continuing airworthiness regulation. III. An employer records the activities a qualified individual may certify within its approval.",
        "B1.1 → Annex IV of Regulation 1321/2014 → Certification authorisation",
        "B1.1 → Certification authorisation → Annex IV of Regulation 1321/2014",
        "Annex IV of Regulation 1321/2014 → B1.1 → Certification authorisation",
        "1. B1.1 — licence subcategory for turbine aeroplanes. 2. Annex IV of Regulation 1321/2014 — location of Part-147 in the continuing airworthiness regulation. 3. Certification authorisation — organisation-issued scope for certifying duties."
      ],
      [
        "10.2",
        "Which sequence identifies all three clues in order? I. A learner selects the B1 stream for reciprocating-engine aeroplanes. II. licence subcategory for piston helicopters. III. An organisation seeks the regulatory Part governing a Part-145 maintenance approval.",
        "B1.2 → B1.4 → Part-145",
        "B1.4 → B1.2 → Part-145",
        "Part-145 → B1.4 → B1.2",
        "1. B1.2 — licence subcategory for piston aeroplanes. 2. B1.4 — licence subcategory for piston helicopters. 3. Part-145 — approved maintenance organisation requirements in Annex II."
      ],
      [
        "10.2",
        "Which sequence identifies all three clues in order? I. A learner selects the B1 stream for turboshaft helicopters. II. guidance material. III. A learner selects the B1 stream for jet aeroplanes.",
        "B1.3 → GM → B1.1",
        "B1.1 → B1.3 → GM",
        "B1.3 → B1.1 → GM",
        "1. B1.3 — licence subcategory for turbine helicopters. 2. GM — guidance material. 3. B1.1 — licence subcategory for turbine aeroplanes."
      ],
      [
        "10.2",
        "Which sequence identifies all three clues in order? I. A learner selects the B1 stream for reciprocating-engine helicopters. II. avionics and electrical maintenance licence category distinct from B2L. III. A learner selects the B1 stream for jet aeroplanes.",
        "B1.4 → B2 → B1.1",
        "B1.4 → B1.1 → B2",
        "B1.1 → B2 → B1.4",
        "1. B1.4 — licence subcategory for piston helicopters. 2. B2 — avionics and electrical maintenance licence category distinct from B2L. 3. B1.1 — licence subcategory for turbine aeroplanes."
      ],
      [
        "10.2",
        "Which sequence identifies all three clues in order? I. A syllabus combines aircraft systems module 13 with propulsion module 14 for the full avionics category. II. licence subcategory for piston helicopters. III. A learner selects the B1 stream for reciprocating-engine aeroplanes.",
        "B2 → B1.4 → B1.2",
        "B2 → B1.2 → B1.4",
        "B1.2 → B2 → B1.4",
        "1. B2 — avionics and electrical maintenance licence category distinct from B2L. 2. B1.4 — licence subcategory for piston helicopters. 3. B1.2 — licence subcategory for piston aeroplanes."
      ],
      [
        "10.2",
        "Which sequence identifies all three clues in order? I. An employer records the activities a qualified individual may certify within its approval. II. avionics and electrical maintenance licence category distinct from B2L. III. A learner selects the B1 stream for reciprocating-engine aeroplanes.",
        "Certification authorisation → B2 → B1.2",
        "Certification authorisation → B1.2 → B2",
        "B2 → B1.2 → Certification authorisation",
        "1. Certification authorisation — organisation-issued scope for certifying duties. 2. B2 — avionics and electrical maintenance licence category distinct from B2L. 3. B1.2 — licence subcategory for piston aeroplanes."
      ],
      [
        "10.3",
        "Which sequence identifies all three clues in order? I. An organisation seeks the regulatory Part governing a Part-145 maintenance approval. II. avionics and electrical maintenance licence category distinct from B2L. III. A learner selects the B1 stream for turboshaft helicopters.",
        "Part-145 → B2 → B1.3",
        "B2 → B1.3 → Part-145",
        "Part-145 → B1.3 → B2",
        "1. Part-145 — approved maintenance organisation requirements in Annex II. 2. B2 — avionics and electrical maintenance licence category distinct from B2L. 3. B1.3 — licence subcategory for turbine helicopters."
      ],
      [
        "10.3",
        "Which sequence identifies all three clues in order? I. An approved maintenance organisation describes its structure and procedures in its exposition. II. individuals exercising eligible certification privileges independently. III. A learner selects the B1 stream for turboshaft helicopters.",
        "MOE → Independent certifying staff → B1.3",
        "Independent certifying staff → MOE → B1.3",
        "B1.3 → Independent certifying staff → MOE",
        "1. MOE — maintenance organisation exposition. 2. Independent certifying staff — individuals exercising eligible certification privileges independently. 3. B1.3 — licence subcategory for turbine helicopters."
      ],
      [
        "10.4",
        "Which sequence identifies all three clues in order? I. A question concerns individual certification outside a maintenance organisation under applicable conditions. II. master minimum equipment list. III. An approved maintenance organisation describes its structure and procedures in its exposition.",
        "Independent certifying staff → MMEL → MOE",
        "MMEL → Independent certifying staff → MOE",
        "MMEL → MOE → Independent certifying staff",
        "1. Independent certifying staff — individuals exercising eligible certification privileges independently. 2. MMEL — master minimum equipment list. 3. MOE — maintenance organisation exposition."
      ],
      [
        "10.5",
        "Which sequence identifies all three clues in order? I. An operator consults its own approved equipment dispatch provisions. II. individuals exercising eligible certification privileges independently. III. An employer records the activities a qualified individual may certify within its approval.",
        "MEL → Independent certifying staff → Certification authorisation",
        "Certification authorisation → MEL → Independent certifying staff",
        "Independent certifying staff → MEL → Certification authorisation",
        "1. MEL — operator-specific minimum equipment list. 2. Independent certifying staff — individuals exercising eligible certification privileges independently. 3. Certification authorisation — organisation-issued scope for certifying duties."
      ],
      [
        "10.5",
        "Which sequence identifies all three clues in order? I. An operator needs the master basis from which its specific list is developed. II. individuals exercising eligible certification privileges independently. III. An approved maintenance organisation describes its structure and procedures in its exposition.",
        "MMEL → Independent certifying staff → MOE",
        "MOE → Independent certifying staff → MMEL",
        "MOE → MMEL → Independent certifying staff",
        "1. MMEL — master minimum equipment list. 2. Independent certifying staff — individuals exercising eligible certification privileges independently. 3. MOE — maintenance organisation exposition."
      ],
      [
        "10.6",
        "Which sequence identifies all three clues in order? I. A question concerns the approved design rather than a particular airframe. II. action addressing the cause of a nonconformity. III. An organisation seeks the regulatory Part governing a Part-145 maintenance approval.",
        "Type certificate → Corrective action → Part-145",
        "Part-145 → Type certificate → Corrective action",
        "Type certificate → Part-145 → Corrective action",
        "1. Type certificate — approval associated with a type design. 2. Corrective action — action addressing the cause of a nonconformity. 3. Part-145 — approved maintenance organisation requirements in Annex II."
      ],
      [
        "10.6",
        "Which sequence identifies all three clues in order? I. A document concerns one identified aircraft rather than the design family. II. approved maintenance organisation requirements in Annex II. III. An organisation manages ongoing airworthiness tasks under Part-CAMO.",
        "Certificate of airworthiness → Part-145 → CAMO",
        "CAMO → Part-145 → Certificate of airworthiness",
        "CAMO → Certificate of airworthiness → Part-145",
        "1. Certificate of airworthiness — airworthiness certificate for an individual aircraft. 2. Part-145 — approved maintenance organisation requirements in Annex II. 3. CAMO — continuing airworthiness management organisation."
      ],
      [
        "10.7",
        "Which sequence identifies all three clues in order? I. An organisation manages ongoing airworthiness tasks under Part-CAMO. II. maintenance organisation exposition. III. An individual incorrect record is corrected.",
        "CAMO → MOE → Correction",
        "Correction → MOE → CAMO",
        "Correction → CAMO → MOE",
        "1. CAMO — continuing airworthiness management organisation. 2. MOE — maintenance organisation exposition. 3. Correction — action resolving a detected nonconformity itself."
      ],
      [
        "10.7",
        "Which sequence identifies all three clues in order? I. An authority mandates action for identified affected products. II. arrangement defining recognition between jurisdictions. III. Planned tasks are listed with their recurring intervals.",
        "Airworthiness directive → Bilateral agreement → Aircraft maintenance programme",
        "Airworthiness directive → Aircraft maintenance programme → Bilateral agreement",
        "Bilateral agreement → Airworthiness directive → Aircraft maintenance programme",
        "1. Airworthiness directive — mandatory measure addressing an unsafe condition within its applicability. 2. Bilateral agreement — arrangement defining recognition between jurisdictions. 3. Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals."
      ],
      [
        "10.7",
        "Which sequence identifies all three clues in order? I. Planned tasks are listed with their recurring intervals. II. protection against improper modification of information. III. A process is changed to prevent recurrence across future records.",
        "Aircraft maintenance programme → Integrity → Corrective action",
        "Corrective action → Integrity → Aircraft maintenance programme",
        "Integrity → Corrective action → Aircraft maintenance programme",
        "1. Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals. 2. Integrity — protection against improper modification of information. 3. Corrective action — action addressing the cause of a nonconformity."
      ],
      [
        "10.8",
        "Which sequence identifies all three clues in order? I. An individual incorrect record is corrected. II. arrangement defining recognition between jurisdictions. III. Planned tasks are listed with their recurring intervals.",
        "Correction → Bilateral agreement → Aircraft maintenance programme",
        "Aircraft maintenance programme → Bilateral agreement → Correction",
        "Bilateral agreement → Aircraft maintenance programme → Correction",
        "1. Correction — action resolving a detected nonconformity itself. 2. Bilateral agreement — arrangement defining recognition between jurisdictions. 3. Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals."
      ],
      [
        "10.8",
        "Which sequence identifies all three clues in order? I. A process is changed to prevent recurrence across future records. II. action resolving a detected nonconformity itself. III. An operator consults its own approved equipment dispatch provisions.",
        "Corrective action → Correction → MEL",
        "Correction → MEL → Corrective action",
        "Correction → Corrective action → MEL",
        "1. Corrective action — action addressing the cause of a nonconformity. 2. Correction — action resolving a detected nonconformity itself. 3. MEL — operator-specific minimum equipment list."
      ],
      [
        "10.9",
        "Which sequence identifies all three clues in order? I. The acceptance of foreign approvals depends on agreed scope between authorities. II. organised schedule of applicable maintenance tasks and intervals. III. An organisation manages ongoing airworthiness tasks under Part-CAMO.",
        "Bilateral agreement → Aircraft maintenance programme → CAMO",
        "CAMO → Bilateral agreement → Aircraft maintenance programme",
        "Bilateral agreement → CAMO → Aircraft maintenance programme",
        "1. Bilateral agreement — arrangement defining recognition between jurisdictions. 2. Aircraft maintenance programme — organised schedule of applicable maintenance tasks and intervals. 3. CAMO — continuing airworthiness management organisation."
      ],
      [
        "10.10",
        "Which sequence identifies all three clues in order? I. A record is changed without authorisation. II. continuing airworthiness management organisation. III. A question concerns individual certification outside a maintenance organisation under applicable conditions.",
        "Integrity → CAMO → Independent certifying staff",
        "CAMO → Independent certifying staff → Integrity",
        "Integrity → Independent certifying staff → CAMO",
        "1. Integrity — protection against improper modification of information. 2. CAMO — continuing airworthiness management organisation. 3. Independent certifying staff — individuals exercising eligible certification privileges independently."
      ],
      [
        "10.10",
        "Which sequence identifies all three clues in order? I. A service outage prevents authorised staff reading current documents. II. action addressing the cause of a nonconformity. III. An operator needs the master basis from which its specific list is developed.",
        "Availability → Corrective action → MMEL",
        "Corrective action → MMEL → Availability",
        "Availability → MMEL → Corrective action",
        "1. Availability — information being accessible when legitimately required. 2. Corrective action — action addressing the cause of a nonconformity. 3. MMEL — master minimum equipment list."
      ]
    ]
  ],
  "11": [
    [
      [
        "11.1",
        "Which term best fits this description? Trailing-edge device increasing wing lift capability.",
        "High-lift flap",
        "Vertical stabiliser",
        "Frame",
        "High-lift flap — trailing-edge device increasing wing lift capability. A trailing-edge surface changes effective wing camber."
      ],
      [
        "11.2",
        "Which term best fits this description? Longitudinal skin stiffener.",
        "Stringer",
        "Rib",
        "Spar",
        "Stringer — longitudinal skin stiffener. A long narrow reinforcement helps a skin panel resist buckling."
      ],
      [
        "11.3.1",
        "Which term best fits this description? Transverse fuselage member.",
        "Frame",
        "Stringer",
        "Spar",
        "Frame — transverse fuselage member. A ring-like member maintains the fuselage cross-section."
      ],
      [
        "11.3.2",
        "Which term best fits this description? Principal spanwise wing bending member.",
        "Spar",
        "Rib",
        "Frame",
        "Spar — principal spanwise wing bending member. A major beam carries wing bending towards the root."
      ],
      [
        "11.3.2",
        "Which term best fits this description? Chordwise wing profile member.",
        "Rib",
        "Spar",
        "Frame",
        "Rib — chordwise wing profile member. A transverse wing member preserves the local aerofoil shape."
      ],
      [
        "11.3.3",
        "Which term best fits this description? Fixed directional stabilising surface.",
        "Vertical stabiliser",
        "Stringer",
        "Aileron",
        "Vertical stabiliser — fixed directional stabilising surface. A fin contributes a restoring yaw tendency."
      ],
      [
        "11.3.4",
        "Which term best fits this description? Primary conventional roll surface.",
        "Aileron",
        "Pylon",
        "Spar",
        "Aileron — primary conventional roll surface. Opposite wing surfaces deflect differentially."
      ],
      [
        "11.3.5",
        "Which term best fits this description? Engine attachment structure.",
        "Pylon",
        "Outflow valve",
        "Barometric altimeter",
        "Pylon — engine attachment structure. Engine loads pass from a suspended installation into the wing."
      ],
      [
        "11.4",
        "Which term best fits this description? Device regulating discharge from a pressurised cabin.",
        "Outflow valve",
        "Flight management system",
        "Vertical stabiliser",
        "Outflow valve — device regulating discharge from a pressurised cabin. Changing air discharge alters cabin pressure at a given inflow."
      ],
      [
        "11.5.1",
        "Which term best fits this description? Instrument deriving altitude from static pressure.",
        "Barometric altimeter",
        "Seat track",
        "Flight management system",
        "Barometric altimeter — instrument deriving altitude from static pressure. Indicated altitude changes with the pressure reference setting."
      ],
      [
        "11.5.2",
        "Which term best fits this description? Computer system integrating flight planning and navigation functions.",
        "Flight management system",
        "Busbar",
        "Outflow valve",
        "Flight management system — computer system integrating flight planning and navigation functions. Stored route legs are compared with an estimated position."
      ],
      [
        "11.6",
        "Which term best fits this description? Common power distribution conductor.",
        "Busbar",
        "Seat track",
        "Elevator",
        "Busbar — common power distribution conductor. Several parallel loads receive a supply through a shared distribution point."
      ],
      [
        "11.7",
        "Which term best fits this description? Floor rail providing seat attachment locations.",
        "Seat track",
        "Transfer pump",
        "Flight management system",
        "Seat track — floor rail providing seat attachment locations. Seat fittings transfer occupant loads into a longitudinal floor rail."
      ],
      [
        "11.8",
        "Which term best fits this description? Sensor responding to combustion products in air.",
        "Smoke detector",
        "Busbar",
        "Flight management system",
        "Smoke detector — sensor responding to combustion products in air. Airborne particles affect an optical sensing chamber."
      ],
      [
        "11.9",
        "Which term best fits this description? Conventional primary pitch control surface.",
        "Elevator",
        "Transfer pump",
        "Hydraulic actuator",
        "Elevator — conventional primary pitch control surface. A movable horizontal tail surface creates a pitching moment."
      ],
      [
        "11.10",
        "Which term best fits this description? Device moving fuel between tanks.",
        "Transfer pump",
        "Seat track",
        "Oleo-pneumatic strut",
        "Transfer pump — device moving fuel between tanks. Tank mass distribution changes without direct engine consumption."
      ],
      [
        "11.11",
        "Which term best fits this description? Converter of pressurised liquid energy into movement.",
        "Hydraulic actuator",
        "Anti-icing",
        "Elevator",
        "Hydraulic actuator — converter of pressurised liquid energy into movement. A pressure difference moves a piston and rod."
      ],
      [
        "11.12",
        "Which term best fits this description? Prevention of ice accretion.",
        "Anti-icing",
        "Hydraulic actuator",
        "Position lights",
        "Anti-icing — prevention of ice accretion. A surface is protected against ice forming in the first place."
      ],
      [
        "11.13",
        "Which term best fits this description? Landing gear energy absorber using gas and liquid.",
        "Oleo-pneumatic strut",
        "Anti-icing",
        "Position lights",
        "Oleo-pneumatic strut — landing gear energy absorber using gas and liquid. Compressed gas provides spring action while restricted liquid flow provides damping."
      ],
      [
        "11.14",
        "Which term best fits this description? Lights indicating orientation to observers.",
        "Position lights",
        "Central maintenance system",
        "Oleo-pneumatic strut",
        "Position lights — lights indicating orientation to observers. An observer infers relative orientation from coloured navigation lights."
      ],
      [
        "11.15",
        "Which term best fits this description? Oxygen contribution to total gas pressure.",
        "Oxygen partial pressure",
        "Oleo-pneumatic strut",
        "Position lights",
        "Oxygen partial pressure — oxygen contribution to total gas pressure. At unchanged oxygen fraction this pressure falls with total pressure."
      ],
      [
        "11.16",
        "Which term best fits this description? Energy distribution using compressed gas.",
        "Pneumatic supply",
        "Potable water system",
        "Integrated modular avionics",
        "Pneumatic supply — energy distribution using compressed gas. An aircraft service receives pressurised air through ducts."
      ],
      [
        "11.17",
        "Which term best fits this description? Distribution of water suitable for drinking.",
        "Potable water system",
        "Integrated modular avionics",
        "Position lights",
        "Potable water system — distribution of water suitable for drinking. Fresh water is supplied to a galley separately from waste."
      ],
      [
        "11.18",
        "Which term best fits this description? Integrated collection of equipment fault reports.",
        "Central maintenance system",
        "Oleo-pneumatic strut",
        "Oxygen partial pressure",
        "Central maintenance system — integrated collection of equipment fault reports. Multiple units report stored maintenance messages to one interface."
      ],
      [
        "11.19",
        "Which term best fits this description? Hosting avionics functions on shared processing modules.",
        "Integrated modular avionics",
        "Central maintenance system",
        "Pneumatic supply",
        "Integrated modular avionics — hosting avionics functions on shared processing modules. Separate application partitions share physical computing resources."
      ]
    ],
    [
      [
        "11.1",
        "A trailing-edge surface changes effective wing camber. Which concept does this illustrate?",
        "High-lift flap",
        "Stringer",
        "Aileron",
        "High-lift flap — trailing-edge device increasing wing lift capability. A trailing-edge surface changes effective wing camber."
      ],
      [
        "11.2",
        "A long narrow reinforcement helps a skin panel resist buckling. Which concept does this illustrate?",
        "Stringer",
        "Vertical stabiliser",
        "Aileron",
        "Stringer — longitudinal skin stiffener. A long narrow reinforcement helps a skin panel resist buckling."
      ],
      [
        "11.3.1",
        "A ring-like member maintains the fuselage cross-section. Which concept does this illustrate?",
        "Frame",
        "Stringer",
        "Rib",
        "Frame — transverse fuselage member. A ring-like member maintains the fuselage cross-section."
      ],
      [
        "11.3.2",
        "A major beam carries wing bending towards the root. Which concept does this illustrate?",
        "Spar",
        "High-lift flap",
        "Frame",
        "Spar — principal spanwise wing bending member. A major beam carries wing bending towards the root."
      ],
      [
        "11.3.2",
        "A transverse wing member preserves the local aerofoil shape. Which concept does this illustrate?",
        "Rib",
        "Pylon",
        "Outflow valve",
        "Rib — chordwise wing profile member. A transverse wing member preserves the local aerofoil shape."
      ],
      [
        "11.3.3",
        "A fin contributes a restoring yaw tendency. Which concept does this illustrate?",
        "Vertical stabiliser",
        "Outflow valve",
        "Stringer",
        "Vertical stabiliser — fixed directional stabilising surface. A fin contributes a restoring yaw tendency."
      ],
      [
        "11.3.4",
        "Opposite wing surfaces deflect differentially. Which concept does this illustrate?",
        "Aileron",
        "Flight management system",
        "Outflow valve",
        "Aileron — primary conventional roll surface. Opposite wing surfaces deflect differentially."
      ],
      [
        "11.3.5",
        "Engine loads pass from a suspended installation into the wing. Which concept does this illustrate?",
        "Pylon",
        "Aileron",
        "Seat track",
        "Pylon — engine attachment structure. Engine loads pass from a suspended installation into the wing."
      ],
      [
        "11.4",
        "Changing air discharge alters cabin pressure at a given inflow. Which concept does this illustrate?",
        "Outflow valve",
        "Barometric altimeter",
        "Rib",
        "Outflow valve — device regulating discharge from a pressurised cabin. Changing air discharge alters cabin pressure at a given inflow."
      ],
      [
        "11.5.1",
        "Indicated altitude changes with the pressure reference setting. Which concept does this illustrate?",
        "Barometric altimeter",
        "Vertical stabiliser",
        "Pylon",
        "Barometric altimeter — instrument deriving altitude from static pressure. Indicated altitude changes with the pressure reference setting."
      ],
      [
        "11.5.2",
        "Stored route legs are compared with an estimated position. Which concept does this illustrate?",
        "Flight management system",
        "Busbar",
        "Elevator",
        "Flight management system — computer system integrating flight planning and navigation functions. Stored route legs are compared with an estimated position."
      ],
      [
        "11.6",
        "Several parallel loads receive a supply through a shared distribution point. Which concept does this illustrate?",
        "Busbar",
        "Seat track",
        "Flight management system",
        "Busbar — common power distribution conductor. Several parallel loads receive a supply through a shared distribution point."
      ],
      [
        "11.7",
        "Seat fittings transfer occupant loads into a longitudinal floor rail. Which concept does this illustrate?",
        "Seat track",
        "Elevator",
        "Barometric altimeter",
        "Seat track — floor rail providing seat attachment locations. Seat fittings transfer occupant loads into a longitudinal floor rail."
      ],
      [
        "11.8",
        "Airborne particles affect an optical sensing chamber. Which concept does this illustrate?",
        "Smoke detector",
        "Barometric altimeter",
        "Anti-icing",
        "Smoke detector — sensor responding to combustion products in air. Airborne particles affect an optical sensing chamber."
      ],
      [
        "11.9",
        "A movable horizontal tail surface creates a pitching moment. Which concept does this illustrate?",
        "Elevator",
        "Seat track",
        "Smoke detector",
        "Elevator — conventional primary pitch control surface. A movable horizontal tail surface creates a pitching moment."
      ],
      [
        "11.10",
        "Tank mass distribution changes without direct engine consumption. Which concept does this illustrate?",
        "Transfer pump",
        "Smoke detector",
        "Hydraulic actuator",
        "Transfer pump — device moving fuel between tanks. Tank mass distribution changes without direct engine consumption."
      ],
      [
        "11.11",
        "A pressure difference moves a piston and rod. Which concept does this illustrate?",
        "Hydraulic actuator",
        "Elevator",
        "Position lights",
        "Hydraulic actuator — converter of pressurised liquid energy into movement. A pressure difference moves a piston and rod."
      ],
      [
        "11.12",
        "A surface is protected against ice forming in the first place. Which concept does this illustrate?",
        "Anti-icing",
        "Transfer pump",
        "Oxygen partial pressure",
        "Anti-icing — prevention of ice accretion. A surface is protected against ice forming in the first place."
      ],
      [
        "11.13",
        "Compressed gas provides spring action while restricted liquid flow provides damping. Which concept does this illustrate?",
        "Oleo-pneumatic strut",
        "Anti-icing",
        "Hydraulic actuator",
        "Oleo-pneumatic strut — landing gear energy absorber using gas and liquid. Compressed gas provides spring action while restricted liquid flow provides damping."
      ],
      [
        "11.14",
        "An observer infers relative orientation from coloured navigation lights. Which concept does this illustrate?",
        "Position lights",
        "Oxygen partial pressure",
        "Anti-icing",
        "Position lights — lights indicating orientation to observers. An observer infers relative orientation from coloured navigation lights."
      ],
      [
        "11.15",
        "At unchanged oxygen fraction this pressure falls with total pressure. Which concept does this illustrate?",
        "Oxygen partial pressure",
        "Hydraulic actuator",
        "Anti-icing",
        "Oxygen partial pressure — oxygen contribution to total gas pressure. At unchanged oxygen fraction this pressure falls with total pressure."
      ],
      [
        "11.16",
        "An aircraft service receives pressurised air through ducts. Which concept does this illustrate?",
        "Pneumatic supply",
        "Hydraulic actuator",
        "Integrated modular avionics",
        "Pneumatic supply — energy distribution using compressed gas. An aircraft service receives pressurised air through ducts."
      ],
      [
        "11.17",
        "Fresh water is supplied to a galley separately from waste. Which concept does this illustrate?",
        "Potable water system",
        "Pneumatic supply",
        "Central maintenance system",
        "Potable water system — distribution of water suitable for drinking. Fresh water is supplied to a galley separately from waste."
      ],
      [
        "11.18",
        "Multiple units report stored maintenance messages to one interface. Which concept does this illustrate?",
        "Central maintenance system",
        "Anti-icing",
        "Oxygen partial pressure",
        "Central maintenance system — integrated collection of equipment fault reports. Multiple units report stored maintenance messages to one interface."
      ],
      [
        "11.19",
        "Separate application partitions share physical computing resources. Which concept does this illustrate?",
        "Integrated modular avionics",
        "Position lights",
        "Oxygen partial pressure",
        "Integrated modular avionics — hosting avionics functions on shared processing modules. Separate application partitions share physical computing resources."
      ]
    ],
    [
      [
        "11.1",
        "Which observation best illustrates High-lift flap?",
        "A trailing-edge surface changes effective wing camber.",
        "Several parallel loads receive a supply through a shared distribution point.",
        "A pressure difference moves a piston and rod.",
        "High-lift flap — trailing-edge device increasing wing lift capability. A trailing-edge surface changes effective wing camber."
      ],
      [
        "11.2",
        "Which observation best illustrates Stringer?",
        "A long narrow reinforcement helps a skin panel resist buckling.",
        "Stored route legs are compared with an estimated position.",
        "Several parallel loads receive a supply through a shared distribution point.",
        "Stringer — longitudinal skin stiffener. A long narrow reinforcement helps a skin panel resist buckling."
      ],
      [
        "11.3.1",
        "A flat 0.4 m² panel has 78 kPa inside and 48 kPa outside. Find resultant normal force.",
        "12 kN",
        "9.6 kN",
        "14.4 kN",
        "(78 − 48) × 0.4 → 12 kN."
      ],
      [
        "11.3.2",
        "Which observation best illustrates Spar?",
        "A major beam carries wing bending towards the root.",
        "Seat fittings transfer occupant loads into a longitudinal floor rail.",
        "Indicated altitude changes with the pressure reference setting.",
        "Spar — principal spanwise wing bending member. A major beam carries wing bending towards the root."
      ],
      [
        "11.3.2",
        "Which observation best illustrates Rib?",
        "A transverse wing member preserves the local aerofoil shape.",
        "Seat fittings transfer occupant loads into a longitudinal floor rail.",
        "Fresh water is supplied to a galley separately from waste.",
        "Rib — chordwise wing profile member. A transverse wing member preserves the local aerofoil shape."
      ],
      [
        "11.3.3",
        "Which observation best illustrates Vertical stabiliser?",
        "A fin contributes a restoring yaw tendency.",
        "Compressed gas provides spring action while restricted liquid flow provides damping.",
        "A long narrow reinforcement helps a skin panel resist buckling.",
        "Vertical stabiliser — fixed directional stabilising surface. A fin contributes a restoring yaw tendency."
      ],
      [
        "11.3.4",
        "Which observation best illustrates Aileron?",
        "Opposite wing surfaces deflect differentially.",
        "An observer infers relative orientation from coloured navigation lights.",
        "Indicated altitude changes with the pressure reference setting.",
        "Aileron — primary conventional roll surface. Opposite wing surfaces deflect differentially."
      ],
      [
        "11.3.5",
        "Which observation best illustrates Pylon?",
        "Engine loads pass from a suspended installation into the wing.",
        "A trailing-edge surface changes effective wing camber.",
        "A pressure difference moves a piston and rod.",
        "Pylon — engine attachment structure. Engine loads pass from a suspended installation into the wing."
      ],
      [
        "11.4",
        "Which observation best illustrates Outflow valve?",
        "Changing air discharge alters cabin pressure at a given inflow.",
        "A major beam carries wing bending towards the root.",
        "Engine loads pass from a suspended installation into the wing.",
        "Outflow valve — device regulating discharge from a pressurised cabin. Changing air discharge alters cabin pressure at a given inflow."
      ],
      [
        "11.5.1",
        "Which observation best illustrates Barometric altimeter?",
        "Indicated altitude changes with the pressure reference setting.",
        "Opposite wing surfaces deflect differentially.",
        "Multiple units report stored maintenance messages to one interface.",
        "Barometric altimeter — instrument deriving altitude from static pressure. Indicated altitude changes with the pressure reference setting."
      ],
      [
        "11.5.2",
        "Which observation best illustrates Flight management system?",
        "Stored route legs are compared with an estimated position.",
        "Seat fittings transfer occupant loads into a longitudinal floor rail.",
        "A long narrow reinforcement helps a skin panel resist buckling.",
        "Flight management system — computer system integrating flight planning and navigation functions. Stored route legs are compared with an estimated position."
      ],
      [
        "11.6",
        "Which observation best illustrates Busbar?",
        "Several parallel loads receive a supply through a shared distribution point.",
        "A surface is protected against ice forming in the first place.",
        "At unchanged oxygen fraction this pressure falls with total pressure.",
        "Busbar — common power distribution conductor. Several parallel loads receive a supply through a shared distribution point."
      ],
      [
        "11.7",
        "Which observation best illustrates Seat track?",
        "Seat fittings transfer occupant loads into a longitudinal floor rail.",
        "Compressed gas provides spring action while restricted liquid flow provides damping.",
        "Indicated altitude changes with the pressure reference setting.",
        "Seat track — floor rail providing seat attachment locations. Seat fittings transfer occupant loads into a longitudinal floor rail."
      ],
      [
        "11.8",
        "Which observation best illustrates Smoke detector?",
        "Airborne particles affect an optical sensing chamber.",
        "Several parallel loads receive a supply through a shared distribution point.",
        "A long narrow reinforcement helps a skin panel resist buckling.",
        "Smoke detector — sensor responding to combustion products in air. Airborne particles affect an optical sensing chamber."
      ],
      [
        "11.9",
        "Which observation best illustrates Elevator?",
        "A movable horizontal tail surface creates a pitching moment.",
        "Seat fittings transfer occupant loads into a longitudinal floor rail.",
        "An observer infers relative orientation from coloured navigation lights.",
        "Elevator — conventional primary pitch control surface. A movable horizontal tail surface creates a pitching moment."
      ],
      [
        "11.10",
        "Which observation best illustrates Transfer pump?",
        "Tank mass distribution changes without direct engine consumption.",
        "A surface is protected against ice forming in the first place.",
        "Seat fittings transfer occupant loads into a longitudinal floor rail.",
        "Transfer pump — device moving fuel between tanks. Tank mass distribution changes without direct engine consumption."
      ],
      [
        "11.11",
        "A 4 MPa pressure difference acts on a 5 cm² piston. Find ideal force.",
        "2000 N",
        "1600 N",
        "2400 N",
        "4,000,000 × 0.0005 → 2000 N."
      ],
      [
        "11.12",
        "Which observation best illustrates Anti-icing?",
        "A surface is protected against ice forming in the first place.",
        "At unchanged oxygen fraction this pressure falls with total pressure.",
        "Multiple units report stored maintenance messages to one interface.",
        "Anti-icing — prevention of ice accretion. A surface is protected against ice forming in the first place."
      ],
      [
        "11.13",
        "Which observation best illustrates Oleo-pneumatic strut?",
        "Compressed gas provides spring action while restricted liquid flow provides damping.",
        "A transverse wing member preserves the local aerofoil shape.",
        "A movable horizontal tail surface creates a pitching moment.",
        "Oleo-pneumatic strut — landing gear energy absorber using gas and liquid. Compressed gas provides spring action while restricted liquid flow provides damping."
      ],
      [
        "11.14",
        "Which observation best illustrates Position lights?",
        "An observer infers relative orientation from coloured navigation lights.",
        "Stored route legs are compared with an estimated position.",
        "A ring-like member maintains the fuselage cross-section.",
        "Position lights — lights indicating orientation to observers. An observer infers relative orientation from coloured navigation lights."
      ],
      [
        "11.15",
        "Which observation best illustrates Oxygen partial pressure?",
        "At unchanged oxygen fraction this pressure falls with total pressure.",
        "A pressure difference moves a piston and rod.",
        "A surface is protected against ice forming in the first place.",
        "Oxygen partial pressure — oxygen contribution to total gas pressure. At unchanged oxygen fraction this pressure falls with total pressure."
      ],
      [
        "11.16",
        "Which observation best illustrates Pneumatic supply?",
        "An aircraft service receives pressurised air through ducts.",
        "A surface is protected against ice forming in the first place.",
        "An observer infers relative orientation from coloured navigation lights.",
        "Pneumatic supply — energy distribution using compressed gas. An aircraft service receives pressurised air through ducts."
      ],
      [
        "11.17",
        "Which observation best illustrates Potable water system?",
        "Fresh water is supplied to a galley separately from waste.",
        "An observer infers relative orientation from coloured navigation lights.",
        "A pressure difference moves a piston and rod.",
        "Potable water system — distribution of water suitable for drinking. Fresh water is supplied to a galley separately from waste."
      ],
      [
        "11.18",
        "Which observation best illustrates Central maintenance system?",
        "Multiple units report stored maintenance messages to one interface.",
        "A ring-like member maintains the fuselage cross-section.",
        "A pressure difference moves a piston and rod.",
        "Central maintenance system — integrated collection of equipment fault reports. Multiple units report stored maintenance messages to one interface."
      ],
      [
        "11.19",
        "Which observation best illustrates Integrated modular avionics?",
        "Separate application partitions share physical computing resources.",
        "A pressure difference moves a piston and rod.",
        "A surface is protected against ice forming in the first place.",
        "Integrated modular avionics — hosting avionics functions on shared processing modules. Separate application partitions share physical computing resources."
      ]
    ],
    [
      [
        "11.1",
        "Check the entries for High-lift flap, Stringer, Pylon. Which pairing needs correction?",
        "High-lift flap — chordwise wing profile member",
        "Stringer — longitudinal skin stiffener",
        "Pylon — engine attachment structure",
        "The mismatched description belongs to Rib. High-lift flap — trailing-edge device increasing wing lift capability. A trailing-edge surface changes effective wing camber."
      ],
      [
        "11.2",
        "Match these observations in order. (1) A long narrow reinforcement helps a skin panel resist buckling. (2) Engine loads pass from a suspended installation into the wing.",
        "Stringer → Pylon",
        "Pylon → Stringer",
        "Frame → Pylon",
        "Stringer — longitudinal skin stiffener. A long narrow reinforcement helps a skin panel resist buckling. Pylon — engine attachment structure."
      ],
      [
        "11.3.1",
        "Check the entries for Frame, Outflow valve, Stringer. Which pairing needs correction?",
        "Frame — prevention of ice accretion",
        "Stringer — longitudinal skin stiffener",
        "Outflow valve — device regulating discharge from a pressurised cabin",
        "The mismatched description belongs to Anti-icing. Frame — transverse fuselage member. A ring-like member maintains the fuselage cross-section."
      ],
      [
        "11.3.2",
        "Two upward point loads of 2 kN and 3 kN act at 4 m and 6 m from a root. Find total moment magnitude.",
        "26 kN·m",
        "20.8 kN·m",
        "31.2 kN·m",
        "2 × 4 + 3 × 6 → 26 kN·m."
      ],
      [
        "11.3.2",
        "Check the entries for Barometric altimeter, Frame, Rib. Which pairing needs correction?",
        "Rib — hosting avionics functions on shared processing modules",
        "Barometric altimeter — instrument deriving altitude from static pressure",
        "Frame — transverse fuselage member",
        "The mismatched description belongs to Integrated modular avionics. Rib — chordwise wing profile member. A transverse wing member preserves the local aerofoil shape."
      ],
      [
        "11.3.3",
        "Match these observations in order. (1) A fin contributes a restoring yaw tendency. (2) Stored route legs are compared with an estimated position.",
        "Vertical stabiliser → Flight management system",
        "Flight management system → Vertical stabiliser",
        "Stringer → Flight management system",
        "Vertical stabiliser — fixed directional stabilising surface. A fin contributes a restoring yaw tendency. Flight management system — computer system integrating flight planning and navigation functions."
      ],
      [
        "11.3.4",
        "Check the entries for Flight management system, Barometric altimeter, Aileron. Which pairing needs correction?",
        "Aileron — device regulating discharge from a pressurised cabin",
        "Barometric altimeter — instrument deriving altitude from static pressure",
        "Flight management system — computer system integrating flight planning and navigation functions",
        "The mismatched description belongs to Outflow valve. Aileron — primary conventional roll surface. Opposite wing surfaces deflect differentially."
      ],
      [
        "11.3.5",
        "Match these observations in order. (1) Engine loads pass from a suspended installation into the wing. (2) A transverse wing member preserves the local aerofoil shape.",
        "Pylon → Rib",
        "Rib → Pylon",
        "Seat track → Rib",
        "Pylon — engine attachment structure. Engine loads pass from a suspended installation into the wing. Rib — chordwise wing profile member."
      ],
      [
        "11.4",
        "Check the entries for Seat track, Outflow valve, Pylon. Which pairing needs correction?",
        "Outflow valve — longitudinal skin stiffener",
        "Pylon — engine attachment structure",
        "Seat track — floor rail providing seat attachment locations",
        "The mismatched description belongs to Stringer. Outflow valve — device regulating discharge from a pressurised cabin. Changing air discharge alters cabin pressure at a given inflow."
      ],
      [
        "11.5.1",
        "Match these observations in order. (1) Indicated altitude changes with the pressure reference setting. (2) Airborne particles affect an optical sensing chamber.",
        "Barometric altimeter → Smoke detector",
        "Smoke detector → Barometric altimeter",
        "Outflow valve → Smoke detector",
        "Barometric altimeter — instrument deriving altitude from static pressure. Indicated altitude changes with the pressure reference setting. Smoke detector — sensor responding to combustion products in air."
      ],
      [
        "11.5.2",
        "Check the entries for Outflow valve, Flight management system, Aileron. Which pairing needs correction?",
        "Flight management system — distribution of water suitable for drinking",
        "Aileron — primary conventional roll surface",
        "Outflow valve — device regulating discharge from a pressurised cabin",
        "The mismatched description belongs to Potable water system. Flight management system — computer system integrating flight planning and navigation functions. Stored route legs are compared with an estimated position."
      ],
      [
        "11.6",
        "Match these observations in order. (1) Several parallel loads receive a supply through a shared distribution point. (2) Changing air discharge alters cabin pressure at a given inflow.",
        "Busbar → Outflow valve",
        "Outflow valve → Busbar",
        "Smoke detector → Outflow valve",
        "Busbar — common power distribution conductor. Several parallel loads receive a supply through a shared distribution point. Outflow valve — device regulating discharge from a pressurised cabin."
      ],
      [
        "11.7",
        "Check the entries for Transfer pump, Seat track, Elevator. Which pairing needs correction?",
        "Seat track — fixed directional stabilising surface",
        "Elevator — conventional primary pitch control surface",
        "Transfer pump — device moving fuel between tanks",
        "The mismatched description belongs to Vertical stabiliser. Seat track — floor rail providing seat attachment locations. Seat fittings transfer occupant loads into a longitudinal floor rail."
      ],
      [
        "11.8",
        "Match these observations in order. (1) Airborne particles affect an optical sensing chamber. (2) A surface is protected against ice forming in the first place.",
        "Smoke detector → Anti-icing",
        "Anti-icing → Smoke detector",
        "Busbar → Anti-icing",
        "Smoke detector — sensor responding to combustion products in air. Airborne particles affect an optical sensing chamber. Anti-icing — prevention of ice accretion."
      ],
      [
        "11.9",
        "Check the entries for Busbar, Transfer pump, Elevator. Which pairing needs correction?",
        "Elevator — energy distribution using compressed gas",
        "Transfer pump — device moving fuel between tanks",
        "Busbar — common power distribution conductor",
        "The mismatched description belongs to Pneumatic supply. Elevator — conventional primary pitch control surface. A movable horizontal tail surface creates a pitching moment."
      ],
      [
        "11.10",
        "Match these observations in order. (1) Tank mass distribution changes without direct engine consumption. (2) Airborne particles affect an optical sensing chamber.",
        "Transfer pump → Smoke detector",
        "Smoke detector → Transfer pump",
        "Oxygen partial pressure → Smoke detector",
        "Transfer pump — device moving fuel between tanks. Tank mass distribution changes without direct engine consumption. Smoke detector — sensor responding to combustion products in air."
      ],
      [
        "11.11",
        "Check the entries for Oxygen partial pressure, Hydraulic actuator, Seat track. Which pairing needs correction?",
        "Hydraulic actuator — conventional primary pitch control surface",
        "Seat track — floor rail providing seat attachment locations",
        "Oxygen partial pressure — oxygen contribution to total gas pressure",
        "The mismatched description belongs to Elevator. Hydraulic actuator — converter of pressurised liquid energy into movement. A pressure difference moves a piston and rod."
      ],
      [
        "11.12",
        "Match these observations in order. (1) A surface is protected against ice forming in the first place. (2) Tank mass distribution changes without direct engine consumption.",
        "Anti-icing → Transfer pump",
        "Transfer pump → Anti-icing",
        "Smoke detector → Transfer pump",
        "Anti-icing — prevention of ice accretion. A surface is protected against ice forming in the first place. Transfer pump — device moving fuel between tanks."
      ],
      [
        "11.13",
        "Check the entries for Transfer pump, Oleo-pneumatic strut, Anti-icing. Which pairing needs correction?",
        "Oleo-pneumatic strut — instrument deriving altitude from static pressure",
        "Transfer pump — device moving fuel between tanks",
        "Anti-icing — prevention of ice accretion",
        "The mismatched description belongs to Barometric altimeter. Oleo-pneumatic strut — landing gear energy absorber using gas and liquid. Compressed gas provides spring action while restricted liquid flow provides damping."
      ],
      [
        "11.14",
        "Match these observations in order. (1) An observer infers relative orientation from coloured navigation lights. (2) A surface is protected against ice forming in the first place.",
        "Position lights → Anti-icing",
        "Anti-icing → Position lights",
        "Pneumatic supply → Anti-icing",
        "Position lights — lights indicating orientation to observers. An observer infers relative orientation from coloured navigation lights. Anti-icing — prevention of ice accretion."
      ],
      [
        "11.15",
        "At 80 kPa total pressure and 21% oxygen, estimate dry oxygen partial pressure.",
        "16.8 kPa",
        "13.44 kPa",
        "20.16 kPa",
        "80 × 0.21 → 16.8 kPa."
      ],
      [
        "11.16",
        "Match these observations in order. (1) An aircraft service receives pressurised air through ducts. (2) Compressed gas provides spring action while restricted liquid flow provides damping.",
        "Pneumatic supply → Oleo-pneumatic strut",
        "Oleo-pneumatic strut → Pneumatic supply",
        "Hydraulic actuator → Oleo-pneumatic strut",
        "Pneumatic supply — energy distribution using compressed gas. An aircraft service receives pressurised air through ducts. Oleo-pneumatic strut — landing gear energy absorber using gas and liquid."
      ],
      [
        "11.17",
        "Check the entries for Position lights, Potable water system, Central maintenance system. Which pairing needs correction?",
        "Potable water system — longitudinal skin stiffener",
        "Position lights — lights indicating orientation to observers",
        "Central maintenance system — integrated collection of equipment fault reports",
        "The mismatched description belongs to Stringer. Potable water system — distribution of water suitable for drinking. Fresh water is supplied to a galley separately from waste."
      ],
      [
        "11.18",
        "Match these observations in order. (1) Multiple units report stored maintenance messages to one interface. (2) At unchanged oxygen fraction this pressure falls with total pressure.",
        "Central maintenance system → Oxygen partial pressure",
        "Oxygen partial pressure → Central maintenance system",
        "Position lights → Oxygen partial pressure",
        "Central maintenance system — integrated collection of equipment fault reports. Multiple units report stored maintenance messages to one interface. Oxygen partial pressure — oxygen contribution to total gas pressure."
      ],
      [
        "11.19",
        "Check the entries for Integrated modular avionics, Oxygen partial pressure, Pneumatic supply. Which pairing needs correction?",
        "Integrated modular avionics — instrument deriving altitude from static pressure",
        "Oxygen partial pressure — oxygen contribution to total gas pressure",
        "Pneumatic supply — energy distribution using compressed gas",
        "The mismatched description belongs to Barometric altimeter. Integrated modular avionics — hosting avionics functions on shared processing modules. Separate application partitions share physical computing resources."
      ]
    ],
    [
      [
        "11.1",
        "Which sequence identifies all three clues in order? I. A trailing-edge surface changes effective wing camber. II. primary conventional roll surface. III. A fin contributes a restoring yaw tendency.",
        "High-lift flap → Aileron → Vertical stabiliser",
        "High-lift flap → Vertical stabiliser → Aileron",
        "Aileron → Vertical stabiliser → High-lift flap",
        "1. High-lift flap — trailing-edge device increasing wing lift capability. 2. Aileron — primary conventional roll surface. 3. Vertical stabiliser — fixed directional stabilising surface."
      ],
      [
        "11.2",
        "Which sequence identifies all three clues in order? I. A long narrow reinforcement helps a skin panel resist buckling. II. engine attachment structure. III. Stored route legs are compared with an estimated position.",
        "Stringer → Pylon → Flight management system",
        "Stringer → Flight management system → Pylon",
        "Flight management system → Stringer → Pylon",
        "1. Stringer — longitudinal skin stiffener. 2. Pylon — engine attachment structure. 3. Flight management system — computer system integrating flight planning and navigation functions."
      ],
      [
        "11.3.1",
        "Which sequence identifies all three clues in order? I. A ring-like member maintains the fuselage cross-section. II. floor rail providing seat attachment locations. III. A major beam carries wing bending towards the root.",
        "Frame → Seat track → Spar",
        "Seat track → Frame → Spar",
        "Spar → Seat track → Frame",
        "1. Frame — transverse fuselage member. 2. Seat track — floor rail providing seat attachment locations. 3. Spar — principal spanwise wing bending member."
      ],
      [
        "11.3.2",
        "Which sequence identifies all three clues in order? I. A major beam carries wing bending towards the root. II. transverse fuselage member. III. A transverse wing member preserves the local aerofoil shape.",
        "Spar → Frame → Rib",
        "Frame → Spar → Rib",
        "Spar → Rib → Frame",
        "1. Spar — principal spanwise wing bending member. 2. Frame — transverse fuselage member. 3. Rib — chordwise wing profile member."
      ],
      [
        "11.3.2",
        "Which sequence identifies all three clues in order? I. A transverse wing member preserves the local aerofoil shape. II. floor rail providing seat attachment locations. III. Changing air discharge alters cabin pressure at a given inflow.",
        "Rib → Seat track → Outflow valve",
        "Seat track → Outflow valve → Rib",
        "Outflow valve → Rib → Seat track",
        "1. Rib — chordwise wing profile member. 2. Seat track — floor rail providing seat attachment locations. 3. Outflow valve — device regulating discharge from a pressurised cabin."
      ],
      [
        "11.3.3",
        "Which sequence identifies all three clues in order? I. A fin contributes a restoring yaw tendency. II. chordwise wing profile member. III. Engine loads pass from a suspended installation into the wing.",
        "Vertical stabiliser → Rib → Pylon",
        "Pylon → Rib → Vertical stabiliser",
        "Rib → Pylon → Vertical stabiliser",
        "1. Vertical stabiliser — fixed directional stabilising surface. 2. Rib — chordwise wing profile member. 3. Pylon — engine attachment structure."
      ],
      [
        "11.3.4",
        "Which sequence identifies all three clues in order? I. Opposite wing surfaces deflect differentially. II. chordwise wing profile member. III. Several parallel loads receive a supply through a shared distribution point.",
        "Aileron → Rib → Busbar",
        "Aileron → Busbar → Rib",
        "Busbar → Rib → Aileron",
        "1. Aileron — primary conventional roll surface. 2. Rib — chordwise wing profile member. 3. Busbar — common power distribution conductor."
      ],
      [
        "11.3.5",
        "Which sequence identifies all three clues in order? I. Engine loads pass from a suspended installation into the wing. II. computer system integrating flight planning and navigation functions. III. Indicated altitude changes with the pressure reference setting.",
        "Pylon → Flight management system → Barometric altimeter",
        "Flight management system → Barometric altimeter → Pylon",
        "Barometric altimeter → Flight management system → Pylon",
        "1. Pylon — engine attachment structure. 2. Flight management system — computer system integrating flight planning and navigation functions. 3. Barometric altimeter — instrument deriving altitude from static pressure."
      ],
      [
        "11.4",
        "Which sequence identifies all three clues in order? I. Changing air discharge alters cabin pressure at a given inflow. II. common power distribution conductor. III. Opposite wing surfaces deflect differentially.",
        "Outflow valve → Busbar → Aileron",
        "Aileron → Outflow valve → Busbar",
        "Busbar → Outflow valve → Aileron",
        "1. Outflow valve — device regulating discharge from a pressurised cabin. 2. Busbar — common power distribution conductor. 3. Aileron — primary conventional roll surface."
      ],
      [
        "11.5.1",
        "Which sequence identifies all three clues in order? I. Indicated altitude changes with the pressure reference setting. II. primary conventional roll surface. III. Several parallel loads receive a supply through a shared distribution point.",
        "Barometric altimeter → Aileron → Busbar",
        "Busbar → Barometric altimeter → Aileron",
        "Barometric altimeter → Busbar → Aileron",
        "1. Barometric altimeter — instrument deriving altitude from static pressure. 2. Aileron — primary conventional roll surface. 3. Busbar — common power distribution conductor."
      ],
      [
        "11.5.2",
        "Which sequence identifies all three clues in order? I. Stored route legs are compared with an estimated position. II. sensor responding to combustion products in air. III. Opposite wing surfaces deflect differentially.",
        "Flight management system → Smoke detector → Aileron",
        "Aileron → Flight management system → Smoke detector",
        "Smoke detector → Flight management system → Aileron",
        "1. Flight management system — computer system integrating flight planning and navigation functions. 2. Smoke detector — sensor responding to combustion products in air. 3. Aileron — primary conventional roll surface."
      ],
      [
        "11.6",
        "A 28 V bus feeds parallel loads of 3 A and 5 A. Find combined DC power.",
        "224 W",
        "179.2 W",
        "268.8 W",
        "28 × (3 + 5) → 224 W."
      ],
      [
        "11.7",
        "Which sequence identifies all three clues in order? I. Seat fittings transfer occupant loads into a longitudinal floor rail. II. engine attachment structure. III. Opposite wing surfaces deflect differentially.",
        "Seat track → Pylon → Aileron",
        "Aileron → Seat track → Pylon",
        "Pylon → Seat track → Aileron",
        "1. Seat track — floor rail providing seat attachment locations. 2. Pylon — engine attachment structure. 3. Aileron — primary conventional roll surface."
      ],
      [
        "11.8",
        "Which sequence identifies all three clues in order? I. Airborne particles affect an optical sensing chamber. II. prevention of ice accretion. III. Several parallel loads receive a supply through a shared distribution point.",
        "Smoke detector → Anti-icing → Busbar",
        "Busbar → Anti-icing → Smoke detector",
        "Anti-icing → Busbar → Smoke detector",
        "1. Smoke detector — sensor responding to combustion products in air. 2. Anti-icing — prevention of ice accretion. 3. Busbar — common power distribution conductor."
      ],
      [
        "11.9",
        "Which sequence identifies all three clues in order? I. A movable horizontal tail surface creates a pitching moment. II. instrument deriving altitude from static pressure. III. A pressure difference moves a piston and rod.",
        "Elevator → Barometric altimeter → Hydraulic actuator",
        "Elevator → Hydraulic actuator → Barometric altimeter",
        "Hydraulic actuator → Barometric altimeter → Elevator",
        "1. Elevator — conventional primary pitch control surface. 2. Barometric altimeter — instrument deriving altitude from static pressure. 3. Hydraulic actuator — converter of pressurised liquid energy into movement."
      ],
      [
        "11.10",
        "Which sequence identifies all three clues in order? I. Tank mass distribution changes without direct engine consumption. II. energy distribution using compressed gas. III. At unchanged oxygen fraction this pressure falls with total pressure.",
        "Transfer pump → Pneumatic supply → Oxygen partial pressure",
        "Oxygen partial pressure → Transfer pump → Pneumatic supply",
        "Pneumatic supply → Oxygen partial pressure → Transfer pump",
        "1. Transfer pump — device moving fuel between tanks. 2. Pneumatic supply — energy distribution using compressed gas. 3. Oxygen partial pressure — oxygen contribution to total gas pressure."
      ],
      [
        "11.11",
        "Which sequence identifies all three clues in order? I. A pressure difference moves a piston and rod. II. landing gear energy absorber using gas and liquid. III. Indicated altitude changes with the pressure reference setting.",
        "Hydraulic actuator → Oleo-pneumatic strut → Barometric altimeter",
        "Oleo-pneumatic strut → Barometric altimeter → Hydraulic actuator",
        "Barometric altimeter → Oleo-pneumatic strut → Hydraulic actuator",
        "1. Hydraulic actuator — converter of pressurised liquid energy into movement. 2. Oleo-pneumatic strut — landing gear energy absorber using gas and liquid. 3. Barometric altimeter — instrument deriving altitude from static pressure."
      ],
      [
        "11.12",
        "Which sequence identifies all three clues in order? I. A surface is protected against ice forming in the first place. II. distribution of water suitable for drinking. III. Seat fittings transfer occupant loads into a longitudinal floor rail.",
        "Anti-icing → Potable water system → Seat track",
        "Seat track → Anti-icing → Potable water system",
        "Seat track → Potable water system → Anti-icing",
        "1. Anti-icing — prevention of ice accretion. 2. Potable water system — distribution of water suitable for drinking. 3. Seat track — floor rail providing seat attachment locations."
      ],
      [
        "11.13",
        "Which sequence identifies all three clues in order? I. Compressed gas provides spring action while restricted liquid flow provides damping. II. lights indicating orientation to observers. III. A movable horizontal tail surface creates a pitching moment.",
        "Oleo-pneumatic strut → Position lights → Elevator",
        "Position lights → Oleo-pneumatic strut → Elevator",
        "Oleo-pneumatic strut → Elevator → Position lights",
        "1. Oleo-pneumatic strut — landing gear energy absorber using gas and liquid. 2. Position lights — lights indicating orientation to observers. 3. Elevator — conventional primary pitch control surface."
      ],
      [
        "11.14",
        "Which sequence identifies all three clues in order? I. An observer infers relative orientation from coloured navigation lights. II. energy distribution using compressed gas. III. Separate application partitions share physical computing resources.",
        "Position lights → Pneumatic supply → Integrated modular avionics",
        "Integrated modular avionics → Position lights → Pneumatic supply",
        "Position lights → Integrated modular avionics → Pneumatic supply",
        "1. Position lights — lights indicating orientation to observers. 2. Pneumatic supply — energy distribution using compressed gas. 3. Integrated modular avionics — hosting avionics functions on shared processing modules."
      ],
      [
        "11.15",
        "Which sequence identifies all three clues in order? I. At unchanged oxygen fraction this pressure falls with total pressure. II. energy distribution using compressed gas. III. Fresh water is supplied to a galley separately from waste.",
        "Oxygen partial pressure → Pneumatic supply → Potable water system",
        "Pneumatic supply → Oxygen partial pressure → Potable water system",
        "Pneumatic supply → Potable water system → Oxygen partial pressure",
        "1. Oxygen partial pressure — oxygen contribution to total gas pressure. 2. Pneumatic supply — energy distribution using compressed gas. 3. Potable water system — distribution of water suitable for drinking."
      ],
      [
        "11.16",
        "Which sequence identifies all three clues in order? I. An aircraft service receives pressurised air through ducts. II. common power distribution conductor. III. A surface is protected against ice forming in the first place.",
        "Pneumatic supply → Busbar → Anti-icing",
        "Busbar → Pneumatic supply → Anti-icing",
        "Anti-icing → Busbar → Pneumatic supply",
        "1. Pneumatic supply — energy distribution using compressed gas. 2. Busbar — common power distribution conductor. 3. Anti-icing — prevention of ice accretion."
      ],
      [
        "11.17",
        "Which sequence identifies all three clues in order? I. Fresh water is supplied to a galley separately from waste. II. oxygen contribution to total gas pressure. III. Separate application partitions share physical computing resources.",
        "Potable water system → Oxygen partial pressure → Integrated modular avionics",
        "Oxygen partial pressure → Potable water system → Integrated modular avionics",
        "Integrated modular avionics → Oxygen partial pressure → Potable water system",
        "1. Potable water system — distribution of water suitable for drinking. 2. Oxygen partial pressure — oxygen contribution to total gas pressure. 3. Integrated modular avionics — hosting avionics functions on shared processing modules."
      ],
      [
        "11.18",
        "Which sequence identifies all three clues in order? I. Multiple units report stored maintenance messages to one interface. II. energy distribution using compressed gas. III. Compressed gas provides spring action while restricted liquid flow provides damping.",
        "Central maintenance system → Pneumatic supply → Oleo-pneumatic strut",
        "Central maintenance system → Oleo-pneumatic strut → Pneumatic supply",
        "Pneumatic supply → Oleo-pneumatic strut → Central maintenance system",
        "1. Central maintenance system — integrated collection of equipment fault reports. 2. Pneumatic supply — energy distribution using compressed gas. 3. Oleo-pneumatic strut — landing gear energy absorber using gas and liquid."
      ],
      [
        "11.19",
        "Which sequence identifies all three clues in order? I. Separate application partitions share physical computing resources. II. converter of pressurised liquid energy into movement. III. Airborne particles affect an optical sensing chamber.",
        "Integrated modular avionics → Hydraulic actuator → Smoke detector",
        "Smoke detector → Integrated modular avionics → Hydraulic actuator",
        "Integrated modular avionics → Smoke detector → Hydraulic actuator",
        "1. Integrated modular avionics — hosting avionics functions on shared processing modules. 2. Hydraulic actuator — converter of pressurised liquid energy into movement. 3. Smoke detector — sensor responding to combustion products in air."
      ]
    ]
  ],
  "12": [
    [
      [
        "12.1",
        "Which term best fits this description? Blade moving with a component in the flight direction.",
        "Advancing blade",
        "Retreating blade",
        "Collective",
        "Advancing blade — blade moving with a component in the flight direction. Forward speed adds to local rotational speed at one lateral position."
      ],
      [
        "12.1",
        "Which term best fits this description? Blade moving against the flight direction.",
        "Retreating blade",
        "Advancing blade",
        "Cyclic",
        "Retreating blade — blade moving against the flight direction. Forward speed subtracts from local rotational speed at the opposite lateral position."
      ],
      [
        "12.1",
        "Which term best fits this description? Blade motion out of the rotation plane.",
        "Flapping",
        "Lead-lag",
        "Advancing blade",
        "Flapping — blade motion out of the rotation plane. A blade tip rises and falls relative to the hub plane."
      ],
      [
        "12.1",
        "Which term best fits this description? Angular blade movement within the plane of rotation.",
        "Lead-lag",
        "Collective",
        "Retreating blade",
        "Lead-lag — angular blade movement within the plane of rotation. A blade moves slightly ahead of or behind its nominal azimuth."
      ],
      [
        "12.1",
        "Which term best fits this description? Rotation about a blade spanwise axis.",
        "Feathering",
        "Flapping",
        "Collective",
        "Feathering — rotation about a blade spanwise axis. Blade pitch changes without requiring the whole blade to flap."
      ],
      [
        "12.2",
        "Which term best fits this description? Common rotor blade pitch input.",
        "Collective",
        "Tail rotor",
        "Feathering",
        "Collective — common rotor blade pitch input. All blade pitch settings change by the same amount."
      ],
      [
        "12.2",
        "Which term best fits this description? Pitch input varying with rotor azimuth.",
        "Cyclic",
        "Tail rotor",
        "Feathering",
        "Cyclic — pitch input varying with rotor azimuth. Blade pitch varies around the disc to tilt rotor thrust."
      ],
      [
        "12.2",
        "Which term best fits this description? Conventional anti-torque rotor at the tail.",
        "Tail rotor",
        "Main gearbox",
        "Collective",
        "Tail rotor — conventional anti-torque rotor at the tail. Side thrust counters the main rotor torque reaction."
      ],
      [
        "12.3",
        "Which term best fits this description? Comparison of paths swept by corresponding blade points.",
        "Blade tracking",
        "Tail rotor",
        "Cyclic",
        "Blade tracking — comparison of paths swept by corresponding blade points. Two tips pass through different heights at the same observation location."
      ],
      [
        "12.3",
        "Which term best fits this description? Rotor frequency multiplied by blade count.",
        "Blade-passing frequency",
        "Main gearbox",
        "Cyclic",
        "Blade-passing frequency — rotor frequency multiplied by blade count. A fixed observer sees four blades per revolution of a four-blade rotor."
      ],
      [
        "12.4",
        "Which term best fits this description? Drive reducing engine speed to rotor speed.",
        "Main gearbox",
        "Freewheeling unit",
        "Blade-passing frequency",
        "Main gearbox — drive reducing engine speed to rotor speed. High shaft rpm is reduced before reaching the rotor mast."
      ],
      [
        "12.4",
        "Which term best fits this description? One-way coupling allowing rotor overrun.",
        "Freewheeling unit",
        "Evaporator",
        "Blade-passing frequency",
        "Freewheeling unit — one-way coupling allowing rotor overrun. The rotor side can turn faster than the engine drive would impose."
      ],
      [
        "12.5",
        "Which term best fits this description? Structure transferring rotor mast loads to the airframe.",
        "Mast support",
        "Freewheeling unit",
        "Evaporator",
        "Mast support — structure transferring rotor mast loads to the airframe. A concentrated mast reaction enters the fuselage structure."
      ],
      [
        "12.6.1",
        "Which term best fits this description? Powered source of cabin air movement.",
        "Ventilation fan",
        "Rotor tachometer",
        "Main gearbox",
        "Ventilation fan — powered source of cabin air movement. Cabin airflow is sustained without forward ram pressure."
      ],
      [
        "12.6.2",
        "Which term best fits this description? Refrigerant heat exchanger absorbing cabin heat.",
        "Evaporator",
        "Ventilation fan",
        "Ground track",
        "Evaporator — refrigerant heat exchanger absorbing cabin heat. Liquid refrigerant absorbs energy while changing to vapour."
      ],
      [
        "12.7.1",
        "Which term best fits this description? Instrument indicating rotor rotational speed.",
        "Rotor tachometer",
        "Freewheeling unit",
        "Mast support",
        "Rotor tachometer — instrument indicating rotor rotational speed. An indication specifically follows main rotor rpm."
      ],
      [
        "12.7.2",
        "Which term best fits this description? Actual direction of travel over the earth.",
        "Ground track",
        "Tank vent",
        "Rotor tachometer",
        "Ground track — actual direction of travel over the earth. Wind causes the path over the surface to differ from nose direction."
      ],
      [
        "12.8",
        "Which term best fits this description? Machine combining motoring and generating modes.",
        "Starter-generator",
        "Rotor tachometer",
        "Payload moment",
        "Starter-generator — machine combining motoring and generating modes. One rotating machine changes from consuming electrical power to supplying it."
      ],
      [
        "12.9",
        "Which term best fits this description? Payload weight multiplied by its signed arm.",
        "Payload moment",
        "Rotor tachometer",
        "Ground track",
        "Payload moment — payload weight multiplied by its signed arm. Relocating equipment changes its contribution to aircraft balance."
      ],
      [
        "12.10",
        "Which term best fits this description? Distributed sensor monitoring a protected zone.",
        "Fire detection loop",
        "Payload moment",
        "Ice accretion",
        "Fire detection loop — distributed sensor monitoring a protected zone. A sensing element extends around a monitored compartment."
      ],
      [
        "12.11",
        "Which term best fits this description? Path allowing fuel tank pressure equalisation.",
        "Tank vent",
        "Hydraulic servo",
        "Ground track",
        "Tank vent — path allowing fuel tank pressure equalisation. Gas can enter as the volume of liquid decreases."
      ],
      [
        "12.12",
        "Which term best fits this description? Powered control assistance using pressurised fluid.",
        "Hydraulic servo",
        "Fire detection loop",
        "Ice accretion",
        "Hydraulic servo — powered control assistance using pressurised fluid. A low-force command directs hydraulic energy into rotor control movement."
      ],
      [
        "12.13",
        "Which term best fits this description? Build-up of frozen material on an exposed surface.",
        "Ice accretion",
        "Tank vent",
        "HUMS",
        "Ice accretion — build-up of frozen material on an exposed surface. A blade gains extra mass and a rougher profile in icing conditions."
      ],
      [
        "12.14",
        "Which term best fits this description? Non-wheeled runner supporting ground loads.",
        "Skid",
        "Hydraulic servo",
        "Ice accretion",
        "Skid — non-wheeled runner supporting ground loads. Landing loads reach cross members through long ground-contact tubes."
      ],
      [
        "12.18",
        "Which term best fits this description? Health and usage monitoring system.",
        "HUMS",
        "Payload moment",
        "Hydraulic servo",
        "HUMS — health and usage monitoring system. Vibration trends are recorded together with operating history."
      ]
    ],
    [
      [
        "12.1",
        "Forward speed adds to local rotational speed at one lateral position. Which concept does this illustrate?",
        "Advancing blade",
        "Tail rotor",
        "Feathering",
        "Advancing blade — blade moving with a component in the flight direction. Forward speed adds to local rotational speed at one lateral position."
      ],
      [
        "12.1",
        "Forward speed subtracts from local rotational speed at the opposite lateral position. Which concept does this illustrate?",
        "Retreating blade",
        "Advancing blade",
        "Feathering",
        "Retreating blade — blade moving against the flight direction. Forward speed subtracts from local rotational speed at the opposite lateral position."
      ],
      [
        "12.1",
        "A blade tip rises and falls relative to the hub plane. Which concept does this illustrate?",
        "Flapping",
        "Tail rotor",
        "Collective",
        "Flapping — blade motion out of the rotation plane. A blade tip rises and falls relative to the hub plane."
      ],
      [
        "12.1",
        "A blade moves slightly ahead of or behind its nominal azimuth. Which concept does this illustrate?",
        "Lead-lag",
        "Flapping",
        "Blade tracking",
        "Lead-lag — angular blade movement within the plane of rotation. A blade moves slightly ahead of or behind its nominal azimuth."
      ],
      [
        "12.1",
        "Blade pitch changes without requiring the whole blade to flap. Which concept does this illustrate?",
        "Feathering",
        "Blade tracking",
        "Tail rotor",
        "Feathering — rotation about a blade spanwise axis. Blade pitch changes without requiring the whole blade to flap."
      ],
      [
        "12.2",
        "All blade pitch settings change by the same amount. Which concept does this illustrate?",
        "Collective",
        "Flapping",
        "Blade tracking",
        "Collective — common rotor blade pitch input. All blade pitch settings change by the same amount."
      ],
      [
        "12.2",
        "Blade pitch varies around the disc to tilt rotor thrust. Which concept does this illustrate?",
        "Cyclic",
        "Collective",
        "Blade-passing frequency",
        "Cyclic — pitch input varying with rotor azimuth. Blade pitch varies around the disc to tilt rotor thrust."
      ],
      [
        "12.2",
        "Side thrust counters the main rotor torque reaction. Which concept does this illustrate?",
        "Tail rotor",
        "Blade tracking",
        "Feathering",
        "Tail rotor — conventional anti-torque rotor at the tail. Side thrust counters the main rotor torque reaction."
      ],
      [
        "12.3",
        "Two tips pass through different heights at the same observation location. Which concept does this illustrate?",
        "Blade tracking",
        "Feathering",
        "Freewheeling unit",
        "Blade tracking — comparison of paths swept by corresponding blade points. Two tips pass through different heights at the same observation location."
      ],
      [
        "12.3",
        "A fixed observer sees four blades per revolution of a four-blade rotor. Which concept does this illustrate?",
        "Blade-passing frequency",
        "Cyclic",
        "Mast support",
        "Blade-passing frequency — rotor frequency multiplied by blade count. A fixed observer sees four blades per revolution of a four-blade rotor."
      ],
      [
        "12.4",
        "High shaft rpm is reduced before reaching the rotor mast. Which concept does this illustrate?",
        "Main gearbox",
        "Blade-passing frequency",
        "Rotor tachometer",
        "Main gearbox — drive reducing engine speed to rotor speed. High shaft rpm is reduced before reaching the rotor mast."
      ],
      [
        "12.4",
        "The rotor side can turn faster than the engine drive would impose. Which concept does this illustrate?",
        "Freewheeling unit",
        "Blade tracking",
        "Cyclic",
        "Freewheeling unit — one-way coupling allowing rotor overrun. The rotor side can turn faster than the engine drive would impose."
      ],
      [
        "12.5",
        "A concentrated mast reaction enters the fuselage structure. Which concept does this illustrate?",
        "Mast support",
        "Ventilation fan",
        "Freewheeling unit",
        "Mast support — structure transferring rotor mast loads to the airframe. A concentrated mast reaction enters the fuselage structure."
      ],
      [
        "12.6.1",
        "Cabin airflow is sustained without forward ram pressure. Which concept does this illustrate?",
        "Ventilation fan",
        "Blade-passing frequency",
        "Ground track",
        "Ventilation fan — powered source of cabin air movement. Cabin airflow is sustained without forward ram pressure."
      ],
      [
        "12.6.2",
        "Liquid refrigerant absorbs energy while changing to vapour. Which concept does this illustrate?",
        "Evaporator",
        "Starter-generator",
        "Rotor tachometer",
        "Evaporator — refrigerant heat exchanger absorbing cabin heat. Liquid refrigerant absorbs energy while changing to vapour."
      ],
      [
        "12.7.1",
        "An indication specifically follows main rotor rpm. Which concept does this illustrate?",
        "Rotor tachometer",
        "Starter-generator",
        "Evaporator",
        "Rotor tachometer — instrument indicating rotor rotational speed. An indication specifically follows main rotor rpm."
      ],
      [
        "12.7.2",
        "Wind causes the path over the surface to differ from nose direction. Which concept does this illustrate?",
        "Ground track",
        "Evaporator",
        "Starter-generator",
        "Ground track — actual direction of travel over the earth. Wind causes the path over the surface to differ from nose direction."
      ],
      [
        "12.8",
        "One rotating machine changes from consuming electrical power to supplying it. Which concept does this illustrate?",
        "Starter-generator",
        "Rotor tachometer",
        "Payload moment",
        "Starter-generator — machine combining motoring and generating modes. One rotating machine changes from consuming electrical power to supplying it."
      ],
      [
        "12.9",
        "Relocating equipment changes its contribution to aircraft balance. Which concept does this illustrate?",
        "Payload moment",
        "Hydraulic servo",
        "Rotor tachometer",
        "Payload moment — payload weight multiplied by its signed arm. Relocating equipment changes its contribution to aircraft balance."
      ],
      [
        "12.10",
        "A sensing element extends around a monitored compartment. Which concept does this illustrate?",
        "Fire detection loop",
        "Tank vent",
        "Starter-generator",
        "Fire detection loop — distributed sensor monitoring a protected zone. A sensing element extends around a monitored compartment."
      ],
      [
        "12.11",
        "Gas can enter as the volume of liquid decreases. Which concept does this illustrate?",
        "Tank vent",
        "Starter-generator",
        "Ice accretion",
        "Tank vent — path allowing fuel tank pressure equalisation. Gas can enter as the volume of liquid decreases."
      ],
      [
        "12.12",
        "A low-force command directs hydraulic energy into rotor control movement. Which concept does this illustrate?",
        "Hydraulic servo",
        "Skid",
        "Ice accretion",
        "Hydraulic servo — powered control assistance using pressurised fluid. A low-force command directs hydraulic energy into rotor control movement."
      ],
      [
        "12.13",
        "A blade gains extra mass and a rougher profile in icing conditions. Which concept does this illustrate?",
        "Ice accretion",
        "Fire detection loop",
        "HUMS",
        "Ice accretion — build-up of frozen material on an exposed surface. A blade gains extra mass and a rougher profile in icing conditions."
      ],
      [
        "12.14",
        "Landing loads reach cross members through long ground-contact tubes. Which concept does this illustrate?",
        "Skid",
        "Payload moment",
        "Ground track",
        "Skid — non-wheeled runner supporting ground loads. Landing loads reach cross members through long ground-contact tubes."
      ],
      [
        "12.18",
        "Vibration trends are recorded together with operating history. Which concept does this illustrate?",
        "HUMS",
        "Tank vent",
        "Ice accretion",
        "HUMS — health and usage monitoring system. Vibration trends are recorded together with operating history."
      ]
    ],
    [
      [
        "12.1",
        "In a simplified rotor model local tangential speed is 170 m/s and forward speed is 35 m/s. Find the difference between advancing and retreating lateral speeds.",
        "70 m/s",
        "56 m/s",
        "84 m/s",
        "(170 + 35) − (170 − 35) → 70 m/s."
      ],
      [
        "12.1",
        "Which observation best illustrates Retreating blade?",
        "Forward speed subtracts from local rotational speed at the opposite lateral position.",
        "An indication specifically follows main rotor rpm.",
        "Forward speed adds to local rotational speed at one lateral position.",
        "Retreating blade — blade moving against the flight direction. Forward speed subtracts from local rotational speed at the opposite lateral position."
      ],
      [
        "12.1",
        "Which observation best illustrates Flapping?",
        "A blade tip rises and falls relative to the hub plane.",
        "Side thrust counters the main rotor torque reaction.",
        "Vibration trends are recorded together with operating history.",
        "Flapping — blade motion out of the rotation plane. A blade tip rises and falls relative to the hub plane."
      ],
      [
        "12.1",
        "Which observation best illustrates Lead-lag?",
        "A blade moves slightly ahead of or behind its nominal azimuth.",
        "A blade tip rises and falls relative to the hub plane.",
        "A sensing element extends around a monitored compartment.",
        "Lead-lag — angular blade movement within the plane of rotation. A blade moves slightly ahead of or behind its nominal azimuth."
      ],
      [
        "12.1",
        "Which observation best illustrates Feathering?",
        "Blade pitch changes without requiring the whole blade to flap.",
        "One rotating machine changes from consuming electrical power to supplying it.",
        "Two tips pass through different heights at the same observation location.",
        "Feathering — rotation about a blade spanwise axis. Blade pitch changes without requiring the whole blade to flap."
      ],
      [
        "12.2",
        "Which observation best illustrates Collective?",
        "All blade pitch settings change by the same amount.",
        "Blade pitch varies around the disc to tilt rotor thrust.",
        "Forward speed subtracts from local rotational speed at the opposite lateral position.",
        "Collective — common rotor blade pitch input. All blade pitch settings change by the same amount."
      ],
      [
        "12.2",
        "Which observation best illustrates Cyclic?",
        "Blade pitch varies around the disc to tilt rotor thrust.",
        "Two tips pass through different heights at the same observation location.",
        "An indication specifically follows main rotor rpm.",
        "Cyclic — pitch input varying with rotor azimuth. Blade pitch varies around the disc to tilt rotor thrust."
      ],
      [
        "12.2",
        "Which observation best illustrates Tail rotor?",
        "Side thrust counters the main rotor torque reaction.",
        "Cabin airflow is sustained without forward ram pressure.",
        "A fixed observer sees four blades per revolution of a four-blade rotor.",
        "Tail rotor — conventional anti-torque rotor at the tail. Side thrust counters the main rotor torque reaction."
      ],
      [
        "12.3",
        "Which observation best illustrates Blade tracking?",
        "Two tips pass through different heights at the same observation location.",
        "A fixed observer sees four blades per revolution of a four-blade rotor.",
        "Vibration trends are recorded together with operating history.",
        "Blade tracking — comparison of paths swept by corresponding blade points. Two tips pass through different heights at the same observation location."
      ],
      [
        "12.3",
        "Which observation best illustrates Blade-passing frequency?",
        "A fixed observer sees four blades per revolution of a four-blade rotor.",
        "Gas can enter as the volume of liquid decreases.",
        "Blade pitch varies around the disc to tilt rotor thrust.",
        "Blade-passing frequency — rotor frequency multiplied by blade count. A fixed observer sees four blades per revolution of a four-blade rotor."
      ],
      [
        "12.4",
        "Which observation best illustrates Main gearbox?",
        "High shaft rpm is reduced before reaching the rotor mast.",
        "One rotating machine changes from consuming electrical power to supplying it.",
        "Forward speed adds to local rotational speed at one lateral position.",
        "Main gearbox — drive reducing engine speed to rotor speed. High shaft rpm is reduced before reaching the rotor mast."
      ],
      [
        "12.4",
        "Which observation best illustrates Freewheeling unit?",
        "The rotor side can turn faster than the engine drive would impose.",
        "Two tips pass through different heights at the same observation location.",
        "Landing loads reach cross members through long ground-contact tubes.",
        "Freewheeling unit — one-way coupling allowing rotor overrun. The rotor side can turn faster than the engine drive would impose."
      ],
      [
        "12.5",
        "Which observation best illustrates Mast support?",
        "A concentrated mast reaction enters the fuselage structure.",
        "Wind causes the path over the surface to differ from nose direction.",
        "Cabin airflow is sustained without forward ram pressure.",
        "Mast support — structure transferring rotor mast loads to the airframe. A concentrated mast reaction enters the fuselage structure."
      ],
      [
        "12.6.1",
        "Which observation best illustrates Ventilation fan?",
        "Cabin airflow is sustained without forward ram pressure.",
        "Forward speed adds to local rotational speed at one lateral position.",
        "High shaft rpm is reduced before reaching the rotor mast.",
        "Ventilation fan — powered source of cabin air movement. Cabin airflow is sustained without forward ram pressure."
      ],
      [
        "12.6.2",
        "Which observation best illustrates Evaporator?",
        "Liquid refrigerant absorbs energy while changing to vapour.",
        "High shaft rpm is reduced before reaching the rotor mast.",
        "One rotating machine changes from consuming electrical power to supplying it.",
        "Evaporator — refrigerant heat exchanger absorbing cabin heat. Liquid refrigerant absorbs energy while changing to vapour."
      ],
      [
        "12.7.1",
        "A pickup reports 48 pulses/s with eight pulses per revolution. Find rpm.",
        "360 rpm",
        "288 rpm",
        "432 rpm",
        "48 ÷ 8 × 60 → 360 rpm."
      ],
      [
        "12.7.2",
        "Which observation best illustrates Ground track?",
        "Wind causes the path over the surface to differ from nose direction.",
        "Forward speed adds to local rotational speed at one lateral position.",
        "Vibration trends are recorded together with operating history.",
        "Ground track — actual direction of travel over the earth. Wind causes the path over the surface to differ from nose direction."
      ],
      [
        "12.8",
        "Which observation best illustrates Starter-generator?",
        "One rotating machine changes from consuming electrical power to supplying it.",
        "The rotor side can turn faster than the engine drive would impose.",
        "A blade tip rises and falls relative to the hub plane.",
        "Starter-generator — machine combining motoring and generating modes. One rotating machine changes from consuming electrical power to supplying it."
      ],
      [
        "12.9",
        "Which observation best illustrates Payload moment?",
        "Relocating equipment changes its contribution to aircraft balance.",
        "A fixed observer sees four blades per revolution of a four-blade rotor.",
        "Liquid refrigerant absorbs energy while changing to vapour.",
        "Payload moment — payload weight multiplied by its signed arm. Relocating equipment changes its contribution to aircraft balance."
      ],
      [
        "12.10",
        "Which observation best illustrates Fire detection loop?",
        "A sensing element extends around a monitored compartment.",
        "A blade gains extra mass and a rougher profile in icing conditions.",
        "Liquid refrigerant absorbs energy while changing to vapour.",
        "Fire detection loop — distributed sensor monitoring a protected zone. A sensing element extends around a monitored compartment."
      ],
      [
        "12.11",
        "Which observation best illustrates Tank vent?",
        "Gas can enter as the volume of liquid decreases.",
        "Landing loads reach cross members through long ground-contact tubes.",
        "Blade pitch varies around the disc to tilt rotor thrust.",
        "Tank vent — path allowing fuel tank pressure equalisation. Gas can enter as the volume of liquid decreases."
      ],
      [
        "12.12",
        "Which observation best illustrates Hydraulic servo?",
        "A low-force command directs hydraulic energy into rotor control movement.",
        "Gas can enter as the volume of liquid decreases.",
        "High shaft rpm is reduced before reaching the rotor mast.",
        "Hydraulic servo — powered control assistance using pressurised fluid. A low-force command directs hydraulic energy into rotor control movement."
      ],
      [
        "12.13",
        "Which observation best illustrates Ice accretion?",
        "A blade gains extra mass and a rougher profile in icing conditions.",
        "Liquid refrigerant absorbs energy while changing to vapour.",
        "High shaft rpm is reduced before reaching the rotor mast.",
        "Ice accretion — build-up of frozen material on an exposed surface. A blade gains extra mass and a rougher profile in icing conditions."
      ],
      [
        "12.14",
        "Which observation best illustrates Skid?",
        "Landing loads reach cross members through long ground-contact tubes.",
        "Side thrust counters the main rotor torque reaction.",
        "Vibration trends are recorded together with operating history.",
        "Skid — non-wheeled runner supporting ground loads. Landing loads reach cross members through long ground-contact tubes."
      ],
      [
        "12.18",
        "Which observation best illustrates HUMS?",
        "Vibration trends are recorded together with operating history.",
        "A blade gains extra mass and a rougher profile in icing conditions.",
        "Cabin airflow is sustained without forward ram pressure.",
        "HUMS — health and usage monitoring system. Vibration trends are recorded together with operating history."
      ]
    ],
    [
      [
        "12.1",
        "Check the entries for Advancing blade, Flapping, Feathering. Which pairing needs correction?",
        "Advancing blade — powered control assistance using pressurised fluid",
        "Feathering — rotation about a blade spanwise axis",
        "Flapping — blade motion out of the rotation plane",
        "The mismatched description belongs to Hydraulic servo. Advancing blade — blade moving with a component in the flight direction. Forward speed adds to local rotational speed at one lateral position."
      ],
      [
        "12.1",
        "Match these observations in order. (1) Forward speed subtracts from local rotational speed at the opposite lateral position. (2) Two tips pass through different heights at the same observation location.",
        "Retreating blade → Blade tracking",
        "Blade tracking → Retreating blade",
        "Cyclic → Blade tracking",
        "Retreating blade — blade moving against the flight direction. Forward speed subtracts from local rotational speed at the opposite lateral position. Blade tracking — comparison of paths swept by corresponding blade points."
      ],
      [
        "12.1",
        "Check the entries for Flapping, Lead-lag, Collective. Which pairing needs correction?",
        "Flapping — health and usage monitoring system",
        "Collective — common rotor blade pitch input",
        "Lead-lag — angular blade movement within the plane of rotation",
        "The mismatched description belongs to HUMS. Flapping — blade motion out of the rotation plane. A blade tip rises and falls relative to the hub plane."
      ],
      [
        "12.1",
        "Match these observations in order. (1) A blade moves slightly ahead of or behind its nominal azimuth. (2) All blade pitch settings change by the same amount.",
        "Lead-lag → Collective",
        "Collective → Lead-lag",
        "Blade-passing frequency → Collective",
        "Lead-lag — angular blade movement within the plane of rotation. A blade moves slightly ahead of or behind its nominal azimuth. Collective — common rotor blade pitch input."
      ],
      [
        "12.1",
        "Check the entries for Feathering, Cyclic, Blade-passing frequency. Which pairing needs correction?",
        "Feathering — path allowing fuel tank pressure equalisation",
        "Cyclic — pitch input varying with rotor azimuth",
        "Blade-passing frequency — rotor frequency multiplied by blade count",
        "The mismatched description belongs to Tank vent. Feathering — rotation about a blade spanwise axis. Blade pitch changes without requiring the whole blade to flap."
      ],
      [
        "12.2",
        "Match these observations in order. (1) All blade pitch settings change by the same amount. (2) Blade pitch varies around the disc to tilt rotor thrust.",
        "Collective → Cyclic",
        "Cyclic → Collective",
        "Advancing blade → Cyclic",
        "Collective — common rotor blade pitch input. All blade pitch settings change by the same amount. Cyclic — pitch input varying with rotor azimuth."
      ],
      [
        "12.2",
        "Check the entries for Cyclic, Flapping, Main gearbox. Which pairing needs correction?",
        "Cyclic — powered source of cabin air movement",
        "Main gearbox — drive reducing engine speed to rotor speed",
        "Flapping — blade motion out of the rotation plane",
        "The mismatched description belongs to Ventilation fan. Cyclic — pitch input varying with rotor azimuth. Blade pitch varies around the disc to tilt rotor thrust."
      ],
      [
        "12.2",
        "Match these observations in order. (1) Side thrust counters the main rotor torque reaction. (2) Two tips pass through different heights at the same observation location.",
        "Tail rotor → Blade tracking",
        "Blade tracking → Tail rotor",
        "Main gearbox → Blade tracking",
        "Tail rotor — conventional anti-torque rotor at the tail. Side thrust counters the main rotor torque reaction. Blade tracking — comparison of paths swept by corresponding blade points."
      ],
      [
        "12.3",
        "A five-blade rotor turns at 240 rpm. Find blade-pass frequency.",
        "20 Hz",
        "16 Hz",
        "24 Hz",
        "240 ÷ 60 × 5 → 20 Hz."
      ],
      [
        "12.3",
        "Match these observations in order. (1) A fixed observer sees four blades per revolution of a four-blade rotor. (2) Two tips pass through different heights at the same observation location.",
        "Blade-passing frequency → Blade tracking",
        "Blade tracking → Blade-passing frequency",
        "Evaporator → Blade tracking",
        "Blade-passing frequency — rotor frequency multiplied by blade count. A fixed observer sees four blades per revolution of a four-blade rotor. Blade tracking — comparison of paths swept by corresponding blade points."
      ],
      [
        "12.4",
        "Check the entries for Freewheeling unit, Main gearbox, Blade tracking. Which pairing needs correction?",
        "Main gearbox — structure transferring rotor mast loads to the airframe",
        "Freewheeling unit — one-way coupling allowing rotor overrun",
        "Blade tracking — comparison of paths swept by corresponding blade points",
        "The mismatched description belongs to Mast support. Main gearbox — drive reducing engine speed to rotor speed. High shaft rpm is reduced before reaching the rotor mast."
      ],
      [
        "12.4",
        "Match these observations in order. (1) The rotor side can turn faster than the engine drive would impose. (2) A concentrated mast reaction enters the fuselage structure.",
        "Freewheeling unit → Mast support",
        "Mast support → Freewheeling unit",
        "Blade tracking → Mast support",
        "Freewheeling unit — one-way coupling allowing rotor overrun. The rotor side can turn faster than the engine drive would impose. Mast support — structure transferring rotor mast loads to the airframe."
      ],
      [
        "12.5",
        "Check the entries for Freewheeling unit, Main gearbox, Mast support. Which pairing needs correction?",
        "Mast support — distributed sensor monitoring a protected zone",
        "Main gearbox — drive reducing engine speed to rotor speed",
        "Freewheeling unit — one-way coupling allowing rotor overrun",
        "The mismatched description belongs to Fire detection loop. Mast support — structure transferring rotor mast loads to the airframe. A concentrated mast reaction enters the fuselage structure."
      ],
      [
        "12.6.1",
        "Match these observations in order. (1) Cabin airflow is sustained without forward ram pressure. (2) An indication specifically follows main rotor rpm.",
        "Ventilation fan → Rotor tachometer",
        "Rotor tachometer → Ventilation fan",
        "Mast support → Rotor tachometer",
        "Ventilation fan — powered source of cabin air movement. Cabin airflow is sustained without forward ram pressure. Rotor tachometer — instrument indicating rotor rotational speed."
      ],
      [
        "12.6.2",
        "Check the entries for Ground track, Evaporator, Freewheeling unit. Which pairing needs correction?",
        "Evaporator — common rotor blade pitch input",
        "Freewheeling unit — one-way coupling allowing rotor overrun",
        "Ground track — actual direction of travel over the earth",
        "The mismatched description belongs to Collective. Evaporator — refrigerant heat exchanger absorbing cabin heat. Liquid refrigerant absorbs energy while changing to vapour."
      ],
      [
        "12.7.1",
        "Match these observations in order. (1) An indication specifically follows main rotor rpm. (2) High shaft rpm is reduced before reaching the rotor mast.",
        "Rotor tachometer → Main gearbox",
        "Main gearbox → Rotor tachometer",
        "Starter-generator → Main gearbox",
        "Rotor tachometer — instrument indicating rotor rotational speed. An indication specifically follows main rotor rpm. Main gearbox — drive reducing engine speed to rotor speed."
      ],
      [
        "12.7.2",
        "Check the entries for Payload moment, Ground track, Ventilation fan. Which pairing needs correction?",
        "Ground track — common rotor blade pitch input",
        "Ventilation fan — powered source of cabin air movement",
        "Payload moment — payload weight multiplied by its signed arm",
        "The mismatched description belongs to Collective. Ground track — actual direction of travel over the earth. Wind causes the path over the surface to differ from nose direction."
      ],
      [
        "12.8",
        "Match these observations in order. (1) One rotating machine changes from consuming electrical power to supplying it. (2) A low-force command directs hydraulic energy into rotor control movement.",
        "Starter-generator → Hydraulic servo",
        "Hydraulic servo → Starter-generator",
        "Payload moment → Hydraulic servo",
        "Starter-generator — machine combining motoring and generating modes. One rotating machine changes from consuming electrical power to supplying it. Hydraulic servo — powered control assistance using pressurised fluid."
      ],
      [
        "12.9",
        "A 25 kg load moves 2 m within a 1,250 kg helicopter. Find the CG shift magnitude in cm.",
        "4 cm",
        "5 cm",
        "3 cm",
        "25 × 2 ÷ 1,250 × 100 → 4 cm."
      ],
      [
        "12.10",
        "Match these observations in order. (1) A sensing element extends around a monitored compartment. (2) Relocating equipment changes its contribution to aircraft balance.",
        "Fire detection loop → Payload moment",
        "Payload moment → Fire detection loop",
        "Rotor tachometer → Payload moment",
        "Fire detection loop — distributed sensor monitoring a protected zone. A sensing element extends around a monitored compartment. Payload moment — payload weight multiplied by its signed arm."
      ],
      [
        "12.11",
        "Check the entries for Skid, Evaporator, Tank vent. Which pairing needs correction?",
        "Tank vent — common rotor blade pitch input",
        "Skid — non-wheeled runner supporting ground loads",
        "Evaporator — refrigerant heat exchanger absorbing cabin heat",
        "The mismatched description belongs to Collective. Tank vent — path allowing fuel tank pressure equalisation. Gas can enter as the volume of liquid decreases."
      ],
      [
        "12.12",
        "Match these observations in order. (1) A low-force command directs hydraulic energy into rotor control movement. (2) A sensing element extends around a monitored compartment.",
        "Hydraulic servo → Fire detection loop",
        "Fire detection loop → Hydraulic servo",
        "HUMS → Fire detection loop",
        "Hydraulic servo — powered control assistance using pressurised fluid. A low-force command directs hydraulic energy into rotor control movement. Fire detection loop — distributed sensor monitoring a protected zone."
      ],
      [
        "12.13",
        "Check the entries for Payload moment, Ice accretion, Tank vent. Which pairing needs correction?",
        "Ice accretion — machine combining motoring and generating modes",
        "Tank vent — path allowing fuel tank pressure equalisation",
        "Payload moment — payload weight multiplied by its signed arm",
        "The mismatched description belongs to Starter-generator. Ice accretion — build-up of frozen material on an exposed surface. A blade gains extra mass and a rougher profile in icing conditions."
      ],
      [
        "12.14",
        "Match these observations in order. (1) Landing loads reach cross members through long ground-contact tubes. (2) Gas can enter as the volume of liquid decreases.",
        "Skid → Tank vent",
        "Tank vent → Skid",
        "Hydraulic servo → Tank vent",
        "Skid — non-wheeled runner supporting ground loads. Landing loads reach cross members through long ground-contact tubes. Tank vent — path allowing fuel tank pressure equalisation."
      ],
      [
        "12.18",
        "Check the entries for Skid, HUMS, Tank vent. Which pairing needs correction?",
        "HUMS — pitch input varying with rotor azimuth",
        "Tank vent — path allowing fuel tank pressure equalisation",
        "Skid — non-wheeled runner supporting ground loads",
        "The mismatched description belongs to Cyclic. HUMS — health and usage monitoring system. Vibration trends are recorded together with operating history."
      ]
    ],
    [
      [
        "12.1",
        "Which sequence identifies all three clues in order? I. Forward speed adds to local rotational speed at one lateral position. II. conventional anti-torque rotor at the tail. III. Blade pitch varies around the disc to tilt rotor thrust.",
        "Advancing blade → Tail rotor → Cyclic",
        "Cyclic → Tail rotor → Advancing blade",
        "Tail rotor → Advancing blade → Cyclic",
        "1. Advancing blade — blade moving with a component in the flight direction. 2. Tail rotor — conventional anti-torque rotor at the tail. 3. Cyclic — pitch input varying with rotor azimuth."
      ],
      [
        "12.1",
        "Which sequence identifies all three clues in order? I. Forward speed subtracts from local rotational speed at the opposite lateral position. II. angular blade movement within the plane of rotation. III. High shaft rpm is reduced before reaching the rotor mast.",
        "Retreating blade → Lead-lag → Main gearbox",
        "Lead-lag → Main gearbox → Retreating blade",
        "Retreating blade → Main gearbox → Lead-lag",
        "1. Retreating blade — blade moving against the flight direction. 2. Lead-lag — angular blade movement within the plane of rotation. 3. Main gearbox — drive reducing engine speed to rotor speed."
      ],
      [
        "12.1",
        "Which sequence identifies all three clues in order? I. A blade tip rises and falls relative to the hub plane. II. one-way coupling allowing rotor overrun. III. A fixed observer sees four blades per revolution of a four-blade rotor.",
        "Flapping → Freewheeling unit → Blade-passing frequency",
        "Freewheeling unit → Blade-passing frequency → Flapping",
        "Flapping → Blade-passing frequency → Freewheeling unit",
        "1. Flapping — blade motion out of the rotation plane. 2. Freewheeling unit — one-way coupling allowing rotor overrun. 3. Blade-passing frequency — rotor frequency multiplied by blade count."
      ],
      [
        "12.1",
        "Which sequence identifies all three clues in order? I. A blade moves slightly ahead of or behind its nominal azimuth. II. drive reducing engine speed to rotor speed. III. Blade pitch varies around the disc to tilt rotor thrust.",
        "Lead-lag → Main gearbox → Cyclic",
        "Cyclic → Main gearbox → Lead-lag",
        "Lead-lag → Cyclic → Main gearbox",
        "1. Lead-lag — angular blade movement within the plane of rotation. 2. Main gearbox — drive reducing engine speed to rotor speed. 3. Cyclic — pitch input varying with rotor azimuth."
      ],
      [
        "12.1",
        "Which sequence identifies all three clues in order? I. Blade pitch changes without requiring the whole blade to flap. II. blade moving with a component in the flight direction. III. A blade tip rises and falls relative to the hub plane.",
        "Feathering → Advancing blade → Flapping",
        "Advancing blade → Feathering → Flapping",
        "Feathering → Flapping → Advancing blade",
        "1. Feathering — rotation about a blade spanwise axis. 2. Advancing blade — blade moving with a component in the flight direction. 3. Flapping — blade motion out of the rotation plane."
      ],
      [
        "12.2",
        "Which sequence identifies all three clues in order? I. All blade pitch settings change by the same amount. II. conventional anti-torque rotor at the tail. III. A blade tip rises and falls relative to the hub plane.",
        "Collective → Tail rotor → Flapping",
        "Tail rotor → Collective → Flapping",
        "Collective → Flapping → Tail rotor",
        "1. Collective — common rotor blade pitch input. 2. Tail rotor — conventional anti-torque rotor at the tail. 3. Flapping — blade motion out of the rotation plane."
      ],
      [
        "12.2",
        "Which sequence identifies all three clues in order? I. Blade pitch varies around the disc to tilt rotor thrust. II. blade motion out of the rotation plane. III. A concentrated mast reaction enters the fuselage structure.",
        "Cyclic → Flapping → Mast support",
        "Mast support → Flapping → Cyclic",
        "Mast support → Cyclic → Flapping",
        "1. Cyclic — pitch input varying with rotor azimuth. 2. Flapping — blade motion out of the rotation plane. 3. Mast support — structure transferring rotor mast loads to the airframe."
      ],
      [
        "12.2",
        "Which sequence identifies all three clues in order? I. Side thrust counters the main rotor torque reaction. II. pitch input varying with rotor azimuth. III. High shaft rpm is reduced before reaching the rotor mast.",
        "Tail rotor → Cyclic → Main gearbox",
        "Tail rotor → Main gearbox → Cyclic",
        "Main gearbox → Tail rotor → Cyclic",
        "1. Tail rotor — conventional anti-torque rotor at the tail. 2. Cyclic — pitch input varying with rotor azimuth. 3. Main gearbox — drive reducing engine speed to rotor speed."
      ],
      [
        "12.3",
        "Which sequence identifies all three clues in order? I. Two tips pass through different heights at the same observation location. II. rotor frequency multiplied by blade count. III. Blade pitch varies around the disc to tilt rotor thrust.",
        "Blade tracking → Blade-passing frequency → Cyclic",
        "Cyclic → Blade tracking → Blade-passing frequency",
        "Blade-passing frequency → Blade tracking → Cyclic",
        "1. Blade tracking — comparison of paths swept by corresponding blade points. 2. Blade-passing frequency — rotor frequency multiplied by blade count. 3. Cyclic — pitch input varying with rotor azimuth."
      ],
      [
        "12.3",
        "Which sequence identifies all three clues in order? I. A fixed observer sees four blades per revolution of a four-blade rotor. II. pitch input varying with rotor azimuth. III. Side thrust counters the main rotor torque reaction.",
        "Blade-passing frequency → Cyclic → Tail rotor",
        "Tail rotor → Cyclic → Blade-passing frequency",
        "Tail rotor → Blade-passing frequency → Cyclic",
        "1. Blade-passing frequency — rotor frequency multiplied by blade count. 2. Cyclic — pitch input varying with rotor azimuth. 3. Tail rotor — conventional anti-torque rotor at the tail."
      ],
      [
        "12.4",
        "An engine at 6,000 rpm drives a rotor through consecutive reductions of 5 to 1 and 4 to 1. Find rotor speed.",
        "300 rpm",
        "240 rpm",
        "360 rpm",
        "6,000 ÷ 5 ÷ 4 → 300 rpm."
      ],
      [
        "12.4",
        "Which sequence identifies all three clues in order? I. The rotor side can turn faster than the engine drive would impose. II. pitch input varying with rotor azimuth. III. High shaft rpm is reduced before reaching the rotor mast.",
        "Freewheeling unit → Cyclic → Main gearbox",
        "Main gearbox → Freewheeling unit → Cyclic",
        "Cyclic → Freewheeling unit → Main gearbox",
        "1. Freewheeling unit — one-way coupling allowing rotor overrun. 2. Cyclic — pitch input varying with rotor azimuth. 3. Main gearbox — drive reducing engine speed to rotor speed."
      ],
      [
        "12.5",
        "Which sequence identifies all three clues in order? I. A concentrated mast reaction enters the fuselage structure. II. conventional anti-torque rotor at the tail. III. Two tips pass through different heights at the same observation location.",
        "Mast support → Tail rotor → Blade tracking",
        "Blade tracking → Mast support → Tail rotor",
        "Tail rotor → Blade tracking → Mast support",
        "1. Mast support — structure transferring rotor mast loads to the airframe. 2. Tail rotor — conventional anti-torque rotor at the tail. 3. Blade tracking — comparison of paths swept by corresponding blade points."
      ],
      [
        "12.6.1",
        "Which sequence identifies all three clues in order? I. Cabin airflow is sustained without forward ram pressure. II. refrigerant heat exchanger absorbing cabin heat. III. One rotating machine changes from consuming electrical power to supplying it.",
        "Ventilation fan → Evaporator → Starter-generator",
        "Starter-generator → Evaporator → Ventilation fan",
        "Ventilation fan → Starter-generator → Evaporator",
        "1. Ventilation fan — powered source of cabin air movement. 2. Evaporator — refrigerant heat exchanger absorbing cabin heat. 3. Starter-generator — machine combining motoring and generating modes."
      ],
      [
        "12.6.2",
        "Which sequence identifies all three clues in order? I. Liquid refrigerant absorbs energy while changing to vapour. II. powered control assistance using pressurised fluid. III. Cabin airflow is sustained without forward ram pressure.",
        "Evaporator → Hydraulic servo → Ventilation fan",
        "Ventilation fan → Evaporator → Hydraulic servo",
        "Hydraulic servo → Evaporator → Ventilation fan",
        "1. Evaporator — refrigerant heat exchanger absorbing cabin heat. 2. Hydraulic servo — powered control assistance using pressurised fluid. 3. Ventilation fan — powered source of cabin air movement."
      ],
      [
        "12.7.1",
        "Which sequence identifies all three clues in order? I. An indication specifically follows main rotor rpm. II. machine combining motoring and generating modes. III. Gas can enter as the volume of liquid decreases.",
        "Rotor tachometer → Starter-generator → Tank vent",
        "Rotor tachometer → Tank vent → Starter-generator",
        "Starter-generator → Tank vent → Rotor tachometer",
        "1. Rotor tachometer — instrument indicating rotor rotational speed. 2. Starter-generator — machine combining motoring and generating modes. 3. Tank vent — path allowing fuel tank pressure equalisation."
      ],
      [
        "12.7.2",
        "Which sequence identifies all three clues in order? I. Wind causes the path over the surface to differ from nose direction. II. structure transferring rotor mast loads to the airframe. III. A blade gains extra mass and a rougher profile in icing conditions.",
        "Ground track → Mast support → Ice accretion",
        "Mast support → Ground track → Ice accretion",
        "Ice accretion → Ground track → Mast support",
        "1. Ground track — actual direction of travel over the earth. 2. Mast support — structure transferring rotor mast loads to the airframe. 3. Ice accretion — build-up of frozen material on an exposed surface."
      ],
      [
        "12.8",
        "Which sequence identifies all three clues in order? I. One rotating machine changes from consuming electrical power to supplying it. II. payload weight multiplied by its signed arm. III. Liquid refrigerant absorbs energy while changing to vapour.",
        "Starter-generator → Payload moment → Evaporator",
        "Payload moment → Starter-generator → Evaporator",
        "Payload moment → Evaporator → Starter-generator",
        "1. Starter-generator — machine combining motoring and generating modes. 2. Payload moment — payload weight multiplied by its signed arm. 3. Evaporator — refrigerant heat exchanger absorbing cabin heat."
      ],
      [
        "12.9",
        "Which sequence identifies all three clues in order? I. Relocating equipment changes its contribution to aircraft balance. II. path allowing fuel tank pressure equalisation. III. Wind causes the path over the surface to differ from nose direction.",
        "Payload moment → Tank vent → Ground track",
        "Tank vent → Ground track → Payload moment",
        "Ground track → Tank vent → Payload moment",
        "1. Payload moment — payload weight multiplied by its signed arm. 2. Tank vent — path allowing fuel tank pressure equalisation. 3. Ground track — actual direction of travel over the earth."
      ],
      [
        "12.10",
        "Which sequence identifies all three clues in order? I. A sensing element extends around a monitored compartment. II. payload weight multiplied by its signed arm. III. Vibration trends are recorded together with operating history.",
        "Fire detection loop → Payload moment → HUMS",
        "HUMS → Payload moment → Fire detection loop",
        "Payload moment → Fire detection loop → HUMS",
        "1. Fire detection loop — distributed sensor monitoring a protected zone. 2. Payload moment — payload weight multiplied by its signed arm. 3. HUMS — health and usage monitoring system."
      ],
      [
        "12.11",
        "Which sequence identifies all three clues in order? I. Gas can enter as the volume of liquid decreases. II. distributed sensor monitoring a protected zone. III. Liquid refrigerant absorbs energy while changing to vapour.",
        "Tank vent → Fire detection loop → Evaporator",
        "Tank vent → Evaporator → Fire detection loop",
        "Evaporator → Fire detection loop → Tank vent",
        "1. Tank vent — path allowing fuel tank pressure equalisation. 2. Fire detection loop — distributed sensor monitoring a protected zone. 3. Evaporator — refrigerant heat exchanger absorbing cabin heat."
      ],
      [
        "12.12",
        "Which sequence identifies all three clues in order? I. A low-force command directs hydraulic energy into rotor control movement. II. path allowing fuel tank pressure equalisation. III. One rotating machine changes from consuming electrical power to supplying it.",
        "Hydraulic servo → Tank vent → Starter-generator",
        "Starter-generator → Tank vent → Hydraulic servo",
        "Hydraulic servo → Starter-generator → Tank vent",
        "1. Hydraulic servo — powered control assistance using pressurised fluid. 2. Tank vent — path allowing fuel tank pressure equalisation. 3. Starter-generator — machine combining motoring and generating modes."
      ],
      [
        "12.13",
        "Which sequence identifies all three clues in order? I. A blade gains extra mass and a rougher profile in icing conditions. II. non-wheeled runner supporting ground loads. III. A sensing element extends around a monitored compartment.",
        "Ice accretion → Skid → Fire detection loop",
        "Fire detection loop → Skid → Ice accretion",
        "Skid → Fire detection loop → Ice accretion",
        "1. Ice accretion — build-up of frozen material on an exposed surface. 2. Skid — non-wheeled runner supporting ground loads. 3. Fire detection loop — distributed sensor monitoring a protected zone."
      ],
      [
        "12.14",
        "Which sequence identifies all three clues in order? I. Landing loads reach cross members through long ground-contact tubes. II. structure transferring rotor mast loads to the airframe. III. Gas can enter as the volume of liquid decreases.",
        "Skid → Mast support → Tank vent",
        "Skid → Tank vent → Mast support",
        "Mast support → Skid → Tank vent",
        "1. Skid — non-wheeled runner supporting ground loads. 2. Mast support — structure transferring rotor mast loads to the airframe. 3. Tank vent — path allowing fuel tank pressure equalisation."
      ],
      [
        "12.18",
        "Which sequence identifies all three clues in order? I. Vibration trends are recorded together with operating history. II. payload weight multiplied by its signed arm. III. Cabin airflow is sustained without forward ram pressure.",
        "HUMS → Payload moment → Ventilation fan",
        "Payload moment → Ventilation fan → HUMS",
        "Ventilation fan → Payload moment → HUMS",
        "1. HUMS — health and usage monitoring system. 2. Payload moment — payload weight multiplied by its signed arm. 3. Ventilation fan — powered source of cabin air movement."
      ]
    ]
  ],
  "13": [
    [
      [
        "13.1",
        "Which term best fits this description? Sensor of angular velocity.",
        "Rate gyro",
        "GNSS",
        "Autopilot",
        "Rate gyro — sensor of angular velocity. An instrument reports roll change in degrees per second."
      ],
      [
        "13.2",
        "Which term best fits this description? Normal force divided by effective area.",
        "Direct stress",
        "Autopilot",
        "GNSS",
        "Direct stress — normal force divided by effective area. Equal loads produce higher average tensile intensity in a smaller section."
      ],
      [
        "13.3",
        "Which term best fits this description? System automatically commanding aircraft controls to follow selected modes.",
        "Autopilot",
        "Rate gyro",
        "Direct stress",
        "Autopilot — system automatically commanding aircraft controls to follow selected modes. Measured attitude feeds a loop that commands flight control actuators."
      ],
      [
        "13.3",
        "Which term best fits this description? System displaying flight guidance commands.",
        "Flight director",
        "Autopilot",
        "DME",
        "Flight director — system displaying flight guidance commands. Command bars provide steering guidance for a pilot to follow manually."
      ],
      [
        "13.4",
        "Which term best fits this description? Radio navigation system measuring slant range.",
        "DME",
        "VOR",
        "Direct stress",
        "DME — radio navigation system measuring slant range. Round-trip signal timing gives distance to a ground station."
      ],
      [
        "13.4",
        "Which term best fits this description? Radio navigation system providing azimuth relative to a station.",
        "VOR",
        "Localiser",
        "Flight director",
        "VOR — radio navigation system providing azimuth relative to a station. An aircraft determines a radial from a VHF navigation beacon."
      ],
      [
        "13.4",
        "Which term best fits this description? Satellite-based navigation system.",
        "GNSS",
        "Localiser",
        "VOR",
        "GNSS — satellite-based navigation system. Signals from several orbiting sources support a position estimate."
      ],
      [
        "13.4",
        "Which term best fits this description? ILS lateral guidance component.",
        "Localiser",
        "Rectifier",
        "VOR",
        "Localiser — ILS lateral guidance component. A deviation indication shows displacement from the runway centreline guidance plane."
      ],
      [
        "13.4",
        "Which term best fits this description? ILS vertical guidance component.",
        "Glide slope",
        "Localiser",
        "Inverter",
        "Glide slope — ILS vertical guidance component. A receiver indicates displacement above or below the electronic descent path."
      ],
      [
        "13.5",
        "Which term best fits this description? Converter from DC to AC.",
        "Inverter",
        "Rectifier",
        "Localiser",
        "Inverter — converter from DC to AC. A DC supply feeds a load needing alternating voltage."
      ],
      [
        "13.5",
        "Which term best fits this description? Converter from AC to unidirectional output.",
        "Rectifier",
        "Localiser",
        "Seat motor",
        "Rectifier — converter from AC to unidirectional output. Alternating input produces a one-polarity output."
      ],
      [
        "13.6",
        "Which term best fits this description? Electrical drive moving a powered seat.",
        "Seat motor",
        "Localiser",
        "Inverter",
        "Seat motor — electrical drive moving a powered seat. Shaft rotation changes a passenger seat position."
      ],
      [
        "13.7",
        "Which term best fits this description? Measured displacement returned to a control loop.",
        "Position feedback",
        "Glide slope",
        "Airspeed indicator",
        "Position feedback — measured displacement returned to a control loop. The control computer receives the actual surface position."
      ],
      [
        "13.8",
        "Which term best fits this description? Instrument responding to pitot and static pressure difference.",
        "Airspeed indicator",
        "Position feedback",
        "AHRS",
        "Airspeed indicator — instrument responding to pitot and static pressure difference. Equal total and static pressures give zero ideal indicated speed."
      ],
      [
        "13.8",
        "Which term best fits this description? Instrument measuring height above terrain by radio.",
        "Radio altimeter",
        "Duty cycle",
        "Position feedback",
        "Radio altimeter — instrument measuring height above terrain by radio. Reflections from the surface below give height information."
      ],
      [
        "13.8",
        "Which term best fits this description? Attitude and heading reference system.",
        "AHRS",
        "Duty cycle",
        "Radio altimeter",
        "AHRS — attitude and heading reference system. Inertial sensing provides orientation and heading information."
      ],
      [
        "13.9",
        "Which term best fits this description? Fraction of a repeating period spent on.",
        "Duty cycle",
        "Airspeed indicator",
        "Radio altimeter",
        "Duty cycle — fraction of a repeating period spent on. A lighting drive is energised for 3 ms in every 10 ms."
      ],
      [
        "13.10",
        "Which term best fits this description? Retained record of previously detected events.",
        "Fault history",
        "Detector fault indication",
        "AHRS",
        "Fault history — retained record of previously detected events. A message remains available after its originating condition has disappeared."
      ],
      [
        "13.11",
        "Which term best fits this description? Cabin pressure minus external pressure.",
        "Cabin differential pressure",
        "Pressure transducer",
        "Duty cycle",
        "Cabin differential pressure — cabin pressure minus external pressure. The outside pressure decreases while constant cabin pressure increases the difference."
      ],
      [
        "13.12",
        "Which term best fits this description? Warning of an impaired detection channel.",
        "Detector fault indication",
        "Fault history",
        "Cabin differential pressure",
        "Detector fault indication — warning of an impaired detection channel. Monitoring identifies loss of a sensing channel without confirming combustion."
      ],
      [
        "13.13",
        "Which term best fits this description? Quantity sensor using dielectric changes.",
        "Capacitive fuel probe",
        "Proximity sensor",
        "Partitioning",
        "Capacitive fuel probe — quantity sensor using dielectric changes. Liquid replaces air between electrodes and changes capacitance."
      ],
      [
        "13.14",
        "Which term best fits this description? Device converting fluid pressure into an electrical signal.",
        "Pressure transducer",
        "Cached copy",
        "Proximity sensor",
        "Pressure transducer — device converting fluid pressure into an electrical signal. An output voltage tracks hydraulic pressure."
      ],
      [
        "13.16",
        "Which term best fits this description? Non-contact detector of a nearby target.",
        "Proximity sensor",
        "Cached copy",
        "Partitioning",
        "Proximity sensor — non-contact detector of a nearby target. A landing gear target approaches a detector without physical switch contact."
      ],
      [
        "13.20",
        "Which term best fits this description? Separation of applications on common hardware.",
        "Partitioning",
        "Detector fault indication",
        "Cached copy",
        "Partitioning — separation of applications on common hardware. An application receives a defined time slot and isolated memory."
      ],
      [
        "13.22",
        "Which term best fits this description? Locally retained data for later access.",
        "Cached copy",
        "Proximity sensor",
        "Pressure transducer",
        "Cached copy — locally retained data for later access. A document remains readable after a network connection is lost."
      ]
    ],
    [
      [
        "13.1",
        "An instrument reports roll change in degrees per second. Which concept does this illustrate?",
        "Rate gyro",
        "Autopilot",
        "DME",
        "Rate gyro — sensor of angular velocity. An instrument reports roll change in degrees per second."
      ],
      [
        "13.2",
        "Equal loads produce higher average tensile intensity in a smaller section. Which concept does this illustrate?",
        "Direct stress",
        "DME",
        "VOR",
        "Direct stress — normal force divided by effective area. Equal loads produce higher average tensile intensity in a smaller section."
      ],
      [
        "13.3",
        "Measured attitude feeds a loop that commands flight control actuators. Which concept does this illustrate?",
        "Autopilot",
        "DME",
        "Localiser",
        "Autopilot — system automatically commanding aircraft controls to follow selected modes. Measured attitude feeds a loop that commands flight control actuators."
      ],
      [
        "13.3",
        "Command bars provide steering guidance for a pilot to follow manually. Which concept does this illustrate?",
        "Flight director",
        "Glide slope",
        "DME",
        "Flight director — system displaying flight guidance commands. Command bars provide steering guidance for a pilot to follow manually."
      ],
      [
        "13.4",
        "Round-trip signal timing gives distance to a ground station. Which concept does this illustrate?",
        "DME",
        "VOR",
        "Glide slope",
        "DME — radio navigation system measuring slant range. Round-trip signal timing gives distance to a ground station."
      ],
      [
        "13.4",
        "An aircraft determines a radial from a VHF navigation beacon. Which concept does this illustrate?",
        "VOR",
        "Inverter",
        "Glide slope",
        "VOR — radio navigation system providing azimuth relative to a station. An aircraft determines a radial from a VHF navigation beacon."
      ],
      [
        "13.4",
        "Signals from several orbiting sources support a position estimate. Which concept does this illustrate?",
        "GNSS",
        "Inverter",
        "Direct stress",
        "GNSS — satellite-based navigation system. Signals from several orbiting sources support a position estimate."
      ],
      [
        "13.4",
        "A deviation indication shows displacement from the runway centreline guidance plane. Which concept does this illustrate?",
        "Localiser",
        "GNSS",
        "Glide slope",
        "Localiser — ILS lateral guidance component. A deviation indication shows displacement from the runway centreline guidance plane."
      ],
      [
        "13.4",
        "A receiver indicates displacement above or below the electronic descent path. Which concept does this illustrate?",
        "Glide slope",
        "Position feedback",
        "DME",
        "Glide slope — ILS vertical guidance component. A receiver indicates displacement above or below the electronic descent path."
      ],
      [
        "13.5",
        "A DC supply feeds a load needing alternating voltage. Which concept does this illustrate?",
        "Inverter",
        "GNSS",
        "DME",
        "Inverter — converter from DC to AC. A DC supply feeds a load needing alternating voltage."
      ],
      [
        "13.5",
        "Alternating input produces a one-polarity output. Which concept does this illustrate?",
        "Rectifier",
        "Airspeed indicator",
        "Position feedback",
        "Rectifier — converter from AC to unidirectional output. Alternating input produces a one-polarity output."
      ],
      [
        "13.6",
        "Shaft rotation changes a passenger seat position. Which concept does this illustrate?",
        "Seat motor",
        "Inverter",
        "Airspeed indicator",
        "Seat motor — electrical drive moving a powered seat. Shaft rotation changes a passenger seat position."
      ],
      [
        "13.7",
        "The control computer receives the actual surface position. Which concept does this illustrate?",
        "Position feedback",
        "Duty cycle",
        "Rectifier",
        "Position feedback — measured displacement returned to a control loop. The control computer receives the actual surface position."
      ],
      [
        "13.8",
        "Equal total and static pressures give zero ideal indicated speed. Which concept does this illustrate?",
        "Airspeed indicator",
        "AHRS",
        "Seat motor",
        "Airspeed indicator — instrument responding to pitot and static pressure difference. Equal total and static pressures give zero ideal indicated speed."
      ],
      [
        "13.8",
        "Reflections from the surface below give height information. Which concept does this illustrate?",
        "Radio altimeter",
        "Cabin differential pressure",
        "Detector fault indication",
        "Radio altimeter — instrument measuring height above terrain by radio. Reflections from the surface below give height information."
      ],
      [
        "13.8",
        "Inertial sensing provides orientation and heading information. Which concept does this illustrate?",
        "AHRS",
        "Seat motor",
        "Detector fault indication",
        "AHRS — attitude and heading reference system. Inertial sensing provides orientation and heading information."
      ],
      [
        "13.9",
        "A lighting drive is energised for 3 ms in every 10 ms. Which concept does this illustrate?",
        "Duty cycle",
        "Radio altimeter",
        "Capacitive fuel probe",
        "Duty cycle — fraction of a repeating period spent on. A lighting drive is energised for 3 ms in every 10 ms."
      ],
      [
        "13.10",
        "A message remains available after its originating condition has disappeared. Which concept does this illustrate?",
        "Fault history",
        "Capacitive fuel probe",
        "AHRS",
        "Fault history — retained record of previously detected events. A message remains available after its originating condition has disappeared."
      ],
      [
        "13.11",
        "The outside pressure decreases while constant cabin pressure increases the difference. Which concept does this illustrate?",
        "Cabin differential pressure",
        "Fault history",
        "Duty cycle",
        "Cabin differential pressure — cabin pressure minus external pressure. The outside pressure decreases while constant cabin pressure increases the difference."
      ],
      [
        "13.12",
        "Monitoring identifies loss of a sensing channel without confirming combustion. Which concept does this illustrate?",
        "Detector fault indication",
        "Pressure transducer",
        "Cached copy",
        "Detector fault indication — warning of an impaired detection channel. Monitoring identifies loss of a sensing channel without confirming combustion."
      ],
      [
        "13.13",
        "Liquid replaces air between electrodes and changes capacitance. Which concept does this illustrate?",
        "Capacitive fuel probe",
        "Pressure transducer",
        "Detector fault indication",
        "Capacitive fuel probe — quantity sensor using dielectric changes. Liquid replaces air between electrodes and changes capacitance."
      ],
      [
        "13.14",
        "An output voltage tracks hydraulic pressure. Which concept does this illustrate?",
        "Pressure transducer",
        "Proximity sensor",
        "Detector fault indication",
        "Pressure transducer — device converting fluid pressure into an electrical signal. An output voltage tracks hydraulic pressure."
      ],
      [
        "13.16",
        "A landing gear target approaches a detector without physical switch contact. Which concept does this illustrate?",
        "Proximity sensor",
        "Detector fault indication",
        "Cabin differential pressure",
        "Proximity sensor — non-contact detector of a nearby target. A landing gear target approaches a detector without physical switch contact."
      ],
      [
        "13.20",
        "An application receives a defined time slot and isolated memory. Which concept does this illustrate?",
        "Partitioning",
        "Fault history",
        "Cached copy",
        "Partitioning — separation of applications on common hardware. An application receives a defined time slot and isolated memory."
      ],
      [
        "13.22",
        "A document remains readable after a network connection is lost. Which concept does this illustrate?",
        "Cached copy",
        "Partitioning",
        "Capacitive fuel probe",
        "Cached copy — locally retained data for later access. A document remains readable after a network connection is lost."
      ]
    ],
    [
      [
        "13.1",
        "Which observation best illustrates Rate gyro?",
        "An instrument reports roll change in degrees per second.",
        "Reflections from the surface below give height information.",
        "A landing gear target approaches a detector without physical switch contact.",
        "Rate gyro — sensor of angular velocity. An instrument reports roll change in degrees per second."
      ],
      [
        "13.2",
        "Which observation best illustrates Direct stress?",
        "Equal loads produce higher average tensile intensity in a smaller section.",
        "Command bars provide steering guidance for a pilot to follow manually.",
        "Shaft rotation changes a passenger seat position.",
        "Direct stress — normal force divided by effective area. Equal loads produce higher average tensile intensity in a smaller section."
      ],
      [
        "13.3",
        "Which observation best illustrates Autopilot?",
        "Measured attitude feeds a loop that commands flight control actuators.",
        "A DC supply feeds a load needing alternating voltage.",
        "A document remains readable after a network connection is lost.",
        "Autopilot — system automatically commanding aircraft controls to follow selected modes. Measured attitude feeds a loop that commands flight control actuators."
      ],
      [
        "13.3",
        "Which observation best illustrates Flight director?",
        "Command bars provide steering guidance for a pilot to follow manually.",
        "Alternating input produces a one-polarity output.",
        "Signals from several orbiting sources support a position estimate.",
        "Flight director — system displaying flight guidance commands. Command bars provide steering guidance for a pilot to follow manually."
      ],
      [
        "13.4",
        "Horizontal range is 12 NM and vertical separation is 5 NM. Find ideal DME range.",
        "13 NM",
        "10.4 NM",
        "15.6 NM",
        "√(12² + 5²) → 13 NM."
      ],
      [
        "13.4",
        "Which observation best illustrates VOR?",
        "An aircraft determines a radial from a VHF navigation beacon.",
        "Alternating input produces a one-polarity output.",
        "Inertial sensing provides orientation and heading information.",
        "VOR — radio navigation system providing azimuth relative to a station. An aircraft determines a radial from a VHF navigation beacon."
      ],
      [
        "13.4",
        "Which observation best illustrates GNSS?",
        "Signals from several orbiting sources support a position estimate.",
        "An aircraft determines a radial from a VHF navigation beacon.",
        "A message remains available after its originating condition has disappeared.",
        "GNSS — satellite-based navigation system. Signals from several orbiting sources support a position estimate."
      ],
      [
        "13.4",
        "Which observation best illustrates Localiser?",
        "A deviation indication shows displacement from the runway centreline guidance plane.",
        "Monitoring identifies loss of a sensing channel without confirming combustion.",
        "Liquid replaces air between electrodes and changes capacitance.",
        "Localiser — ILS lateral guidance component. A deviation indication shows displacement from the runway centreline guidance plane."
      ],
      [
        "13.4",
        "Which observation best illustrates Glide slope?",
        "A receiver indicates displacement above or below the electronic descent path.",
        "Inertial sensing provides orientation and heading information.",
        "An aircraft determines a radial from a VHF navigation beacon.",
        "Glide slope — ILS vertical guidance component. A receiver indicates displacement above or below the electronic descent path."
      ],
      [
        "13.5",
        "Which observation best illustrates Inverter?",
        "A DC supply feeds a load needing alternating voltage.",
        "Liquid replaces air between electrodes and changes capacitance.",
        "Alternating input produces a one-polarity output.",
        "Inverter — converter from DC to AC. A DC supply feeds a load needing alternating voltage."
      ],
      [
        "13.5",
        "Which observation best illustrates Rectifier?",
        "Alternating input produces a one-polarity output.",
        "A receiver indicates displacement above or below the electronic descent path.",
        "Equal loads produce higher average tensile intensity in a smaller section.",
        "Rectifier — converter from AC to unidirectional output. Alternating input produces a one-polarity output."
      ],
      [
        "13.6",
        "Which observation best illustrates Seat motor?",
        "Shaft rotation changes a passenger seat position.",
        "An instrument reports roll change in degrees per second.",
        "A deviation indication shows displacement from the runway centreline guidance plane.",
        "Seat motor — electrical drive moving a powered seat. Shaft rotation changes a passenger seat position."
      ],
      [
        "13.7",
        "Which observation best illustrates Position feedback?",
        "The control computer receives the actual surface position.",
        "Command bars provide steering guidance for a pilot to follow manually.",
        "Alternating input produces a one-polarity output.",
        "Position feedback — measured displacement returned to a control loop. The control computer receives the actual surface position."
      ],
      [
        "13.8",
        "Which observation best illustrates Airspeed indicator?",
        "Equal total and static pressures give zero ideal indicated speed.",
        "The control computer receives the actual surface position.",
        "A document remains readable after a network connection is lost.",
        "Airspeed indicator — instrument responding to pitot and static pressure difference. Equal total and static pressures give zero ideal indicated speed."
      ],
      [
        "13.8",
        "Which observation best illustrates Radio altimeter?",
        "Reflections from the surface below give height information.",
        "Equal loads produce higher average tensile intensity in a smaller section.",
        "The outside pressure decreases while constant cabin pressure increases the difference.",
        "Radio altimeter — instrument measuring height above terrain by radio. Reflections from the surface below give height information."
      ],
      [
        "13.8",
        "Which observation best illustrates AHRS?",
        "Inertial sensing provides orientation and heading information.",
        "An application receives a defined time slot and isolated memory.",
        "A message remains available after its originating condition has disappeared.",
        "AHRS — attitude and heading reference system. Inertial sensing provides orientation and heading information."
      ],
      [
        "13.9",
        "Which observation best illustrates Duty cycle?",
        "A lighting drive is energised for 3 ms in every 10 ms.",
        "A document remains readable after a network connection is lost.",
        "An output voltage tracks hydraulic pressure.",
        "Duty cycle — fraction of a repeating period spent on. A lighting drive is energised for 3 ms in every 10 ms."
      ],
      [
        "13.10",
        "Which observation best illustrates Fault history?",
        "A message remains available after its originating condition has disappeared.",
        "An application receives a defined time slot and isolated memory.",
        "Equal total and static pressures give zero ideal indicated speed.",
        "Fault history — retained record of previously detected events. A message remains available after its originating condition has disappeared."
      ],
      [
        "13.11",
        "Which observation best illustrates Cabin differential pressure?",
        "The outside pressure decreases while constant cabin pressure increases the difference.",
        "Equal loads produce higher average tensile intensity in a smaller section.",
        "A message remains available after its originating condition has disappeared.",
        "Cabin differential pressure — cabin pressure minus external pressure. The outside pressure decreases while constant cabin pressure increases the difference."
      ],
      [
        "13.12",
        "Which observation best illustrates Detector fault indication?",
        "Monitoring identifies loss of a sensing channel without confirming combustion.",
        "Shaft rotation changes a passenger seat position.",
        "A lighting drive is energised for 3 ms in every 10 ms.",
        "Detector fault indication — warning of an impaired detection channel. Monitoring identifies loss of a sensing channel without confirming combustion."
      ],
      [
        "13.13",
        "A tank contains 150 L at 0.8 kg/L. If 24 kg is used, what mass remains?",
        "96 kg",
        "76.8 kg",
        "115.2 kg",
        "150 × 0.8 − 24 → 96 kg."
      ],
      [
        "13.14",
        "Which observation best illustrates Pressure transducer?",
        "An output voltage tracks hydraulic pressure.",
        "The control computer receives the actual surface position.",
        "A document remains readable after a network connection is lost.",
        "Pressure transducer — device converting fluid pressure into an electrical signal. An output voltage tracks hydraulic pressure."
      ],
      [
        "13.16",
        "Which observation best illustrates Proximity sensor?",
        "A landing gear target approaches a detector without physical switch contact.",
        "A deviation indication shows displacement from the runway centreline guidance plane.",
        "A lighting drive is energised for 3 ms in every 10 ms.",
        "Proximity sensor — non-contact detector of a nearby target. A landing gear target approaches a detector without physical switch contact."
      ],
      [
        "13.20",
        "Which observation best illustrates Partitioning?",
        "An application receives a defined time slot and isolated memory.",
        "Alternating input produces a one-polarity output.",
        "Reflections from the surface below give height information.",
        "Partitioning — separation of applications on common hardware. An application receives a defined time slot and isolated memory."
      ],
      [
        "13.22",
        "Which observation best illustrates Cached copy?",
        "A document remains readable after a network connection is lost.",
        "Liquid replaces air between electrodes and changes capacitance.",
        "The control computer receives the actual surface position.",
        "Cached copy — locally retained data for later access. A document remains readable after a network connection is lost."
      ]
    ],
    [
      [
        "13.1",
        "Check the entries for Direct stress, Glide slope, Rate gyro. Which pairing needs correction?",
        "Rate gyro — radio navigation system measuring slant range",
        "Direct stress — normal force divided by effective area",
        "Glide slope — ILS vertical guidance component",
        "The mismatched description belongs to DME. Rate gyro — sensor of angular velocity. An instrument reports roll change in degrees per second."
      ],
      [
        "13.2",
        "Match these observations in order. (1) Equal loads produce higher average tensile intensity in a smaller section. (2) A deviation indication shows displacement from the runway centreline guidance plane.",
        "Direct stress → Localiser",
        "Localiser → Direct stress",
        "DME → Localiser",
        "Direct stress — normal force divided by effective area. Equal loads produce higher average tensile intensity in a smaller section. Localiser — ILS lateral guidance component."
      ],
      [
        "13.3",
        "Check the entries for GNSS, Autopilot, Direct stress. Which pairing needs correction?",
        "Autopilot — radio navigation system measuring slant range",
        "GNSS — satellite-based navigation system",
        "Direct stress — normal force divided by effective area",
        "The mismatched description belongs to DME. Autopilot — system automatically commanding aircraft controls to follow selected modes. Measured attitude feeds a loop that commands flight control actuators."
      ],
      [
        "13.3",
        "Match these observations in order. (1) Command bars provide steering guidance for a pilot to follow manually. (2) An aircraft determines a radial from a VHF navigation beacon.",
        "Flight director → VOR",
        "VOR → Flight director",
        "Inverter → VOR",
        "Flight director — system displaying flight guidance commands. Command bars provide steering guidance for a pilot to follow manually. VOR — radio navigation system providing azimuth relative to a station."
      ],
      [
        "13.4",
        "Check the entries for VOR, DME, Flight director. Which pairing needs correction?",
        "DME — system automatically commanding aircraft controls to follow selected modes",
        "Flight director — system displaying flight guidance commands",
        "VOR — radio navigation system providing azimuth relative to a station",
        "The mismatched description belongs to Autopilot. DME — radio navigation system measuring slant range. Round-trip signal timing gives distance to a ground station."
      ],
      [
        "13.4",
        "Match these observations in order. (1) An aircraft determines a radial from a VHF navigation beacon. (2) Alternating input produces a one-polarity output.",
        "VOR → Rectifier",
        "Rectifier → VOR",
        "GNSS → Rectifier",
        "VOR — radio navigation system providing azimuth relative to a station. An aircraft determines a radial from a VHF navigation beacon. Rectifier — converter from AC to unidirectional output."
      ],
      [
        "13.4",
        "Check the entries for Autopilot, VOR, GNSS. Which pairing needs correction?",
        "GNSS — system displaying flight guidance commands",
        "Autopilot — system automatically commanding aircraft controls to follow selected modes",
        "VOR — radio navigation system providing azimuth relative to a station",
        "The mismatched description belongs to Flight director. GNSS — satellite-based navigation system. Signals from several orbiting sources support a position estimate."
      ],
      [
        "13.4",
        "Match these observations in order. (1) A deviation indication shows displacement from the runway centreline guidance plane. (2) A DC supply feeds a load needing alternating voltage.",
        "Localiser → Inverter",
        "Inverter → Localiser",
        "GNSS → Inverter",
        "Localiser — ILS lateral guidance component. A deviation indication shows displacement from the runway centreline guidance plane. Inverter — converter from DC to AC."
      ],
      [
        "13.4",
        "Check the entries for VOR, Airspeed indicator, Glide slope. Which pairing needs correction?",
        "Glide slope — converter from DC to AC",
        "Airspeed indicator — instrument responding to pitot and static pressure difference",
        "VOR — radio navigation system providing azimuth relative to a station",
        "The mismatched description belongs to Inverter. Glide slope — ILS vertical guidance component. A receiver indicates displacement above or below the electronic descent path."
      ],
      [
        "13.5",
        "Match these observations in order. (1) A DC supply feeds a load needing alternating voltage. (2) An aircraft determines a radial from a VHF navigation beacon.",
        "Inverter → VOR",
        "VOR → Inverter",
        "Rectifier → VOR",
        "Inverter — converter from DC to AC. A DC supply feeds a load needing alternating voltage. VOR — radio navigation system providing azimuth relative to a station."
      ],
      [
        "13.5",
        "Check the entries for Position feedback, Rectifier, Localiser. Which pairing needs correction?",
        "Rectifier — instrument measuring height above terrain by radio",
        "Position feedback — measured displacement returned to a control loop",
        "Localiser — ILS lateral guidance component",
        "The mismatched description belongs to Radio altimeter. Rectifier — converter from AC to unidirectional output. Alternating input produces a one-polarity output."
      ],
      [
        "13.6",
        "Match these observations in order. (1) Shaft rotation changes a passenger seat position. (2) A deviation indication shows displacement from the runway centreline guidance plane.",
        "Seat motor → Localiser",
        "Localiser → Seat motor",
        "AHRS → Localiser",
        "Seat motor — electrical drive moving a powered seat. Shaft rotation changes a passenger seat position. Localiser — ILS lateral guidance component."
      ],
      [
        "13.7",
        "Check the entries for Position feedback, Radio altimeter, Airspeed indicator. Which pairing needs correction?",
        "Position feedback — attitude and heading reference system",
        "Airspeed indicator — instrument responding to pitot and static pressure difference",
        "Radio altimeter — instrument measuring height above terrain by radio",
        "The mismatched description belongs to AHRS. Position feedback — measured displacement returned to a control loop. The control computer receives the actual surface position."
      ],
      [
        "13.8",
        "Total pressure is 101.5 kPa and static is 100 kPa. At density 1.2 kg/m³ find ideal low-speed airspeed.",
        "50 m/s",
        "40 m/s",
        "60 m/s",
        "q = 1,500 Pa. √(2 × 1,500/1.2) → 50 m/s."
      ],
      [
        "13.8",
        "Check the entries for AHRS, Radio altimeter, Detector fault indication. Which pairing needs correction?",
        "Radio altimeter — non-contact detector of a nearby target",
        "AHRS — attitude and heading reference system",
        "Detector fault indication — warning of an impaired detection channel",
        "The mismatched description belongs to Proximity sensor. Radio altimeter — instrument measuring height above terrain by radio. Reflections from the surface below give height information."
      ],
      [
        "13.8",
        "Match these observations in order. (1) Inertial sensing provides orientation and heading information. (2) Equal total and static pressures give zero ideal indicated speed.",
        "AHRS → Airspeed indicator",
        "Airspeed indicator → AHRS",
        "Radio altimeter → Airspeed indicator",
        "AHRS — attitude and heading reference system. Inertial sensing provides orientation and heading information. Airspeed indicator — instrument responding to pitot and static pressure difference."
      ],
      [
        "13.9",
        "Check the entries for AHRS, Duty cycle, Pressure transducer. Which pairing needs correction?",
        "Duty cycle — warning of an impaired detection channel",
        "AHRS — attitude and heading reference system",
        "Pressure transducer — device converting fluid pressure into an electrical signal",
        "The mismatched description belongs to Detector fault indication. Duty cycle — fraction of a repeating period spent on. A lighting drive is energised for 3 ms in every 10 ms."
      ],
      [
        "13.10",
        "Match these observations in order. (1) A message remains available after its originating condition has disappeared. (2) Monitoring identifies loss of a sensing channel without confirming combustion.",
        "Fault history → Detector fault indication",
        "Detector fault indication → Fault history",
        "Radio altimeter → Detector fault indication",
        "Fault history — retained record of previously detected events. A message remains available after its originating condition has disappeared. Detector fault indication — warning of an impaired detection channel."
      ],
      [
        "13.11",
        "Check the entries for Partitioning, Proximity sensor, Cabin differential pressure. Which pairing needs correction?",
        "Cabin differential pressure — warning of an impaired detection channel",
        "Proximity sensor — non-contact detector of a nearby target",
        "Partitioning — separation of applications on common hardware",
        "The mismatched description belongs to Detector fault indication. Cabin differential pressure — cabin pressure minus external pressure. The outside pressure decreases while constant cabin pressure increases the difference."
      ],
      [
        "13.12",
        "Match these observations in order. (1) Monitoring identifies loss of a sensing channel without confirming combustion. (2) A message remains available after its originating condition has disappeared.",
        "Detector fault indication → Fault history",
        "Fault history → Detector fault indication",
        "Proximity sensor → Fault history",
        "Detector fault indication — warning of an impaired detection channel. Monitoring identifies loss of a sensing channel without confirming combustion. Fault history — retained record of previously detected events."
      ],
      [
        "13.13",
        "Check the entries for Capacitive fuel probe, Detector fault indication, Duty cycle. Which pairing needs correction?",
        "Capacitive fuel probe — converter from AC to unidirectional output",
        "Detector fault indication — warning of an impaired detection channel",
        "Duty cycle — fraction of a repeating period spent on",
        "The mismatched description belongs to Rectifier. Capacitive fuel probe — quantity sensor using dielectric changes. Liquid replaces air between electrodes and changes capacitance."
      ],
      [
        "13.14",
        "A linear sensor gives 1 to 5 V over 0 to 20 MPa. Find pressure at 3.4 V.",
        "12 MPa",
        "9.6 MPa",
        "14.4 MPa",
        "(3.4 − 1) × 20/4 → 12 MPa."
      ],
      [
        "13.16",
        "Check the entries for Proximity sensor, Fault history, Duty cycle. Which pairing needs correction?",
        "Proximity sensor — instrument responding to pitot and static pressure difference",
        "Fault history — retained record of previously detected events",
        "Duty cycle — fraction of a repeating period spent on",
        "The mismatched description belongs to Airspeed indicator. Proximity sensor — non-contact detector of a nearby target. A landing gear target approaches a detector without physical switch contact."
      ],
      [
        "13.20",
        "Match these observations in order. (1) An application receives a defined time slot and isolated memory. (2) A landing gear target approaches a detector without physical switch contact.",
        "Partitioning → Proximity sensor",
        "Proximity sensor → Partitioning",
        "Pressure transducer → Proximity sensor",
        "Partitioning — separation of applications on common hardware. An application receives a defined time slot and isolated memory. Proximity sensor — non-contact detector of a nearby target."
      ],
      [
        "13.22",
        "Check the entries for Radio altimeter, Cached copy, Detector fault indication. Which pairing needs correction?",
        "Cached copy — satellite-based navigation system",
        "Radio altimeter — instrument measuring height above terrain by radio",
        "Detector fault indication — warning of an impaired detection channel",
        "The mismatched description belongs to GNSS. Cached copy — locally retained data for later access. A document remains readable after a network connection is lost."
      ]
    ],
    [
      [
        "13.1",
        "Which sequence identifies all three clues in order? I. An instrument reports roll change in degrees per second. II. satellite-based navigation system. III. A receiver indicates displacement above or below the electronic descent path.",
        "Rate gyro → GNSS → Glide slope",
        "GNSS → Glide slope → Rate gyro",
        "Rate gyro → Glide slope → GNSS",
        "1. Rate gyro — sensor of angular velocity. 2. GNSS — satellite-based navigation system. 3. Glide slope — ILS vertical guidance component."
      ],
      [
        "13.2",
        "Which sequence identifies all three clues in order? I. Equal loads produce higher average tensile intensity in a smaller section. II. system automatically commanding aircraft controls to follow selected modes. III. Round-trip signal timing gives distance to a ground station.",
        "Direct stress → Autopilot → DME",
        "Autopilot → Direct stress → DME",
        "DME → Autopilot → Direct stress",
        "1. Direct stress — normal force divided by effective area. 2. Autopilot — system automatically commanding aircraft controls to follow selected modes. 3. DME — radio navigation system measuring slant range."
      ],
      [
        "13.3",
        "Which sequence identifies all three clues in order? I. Measured attitude feeds a loop that commands flight control actuators. II. ILS vertical guidance component. III. A DC supply feeds a load needing alternating voltage.",
        "Autopilot → Glide slope → Inverter",
        "Inverter → Glide slope → Autopilot",
        "Glide slope → Autopilot → Inverter",
        "1. Autopilot — system automatically commanding aircraft controls to follow selected modes. 2. Glide slope — ILS vertical guidance component. 3. Inverter — converter from DC to AC."
      ],
      [
        "13.3",
        "Which sequence identifies all three clues in order? I. Command bars provide steering guidance for a pilot to follow manually. II. ILS vertical guidance component. III. A DC supply feeds a load needing alternating voltage.",
        "Flight director → Glide slope → Inverter",
        "Glide slope → Inverter → Flight director",
        "Flight director → Inverter → Glide slope",
        "1. Flight director — system displaying flight guidance commands. 2. Glide slope — ILS vertical guidance component. 3. Inverter — converter from DC to AC."
      ],
      [
        "13.4",
        "Which sequence identifies all three clues in order? I. Round-trip signal timing gives distance to a ground station. II. system automatically commanding aircraft controls to follow selected modes. III. Command bars provide steering guidance for a pilot to follow manually.",
        "DME → Autopilot → Flight director",
        "Flight director → DME → Autopilot",
        "DME → Flight director → Autopilot",
        "1. DME — radio navigation system measuring slant range. 2. Autopilot — system automatically commanding aircraft controls to follow selected modes. 3. Flight director — system displaying flight guidance commands."
      ],
      [
        "13.4",
        "Which sequence identifies all three clues in order? I. An aircraft determines a radial from a VHF navigation beacon. II. electrical drive moving a powered seat. III. Alternating input produces a one-polarity output.",
        "VOR → Seat motor → Rectifier",
        "Rectifier → VOR → Seat motor",
        "Seat motor → VOR → Rectifier",
        "1. VOR — radio navigation system providing azimuth relative to a station. 2. Seat motor — electrical drive moving a powered seat. 3. Rectifier — converter from AC to unidirectional output."
      ],
      [
        "13.4",
        "Which sequence identifies all three clues in order? I. Signals from several orbiting sources support a position estimate. II. electrical drive moving a powered seat. III. A receiver indicates displacement above or below the electronic descent path.",
        "GNSS → Seat motor → Glide slope",
        "GNSS → Glide slope → Seat motor",
        "Glide slope → Seat motor → GNSS",
        "1. GNSS — satellite-based navigation system. 2. Seat motor — electrical drive moving a powered seat. 3. Glide slope — ILS vertical guidance component."
      ],
      [
        "13.4",
        "Which sequence identifies all three clues in order? I. A deviation indication shows displacement from the runway centreline guidance plane. II. electrical drive moving a powered seat. III. Signals from several orbiting sources support a position estimate.",
        "Localiser → Seat motor → GNSS",
        "GNSS → Seat motor → Localiser",
        "Seat motor → Localiser → GNSS",
        "1. Localiser — ILS lateral guidance component. 2. Seat motor — electrical drive moving a powered seat. 3. GNSS — satellite-based navigation system."
      ],
      [
        "13.4",
        "Which sequence identifies all three clues in order? I. A receiver indicates displacement above or below the electronic descent path. II. radio navigation system measuring slant range. III. Shaft rotation changes a passenger seat position.",
        "Glide slope → DME → Seat motor",
        "DME → Seat motor → Glide slope",
        "Seat motor → DME → Glide slope",
        "1. Glide slope — ILS vertical guidance component. 2. DME — radio navigation system measuring slant range. 3. Seat motor — electrical drive moving a powered seat."
      ],
      [
        "13.5",
        "Which sequence identifies all three clues in order? I. A DC supply feeds a load needing alternating voltage. II. ILS vertical guidance component. III. Shaft rotation changes a passenger seat position.",
        "Inverter → Glide slope → Seat motor",
        "Glide slope → Seat motor → Inverter",
        "Glide slope → Inverter → Seat motor",
        "1. Inverter — converter from DC to AC. 2. Glide slope — ILS vertical guidance component. 3. Seat motor — electrical drive moving a powered seat."
      ],
      [
        "13.5",
        "Which sequence identifies all three clues in order? I. Alternating input produces a one-polarity output. II. attitude and heading reference system. III. Reflections from the surface below give height information.",
        "Rectifier → AHRS → Radio altimeter",
        "AHRS → Rectifier → Radio altimeter",
        "AHRS → Radio altimeter → Rectifier",
        "1. Rectifier — converter from AC to unidirectional output. 2. AHRS — attitude and heading reference system. 3. Radio altimeter — instrument measuring height above terrain by radio."
      ],
      [
        "13.6",
        "Which sequence identifies all three clues in order? I. Shaft rotation changes a passenger seat position. II. satellite-based navigation system. III. Equal total and static pressures give zero ideal indicated speed.",
        "Seat motor → GNSS → Airspeed indicator",
        "GNSS → Airspeed indicator → Seat motor",
        "Airspeed indicator → GNSS → Seat motor",
        "1. Seat motor — electrical drive moving a powered seat. 2. GNSS — satellite-based navigation system. 3. Airspeed indicator — instrument responding to pitot and static pressure difference."
      ],
      [
        "13.7",
        "Which sequence identifies all three clues in order? I. The control computer receives the actual surface position. II. instrument measuring height above terrain by radio. III. A receiver indicates displacement above or below the electronic descent path.",
        "Position feedback → Radio altimeter → Glide slope",
        "Radio altimeter → Position feedback → Glide slope",
        "Position feedback → Glide slope → Radio altimeter",
        "1. Position feedback — measured displacement returned to a control loop. 2. Radio altimeter — instrument measuring height above terrain by radio. 3. Glide slope — ILS vertical guidance component."
      ],
      [
        "13.8",
        "Which sequence identifies all three clues in order? I. Equal total and static pressures give zero ideal indicated speed. II. instrument measuring height above terrain by radio. III. Shaft rotation changes a passenger seat position.",
        "Airspeed indicator → Radio altimeter → Seat motor",
        "Seat motor → Radio altimeter → Airspeed indicator",
        "Radio altimeter → Airspeed indicator → Seat motor",
        "1. Airspeed indicator — instrument responding to pitot and static pressure difference. 2. Radio altimeter — instrument measuring height above terrain by radio. 3. Seat motor — electrical drive moving a powered seat."
      ],
      [
        "13.8",
        "Which sequence identifies all three clues in order? I. Reflections from the surface below give height information. II. retained record of previously detected events. III. Monitoring identifies loss of a sensing channel without confirming combustion.",
        "Radio altimeter → Fault history → Detector fault indication",
        "Detector fault indication → Radio altimeter → Fault history",
        "Detector fault indication → Fault history → Radio altimeter",
        "1. Radio altimeter — instrument measuring height above terrain by radio. 2. Fault history — retained record of previously detected events. 3. Detector fault indication — warning of an impaired detection channel."
      ],
      [
        "13.8",
        "Which sequence identifies all three clues in order? I. Inertial sensing provides orientation and heading information. II. instrument measuring height above terrain by radio. III. A DC supply feeds a load needing alternating voltage.",
        "AHRS → Radio altimeter → Inverter",
        "Inverter → AHRS → Radio altimeter",
        "AHRS → Inverter → Radio altimeter",
        "1. AHRS — attitude and heading reference system. 2. Radio altimeter — instrument measuring height above terrain by radio. 3. Inverter — converter from DC to AC."
      ],
      [
        "13.9",
        "A 200 Hz lighting signal is on for 2 ms per cycle. Find duty cycle.",
        "40 %",
        "32 %",
        "48 %",
        "Period is 5 ms. 2/5 × 100 → 40 %."
      ],
      [
        "13.10",
        "Which sequence identifies all three clues in order? I. A message remains available after its originating condition has disappeared. II. device converting fluid pressure into an electrical signal. III. A lighting drive is energised for 3 ms in every 10 ms.",
        "Fault history → Pressure transducer → Duty cycle",
        "Pressure transducer → Duty cycle → Fault history",
        "Duty cycle → Pressure transducer → Fault history",
        "1. Fault history — retained record of previously detected events. 2. Pressure transducer — device converting fluid pressure into an electrical signal. 3. Duty cycle — fraction of a repeating period spent on."
      ],
      [
        "13.11",
        "Which sequence identifies all three clues in order? I. The outside pressure decreases while constant cabin pressure increases the difference. II. attitude and heading reference system. III. An application receives a defined time slot and isolated memory.",
        "Cabin differential pressure → AHRS → Partitioning",
        "Cabin differential pressure → Partitioning → AHRS",
        "Partitioning → Cabin differential pressure → AHRS",
        "1. Cabin differential pressure — cabin pressure minus external pressure. 2. AHRS — attitude and heading reference system. 3. Partitioning — separation of applications on common hardware."
      ],
      [
        "13.12",
        "Which sequence identifies all three clues in order? I. Monitoring identifies loss of a sensing channel without confirming combustion. II. device converting fluid pressure into an electrical signal. III. Liquid replaces air between electrodes and changes capacitance.",
        "Detector fault indication → Pressure transducer → Capacitive fuel probe",
        "Pressure transducer → Detector fault indication → Capacitive fuel probe",
        "Capacitive fuel probe → Detector fault indication → Pressure transducer",
        "1. Detector fault indication — warning of an impaired detection channel. 2. Pressure transducer — device converting fluid pressure into an electrical signal. 3. Capacitive fuel probe — quantity sensor using dielectric changes."
      ],
      [
        "13.13",
        "Which sequence identifies all three clues in order? I. Liquid replaces air between electrodes and changes capacitance. II. instrument measuring height above terrain by radio. III. A lighting drive is energised for 3 ms in every 10 ms.",
        "Capacitive fuel probe → Radio altimeter → Duty cycle",
        "Radio altimeter → Capacitive fuel probe → Duty cycle",
        "Duty cycle → Radio altimeter → Capacitive fuel probe",
        "1. Capacitive fuel probe — quantity sensor using dielectric changes. 2. Radio altimeter — instrument measuring height above terrain by radio. 3. Duty cycle — fraction of a repeating period spent on."
      ],
      [
        "13.14",
        "Which sequence identifies all three clues in order? I. An output voltage tracks hydraulic pressure. II. instrument responding to pitot and static pressure difference. III. A document remains readable after a network connection is lost.",
        "Pressure transducer → Airspeed indicator → Cached copy",
        "Airspeed indicator → Pressure transducer → Cached copy",
        "Cached copy → Airspeed indicator → Pressure transducer",
        "1. Pressure transducer — device converting fluid pressure into an electrical signal. 2. Airspeed indicator — instrument responding to pitot and static pressure difference. 3. Cached copy — locally retained data for later access."
      ],
      [
        "13.16",
        "Which sequence identifies all three clues in order? I. A landing gear target approaches a detector without physical switch contact. II. quantity sensor using dielectric changes. III. The outside pressure decreases while constant cabin pressure increases the difference.",
        "Proximity sensor → Capacitive fuel probe → Cabin differential pressure",
        "Cabin differential pressure → Capacitive fuel probe → Proximity sensor",
        "Proximity sensor → Cabin differential pressure → Capacitive fuel probe",
        "1. Proximity sensor — non-contact detector of a nearby target. 2. Capacitive fuel probe — quantity sensor using dielectric changes. 3. Cabin differential pressure — cabin pressure minus external pressure."
      ],
      [
        "13.20",
        "Which sequence identifies all three clues in order? I. An application receives a defined time slot and isolated memory. II. instrument responding to pitot and static pressure difference. III. The outside pressure decreases while constant cabin pressure increases the difference.",
        "Partitioning → Airspeed indicator → Cabin differential pressure",
        "Partitioning → Cabin differential pressure → Airspeed indicator",
        "Airspeed indicator → Cabin differential pressure → Partitioning",
        "1. Partitioning — separation of applications on common hardware. 2. Airspeed indicator — instrument responding to pitot and static pressure difference. 3. Cabin differential pressure — cabin pressure minus external pressure."
      ],
      [
        "13.22",
        "Which sequence identifies all three clues in order? I. A document remains readable after a network connection is lost. II. cabin pressure minus external pressure. III. A landing gear target approaches a detector without physical switch contact.",
        "Cached copy → Cabin differential pressure → Proximity sensor",
        "Proximity sensor → Cached copy → Cabin differential pressure",
        "Cached copy → Proximity sensor → Cabin differential pressure",
        "1. Cached copy — locally retained data for later access. 2. Cabin differential pressure — cabin pressure minus external pressure. 3. Proximity sensor — non-contact detector of a nearby target."
      ]
    ]
  ],
  "14": [
    [
      [
        "14.1",
        "Which term best fits this description? Full authority digital engine control.",
        "FADEC",
        "Compressor",
        "Combustor",
        "FADEC — full authority digital engine control. Digital control has full authority over normal engine fuel scheduling."
      ],
      [
        "14.1",
        "Which term best fits this description? Electronic processor executing engine control logic.",
        "Engine control unit",
        "FADEC",
        "Bypass duct",
        "Engine control unit — electronic processor executing engine control logic. Stored schedules and sensor data are combined to compute engine commands."
      ],
      [
        "14.1",
        "Which term best fits this description? Variable restriction controlling delivered fuel flow.",
        "Fuel metering valve",
        "FADEC",
        "Engine control unit",
        "Fuel metering valve — variable restriction controlling delivered fuel flow. An engine control demand changes the effective flow opening."
      ],
      [
        "14.1",
        "Which term best fits this description? Rotating assembly raising core air pressure.",
        "Compressor",
        "Fuel metering valve",
        "Combustor",
        "Compressor — rotating assembly raising core air pressure. Shaft work increases pressure before combustion."
      ],
      [
        "14.1",
        "Which term best fits this description? Section adding heat through fuel burning.",
        "Combustor",
        "Turbine",
        "Engine control unit",
        "Combustor — section adding heat through fuel burning. Chemical energy raises the gas temperature upstream of the turbine."
      ],
      [
        "14.1",
        "Which term best fits this description? Rotating section extracting work from hot gas.",
        "Turbine",
        "EGT",
        "Bypass duct",
        "Turbine — rotating section extracting work from hot gas. Gas expansion drives the shaft connected to a compressor."
      ],
      [
        "14.1",
        "Which term best fits this description? Passage directing fan air around the core.",
        "Bypass duct",
        "N1",
        "N2",
        "Bypass duct — passage directing fan air around the core. Part of the fan stream avoids the combustion section."
      ],
      [
        "14.2",
        "Which term best fits this description? Low-pressure spool speed on a typical two-spool turbofan.",
        "N1",
        "Bypass duct",
        "N2",
        "N1 — low-pressure spool speed on a typical two-spool turbofan. A display expresses fan spool speed relative to a reference."
      ],
      [
        "14.2",
        "Which term best fits this description? High-pressure spool speed on a typical two-spool turbofan.",
        "N2",
        "Bypass duct",
        "N1",
        "N2 — high-pressure spool speed on a typical two-spool turbofan. A percentage indication represents high-pressure rotor rpm."
      ],
      [
        "14.2",
        "Which term best fits this description? Exhaust gas temperature.",
        "EGT",
        "Bypass duct",
        "Speed pickup",
        "EGT — exhaust gas temperature. A temperature indication refers to gases leaving the turbine section."
      ],
      [
        "14.2",
        "Which term best fits this description? Engine pressure ratio.",
        "EPR",
        "Thermocouple",
        "Speed pickup",
        "EPR — engine pressure ratio. Absolute pressures at two specified engine stations are divided."
      ],
      [
        "14.2",
        "Which term best fits this description? Sensor producing emf from a temperature difference.",
        "Thermocouple",
        "EGT",
        "Speed pickup",
        "Thermocouple — sensor producing emf from a temperature difference. Dissimilar conductors develop a small voltage related to junction temperatures."
      ],
      [
        "14.2",
        "Which term best fits this description? Sensor producing pulses linked to shaft rotation.",
        "Speed pickup",
        "Torque indication",
        "Fuel mass flow",
        "Speed pickup — sensor producing pulses linked to shaft rotation. Passing teeth create pulses whose frequency follows rpm."
      ],
      [
        "14.2",
        "Which term best fits this description? Display of shaft twisting moment.",
        "Torque indication",
        "Speed pickup",
        "Oil pressure indication",
        "Torque indication — display of shaft twisting moment. An engine instrument reports output in N·m."
      ],
      [
        "14.2",
        "Which term best fits this description? Fuel mass delivered per unit time.",
        "Fuel mass flow",
        "Vibration monitoring",
        "Thermocouple",
        "Fuel mass flow — fuel mass delivered per unit time. An indication uses kilograms per hour."
      ],
      [
        "14.2",
        "Which term best fits this description? Display of lubricant pressure.",
        "Oil pressure indication",
        "Speed pickup",
        "Torque indication",
        "Oil pressure indication — display of lubricant pressure. A pressure signal from the engine lubrication circuit is displayed."
      ],
      [
        "14.2",
        "Which term best fits this description? Measurement of oscillatory engine behaviour.",
        "Vibration monitoring",
        "Pitch actuator",
        "Propeller governor",
        "Vibration monitoring — measurement of oscillatory engine behaviour. A processor follows changing vibration amplitude against rotational speed."
      ],
      [
        "14.3",
        "Which term best fits this description? Unit regulating propeller speed by changing pitch.",
        "Propeller governor",
        "Pitch actuator",
        "Vibration monitoring",
        "Propeller governor — unit regulating propeller speed by changing pitch. An rpm deviation causes a blade angle correction."
      ],
      [
        "14.3",
        "Which term best fits this description? Angle between a blade section chord and the rotation plane.",
        "Blade angle",
        "Reduction gearbox",
        "Oil pressure indication",
        "Blade angle — angle between a blade section chord and the rotation plane. A geometric setting is measured relative to the propeller disc."
      ],
      [
        "14.3",
        "Which term best fits this description? Mechanism producing commanded blade angle movement.",
        "Pitch actuator",
        "Starter motor",
        "Blade angle",
        "Pitch actuator — mechanism producing commanded blade angle movement. Control energy rotates blades about their own lengthwise axes."
      ],
      [
        "14.3",
        "Which term best fits this description? Mechanical speed matching drive.",
        "Reduction gearbox",
        "Pitch actuator",
        "Blade angle",
        "Reduction gearbox — mechanical speed matching drive. Engine shaft speed is reduced before turning a propeller."
      ],
      [
        "14.4",
        "Which term best fits this description? Machine supplying initial engine rotation.",
        "Starter motor",
        "Igniter plug",
        "Reduction gearbox",
        "Starter motor — machine supplying initial engine rotation. Electrical energy turns the engine before combustion supplies sustained work."
      ],
      [
        "14.4",
        "Which term best fits this description? Unit providing high-energy electrical pulses for turbine ignition.",
        "Ignition exciter",
        "Starter motor",
        "Reduction gearbox",
        "Ignition exciter — unit providing high-energy electrical pulses for turbine ignition. Electrical energy is accumulated and released to an igniter."
      ],
      [
        "14.4",
        "Which term best fits this description? Component producing a discharge in the combustor.",
        "Igniter plug",
        "Starter motor",
        "Reduction gearbox",
        "Igniter plug — component producing a discharge in the combustor. A spark initiates combustion in a turbine engine."
      ],
      [
        "14.4",
        "Which term best fits this description? Condition where turbine work can maintain engine rotation without starter torque.",
        "Self-sustaining speed",
        "Blade angle",
        "Reduction gearbox",
        "Self-sustaining speed — condition where turbine work can maintain engine rotation without starter torque. Internal power demand is met by turbine work alone."
      ]
    ],
    [
      [
        "14.1",
        "Digital control has full authority over normal engine fuel scheduling. Which concept does this illustrate?",
        "FADEC",
        "N2",
        "Compressor",
        "FADEC — full authority digital engine control. Digital control has full authority over normal engine fuel scheduling."
      ],
      [
        "14.1",
        "Stored schedules and sensor data are combined to compute engine commands. Which concept does this illustrate?",
        "Engine control unit",
        "Bypass duct",
        "N1",
        "Engine control unit — electronic processor executing engine control logic. Stored schedules and sensor data are combined to compute engine commands."
      ],
      [
        "14.1",
        "An engine control demand changes the effective flow opening. Which concept does this illustrate?",
        "Fuel metering valve",
        "FADEC",
        "Turbine",
        "Fuel metering valve — variable restriction controlling delivered fuel flow. An engine control demand changes the effective flow opening."
      ],
      [
        "14.1",
        "Shaft work increases pressure before combustion. Which concept does this illustrate?",
        "Compressor",
        "N2",
        "Engine control unit",
        "Compressor — rotating assembly raising core air pressure. Shaft work increases pressure before combustion."
      ],
      [
        "14.1",
        "Chemical energy raises the gas temperature upstream of the turbine. Which concept does this illustrate?",
        "Combustor",
        "EGT",
        "Compressor",
        "Combustor — section adding heat through fuel burning. Chemical energy raises the gas temperature upstream of the turbine."
      ],
      [
        "14.1",
        "Gas expansion drives the shaft connected to a compressor. Which concept does this illustrate?",
        "Turbine",
        "N2",
        "Combustor",
        "Turbine — rotating section extracting work from hot gas. Gas expansion drives the shaft connected to a compressor."
      ],
      [
        "14.1",
        "Part of the fan stream avoids the combustion section. Which concept does this illustrate?",
        "Bypass duct",
        "Engine control unit",
        "N1",
        "Bypass duct — passage directing fan air around the core. Part of the fan stream avoids the combustion section."
      ],
      [
        "14.2",
        "A display expresses fan spool speed relative to a reference. Which concept does this illustrate?",
        "N1",
        "Thermocouple",
        "EPR",
        "N1 — low-pressure spool speed on a typical two-spool turbofan. A display expresses fan spool speed relative to a reference."
      ],
      [
        "14.2",
        "A percentage indication represents high-pressure rotor rpm. Which concept does this illustrate?",
        "N2",
        "Combustor",
        "Bypass duct",
        "N2 — high-pressure spool speed on a typical two-spool turbofan. A percentage indication represents high-pressure rotor rpm."
      ],
      [
        "14.2",
        "A temperature indication refers to gases leaving the turbine section. Which concept does this illustrate?",
        "EGT",
        "Turbine",
        "Thermocouple",
        "EGT — exhaust gas temperature. A temperature indication refers to gases leaving the turbine section."
      ],
      [
        "14.2",
        "Absolute pressures at two specified engine stations are divided. Which concept does this illustrate?",
        "EPR",
        "Torque indication",
        "Speed pickup",
        "EPR — engine pressure ratio. Absolute pressures at two specified engine stations are divided."
      ],
      [
        "14.2",
        "Dissimilar conductors develop a small voltage related to junction temperatures. Which concept does this illustrate?",
        "Thermocouple",
        "N2",
        "Fuel mass flow",
        "Thermocouple — sensor producing emf from a temperature difference. Dissimilar conductors develop a small voltage related to junction temperatures."
      ],
      [
        "14.2",
        "Passing teeth create pulses whose frequency follows rpm. Which concept does this illustrate?",
        "Speed pickup",
        "Torque indication",
        "EGT",
        "Speed pickup — sensor producing pulses linked to shaft rotation. Passing teeth create pulses whose frequency follows rpm."
      ],
      [
        "14.2",
        "An engine instrument reports output in N·m. Which concept does this illustrate?",
        "Torque indication",
        "Oil pressure indication",
        "Speed pickup",
        "Torque indication — display of shaft twisting moment. An engine instrument reports output in N·m."
      ],
      [
        "14.2",
        "An indication uses kilograms per hour. Which concept does this illustrate?",
        "Fuel mass flow",
        "Oil pressure indication",
        "Thermocouple",
        "Fuel mass flow — fuel mass delivered per unit time. An indication uses kilograms per hour."
      ],
      [
        "14.2",
        "A pressure signal from the engine lubrication circuit is displayed. Which concept does this illustrate?",
        "Oil pressure indication",
        "Thermocouple",
        "Pitch actuator",
        "Oil pressure indication — display of lubricant pressure. A pressure signal from the engine lubrication circuit is displayed."
      ],
      [
        "14.2",
        "A processor follows changing vibration amplitude against rotational speed. Which concept does this illustrate?",
        "Vibration monitoring",
        "Speed pickup",
        "Fuel mass flow",
        "Vibration monitoring — measurement of oscillatory engine behaviour. A processor follows changing vibration amplitude against rotational speed."
      ],
      [
        "14.3",
        "An rpm deviation causes a blade angle correction. Which concept does this illustrate?",
        "Propeller governor",
        "Speed pickup",
        "Starter motor",
        "Propeller governor — unit regulating propeller speed by changing pitch. An rpm deviation causes a blade angle correction."
      ],
      [
        "14.3",
        "A geometric setting is measured relative to the propeller disc. Which concept does this illustrate?",
        "Blade angle",
        "Vibration monitoring",
        "Propeller governor",
        "Blade angle — angle between a blade section chord and the rotation plane. A geometric setting is measured relative to the propeller disc."
      ],
      [
        "14.3",
        "Control energy rotates blades about their own lengthwise axes. Which concept does this illustrate?",
        "Pitch actuator",
        "Propeller governor",
        "Vibration monitoring",
        "Pitch actuator — mechanism producing commanded blade angle movement. Control energy rotates blades about their own lengthwise axes."
      ],
      [
        "14.3",
        "Engine shaft speed is reduced before turning a propeller. Which concept does this illustrate?",
        "Reduction gearbox",
        "Starter motor",
        "Self-sustaining speed",
        "Reduction gearbox — mechanical speed matching drive. Engine shaft speed is reduced before turning a propeller."
      ],
      [
        "14.4",
        "Electrical energy turns the engine before combustion supplies sustained work. Which concept does this illustrate?",
        "Starter motor",
        "Reduction gearbox",
        "Self-sustaining speed",
        "Starter motor — machine supplying initial engine rotation. Electrical energy turns the engine before combustion supplies sustained work."
      ],
      [
        "14.4",
        "Electrical energy is accumulated and released to an igniter. Which concept does this illustrate?",
        "Ignition exciter",
        "Vibration monitoring",
        "Igniter plug",
        "Ignition exciter — unit providing high-energy electrical pulses for turbine ignition. Electrical energy is accumulated and released to an igniter."
      ],
      [
        "14.4",
        "A spark initiates combustion in a turbine engine. Which concept does this illustrate?",
        "Igniter plug",
        "Starter motor",
        "Pitch actuator",
        "Igniter plug — component producing a discharge in the combustor. A spark initiates combustion in a turbine engine."
      ],
      [
        "14.4",
        "Internal power demand is met by turbine work alone. Which concept does this illustrate?",
        "Self-sustaining speed",
        "Blade angle",
        "Ignition exciter",
        "Self-sustaining speed — condition where turbine work can maintain engine rotation without starter torque. Internal power demand is met by turbine work alone."
      ]
    ],
    [
      [
        "14.1",
        "Which observation best illustrates FADEC?",
        "Digital control has full authority over normal engine fuel scheduling.",
        "Absolute pressures at two specified engine stations are divided.",
        "A pressure signal from the engine lubrication circuit is displayed.",
        "FADEC — full authority digital engine control. Digital control has full authority over normal engine fuel scheduling."
      ],
      [
        "14.1",
        "Which observation best illustrates Engine control unit?",
        "Stored schedules and sensor data are combined to compute engine commands.",
        "Chemical energy raises the gas temperature upstream of the turbine.",
        "An indication uses kilograms per hour.",
        "Engine control unit — electronic processor executing engine control logic. Stored schedules and sensor data are combined to compute engine commands."
      ],
      [
        "14.1",
        "Which observation best illustrates Fuel metering valve?",
        "An engine control demand changes the effective flow opening.",
        "Absolute pressures at two specified engine stations are divided.",
        "A spark initiates combustion in a turbine engine.",
        "Fuel metering valve — variable restriction controlling delivered fuel flow. An engine control demand changes the effective flow opening."
      ],
      [
        "14.1",
        "Which observation best illustrates Compressor?",
        "Shaft work increases pressure before combustion.",
        "A spark initiates combustion in a turbine engine.",
        "Digital control has full authority over normal engine fuel scheduling.",
        "Compressor — rotating assembly raising core air pressure. Shaft work increases pressure before combustion."
      ],
      [
        "14.1",
        "Which observation best illustrates Combustor?",
        "Chemical energy raises the gas temperature upstream of the turbine.",
        "A percentage indication represents high-pressure rotor rpm.",
        "Electrical energy is accumulated and released to an igniter.",
        "Combustor — section adding heat through fuel burning. Chemical energy raises the gas temperature upstream of the turbine."
      ],
      [
        "14.1",
        "Which observation best illustrates Turbine?",
        "Gas expansion drives the shaft connected to a compressor.",
        "A processor follows changing vibration amplitude against rotational speed.",
        "A spark initiates combustion in a turbine engine.",
        "Turbine — rotating section extracting work from hot gas. Gas expansion drives the shaft connected to a compressor."
      ],
      [
        "14.1",
        "Which observation best illustrates Bypass duct?",
        "Part of the fan stream avoids the combustion section.",
        "Electrical energy turns the engine before combustion supplies sustained work.",
        "A percentage indication represents high-pressure rotor rpm.",
        "Bypass duct — passage directing fan air around the core. Part of the fan stream avoids the combustion section."
      ],
      [
        "14.2",
        "A pickup produces 120 pulses/s with four pulses per turn. Reference speed is 3,000 rpm. Find indicated percentage.",
        "60 %",
        "48 %",
        "72 %",
        "120 ÷ 4 × 60 ÷ 3,000 × 100 → 60 %."
      ],
      [
        "14.2",
        "Which observation best illustrates N2?",
        "A percentage indication represents high-pressure rotor rpm.",
        "Control energy rotates blades about their own lengthwise axes.",
        "A processor follows changing vibration amplitude against rotational speed.",
        "N2 — high-pressure spool speed on a typical two-spool turbofan. A percentage indication represents high-pressure rotor rpm."
      ],
      [
        "14.2",
        "Which observation best illustrates EGT?",
        "A temperature indication refers to gases leaving the turbine section.",
        "Shaft work increases pressure before combustion.",
        "A display expresses fan spool speed relative to a reference.",
        "EGT — exhaust gas temperature. A temperature indication refers to gases leaving the turbine section."
      ],
      [
        "14.2",
        "Which observation best illustrates an electronic engine pressure ratio indication?",
        "Absolute pressures at two specified engine stations are divided.",
        "An engine control demand changes the effective flow opening.",
        "Dissimilar conductors develop a small voltage related to junction temperatures.",
        "EPR — engine pressure ratio. Absolute pressures at two specified engine stations are divided."
      ],
      [
        "14.2",
        "Which observation best illustrates Thermocouple?",
        "Dissimilar conductors develop a small voltage related to junction temperatures.",
        "A display expresses fan spool speed relative to a reference.",
        "Passing teeth create pulses whose frequency follows rpm.",
        "Thermocouple — sensor producing emf from a temperature difference. Dissimilar conductors develop a small voltage related to junction temperatures."
      ],
      [
        "14.2",
        "Which observation best illustrates Speed pickup?",
        "Passing teeth create pulses whose frequency follows rpm.",
        "Gas expansion drives the shaft connected to a compressor.",
        "A temperature indication refers to gases leaving the turbine section.",
        "Speed pickup — sensor producing pulses linked to shaft rotation. Passing teeth create pulses whose frequency follows rpm."
      ],
      [
        "14.2",
        "Which observation best illustrates Torque indication?",
        "An engine instrument reports output in N·m.",
        "Stored schedules and sensor data are combined to compute engine commands.",
        "Control energy rotates blades about their own lengthwise axes.",
        "Torque indication — display of shaft twisting moment. An engine instrument reports output in N·m."
      ],
      [
        "14.2",
        "Which observation best illustrates Fuel mass flow?",
        "An indication uses kilograms per hour.",
        "An engine instrument reports output in N·m.",
        "A processor follows changing vibration amplitude against rotational speed.",
        "Fuel mass flow — fuel mass delivered per unit time. An indication uses kilograms per hour."
      ],
      [
        "14.2",
        "Which observation best illustrates Oil pressure indication?",
        "A pressure signal from the engine lubrication circuit is displayed.",
        "An engine instrument reports output in N·m.",
        "Passing teeth create pulses whose frequency follows rpm.",
        "Oil pressure indication — display of lubricant pressure. A pressure signal from the engine lubrication circuit is displayed."
      ],
      [
        "14.2",
        "Which observation best illustrates Vibration monitoring?",
        "A processor follows changing vibration amplitude against rotational speed.",
        "A temperature indication refers to gases leaving the turbine section.",
        "Chemical energy raises the gas temperature upstream of the turbine.",
        "Vibration monitoring — measurement of oscillatory engine behaviour. A processor follows changing vibration amplitude against rotational speed."
      ],
      [
        "14.3",
        "At 9,000 engine rpm and a 6 to 1 reduction, what is propeller rotational frequency?",
        "25 Hz",
        "20 Hz",
        "30 Hz",
        "9,000 ÷ 6 ÷ 60 → 25 Hz."
      ],
      [
        "14.3",
        "Which observation best illustrates blade angle as a propeller control variable?",
        "A geometric setting is measured relative to the propeller disc.",
        "An indication uses kilograms per hour.",
        "A percentage indication represents high-pressure rotor rpm.",
        "Blade angle — angle between a blade section chord and the rotation plane. A geometric setting is measured relative to the propeller disc."
      ],
      [
        "14.3",
        "Which observation best illustrates Pitch actuator?",
        "Control energy rotates blades about their own lengthwise axes.",
        "An engine control demand changes the effective flow opening.",
        "A temperature indication refers to gases leaving the turbine section.",
        "Pitch actuator — mechanism producing commanded blade angle movement. Control energy rotates blades about their own lengthwise axes."
      ],
      [
        "14.3",
        "Which observation best illustrates Reduction gearbox?",
        "Engine shaft speed is reduced before turning a propeller.",
        "Part of the fan stream avoids the combustion section.",
        "Electrical energy turns the engine before combustion supplies sustained work.",
        "Reduction gearbox — mechanical speed matching drive. Engine shaft speed is reduced before turning a propeller."
      ],
      [
        "14.4",
        "Which observation best illustrates Starter motor?",
        "Electrical energy turns the engine before combustion supplies sustained work.",
        "Internal power demand is met by turbine work alone.",
        "Control energy rotates blades about their own lengthwise axes.",
        "Starter motor — machine supplying initial engine rotation. Electrical energy turns the engine before combustion supplies sustained work."
      ],
      [
        "14.4",
        "Which observation best illustrates Ignition exciter?",
        "Electrical energy is accumulated and released to an igniter.",
        "A pressure signal from the engine lubrication circuit is displayed.",
        "Absolute pressures at two specified engine stations are divided.",
        "Ignition exciter — unit providing high-energy electrical pulses for turbine ignition. Electrical energy is accumulated and released to an igniter."
      ],
      [
        "14.4",
        "Which observation best illustrates Igniter plug?",
        "A spark initiates combustion in a turbine engine.",
        "A display expresses fan spool speed relative to a reference.",
        "Passing teeth create pulses whose frequency follows rpm.",
        "Igniter plug — component producing a discharge in the combustor. A spark initiates combustion in a turbine engine."
      ],
      [
        "14.4",
        "Which observation best illustrates Self-sustaining speed?",
        "Internal power demand is met by turbine work alone.",
        "A geometric setting is measured relative to the propeller disc.",
        "A pressure signal from the engine lubrication circuit is displayed.",
        "Self-sustaining speed — condition where turbine work can maintain engine rotation without starter torque. Internal power demand is met by turbine work alone."
      ]
    ],
    [
      [
        "14.1",
        "Check the entries for Fuel metering valve, FADEC, Combustor. Which pairing needs correction?",
        "FADEC — engine pressure ratio",
        "Combustor — section adding heat through fuel burning",
        "Fuel metering valve — variable restriction controlling delivered fuel flow",
        "The mismatched description belongs to EPR. FADEC — full authority digital engine control. Digital control has full authority over normal engine fuel scheduling."
      ],
      [
        "14.1",
        "Match these observations in order. (1) Stored schedules and sensor data are combined to compute engine commands. (2) A temperature indication refers to gases leaving the turbine section.",
        "Engine control unit → EGT",
        "EGT → Engine control unit",
        "FADEC → EGT",
        "Engine control unit — electronic processor executing engine control logic. Stored schedules and sensor data are combined to compute engine commands. EGT — exhaust gas temperature."
      ],
      [
        "14.1",
        "Check the entries for FADEC, Fuel metering valve, Engine control unit. Which pairing needs correction?",
        "Fuel metering valve — engine pressure ratio",
        "FADEC — full authority digital engine control",
        "Engine control unit — electronic processor executing engine control logic",
        "The mismatched description belongs to EPR. Fuel metering valve — variable restriction controlling delivered fuel flow. An engine control demand changes the effective flow opening."
      ],
      [
        "14.1",
        "Match these observations in order. (1) Shaft work increases pressure before combustion. (2) A percentage indication represents high-pressure rotor rpm.",
        "Compressor → N2",
        "N2 → Compressor",
        "Bypass duct → N2",
        "Compressor — rotating assembly raising core air pressure. Shaft work increases pressure before combustion. N2 — high-pressure spool speed on a typical two-spool turbofan."
      ],
      [
        "14.1",
        "Check the entries for Compressor, Combustor, FADEC. Which pairing needs correction?",
        "Combustor — electronic processor executing engine control logic",
        "Compressor — rotating assembly raising core air pressure",
        "FADEC — full authority digital engine control",
        "The mismatched description belongs to Engine control unit. Combustor — section adding heat through fuel burning. Chemical energy raises the gas temperature upstream of the turbine."
      ],
      [
        "14.1",
        "Match these observations in order. (1) Gas expansion drives the shaft connected to a compressor. (2) A percentage indication represents high-pressure rotor rpm.",
        "Turbine → N2",
        "N2 → Turbine",
        "Fuel metering valve → N2",
        "Turbine — rotating section extracting work from hot gas. Gas expansion drives the shaft connected to a compressor. N2 — high-pressure spool speed on a typical two-spool turbofan."
      ],
      [
        "14.1",
        "Check the entries for EGT, N2, Bypass duct. Which pairing needs correction?",
        "Bypass duct — component producing a discharge in the combustor",
        "EGT — exhaust gas temperature",
        "N2 — high-pressure spool speed on a typical two-spool turbofan",
        "The mismatched description belongs to Igniter plug. Bypass duct — passage directing fan air around the core. Part of the fan stream avoids the combustion section."
      ],
      [
        "14.2",
        "Two specified absolute pressures are 210 and 84 kPa. Calculate EPR using the larger as numerator.",
        "2.5",
        "2",
        "3",
        "210 ÷ 84 → 2.5."
      ],
      [
        "14.2",
        "Check the entries for EPR, N1, N2. Which pairing needs correction?",
        "N2 — component producing a discharge in the combustor",
        "EPR — engine pressure ratio",
        "N1 — low-pressure spool speed on a typical two-spool turbofan",
        "The mismatched description belongs to Igniter plug. N2 — high-pressure spool speed on a typical two-spool turbofan. A percentage indication represents high-pressure rotor rpm."
      ],
      [
        "14.2",
        "Match these observations in order. (1) A temperature indication refers to gases leaving the turbine section. (2) Part of the fan stream avoids the combustion section.",
        "EGT → Bypass duct",
        "Bypass duct → EGT",
        "Turbine → Bypass duct",
        "EGT — exhaust gas temperature. A temperature indication refers to gases leaving the turbine section. Bypass duct — passage directing fan air around the core."
      ],
      [
        "14.2",
        "Check the entries for N1, EPR, Bypass duct. Which pairing needs correction?",
        "EPR — high-pressure spool speed on a typical two-spool turbofan",
        "N1 — low-pressure spool speed on a typical two-spool turbofan",
        "Bypass duct — passage directing fan air around the core",
        "The mismatched description belongs to N2. EPR — engine pressure ratio. Absolute pressures at two specified engine stations are divided."
      ],
      [
        "14.2",
        "Match these observations in order. (1) Dissimilar conductors develop a small voltage related to junction temperatures. (2) An indication uses kilograms per hour.",
        "Thermocouple → Fuel mass flow",
        "Fuel mass flow → Thermocouple",
        "N1 → Fuel mass flow",
        "Thermocouple — sensor producing emf from a temperature difference. Dissimilar conductors develop a small voltage related to junction temperatures. Fuel mass flow — fuel mass delivered per unit time."
      ],
      [
        "14.2",
        "Check the entries for Propeller governor, Speed pickup, Vibration monitoring. Which pairing needs correction?",
        "Speed pickup — sensor producing emf from a temperature difference",
        "Propeller governor — unit regulating propeller speed by changing pitch",
        "Vibration monitoring — measurement of oscillatory engine behaviour",
        "The mismatched description belongs to Thermocouple. Speed pickup — sensor producing pulses linked to shaft rotation. Passing teeth create pulses whose frequency follows rpm."
      ],
      [
        "14.2",
        "Match these observations in order. (1) An engine instrument reports output in N·m. (2) Absolute pressures at two specified engine stations are divided.",
        "Torque indication → EPR",
        "EPR → Torque indication",
        "Propeller governor → EPR",
        "Torque indication — display of shaft twisting moment. An engine instrument reports output in N·m. EPR — engine pressure ratio."
      ],
      [
        "14.2",
        "Check the entries for Speed pickup, N2, Fuel mass flow. Which pairing needs correction?",
        "Fuel mass flow — passage directing fan air around the core",
        "Speed pickup — sensor producing pulses linked to shaft rotation",
        "N2 — high-pressure spool speed on a typical two-spool turbofan",
        "The mismatched description belongs to Bypass duct. Fuel mass flow — fuel mass delivered per unit time. An indication uses kilograms per hour."
      ],
      [
        "14.2",
        "Match these observations in order. (1) A pressure signal from the engine lubrication circuit is displayed. (2) Dissimilar conductors develop a small voltage related to junction temperatures.",
        "Oil pressure indication → Thermocouple",
        "Thermocouple → Oil pressure indication",
        "Torque indication → Thermocouple",
        "Oil pressure indication — display of lubricant pressure. A pressure signal from the engine lubrication circuit is displayed. Thermocouple — sensor producing emf from a temperature difference."
      ],
      [
        "14.2",
        "Check the entries for Propeller governor, Reduction gearbox, Vibration monitoring. Which pairing needs correction?",
        "Vibration monitoring — low-pressure spool speed on a typical two-spool turbofan",
        "Propeller governor — unit regulating propeller speed by changing pitch",
        "Reduction gearbox — mechanical speed matching drive",
        "The mismatched description belongs to N1. Vibration monitoring — measurement of oscillatory engine behaviour. A processor follows changing vibration amplitude against rotational speed."
      ],
      [
        "14.3",
        "Match these observations in order. (1) An rpm deviation causes a blade angle correction. (2) A geometric setting is measured relative to the propeller disc.",
        "Propeller governor → Blade angle",
        "Blade angle → Propeller governor",
        "Reduction gearbox → Blade angle",
        "Propeller governor — unit regulating propeller speed by changing pitch. An rpm deviation causes a blade angle correction. Blade angle — angle between a blade section chord and the rotation plane."
      ],
      [
        "14.3",
        "Check the entries for Oil pressure indication, Ignition exciter, Blade angle. Which pairing needs correction?",
        "Blade angle — mechanical speed matching drive",
        "Oil pressure indication — display of lubricant pressure",
        "Ignition exciter — unit providing high-energy electrical pulses for turbine ignition",
        "The mismatched description belongs to Reduction gearbox. Blade angle — angle between a blade section chord and the rotation plane. A geometric setting is measured relative to the propeller disc."
      ],
      [
        "14.3",
        "Match these observations in order. (1) Control energy rotates blades about their own lengthwise axes. (2) A spark initiates combustion in a turbine engine.",
        "Pitch actuator → Igniter plug",
        "Igniter plug → Pitch actuator",
        "Oil pressure indication → Igniter plug",
        "Pitch actuator — mechanism producing commanded blade angle movement. Control energy rotates blades about their own lengthwise axes. Igniter plug — component producing a discharge in the combustor."
      ],
      [
        "14.3",
        "Check the entries for Pitch actuator, Reduction gearbox, Propeller governor. Which pairing needs correction?",
        "Reduction gearbox — exhaust gas temperature",
        "Pitch actuator — mechanism producing commanded blade angle movement",
        "Propeller governor — unit regulating propeller speed by changing pitch",
        "The mismatched description belongs to EGT. Reduction gearbox — mechanical speed matching drive. Engine shaft speed is reduced before turning a propeller."
      ],
      [
        "14.4",
        "Match these observations in order. (1) Electrical energy turns the engine before combustion supplies sustained work. (2) Electrical energy is accumulated and released to an igniter.",
        "Starter motor → Ignition exciter",
        "Ignition exciter → Starter motor",
        "Blade angle → Ignition exciter",
        "Starter motor — machine supplying initial engine rotation. Electrical energy turns the engine before combustion supplies sustained work. Ignition exciter — unit providing high-energy electrical pulses for turbine ignition."
      ],
      [
        "14.4",
        "Check the entries for Ignition exciter, Self-sustaining speed, Pitch actuator. Which pairing needs correction?",
        "Ignition exciter — full authority digital engine control",
        "Pitch actuator — mechanism producing commanded blade angle movement",
        "Self-sustaining speed — condition where turbine work can maintain engine rotation without starter torque",
        "The mismatched description belongs to FADEC. Ignition exciter — unit providing high-energy electrical pulses for turbine ignition. Electrical energy is accumulated and released to an igniter."
      ],
      [
        "14.4",
        "Match these observations in order. (1) A spark initiates combustion in a turbine engine. (2) An rpm deviation causes a blade angle correction.",
        "Igniter plug → Propeller governor",
        "Propeller governor → Igniter plug",
        "Ignition exciter → Propeller governor",
        "Igniter plug — component producing a discharge in the combustor. A spark initiates combustion in a turbine engine. Propeller governor — unit regulating propeller speed by changing pitch."
      ],
      [
        "14.4",
        "Check the entries for Blade angle, Self-sustaining speed, Ignition exciter. Which pairing needs correction?",
        "Self-sustaining speed — sensor producing emf from a temperature difference",
        "Blade angle — angle between a blade section chord and the rotation plane",
        "Ignition exciter — unit providing high-energy electrical pulses for turbine ignition",
        "The mismatched description belongs to Thermocouple. Self-sustaining speed — condition where turbine work can maintain engine rotation without starter torque. Internal power demand is met by turbine work alone."
      ]
    ],
    [
      [
        "14.1",
        "Which sequence identifies all three clues in order? I. Digital control has full authority over normal engine fuel scheduling. II. high-pressure spool speed on a typical two-spool turbofan. III. A display expresses fan spool speed relative to a reference.",
        "FADEC → N2 → N1",
        "N1 → N2 → FADEC",
        "FADEC → N1 → N2",
        "1. FADEC — full authority digital engine control. 2. N2 — high-pressure spool speed on a typical two-spool turbofan. 3. N1 — low-pressure spool speed on a typical two-spool turbofan."
      ],
      [
        "14.1",
        "Which sequence identifies all three clues in order? I. Stored schedules and sensor data are combined to compute engine commands. II. rotating assembly raising core air pressure. III. Part of the fan stream avoids the combustion section.",
        "Engine control unit → Compressor → Bypass duct",
        "Compressor → Bypass duct → Engine control unit",
        "Bypass duct → Engine control unit → Compressor",
        "1. Engine control unit — electronic processor executing engine control logic. 2. Compressor — rotating assembly raising core air pressure. 3. Bypass duct — passage directing fan air around the core."
      ],
      [
        "14.1",
        "Which sequence identifies all three clues in order? I. An engine control demand changes the effective flow opening. II. rotating section extracting work from hot gas. III. Absolute pressures at two specified engine stations are divided.",
        "Fuel metering valve → Turbine → EPR",
        "EPR → Fuel metering valve → Turbine",
        "EPR → Turbine → Fuel metering valve",
        "1. Fuel metering valve — variable restriction controlling delivered fuel flow. 2. Turbine — rotating section extracting work from hot gas. 3. EPR — engine pressure ratio."
      ],
      [
        "14.1",
        "Which sequence identifies all three clues in order? I. Shaft work increases pressure before combustion. II. high-pressure spool speed on a typical two-spool turbofan. III. A temperature indication refers to gases leaving the turbine section.",
        "Compressor → N2 → EGT",
        "N2 → Compressor → EGT",
        "EGT → Compressor → N2",
        "1. Compressor — rotating assembly raising core air pressure. 2. N2 — high-pressure spool speed on a typical two-spool turbofan. 3. EGT — exhaust gas temperature."
      ],
      [
        "14.1",
        "Which sequence identifies all three clues in order? I. Chemical energy raises the gas temperature upstream of the turbine. II. electronic processor executing engine control logic. III. Gas expansion drives the shaft connected to a compressor.",
        "Combustor → Engine control unit → Turbine",
        "Turbine → Engine control unit → Combustor",
        "Engine control unit → Turbine → Combustor",
        "1. Combustor — section adding heat through fuel burning. 2. Engine control unit — electronic processor executing engine control logic. 3. Turbine — rotating section extracting work from hot gas."
      ],
      [
        "14.1",
        "Which sequence identifies all three clues in order? I. Gas expansion drives the shaft connected to a compressor. II. full authority digital engine control. III. Stored schedules and sensor data are combined to compute engine commands.",
        "Turbine → FADEC → Engine control unit",
        "Turbine → Engine control unit → FADEC",
        "FADEC → Engine control unit → Turbine",
        "1. Turbine — rotating section extracting work from hot gas. 2. FADEC — full authority digital engine control. 3. Engine control unit — electronic processor executing engine control logic."
      ],
      [
        "14.1",
        "Which sequence identifies all three clues in order? I. Part of the fan stream avoids the combustion section. II. exhaust gas temperature. III. Stored schedules and sensor data are combined to compute engine commands.",
        "Bypass duct → EGT → Engine control unit",
        "EGT → Engine control unit → Bypass duct",
        "Engine control unit → EGT → Bypass duct",
        "1. Bypass duct — passage directing fan air around the core. 2. EGT — exhaust gas temperature. 3. Engine control unit — electronic processor executing engine control logic."
      ],
      [
        "14.2",
        "Two engines each consume 480 kg/h for 15 minutes. Find total mass consumed.",
        "240 kg",
        "192 kg",
        "288 kg",
        "2 × 480 × 15/60 → 240 kg."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. A percentage indication represents high-pressure rotor rpm. II. sensor producing pulses linked to shaft rotation. III. Dissimilar conductors develop a small voltage related to junction temperatures.",
        "N2 → Speed pickup → Thermocouple",
        "Thermocouple → Speed pickup → N2",
        "N2 → Thermocouple → Speed pickup",
        "1. N2 — high-pressure spool speed on a typical two-spool turbofan. 2. Speed pickup — sensor producing pulses linked to shaft rotation. 3. Thermocouple — sensor producing emf from a temperature difference."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. A temperature indication refers to gases leaving the turbine section. II. passage directing fan air around the core. III. An indication uses kilograms per hour.",
        "EGT → Bypass duct → Fuel mass flow",
        "Bypass duct → EGT → Fuel mass flow",
        "Bypass duct → Fuel mass flow → EGT",
        "1. EGT — exhaust gas temperature. 2. Bypass duct — passage directing fan air around the core. 3. Fuel mass flow — fuel mass delivered per unit time."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. Absolute pressures at two specified engine stations are divided. II. passage directing fan air around the core. III. A percentage indication represents high-pressure rotor rpm.",
        "EPR → Bypass duct → N2",
        "N2 → EPR → Bypass duct",
        "Bypass duct → N2 → EPR",
        "1. EPR — engine pressure ratio. 2. Bypass duct — passage directing fan air around the core. 3. N2 — high-pressure spool speed on a typical two-spool turbofan."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. Dissimilar conductors develop a small voltage related to junction temperatures. II. sensor producing pulses linked to shaft rotation. III. A display expresses fan spool speed relative to a reference.",
        "Thermocouple → Speed pickup → N1",
        "Speed pickup → N1 → Thermocouple",
        "Thermocouple → N1 → Speed pickup",
        "1. Thermocouple — sensor producing emf from a temperature difference. 2. Speed pickup — sensor producing pulses linked to shaft rotation. 3. N1 — low-pressure spool speed on a typical two-spool turbofan."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. Passing teeth create pulses whose frequency follows rpm. II. measurement of oscillatory engine behaviour. III. Absolute pressures at two specified engine stations are divided.",
        "Speed pickup → Vibration monitoring → EPR",
        "EPR → Vibration monitoring → Speed pickup",
        "Vibration monitoring → EPR → Speed pickup",
        "1. Speed pickup — sensor producing pulses linked to shaft rotation. 2. Vibration monitoring — measurement of oscillatory engine behaviour. 3. EPR — engine pressure ratio."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. An engine instrument reports output in N·m. II. angle between a blade section chord and the rotation plane. III. Absolute pressures at two specified engine stations are divided.",
        "Torque indication → Blade angle → EPR",
        "EPR → Torque indication → Blade angle",
        "Blade angle → EPR → Torque indication",
        "1. Torque indication — display of shaft twisting moment. 2. Blade angle — angle between a blade section chord and the rotation plane. 3. EPR — engine pressure ratio."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. An indication uses kilograms per hour. II. display of lubricant pressure. III. Control energy rotates blades about their own lengthwise axes.",
        "Fuel mass flow → Oil pressure indication → Pitch actuator",
        "Pitch actuator → Fuel mass flow → Oil pressure indication",
        "Oil pressure indication → Fuel mass flow → Pitch actuator",
        "1. Fuel mass flow — fuel mass delivered per unit time. 2. Oil pressure indication — display of lubricant pressure. 3. Pitch actuator — mechanism producing commanded blade angle movement."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. A pressure signal from the engine lubrication circuit is displayed. II. exhaust gas temperature. III. An engine instrument reports output in N·m.",
        "Oil pressure indication → EGT → Torque indication",
        "Torque indication → EGT → Oil pressure indication",
        "EGT → Torque indication → Oil pressure indication",
        "1. Oil pressure indication — display of lubricant pressure. 2. EGT — exhaust gas temperature. 3. Torque indication — display of shaft twisting moment."
      ],
      [
        "14.2",
        "Which sequence identifies all three clues in order? I. A processor follows changing vibration amplitude against rotational speed. II. fuel mass delivered per unit time. III. Dissimilar conductors develop a small voltage related to junction temperatures.",
        "Vibration monitoring → Fuel mass flow → Thermocouple",
        "Vibration monitoring → Thermocouple → Fuel mass flow",
        "Thermocouple → Fuel mass flow → Vibration monitoring",
        "1. Vibration monitoring — measurement of oscillatory engine behaviour. 2. Fuel mass flow — fuel mass delivered per unit time. 3. Thermocouple — sensor producing emf from a temperature difference."
      ],
      [
        "14.3",
        "Which sequence identifies all three clues in order? I. An rpm deviation causes a blade angle correction. II. mechanical speed matching drive. III. A processor follows changing vibration amplitude against rotational speed.",
        "Propeller governor → Reduction gearbox → Vibration monitoring",
        "Vibration monitoring → Reduction gearbox → Propeller governor",
        "Reduction gearbox → Vibration monitoring → Propeller governor",
        "1. Propeller governor — unit regulating propeller speed by changing pitch. 2. Reduction gearbox — mechanical speed matching drive. 3. Vibration monitoring — measurement of oscillatory engine behaviour."
      ],
      [
        "14.3",
        "Which sequence identifies all three clues in order? I. A geometric setting is measured relative to the propeller disc. II. display of lubricant pressure. III. Engine shaft speed is reduced before turning a propeller.",
        "Blade angle → Oil pressure indication → Reduction gearbox",
        "Blade angle → Reduction gearbox → Oil pressure indication",
        "Reduction gearbox → Blade angle → Oil pressure indication",
        "1. Blade angle — angle between a blade section chord and the rotation plane. 2. Oil pressure indication — display of lubricant pressure. 3. Reduction gearbox — mechanical speed matching drive."
      ],
      [
        "14.3",
        "Which sequence identifies all three clues in order? I. Control energy rotates blades about their own lengthwise axes. II. measurement of oscillatory engine behaviour. III. Internal power demand is met by turbine work alone.",
        "Pitch actuator → Vibration monitoring → Self-sustaining speed",
        "Vibration monitoring → Pitch actuator → Self-sustaining speed",
        "Self-sustaining speed → Vibration monitoring → Pitch actuator",
        "1. Pitch actuator — mechanism producing commanded blade angle movement. 2. Vibration monitoring — measurement of oscillatory engine behaviour. 3. Self-sustaining speed — condition where turbine work can maintain engine rotation without starter torque."
      ],
      [
        "14.3",
        "Which sequence identifies all three clues in order? I. Engine shaft speed is reduced before turning a propeller. II. machine supplying initial engine rotation. III. Passing teeth create pulses whose frequency follows rpm.",
        "Reduction gearbox → Starter motor → Speed pickup",
        "Reduction gearbox → Speed pickup → Starter motor",
        "Speed pickup → Reduction gearbox → Starter motor",
        "1. Reduction gearbox — mechanical speed matching drive. 2. Starter motor — machine supplying initial engine rotation. 3. Speed pickup — sensor producing pulses linked to shaft rotation."
      ],
      [
        "14.4",
        "Which sequence identifies all three clues in order? I. Electrical energy turns the engine before combustion supplies sustained work. II. mechanical speed matching drive. III. A pressure signal from the engine lubrication circuit is displayed.",
        "Starter motor → Reduction gearbox → Oil pressure indication",
        "Starter motor → Oil pressure indication → Reduction gearbox",
        "Reduction gearbox → Oil pressure indication → Starter motor",
        "1. Starter motor — machine supplying initial engine rotation. 2. Reduction gearbox — mechanical speed matching drive. 3. Oil pressure indication — display of lubricant pressure."
      ],
      [
        "14.4",
        "Which sequence identifies all three clues in order? I. Electrical energy is accumulated and released to an igniter. II. condition where turbine work can maintain engine rotation without starter torque. III. An indication uses kilograms per hour.",
        "Ignition exciter → Self-sustaining speed → Fuel mass flow",
        "Self-sustaining speed → Ignition exciter → Fuel mass flow",
        "Fuel mass flow → Self-sustaining speed → Ignition exciter",
        "1. Ignition exciter — unit providing high-energy electrical pulses for turbine ignition. 2. Self-sustaining speed — condition where turbine work can maintain engine rotation without starter torque. 3. Fuel mass flow — fuel mass delivered per unit time."
      ],
      [
        "14.4",
        "Which sequence identifies all three clues in order? I. A spark initiates combustion in a turbine engine. II. unit providing high-energy electrical pulses for turbine ignition. III. An engine instrument reports output in N·m.",
        "Igniter plug → Ignition exciter → Torque indication",
        "Torque indication → Ignition exciter → Igniter plug",
        "Igniter plug → Torque indication → Ignition exciter",
        "1. Igniter plug — component producing a discharge in the combustor. 2. Ignition exciter — unit providing high-energy electrical pulses for turbine ignition. 3. Torque indication — display of shaft twisting moment."
      ],
      [
        "14.4",
        "Which sequence identifies all three clues in order? I. Internal power demand is met by turbine work alone. II. unit providing high-energy electrical pulses for turbine ignition. III. A spark initiates combustion in a turbine engine.",
        "Self-sustaining speed → Ignition exciter → Igniter plug",
        "Igniter plug → Ignition exciter → Self-sustaining speed",
        "Ignition exciter → Igniter plug → Self-sustaining speed",
        "1. Self-sustaining speed — condition where turbine work can maintain engine rotation without starter torque. 2. Ignition exciter — unit providing high-energy electrical pulses for turbine ignition. 3. Igniter plug — component producing a discharge in the combustor."
      ]
    ]
  ],
  "15": [
    [
      [
        "15.1",
        "Which term best fits this description? Ideal cycle underlying gas turbines.",
        "Brayton cycle",
        "Dilution air",
        "Compressor stator",
        "Brayton cycle — ideal cycle underlying gas turbines. Compression and expansion are linked by ideal constant-pressure heat addition."
      ],
      [
        "15.2",
        "Which term best fits this description? Fuel flow per unit useful output.",
        "Specific fuel consumption",
        "Compressor rotor",
        "Brayton cycle",
        "Specific fuel consumption — fuel flow per unit useful output. Two engines are compared by fuel flow per unit thrust."
      ],
      [
        "15.2",
        "Which term best fits this description? Mass flow times change in axial velocity in a simplified jet.",
        "Momentum thrust",
        "Flame tube",
        "Compressor rotor",
        "Momentum thrust — mass flow times change in axial velocity in a simplified jet. An air stream gains rearward momentum with no exit pressure contribution."
      ],
      [
        "15.3",
        "Which term best fits this description? Passage slowing subsonic air to recover static pressure.",
        "Diffuser",
        "Specific fuel consumption",
        "Flame tube",
        "Diffuser — passage slowing subsonic air to recover static pressure. Velocity falls while static pressure rises at an inlet."
      ],
      [
        "15.4",
        "Which term best fits this description? Rotating blade row adding energy to air.",
        "Compressor rotor",
        "Brayton cycle",
        "Compressor stator",
        "Compressor rotor — rotating blade row adding energy to air. Moving compressor blades transfer shaft work into airflow."
      ],
      [
        "15.4",
        "Which term best fits this description? Stationary compressor row redirecting and diffusing flow.",
        "Compressor stator",
        "Dilution air",
        "Compressor rotor",
        "Compressor stator — stationary compressor row redirecting and diffusing flow. Fixed vanes prepare the flow for the next compressor rotor."
      ],
      [
        "15.5",
        "Which term best fits this description? Liner enclosing the main combustion region.",
        "Flame tube",
        "Compressor stator",
        "Dilution air",
        "Flame tube — liner enclosing the main combustion region. Openings admit air into different combustion zones."
      ],
      [
        "15.5",
        "Which term best fits this description? Air mixed with hot combustion products to condition outlet temperature.",
        "Dilution air",
        "Turbine rotor",
        "Compressor stator",
        "Dilution air — air mixed with hot combustion products to condition outlet temperature. Cooler flow shapes the gas temperature profile entering the turbine."
      ],
      [
        "15.6",
        "Which term best fits this description? Stationary turbine passage directing gas onto rotor blades.",
        "Nozzle guide vanes",
        "Compressor stator",
        "Turbine rotor",
        "Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades. Hot flow is accelerated and turned ahead of a turbine wheel."
      ],
      [
        "15.6",
        "Which term best fits this description? Blade row extracting shaft work from gas.",
        "Turbine rotor",
        "Exhaust nozzle",
        "Viscosity",
        "Turbine rotor — blade row extracting shaft work from gas. Gas torque drives a shaft coupled to rotating loads."
      ],
      [
        "15.7",
        "Which term best fits this description? Outlet converting available gas energy into directed jet velocity.",
        "Exhaust nozzle",
        "Scavenge pump",
        "Viscosity",
        "Exhaust nozzle — outlet converting available gas energy into directed jet velocity. Exhaust accelerates to provide propulsive momentum."
      ],
      [
        "15.8",
        "Which term best fits this description? Restriction using a series of small clearances.",
        "Labyrinth seal",
        "Exhaust nozzle",
        "Viscosity",
        "Labyrinth seal — restriction using a series of small clearances. Leakage is limited through successive narrow passages without a continuous rubbing face."
      ],
      [
        "15.9",
        "Which term best fits this description? Measure of a lubricant’s resistance to shear.",
        "Viscosity",
        "Exhaust nozzle",
        "Bleed air",
        "Viscosity — measure of a lubricant’s resistance to shear. A warmer oil usually offers less internal resistance to flow."
      ],
      [
        "15.10",
        "Which term best fits this description? Pump returning oil from collection areas.",
        "Scavenge pump",
        "Labyrinth seal",
        "EPR",
        "Scavenge pump — pump returning oil from collection areas. Oil is carried away from bearing sumps towards the tank."
      ],
      [
        "15.11",
        "Which term best fits this description? Breakup of liquid fuel into small droplets.",
        "Atomisation",
        "Viscosity",
        "Labyrinth seal",
        "Atomisation — breakup of liquid fuel into small droplets. The fuel surface area available for mixing increases."
      ],
      [
        "15.12",
        "Which term best fits this description? Air extracted from a compressor for other uses.",
        "Bleed air",
        "Starter",
        "Labyrinth seal",
        "Bleed air — air extracted from a compressor for other uses. Some compressed air leaves the main core flow to supply another service."
      ],
      [
        "15.13",
        "Which term best fits this description? Device providing initial rotor acceleration.",
        "Starter",
        "Scavenge pump",
        "Bleed air",
        "Starter — device providing initial rotor acceleration. External energy rotates the engine before it becomes self-sustaining."
      ],
      [
        "15.14",
        "Which term best fits this description? Ratio of specified engine absolute pressures.",
        "EPR",
        "Bleed air",
        "Starter",
        "EPR — ratio of specified engine absolute pressures. An indication divides engine outlet total pressure by inlet total pressure."
      ],
      [
        "15.15",
        "Which term best fits this description? Architecture with separately rotating compressor and turbine groups.",
        "Multi-spool arrangement",
        "Starter",
        "Turboprop",
        "Multi-spool arrangement — architecture with separately rotating compressor and turbine groups. Concentric shafts can run at different speeds."
      ],
      [
        "15.16",
        "Which term best fits this description? Gas turbine driving a propeller for most propulsion.",
        "Turboprop",
        "Starter",
        "Multi-spool arrangement",
        "Turboprop — gas turbine driving a propeller for most propulsion. A propeller provides most thrust while residual exhaust contributes some."
      ],
      [
        "15.17",
        "Which term best fits this description? Output turbine mechanically independent of the gas generator shaft.",
        "Free power turbine",
        "APU",
        "Turboprop",
        "Free power turbine — output turbine mechanically independent of the gas generator shaft. Gas flow couples two rotating systems without a rigid shaft between them."
      ],
      [
        "15.18",
        "Which term best fits this description? Auxiliary power unit.",
        "APU",
        "EPR",
        "Firewall",
        "APU — auxiliary power unit. A small onboard turbine supplies services rather than main propulsion."
      ],
      [
        "15.19",
        "Which term best fits this description? Attachment transmitting powerplant loads to supporting structure.",
        "Engine mount",
        "APU",
        "Free power turbine",
        "Engine mount — attachment transmitting powerplant loads to supporting structure. Weight and thrust reactions enter aircraft structural fittings."
      ],
      [
        "15.20",
        "Which term best fits this description? Barrier limiting fire spread between zones.",
        "Firewall",
        "Free power turbine",
        "Multi-spool arrangement",
        "Firewall — barrier limiting fire spread between zones. A physical boundary separates a protected compartment from neighbouring areas."
      ],
      [
        "15.21",
        "Which term best fits this description? Comparison of engine data over comparable operating conditions.",
        "Trend monitoring",
        "Multi-spool arrangement",
        "Turboprop",
        "Trend monitoring — comparison of engine data over comparable operating conditions. Repeated observations are compared with an established baseline."
      ]
    ],
    [
      [
        "15.1",
        "Compression and expansion are linked by ideal constant-pressure heat addition. Which concept does this illustrate?",
        "Brayton cycle",
        "Flame tube",
        "Diffuser",
        "Brayton cycle — ideal cycle underlying gas turbines. Compression and expansion are linked by ideal constant-pressure heat addition."
      ],
      [
        "15.2",
        "Two engines are compared by fuel flow per unit thrust. Which concept does this illustrate?",
        "Specific fuel consumption",
        "Momentum thrust",
        "Flame tube",
        "Specific fuel consumption — fuel flow per unit useful output. Two engines are compared by fuel flow per unit thrust."
      ],
      [
        "15.2",
        "An air stream gains rearward momentum with no exit pressure contribution. Which concept does this illustrate?",
        "Momentum thrust",
        "Brayton cycle",
        "Flame tube",
        "Momentum thrust — mass flow times change in axial velocity in a simplified jet. An air stream gains rearward momentum with no exit pressure contribution."
      ],
      [
        "15.3",
        "Velocity falls while static pressure rises at an inlet. Which concept does this illustrate?",
        "Diffuser",
        "Flame tube",
        "Specific fuel consumption",
        "Diffuser — passage slowing subsonic air to recover static pressure. Velocity falls while static pressure rises at an inlet."
      ],
      [
        "15.4",
        "Moving compressor blades transfer shaft work into airflow. Which concept does this illustrate?",
        "Compressor rotor",
        "Brayton cycle",
        "Nozzle guide vanes",
        "Compressor rotor — rotating blade row adding energy to air. Moving compressor blades transfer shaft work into airflow."
      ],
      [
        "15.4",
        "Fixed vanes prepare the flow for the next compressor rotor. Which concept does this illustrate?",
        "Compressor stator",
        "Nozzle guide vanes",
        "Flame tube",
        "Compressor stator — stationary compressor row redirecting and diffusing flow. Fixed vanes prepare the flow for the next compressor rotor."
      ],
      [
        "15.5",
        "Openings admit air into different combustion zones. Which concept does this illustrate?",
        "Flame tube",
        "Exhaust nozzle",
        "Dilution air",
        "Flame tube — liner enclosing the main combustion region. Openings admit air into different combustion zones."
      ],
      [
        "15.5",
        "Cooler flow shapes the gas temperature profile entering the turbine. Which concept does this illustrate?",
        "Dilution air",
        "Flame tube",
        "Compressor stator",
        "Dilution air — air mixed with hot combustion products to condition outlet temperature. Cooler flow shapes the gas temperature profile entering the turbine."
      ],
      [
        "15.6",
        "Hot flow is accelerated and turned ahead of a turbine wheel. Which concept does this illustrate?",
        "Nozzle guide vanes",
        "Diffuser",
        "Compressor rotor",
        "Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades. Hot flow is accelerated and turned ahead of a turbine wheel."
      ],
      [
        "15.6",
        "Gas torque drives a shaft coupled to rotating loads. Which concept does this illustrate?",
        "Turbine rotor",
        "Exhaust nozzle",
        "Labyrinth seal",
        "Turbine rotor — blade row extracting shaft work from gas. Gas torque drives a shaft coupled to rotating loads."
      ],
      [
        "15.7",
        "Exhaust accelerates to provide propulsive momentum. Which concept does this illustrate?",
        "Exhaust nozzle",
        "Atomisation",
        "Flame tube",
        "Exhaust nozzle — outlet converting available gas energy into directed jet velocity. Exhaust accelerates to provide propulsive momentum."
      ],
      [
        "15.8",
        "Leakage is limited through successive narrow passages without a continuous rubbing face. Which concept does this illustrate?",
        "Labyrinth seal",
        "Atomisation",
        "Exhaust nozzle",
        "Labyrinth seal — restriction using a series of small clearances. Leakage is limited through successive narrow passages without a continuous rubbing face."
      ],
      [
        "15.9",
        "A warmer oil usually offers less internal resistance to flow. Which concept does this illustrate?",
        "Viscosity",
        "Bleed air",
        "Starter",
        "Viscosity — measure of a lubricant’s resistance to shear. A warmer oil usually offers less internal resistance to flow."
      ],
      [
        "15.10",
        "Oil is carried away from bearing sumps towards the tank. Which concept does this illustrate?",
        "Scavenge pump",
        "Atomisation",
        "EPR",
        "Scavenge pump — pump returning oil from collection areas. Oil is carried away from bearing sumps towards the tank."
      ],
      [
        "15.11",
        "The fuel surface area available for mixing increases. Which concept does this illustrate?",
        "Atomisation",
        "Exhaust nozzle",
        "Starter",
        "Atomisation — breakup of liquid fuel into small droplets. The fuel surface area available for mixing increases."
      ],
      [
        "15.12",
        "Some compressed air leaves the main core flow to supply another service. Which concept does this illustrate?",
        "Bleed air",
        "Labyrinth seal",
        "EPR",
        "Bleed air — air extracted from a compressor for other uses. Some compressed air leaves the main core flow to supply another service."
      ],
      [
        "15.13",
        "External energy rotates the engine before it becomes self-sustaining. Which concept does this illustrate?",
        "Starter",
        "Turboprop",
        "Atomisation",
        "Starter — device providing initial rotor acceleration. External energy rotates the engine before it becomes self-sustaining."
      ],
      [
        "15.14",
        "An indication divides engine outlet total pressure by inlet total pressure. Which concept does this illustrate?",
        "EPR",
        "Free power turbine",
        "Atomisation",
        "EPR — ratio of specified engine absolute pressures. An indication divides engine outlet total pressure by inlet total pressure."
      ],
      [
        "15.15",
        "Concentric shafts can run at different speeds. Which concept does this illustrate?",
        "Multi-spool arrangement",
        "APU",
        "Bleed air",
        "Multi-spool arrangement — architecture with separately rotating compressor and turbine groups. Concentric shafts can run at different speeds."
      ],
      [
        "15.16",
        "A propeller provides most thrust while residual exhaust contributes some. Which concept does this illustrate?",
        "Turboprop",
        "Multi-spool arrangement",
        "Firewall",
        "Turboprop — gas turbine driving a propeller for most propulsion. A propeller provides most thrust while residual exhaust contributes some."
      ],
      [
        "15.17",
        "Gas flow couples two rotating systems without a rigid shaft between them. Which concept does this illustrate?",
        "Free power turbine",
        "Engine mount",
        "Multi-spool arrangement",
        "Free power turbine — output turbine mechanically independent of the gas generator shaft. Gas flow couples two rotating systems without a rigid shaft between them."
      ],
      [
        "15.18",
        "A small onboard turbine supplies services rather than main propulsion. Which concept does this illustrate?",
        "APU",
        "Free power turbine",
        "Engine mount",
        "APU — auxiliary power unit. A small onboard turbine supplies services rather than main propulsion."
      ],
      [
        "15.19",
        "Weight and thrust reactions enter aircraft structural fittings. Which concept does this illustrate?",
        "Engine mount",
        "Firewall",
        "Multi-spool arrangement",
        "Engine mount — attachment transmitting powerplant loads to supporting structure. Weight and thrust reactions enter aircraft structural fittings."
      ],
      [
        "15.20",
        "A physical boundary separates a protected compartment from neighbouring areas. Which concept does this illustrate?",
        "Firewall",
        "Trend monitoring",
        "Free power turbine",
        "Firewall — barrier limiting fire spread between zones. A physical boundary separates a protected compartment from neighbouring areas."
      ],
      [
        "15.21",
        "Repeated observations are compared with an established baseline. Which concept does this illustrate?",
        "Trend monitoring",
        "APU",
        "Turboprop",
        "Trend monitoring — comparison of engine data over comparable operating conditions. Repeated observations are compared with an established baseline."
      ]
    ],
    [
      [
        "15.1",
        "Which observation best illustrates Brayton cycle?",
        "Compression and expansion are linked by ideal constant-pressure heat addition.",
        "Exhaust accelerates to provide propulsive momentum.",
        "A physical boundary separates a protected compartment from neighbouring areas.",
        "Brayton cycle — ideal cycle underlying gas turbines. Compression and expansion are linked by ideal constant-pressure heat addition."
      ],
      [
        "15.2",
        "An ideal single stream of 25 kg/s accelerates from 100 to 350 m/s. Ignore pressure thrust. Find momentum thrust.",
        "6250 N",
        "5000 N",
        "7500 N",
        "25 × (350 − 100) → 6250 N."
      ],
      [
        "15.2",
        "Which observation best illustrates Momentum thrust?",
        "An air stream gains rearward momentum with no exit pressure contribution.",
        "Concentric shafts can run at different speeds.",
        "Gas torque drives a shaft coupled to rotating loads.",
        "Momentum thrust — mass flow times change in axial velocity in a simplified jet. An air stream gains rearward momentum with no exit pressure contribution."
      ],
      [
        "15.3",
        "Which observation best illustrates Diffuser?",
        "Velocity falls while static pressure rises at an inlet.",
        "Oil is carried away from bearing sumps towards the tank.",
        "An air stream gains rearward momentum with no exit pressure contribution.",
        "Diffuser — passage slowing subsonic air to recover static pressure. Velocity falls while static pressure rises at an inlet."
      ],
      [
        "15.4",
        "Which observation best illustrates Compressor rotor?",
        "Moving compressor blades transfer shaft work into airflow.",
        "Weight and thrust reactions enter aircraft structural fittings.",
        "A warmer oil usually offers less internal resistance to flow.",
        "Compressor rotor — rotating blade row adding energy to air. Moving compressor blades transfer shaft work into airflow."
      ],
      [
        "15.4",
        "Which observation best illustrates Compressor stator?",
        "Fixed vanes prepare the flow for the next compressor rotor.",
        "An indication divides engine outlet total pressure by inlet total pressure.",
        "Velocity falls while static pressure rises at an inlet.",
        "Compressor stator — stationary compressor row redirecting and diffusing flow. Fixed vanes prepare the flow for the next compressor rotor."
      ],
      [
        "15.5",
        "Which observation best illustrates Flame tube?",
        "Openings admit air into different combustion zones.",
        "An air stream gains rearward momentum with no exit pressure contribution.",
        "A physical boundary separates a protected compartment from neighbouring areas.",
        "Flame tube — liner enclosing the main combustion region. Openings admit air into different combustion zones."
      ],
      [
        "15.5",
        "Which observation best illustrates Dilution air?",
        "Cooler flow shapes the gas temperature profile entering the turbine.",
        "Weight and thrust reactions enter aircraft structural fittings.",
        "An air stream gains rearward momentum with no exit pressure contribution.",
        "Dilution air — air mixed with hot combustion products to condition outlet temperature. Cooler flow shapes the gas temperature profile entering the turbine."
      ],
      [
        "15.6",
        "Which observation best illustrates Nozzle guide vanes?",
        "Hot flow is accelerated and turned ahead of a turbine wheel.",
        "A propeller provides most thrust while residual exhaust contributes some.",
        "An indication divides engine outlet total pressure by inlet total pressure.",
        "Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades. Hot flow is accelerated and turned ahead of a turbine wheel."
      ],
      [
        "15.6",
        "Which observation best illustrates Turbine rotor?",
        "Gas torque drives a shaft coupled to rotating loads.",
        "Cooler flow shapes the gas temperature profile entering the turbine.",
        "Moving compressor blades transfer shaft work into airflow.",
        "Turbine rotor — blade row extracting shaft work from gas. Gas torque drives a shaft coupled to rotating loads."
      ],
      [
        "15.7",
        "Which observation best illustrates Exhaust nozzle?",
        "Exhaust accelerates to provide propulsive momentum.",
        "External energy rotates the engine before it becomes self-sustaining.",
        "A small onboard turbine supplies services rather than main propulsion.",
        "Exhaust nozzle — outlet converting available gas energy into directed jet velocity. Exhaust accelerates to provide propulsive momentum."
      ],
      [
        "15.8",
        "Which observation best illustrates Labyrinth seal?",
        "Leakage is limited through successive narrow passages without a continuous rubbing face.",
        "Gas torque drives a shaft coupled to rotating loads.",
        "An air stream gains rearward momentum with no exit pressure contribution.",
        "Labyrinth seal — restriction using a series of small clearances. Leakage is limited through successive narrow passages without a continuous rubbing face."
      ],
      [
        "15.9",
        "Which observation best illustrates oil viscosity in a turbine engine?",
        "A warmer oil usually offers less internal resistance to flow.",
        "Gas flow couples two rotating systems without a rigid shaft between them.",
        "Cooler flow shapes the gas temperature profile entering the turbine.",
        "Viscosity — measure of a lubricant’s resistance to shear. A warmer oil usually offers less internal resistance to flow."
      ],
      [
        "15.10",
        "Which observation best illustrates Scavenge pump?",
        "Oil is carried away from bearing sumps towards the tank.",
        "Two engines are compared by fuel flow per unit thrust.",
        "A warmer oil usually offers less internal resistance to flow.",
        "Scavenge pump — pump returning oil from collection areas. Oil is carried away from bearing sumps towards the tank."
      ],
      [
        "15.11",
        "Which observation best illustrates Atomisation?",
        "The fuel surface area available for mixing increases.",
        "A propeller provides most thrust while residual exhaust contributes some.",
        "Velocity falls while static pressure rises at an inlet.",
        "Atomisation — breakup of liquid fuel into small droplets. The fuel surface area available for mixing increases."
      ],
      [
        "15.12",
        "Which observation best illustrates Bleed air?",
        "Some compressed air leaves the main core flow to supply another service.",
        "A warmer oil usually offers less internal resistance to flow.",
        "Moving compressor blades transfer shaft work into airflow.",
        "Bleed air — air extracted from a compressor for other uses. Some compressed air leaves the main core flow to supply another service."
      ],
      [
        "15.13",
        "Which observation best illustrates Starter?",
        "External energy rotates the engine before it becomes self-sustaining.",
        "A physical boundary separates a protected compartment from neighbouring areas.",
        "Repeated observations are compared with an established baseline.",
        "Starter — device providing initial rotor acceleration. External energy rotates the engine before it becomes self-sustaining."
      ],
      [
        "15.14",
        "Which observation best illustrates EPR?",
        "An indication divides engine outlet total pressure by inlet total pressure.",
        "Velocity falls while static pressure rises at an inlet.",
        "The fuel surface area available for mixing increases.",
        "EPR — ratio of specified engine absolute pressures. An indication divides engine outlet total pressure by inlet total pressure."
      ],
      [
        "15.15",
        "Which observation best illustrates Multi-spool arrangement?",
        "Concentric shafts can run at different speeds.",
        "Cooler flow shapes the gas temperature profile entering the turbine.",
        "A warmer oil usually offers less internal resistance to flow.",
        "Multi-spool arrangement — architecture with separately rotating compressor and turbine groups. Concentric shafts can run at different speeds."
      ],
      [
        "15.16",
        "Which observation best illustrates Turboprop?",
        "A propeller provides most thrust while residual exhaust contributes some.",
        "An air stream gains rearward momentum with no exit pressure contribution.",
        "An indication divides engine outlet total pressure by inlet total pressure.",
        "Turboprop — gas turbine driving a propeller for most propulsion. A propeller provides most thrust while residual exhaust contributes some."
      ],
      [
        "15.17",
        "Which observation best illustrates Free power turbine?",
        "Gas flow couples two rotating systems without a rigid shaft between them.",
        "Some compressed air leaves the main core flow to supply another service.",
        "Two engines are compared by fuel flow per unit thrust.",
        "Free power turbine — output turbine mechanically independent of the gas generator shaft. Gas flow couples two rotating systems without a rigid shaft between them."
      ],
      [
        "15.18",
        "An APU generator supplies 24 kW at 80% efficiency. Find mechanical input power.",
        "30 kW",
        "24 kW",
        "36 kW",
        "24 ÷ 0.8 → 30 kW."
      ],
      [
        "15.19",
        "Which observation best illustrates Engine mount?",
        "Weight and thrust reactions enter aircraft structural fittings.",
        "The fuel surface area available for mixing increases.",
        "A small onboard turbine supplies services rather than main propulsion.",
        "Engine mount — attachment transmitting powerplant loads to supporting structure. Weight and thrust reactions enter aircraft structural fittings."
      ],
      [
        "15.20",
        "Which observation best illustrates Firewall?",
        "A physical boundary separates a protected compartment from neighbouring areas.",
        "External energy rotates the engine before it becomes self-sustaining.",
        "Gas torque drives a shaft coupled to rotating loads.",
        "Firewall — barrier limiting fire spread between zones. A physical boundary separates a protected compartment from neighbouring areas."
      ],
      [
        "15.21",
        "Which observation best illustrates Trend monitoring?",
        "Repeated observations are compared with an established baseline.",
        "The fuel surface area available for mixing increases.",
        "A warmer oil usually offers less internal resistance to flow.",
        "Trend monitoring — comparison of engine data over comparable operating conditions. Repeated observations are compared with an established baseline."
      ]
    ],
    [
      [
        "15.1",
        "A turbofan passes 90 kg/s total and 15 kg/s through the core. Find bypass ratio.",
        "5",
        "7",
        "4",
        "Bypass flow = 90 − 15. Divide by 15 → 5."
      ],
      [
        "15.2",
        "Match these observations in order. (1) Two engines are compared by fuel flow per unit thrust. (2) Hot flow is accelerated and turned ahead of a turbine wheel.",
        "Specific fuel consumption → Nozzle guide vanes",
        "Nozzle guide vanes → Specific fuel consumption",
        "Brayton cycle → Nozzle guide vanes",
        "Specific fuel consumption — fuel flow per unit useful output. Two engines are compared by fuel flow per unit thrust. Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades."
      ],
      [
        "15.2",
        "Check the entries for Compressor rotor, Momentum thrust, Flame tube. Which pairing needs correction?",
        "Momentum thrust — pump returning oil from collection areas",
        "Compressor rotor — rotating blade row adding energy to air",
        "Flame tube — liner enclosing the main combustion region",
        "The mismatched description belongs to Scavenge pump. Momentum thrust — mass flow times change in axial velocity in a simplified jet. An air stream gains rearward momentum with no exit pressure contribution."
      ],
      [
        "15.3",
        "Match these observations in order. (1) Velocity falls while static pressure rises at an inlet. (2) An air stream gains rearward momentum with no exit pressure contribution.",
        "Diffuser → Momentum thrust",
        "Momentum thrust → Diffuser",
        "Specific fuel consumption → Momentum thrust",
        "Diffuser — passage slowing subsonic air to recover static pressure. Velocity falls while static pressure rises at an inlet. Momentum thrust — mass flow times change in axial velocity in a simplified jet."
      ],
      [
        "15.4",
        "Two consecutive compressor stages have ratios of 1.5 and 1.3. Inlet total pressure is 80 kPa. Find final total pressure.",
        "156 kPa",
        "124.8 kPa",
        "187.2 kPa",
        "80 × 1.5 × 1.3 → 156 kPa."
      ],
      [
        "15.4",
        "Match these observations in order. (1) Fixed vanes prepare the flow for the next compressor rotor. (2) Compression and expansion are linked by ideal constant-pressure heat addition.",
        "Compressor stator → Brayton cycle",
        "Brayton cycle → Compressor stator",
        "Specific fuel consumption → Brayton cycle",
        "Compressor stator — stationary compressor row redirecting and diffusing flow. Fixed vanes prepare the flow for the next compressor rotor. Brayton cycle — ideal cycle underlying gas turbines."
      ],
      [
        "15.5",
        "Check the entries for Flame tube, Diffuser, Turbine rotor. Which pairing needs correction?",
        "Flame tube — gas turbine driving a propeller for most propulsion",
        "Diffuser — passage slowing subsonic air to recover static pressure",
        "Turbine rotor — blade row extracting shaft work from gas",
        "The mismatched description belongs to Turboprop. Flame tube — liner enclosing the main combustion region. Openings admit air into different combustion zones."
      ],
      [
        "15.5",
        "Match these observations in order. (1) Cooler flow shapes the gas temperature profile entering the turbine. (2) Openings admit air into different combustion zones.",
        "Dilution air → Flame tube",
        "Flame tube → Dilution air",
        "Momentum thrust → Flame tube",
        "Dilution air — air mixed with hot combustion products to condition outlet temperature. Cooler flow shapes the gas temperature profile entering the turbine. Flame tube — liner enclosing the main combustion region."
      ],
      [
        "15.6",
        "Check the entries for Turbine rotor, Nozzle guide vanes, Dilution air. Which pairing needs correction?",
        "Nozzle guide vanes — outlet converting available gas energy into directed jet velocity",
        "Dilution air — air mixed with hot combustion products to condition outlet temperature",
        "Turbine rotor — blade row extracting shaft work from gas",
        "The mismatched description belongs to Exhaust nozzle. Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades. Hot flow is accelerated and turned ahead of a turbine wheel."
      ],
      [
        "15.6",
        "Match these observations in order. (1) Gas torque drives a shaft coupled to rotating loads. (2) A warmer oil usually offers less internal resistance to flow.",
        "Turbine rotor → Viscosity",
        "Viscosity → Turbine rotor",
        "Nozzle guide vanes → Viscosity",
        "Turbine rotor — blade row extracting shaft work from gas. Gas torque drives a shaft coupled to rotating loads. Viscosity — measure of a lubricant’s resistance to shear."
      ],
      [
        "15.7",
        "Check the entries for Exhaust nozzle, Scavenge pump, Turbine rotor. Which pairing needs correction?",
        "Exhaust nozzle — fuel flow per unit useful output",
        "Scavenge pump — pump returning oil from collection areas",
        "Turbine rotor — blade row extracting shaft work from gas",
        "The mismatched description belongs to Specific fuel consumption. Exhaust nozzle — outlet converting available gas energy into directed jet velocity. Exhaust accelerates to provide propulsive momentum."
      ],
      [
        "15.8",
        "Match these observations in order. (1) Leakage is limited through successive narrow passages without a continuous rubbing face. (2) Oil is carried away from bearing sumps towards the tank.",
        "Labyrinth seal → Scavenge pump",
        "Scavenge pump → Labyrinth seal",
        "Atomisation → Scavenge pump",
        "Labyrinth seal — restriction using a series of small clearances. Leakage is limited through successive narrow passages without a continuous rubbing face. Scavenge pump — pump returning oil from collection areas."
      ],
      [
        "15.9",
        "Check the entries for Nozzle guide vanes, Viscosity, Exhaust nozzle. Which pairing needs correction?",
        "Viscosity — fuel flow per unit useful output",
        "Exhaust nozzle — outlet converting available gas energy into directed jet velocity",
        "Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades",
        "The mismatched description belongs to Specific fuel consumption. Viscosity — measure of a lubricant’s resistance to shear. A warmer oil usually offers less internal resistance to flow."
      ],
      [
        "15.10",
        "Match these observations in order. (1) Oil is carried away from bearing sumps towards the tank. (2) Some compressed air leaves the main core flow to supply another service.",
        "Scavenge pump → Bleed air",
        "Bleed air → Scavenge pump",
        "Viscosity → Bleed air",
        "Scavenge pump — pump returning oil from collection areas. Oil is carried away from bearing sumps towards the tank. Bleed air — air extracted from a compressor for other uses."
      ],
      [
        "15.11",
        "Check the entries for Turbine rotor, Scavenge pump, Atomisation. Which pairing needs correction?",
        "Atomisation — architecture with separately rotating compressor and turbine groups",
        "Turbine rotor — blade row extracting shaft work from gas",
        "Scavenge pump — pump returning oil from collection areas",
        "The mismatched description belongs to Multi-spool arrangement. Atomisation — breakup of liquid fuel into small droplets. The fuel surface area available for mixing increases."
      ],
      [
        "15.12",
        "Match these observations in order. (1) Some compressed air leaves the main core flow to supply another service. (2) A propeller provides most thrust while residual exhaust contributes some.",
        "Bleed air → Turboprop",
        "Turboprop → Bleed air",
        "Exhaust nozzle → Turboprop",
        "Bleed air — air extracted from a compressor for other uses. Some compressed air leaves the main core flow to supply another service. Turboprop — gas turbine driving a propeller for most propulsion."
      ],
      [
        "15.13",
        "Check the entries for Starter, EPR, Turboprop. Which pairing needs correction?",
        "Starter — outlet converting available gas energy into directed jet velocity",
        "Turboprop — gas turbine driving a propeller for most propulsion",
        "EPR — ratio of specified engine absolute pressures",
        "The mismatched description belongs to Exhaust nozzle. Starter — device providing initial rotor acceleration. External energy rotates the engine before it becomes self-sustaining."
      ],
      [
        "15.14",
        "Match these observations in order. (1) An indication divides engine outlet total pressure by inlet total pressure. (2) Some compressed air leaves the main core flow to supply another service.",
        "EPR → Bleed air",
        "Bleed air → EPR",
        "Starter → Bleed air",
        "EPR — ratio of specified engine absolute pressures. An indication divides engine outlet total pressure by inlet total pressure. Bleed air — air extracted from a compressor for other uses."
      ],
      [
        "15.15",
        "Check the entries for Multi-spool arrangement, EPR, Bleed air. Which pairing needs correction?",
        "Multi-spool arrangement — air mixed with hot combustion products to condition outlet temperature",
        "EPR — ratio of specified engine absolute pressures",
        "Bleed air — air extracted from a compressor for other uses",
        "The mismatched description belongs to Dilution air. Multi-spool arrangement — architecture with separately rotating compressor and turbine groups. Concentric shafts can run at different speeds."
      ],
      [
        "15.16",
        "Match these observations in order. (1) A propeller provides most thrust while residual exhaust contributes some. (2) Concentric shafts can run at different speeds.",
        "Turboprop → Multi-spool arrangement",
        "Multi-spool arrangement → Turboprop",
        "Starter → Multi-spool arrangement",
        "Turboprop — gas turbine driving a propeller for most propulsion. A propeller provides most thrust while residual exhaust contributes some. Multi-spool arrangement — architecture with separately rotating compressor and turbine groups."
      ],
      [
        "15.17",
        "Check the entries for Free power turbine, Engine mount, EPR. Which pairing needs correction?",
        "Free power turbine — gas turbine driving a propeller for most propulsion",
        "EPR — ratio of specified engine absolute pressures",
        "Engine mount — attachment transmitting powerplant loads to supporting structure",
        "The mismatched description belongs to Turboprop. Free power turbine — output turbine mechanically independent of the gas generator shaft. Gas flow couples two rotating systems without a rigid shaft between them."
      ],
      [
        "15.18",
        "Match these observations in order. (1) A small onboard turbine supplies services rather than main propulsion. (2) Concentric shafts can run at different speeds.",
        "APU → Multi-spool arrangement",
        "Multi-spool arrangement → APU",
        "Firewall → Multi-spool arrangement",
        "APU — auxiliary power unit. A small onboard turbine supplies services rather than main propulsion. Multi-spool arrangement — architecture with separately rotating compressor and turbine groups."
      ],
      [
        "15.19",
        "Check the entries for Free power turbine, Trend monitoring, Engine mount. Which pairing needs correction?",
        "Engine mount — breakup of liquid fuel into small droplets",
        "Free power turbine — output turbine mechanically independent of the gas generator shaft",
        "Trend monitoring — comparison of engine data over comparable operating conditions",
        "The mismatched description belongs to Atomisation. Engine mount — attachment transmitting powerplant loads to supporting structure. Weight and thrust reactions enter aircraft structural fittings."
      ],
      [
        "15.20",
        "Match these observations in order. (1) A physical boundary separates a protected compartment from neighbouring areas. (2) External energy rotates the engine before it becomes self-sustaining.",
        "Firewall → Starter",
        "Starter → Firewall",
        "Engine mount → Starter",
        "Firewall — barrier limiting fire spread between zones. A physical boundary separates a protected compartment from neighbouring areas. Starter — device providing initial rotor acceleration."
      ],
      [
        "15.21",
        "Check the entries for Trend monitoring, Firewall, Starter. Which pairing needs correction?",
        "Trend monitoring — air mixed with hot combustion products to condition outlet temperature",
        "Starter — device providing initial rotor acceleration",
        "Firewall — barrier limiting fire spread between zones",
        "The mismatched description belongs to Dilution air. Trend monitoring — comparison of engine data over comparable operating conditions. Repeated observations are compared with an established baseline."
      ]
    ],
    [
      [
        "15.1",
        "Which sequence identifies all three clues in order? I. Compression and expansion are linked by ideal constant-pressure heat addition. II. liner enclosing the main combustion region. III. Leakage is limited through successive narrow passages without a continuous rubbing face.",
        "Brayton cycle → Flame tube → Labyrinth seal",
        "Brayton cycle → Labyrinth seal → Flame tube",
        "Flame tube → Labyrinth seal → Brayton cycle",
        "1. Brayton cycle — ideal cycle underlying gas turbines. 2. Flame tube — liner enclosing the main combustion region. 3. Labyrinth seal — restriction using a series of small clearances."
      ],
      [
        "15.2",
        "Which sequence identifies all three clues in order? I. Two engines are compared by fuel flow per unit thrust. II. passage slowing subsonic air to recover static pressure. III. Leakage is limited through successive narrow passages without a continuous rubbing face.",
        "Specific fuel consumption → Diffuser → Labyrinth seal",
        "Diffuser → Specific fuel consumption → Labyrinth seal",
        "Specific fuel consumption → Labyrinth seal → Diffuser",
        "1. Specific fuel consumption — fuel flow per unit useful output. 2. Diffuser — passage slowing subsonic air to recover static pressure. 3. Labyrinth seal — restriction using a series of small clearances."
      ],
      [
        "15.2",
        "Which sequence identifies all three clues in order? I. An air stream gains rearward momentum with no exit pressure contribution. II. passage slowing subsonic air to recover static pressure. III. Moving compressor blades transfer shaft work into airflow.",
        "Momentum thrust → Diffuser → Compressor rotor",
        "Momentum thrust → Compressor rotor → Diffuser",
        "Diffuser → Compressor rotor → Momentum thrust",
        "1. Momentum thrust — mass flow times change in axial velocity in a simplified jet. 2. Diffuser — passage slowing subsonic air to recover static pressure. 3. Compressor rotor — rotating blade row adding energy to air."
      ],
      [
        "15.3",
        "Which sequence identifies all three clues in order? I. Velocity falls while static pressure rises at an inlet. II. stationary turbine passage directing gas onto rotor blades. III. Leakage is limited through successive narrow passages without a continuous rubbing face.",
        "Diffuser → Nozzle guide vanes → Labyrinth seal",
        "Labyrinth seal → Nozzle guide vanes → Diffuser",
        "Diffuser → Labyrinth seal → Nozzle guide vanes",
        "1. Diffuser — passage slowing subsonic air to recover static pressure. 2. Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades. 3. Labyrinth seal — restriction using a series of small clearances."
      ],
      [
        "15.4",
        "Which sequence identifies all three clues in order? I. Moving compressor blades transfer shaft work into airflow. II. liner enclosing the main combustion region. III. Two engines are compared by fuel flow per unit thrust.",
        "Compressor rotor → Flame tube → Specific fuel consumption",
        "Flame tube → Specific fuel consumption → Compressor rotor",
        "Flame tube → Compressor rotor → Specific fuel consumption",
        "1. Compressor rotor — rotating blade row adding energy to air. 2. Flame tube — liner enclosing the main combustion region. 3. Specific fuel consumption — fuel flow per unit useful output."
      ],
      [
        "15.4",
        "Which sequence identifies all three clues in order? I. Fixed vanes prepare the flow for the next compressor rotor. II. fuel flow per unit useful output. III. An air stream gains rearward momentum with no exit pressure contribution.",
        "Compressor stator → Specific fuel consumption → Momentum thrust",
        "Momentum thrust → Compressor stator → Specific fuel consumption",
        "Momentum thrust → Specific fuel consumption → Compressor stator",
        "1. Compressor stator — stationary compressor row redirecting and diffusing flow. 2. Specific fuel consumption — fuel flow per unit useful output. 3. Momentum thrust — mass flow times change in axial velocity in a simplified jet."
      ],
      [
        "15.5",
        "Which sequence identifies all three clues in order? I. Openings admit air into different combustion zones. II. blade row extracting shaft work from gas. III. Two engines are compared by fuel flow per unit thrust.",
        "Flame tube → Turbine rotor → Specific fuel consumption",
        "Turbine rotor → Specific fuel consumption → Flame tube",
        "Turbine rotor → Flame tube → Specific fuel consumption",
        "1. Flame tube — liner enclosing the main combustion region. 2. Turbine rotor — blade row extracting shaft work from gas. 3. Specific fuel consumption — fuel flow per unit useful output."
      ],
      [
        "15.5",
        "Which sequence identifies all three clues in order? I. Cooler flow shapes the gas temperature profile entering the turbine. II. liner enclosing the main combustion region. III. A warmer oil usually offers less internal resistance to flow.",
        "Dilution air → Flame tube → Viscosity",
        "Dilution air → Viscosity → Flame tube",
        "Flame tube → Dilution air → Viscosity",
        "1. Dilution air — air mixed with hot combustion products to condition outlet temperature. 2. Flame tube — liner enclosing the main combustion region. 3. Viscosity — measure of a lubricant’s resistance to shear."
      ],
      [
        "15.6",
        "Which sequence identifies all three clues in order? I. Hot flow is accelerated and turned ahead of a turbine wheel. II. liner enclosing the main combustion region. III. Gas torque drives a shaft coupled to rotating loads.",
        "Nozzle guide vanes → Flame tube → Turbine rotor",
        "Turbine rotor → Nozzle guide vanes → Flame tube",
        "Flame tube → Nozzle guide vanes → Turbine rotor",
        "1. Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades. 2. Flame tube — liner enclosing the main combustion region. 3. Turbine rotor — blade row extracting shaft work from gas."
      ],
      [
        "15.6",
        "Which sequence identifies all three clues in order? I. Gas torque drives a shaft coupled to rotating loads. II. stationary turbine passage directing gas onto rotor blades. III. Velocity falls while static pressure rises at an inlet.",
        "Turbine rotor → Nozzle guide vanes → Diffuser",
        "Diffuser → Turbine rotor → Nozzle guide vanes",
        "Nozzle guide vanes → Diffuser → Turbine rotor",
        "1. Turbine rotor — blade row extracting shaft work from gas. 2. Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades. 3. Diffuser — passage slowing subsonic air to recover static pressure."
      ],
      [
        "15.7",
        "Exit pressure is 115 kPa and ambient pressure is 95 kPa. Exit area is 0.3 m². Find pressure thrust only.",
        "6000 N",
        "4800 N",
        "7200 N",
        "(115 − 95) × 1,000 × 0.3 → 6000 N."
      ],
      [
        "15.8",
        "Which sequence identifies all three clues in order? I. Leakage is limited through successive narrow passages without a continuous rubbing face. II. device providing initial rotor acceleration. III. Exhaust accelerates to provide propulsive momentum.",
        "Labyrinth seal → Starter → Exhaust nozzle",
        "Starter → Labyrinth seal → Exhaust nozzle",
        "Starter → Exhaust nozzle → Labyrinth seal",
        "1. Labyrinth seal — restriction using a series of small clearances. 2. Starter — device providing initial rotor acceleration. 3. Exhaust nozzle — outlet converting available gas energy into directed jet velocity."
      ],
      [
        "15.9",
        "Which sequence identifies all three clues in order? I. A warmer oil usually offers less internal resistance to flow. II. air extracted from a compressor for other uses. III. An indication divides engine outlet total pressure by inlet total pressure.",
        "Viscosity → Bleed air → EPR",
        "Bleed air → EPR → Viscosity",
        "EPR → Viscosity → Bleed air",
        "1. Viscosity — measure of a lubricant’s resistance to shear. 2. Bleed air — air extracted from a compressor for other uses. 3. EPR — ratio of specified engine absolute pressures."
      ],
      [
        "15.10",
        "Which sequence identifies all three clues in order? I. Oil is carried away from bearing sumps towards the tank. II. restriction using a series of small clearances. III. Hot flow is accelerated and turned ahead of a turbine wheel.",
        "Scavenge pump → Labyrinth seal → Nozzle guide vanes",
        "Nozzle guide vanes → Labyrinth seal → Scavenge pump",
        "Labyrinth seal → Nozzle guide vanes → Scavenge pump",
        "1. Scavenge pump — pump returning oil from collection areas. 2. Labyrinth seal — restriction using a series of small clearances. 3. Nozzle guide vanes — stationary turbine passage directing gas onto rotor blades."
      ],
      [
        "15.11",
        "Which sequence identifies all three clues in order? I. The fuel surface area available for mixing increases. II. air extracted from a compressor for other uses. III. External energy rotates the engine before it becomes self-sustaining.",
        "Atomisation → Bleed air → Starter",
        "Bleed air → Atomisation → Starter",
        "Bleed air → Starter → Atomisation",
        "1. Atomisation — breakup of liquid fuel into small droplets. 2. Bleed air — air extracted from a compressor for other uses. 3. Starter — device providing initial rotor acceleration."
      ],
      [
        "15.12",
        "Which sequence identifies all three clues in order? I. Some compressed air leaves the main core flow to supply another service. II. output turbine mechanically independent of the gas generator shaft. III. An indication divides engine outlet total pressure by inlet total pressure.",
        "Bleed air → Free power turbine → EPR",
        "EPR → Bleed air → Free power turbine",
        "EPR → Free power turbine → Bleed air",
        "1. Bleed air — air extracted from a compressor for other uses. 2. Free power turbine — output turbine mechanically independent of the gas generator shaft. 3. EPR — ratio of specified engine absolute pressures."
      ],
      [
        "15.13",
        "Which sequence identifies all three clues in order? I. External energy rotates the engine before it becomes self-sustaining. II. ratio of specified engine absolute pressures. III. A propeller provides most thrust while residual exhaust contributes some.",
        "Starter → EPR → Turboprop",
        "EPR → Turboprop → Starter",
        "Starter → Turboprop → EPR",
        "1. Starter — device providing initial rotor acceleration. 2. EPR — ratio of specified engine absolute pressures. 3. Turboprop — gas turbine driving a propeller for most propulsion."
      ],
      [
        "15.14",
        "Which sequence identifies all three clues in order? I. An indication divides engine outlet total pressure by inlet total pressure. II. barrier limiting fire spread between zones. III. A small onboard turbine supplies services rather than main propulsion.",
        "EPR → Firewall → APU",
        "EPR → APU → Firewall",
        "Firewall → APU → EPR",
        "1. EPR — ratio of specified engine absolute pressures. 2. Firewall — barrier limiting fire spread between zones. 3. APU — auxiliary power unit."
      ],
      [
        "15.15",
        "Which sequence identifies all three clues in order? I. Concentric shafts can run at different speeds. II. measure of a lubricant’s resistance to shear. III. Some compressed air leaves the main core flow to supply another service.",
        "Multi-spool arrangement → Viscosity → Bleed air",
        "Bleed air → Multi-spool arrangement → Viscosity",
        "Multi-spool arrangement → Bleed air → Viscosity",
        "1. Multi-spool arrangement — architecture with separately rotating compressor and turbine groups. 2. Viscosity — measure of a lubricant’s resistance to shear. 3. Bleed air — air extracted from a compressor for other uses."
      ],
      [
        "15.16",
        "Which sequence identifies all three clues in order? I. A propeller provides most thrust while residual exhaust contributes some. II. ratio of specified engine absolute pressures. III. Weight and thrust reactions enter aircraft structural fittings.",
        "Turboprop → EPR → Engine mount",
        "EPR → Turboprop → Engine mount",
        "Turboprop → Engine mount → EPR",
        "1. Turboprop — gas turbine driving a propeller for most propulsion. 2. EPR — ratio of specified engine absolute pressures. 3. Engine mount — attachment transmitting powerplant loads to supporting structure."
      ],
      [
        "15.17",
        "Which sequence identifies all three clues in order? I. Gas flow couples two rotating systems without a rigid shaft between them. II. gas turbine driving a propeller for most propulsion. III. An indication divides engine outlet total pressure by inlet total pressure.",
        "Free power turbine → Turboprop → EPR",
        "Turboprop → Free power turbine → EPR",
        "EPR → Turboprop → Free power turbine",
        "1. Free power turbine — output turbine mechanically independent of the gas generator shaft. 2. Turboprop — gas turbine driving a propeller for most propulsion. 3. EPR — ratio of specified engine absolute pressures."
      ],
      [
        "15.18",
        "Which sequence identifies all three clues in order? I. A small onboard turbine supplies services rather than main propulsion. II. barrier limiting fire spread between zones. III. Leakage is limited through successive narrow passages without a continuous rubbing face.",
        "APU → Firewall → Labyrinth seal",
        "Labyrinth seal → APU → Firewall",
        "Labyrinth seal → Firewall → APU",
        "1. APU — auxiliary power unit. 2. Firewall — barrier limiting fire spread between zones. 3. Labyrinth seal — restriction using a series of small clearances."
      ],
      [
        "15.19",
        "Which sequence identifies all three clues in order? I. Weight and thrust reactions enter aircraft structural fittings. II. device providing initial rotor acceleration. III. Some compressed air leaves the main core flow to supply another service.",
        "Engine mount → Starter → Bleed air",
        "Engine mount → Bleed air → Starter",
        "Starter → Engine mount → Bleed air",
        "1. Engine mount — attachment transmitting powerplant loads to supporting structure. 2. Starter — device providing initial rotor acceleration. 3. Bleed air — air extracted from a compressor for other uses."
      ],
      [
        "15.20",
        "Which sequence identifies all three clues in order? I. A physical boundary separates a protected compartment from neighbouring areas. II. ratio of specified engine absolute pressures. III. Oil is carried away from bearing sumps towards the tank.",
        "Firewall → EPR → Scavenge pump",
        "Scavenge pump → Firewall → EPR",
        "EPR → Firewall → Scavenge pump",
        "1. Firewall — barrier limiting fire spread between zones. 2. EPR — ratio of specified engine absolute pressures. 3. Scavenge pump — pump returning oil from collection areas."
      ],
      [
        "15.21",
        "Which sequence identifies all three clues in order? I. Repeated observations are compared with an established baseline. II. pump returning oil from collection areas. III. The fuel surface area available for mixing increases.",
        "Trend monitoring → Scavenge pump → Atomisation",
        "Scavenge pump → Trend monitoring → Atomisation",
        "Atomisation → Trend monitoring → Scavenge pump",
        "1. Trend monitoring — comparison of engine data over comparable operating conditions. 2. Scavenge pump — pump returning oil from collection areas. 3. Atomisation — breakup of liquid fuel into small droplets."
      ]
    ]
  ],
  "16": [
    [
      [
        "16.1",
        "Which term best fits this description? Ideal stroke drawing in a fresh charge.",
        "Intake stroke",
        "Exhaust stroke",
        "Power stroke",
        "Intake stroke — ideal stroke drawing in a fresh charge. The piston moves down with the inlet open."
      ],
      [
        "16.1",
        "Which term best fits this description? Ideal upward stroke squeezing trapped charge.",
        "Compression stroke",
        "Power stroke",
        "Compression ratio",
        "Compression stroke — ideal upward stroke squeezing trapped charge. Both valves are closed as volume falls before combustion."
      ],
      [
        "16.1",
        "Which term best fits this description? Expansion stroke delivering useful work.",
        "Power stroke",
        "Compression ratio",
        "Bore",
        "Power stroke — expansion stroke delivering useful work. Hot gas drives the piston away from the cylinder head."
      ],
      [
        "16.1",
        "Which term best fits this description? Upward stroke expelling spent gas.",
        "Exhaust stroke",
        "Compression stroke",
        "Power stroke",
        "Exhaust stroke — upward stroke expelling spent gas. The piston rises while the exhaust valve is open."
      ],
      [
        "16.2",
        "Which term best fits this description? Usable mechanical power measured at the output shaft.",
        "Brake power",
        "Stroke length",
        "Compression stroke",
        "Brake power — usable mechanical power measured at the output shaft. Shaft torque is multiplied by angular speed."
      ],
      [
        "16.2",
        "Which term best fits this description? Maximum cylinder volume divided by minimum cylinder volume.",
        "Compression ratio",
        "Brake power",
        "Bore",
        "Compression ratio — maximum cylinder volume divided by minimum cylinder volume. The volume at bottom dead centre is compared with clearance volume."
      ],
      [
        "16.3",
        "Which term best fits this description? Internal cylinder diameter.",
        "Bore",
        "Brake power",
        "Connecting rod",
        "Bore — internal cylinder diameter. A dimension across the cylinder determines piston face area."
      ],
      [
        "16.3",
        "Which term best fits this description? Distance between piston dead centres.",
        "Stroke length",
        "Venturi",
        "Crankshaft",
        "Stroke length — distance between piston dead centres. A piston travels from its highest to its lowest point."
      ],
      [
        "16.3",
        "Which term best fits this description? Shaft converting reciprocating force into rotary torque.",
        "Crankshaft",
        "Stroke length",
        "Camshaft",
        "Crankshaft — shaft converting reciprocating force into rotary torque. Offset crank throws receive connecting rod forces."
      ],
      [
        "16.3",
        "Which term best fits this description? Link joining piston to crankshaft.",
        "Connecting rod",
        "Stroke length",
        "Bore",
        "Connecting rod — link joining piston to crankshaft. Force passes from the piston pin to a crankpin."
      ],
      [
        "16.3",
        "Which term best fits this description? Rotating member controlling valve events.",
        "Camshaft",
        "Venturi",
        "Crankshaft",
        "Camshaft — rotating member controlling valve events. Cam lobes turn at half crankshaft speed in a conventional four-stroke engine."
      ],
      [
        "16.4.1",
        "Which term best fits this description? Narrowed carburettor passage producing local pressure reduction.",
        "Venturi",
        "Magneto",
        "Connecting rod",
        "Venturi — narrowed carburettor passage producing local pressure reduction. Intake air accelerates at a throat and helps draw fuel into the stream."
      ],
      [
        "16.4.2",
        "Which term best fits this description? Device delivering metered fuel through a nozzle.",
        "Fuel injector",
        "Cooling fins",
        "Magneto",
        "Fuel injector — device delivering metered fuel through a nozzle. An individual nozzle introduces fuel into an intake port."
      ],
      [
        "16.4.3",
        "Which term best fits this description? Processor calculating engine commands from sensed conditions.",
        "Electronic engine controller",
        "Spark plug",
        "Cooling fins",
        "Electronic engine controller — processor calculating engine commands from sensed conditions. Stored logic adjusts fuel demand using speed and pressure inputs."
      ],
      [
        "16.5",
        "Which term best fits this description? Mechanically driven ignition generator.",
        "Magneto",
        "Mechanical supercharger",
        "Fuel injector",
        "Magneto — mechanically driven ignition generator. Shaft rotation produces ignition energy independently of the aircraft battery."
      ],
      [
        "16.5",
        "Which term best fits this description? Device creating an electrical spark in the cylinder.",
        "Spark plug",
        "Turbocharger",
        "Venturi",
        "Spark plug — device creating an electrical spark in the cylinder. A discharge across electrodes starts combustion in a petrol engine."
      ],
      [
        "16.6",
        "Which term best fits this description? Projections increasing heat transfer surface area.",
        "Cooling fins",
        "Electronic engine controller",
        "Spark plug",
        "Cooling fins — projections increasing heat transfer surface area. Metal ribs expose more cylinder area to cooling air."
      ],
      [
        "16.7",
        "Which term best fits this description? Compressor driven by an exhaust gas turbine.",
        "Turbocharger",
        "Spark plug",
        "Oil cooler",
        "Turbocharger — compressor driven by an exhaust gas turbine. Energy from spent gases increases intake pressure."
      ],
      [
        "16.7",
        "Which term best fits this description? Intake compressor driven directly by engine mechanical power.",
        "Mechanical supercharger",
        "Spark plug",
        "CHT",
        "Mechanical supercharger — intake compressor driven directly by engine mechanical power. A crankshaft drive supplies intake compression work."
      ],
      [
        "16.8",
        "Which term best fits this description? Measure of petrol knock resistance.",
        "Octane rating",
        "Mechanical supercharger",
        "Turbocharger",
        "Octane rating — measure of petrol knock resistance. Two petrol grades are compared for resistance to end-gas auto-ignition."
      ],
      [
        "16.9",
        "Which term best fits this description? Heat exchanger removing heat from circulating lubricant.",
        "Oil cooler",
        "Turbocharger",
        "CHT",
        "Oil cooler — heat exchanger removing heat from circulating lubricant. Oil transfers thermal energy to an external cooling medium."
      ],
      [
        "16.10",
        "Which term best fits this description? Cylinder head temperature.",
        "CHT",
        "Vibration isolator",
        "Octane rating",
        "CHT — cylinder head temperature. A sensor indicates metal temperature rather than exhaust gas temperature."
      ],
      [
        "16.11",
        "Which term best fits this description? Compliant mounting element limiting transmitted vibration.",
        "Vibration isolator",
        "Oil cooler",
        "Mechanical supercharger",
        "Vibration isolator — compliant mounting element limiting transmitted vibration. A flexible engine attachment changes vibration reaching the airframe."
      ],
      [
        "16.14",
        "Which term best fits this description? Cylinder arrangement around the crankshaft axis.",
        "Radial engine",
        "Turbocharger",
        "Oil cooler",
        "Radial engine — cylinder arrangement around the crankshaft axis. Cylinders extend outward like spokes."
      ],
      [
        "16.14",
        "Which term best fits this description? Arrangement with cylinders extending from opposite sides of a crankcase.",
        "Horizontally opposed engine",
        "Octane rating",
        "CHT",
        "Horizontally opposed engine — arrangement with cylinders extending from opposite sides of a crankcase. Two opposed banks produce a relatively flat engine profile."
      ]
    ],
    [
      [
        "16.1",
        "The piston moves down with the inlet open. Which concept does this illustrate?",
        "Intake stroke",
        "Crankshaft",
        "Stroke length",
        "Intake stroke — ideal stroke drawing in a fresh charge. The piston moves down with the inlet open."
      ],
      [
        "16.1",
        "Both valves are closed as volume falls before combustion. Which concept does this illustrate?",
        "Compression stroke",
        "Intake stroke",
        "Compression ratio",
        "Compression stroke — ideal upward stroke squeezing trapped charge. Both valves are closed as volume falls before combustion."
      ],
      [
        "16.1",
        "Hot gas drives the piston away from the cylinder head. Which concept does this illustrate?",
        "Power stroke",
        "Exhaust stroke",
        "Crankshaft",
        "Power stroke — expansion stroke delivering useful work. Hot gas drives the piston away from the cylinder head."
      ],
      [
        "16.1",
        "The piston rises while the exhaust valve is open. Which concept does this illustrate?",
        "Exhaust stroke",
        "Compression stroke",
        "Intake stroke",
        "Exhaust stroke — upward stroke expelling spent gas. The piston rises while the exhaust valve is open."
      ],
      [
        "16.2",
        "Shaft torque is multiplied by angular speed. Which concept does this illustrate?",
        "Brake power",
        "Bore",
        "Compression stroke",
        "Brake power — usable mechanical power measured at the output shaft. Shaft torque is multiplied by angular speed."
      ],
      [
        "16.2",
        "The volume at bottom dead centre is compared with clearance volume. Which concept does this illustrate?",
        "Compression ratio",
        "Power stroke",
        "Bore",
        "Compression ratio — maximum cylinder volume divided by minimum cylinder volume. The volume at bottom dead centre is compared with clearance volume."
      ],
      [
        "16.3",
        "A dimension across the cylinder determines piston face area. Which concept does this illustrate?",
        "Bore",
        "Compression ratio",
        "Crankshaft",
        "Bore — internal cylinder diameter. A dimension across the cylinder determines piston face area."
      ],
      [
        "16.3",
        "A piston travels from its highest to its lowest point. Which concept does this illustrate?",
        "Stroke length",
        "Camshaft",
        "Venturi",
        "Stroke length — distance between piston dead centres. A piston travels from its highest to its lowest point."
      ],
      [
        "16.3",
        "Offset crank throws receive connecting rod forces. Which concept does this illustrate?",
        "Crankshaft",
        "Electronic engine controller",
        "Venturi",
        "Crankshaft — shaft converting reciprocating force into rotary torque. Offset crank throws receive connecting rod forces."
      ],
      [
        "16.3",
        "Force passes from the piston pin to a crankpin. Which concept does this illustrate?",
        "Connecting rod",
        "Brake power",
        "Crankshaft",
        "Connecting rod — link joining piston to crankshaft. Force passes from the piston pin to a crankpin."
      ],
      [
        "16.3",
        "Cam lobes turn at half crankshaft speed in a conventional four-stroke engine. Which concept does this illustrate?",
        "Camshaft",
        "Venturi",
        "Fuel injector",
        "Camshaft — rotating member controlling valve events. Cam lobes turn at half crankshaft speed in a conventional four-stroke engine."
      ],
      [
        "16.4.1",
        "Intake air accelerates at a throat and helps draw fuel into the stream. Which concept does this illustrate?",
        "Venturi",
        "Electronic engine controller",
        "Crankshaft",
        "Venturi — narrowed carburettor passage producing local pressure reduction. Intake air accelerates at a throat and helps draw fuel into the stream."
      ],
      [
        "16.4.2",
        "An individual nozzle introduces fuel into an intake port. Which concept does this illustrate?",
        "Fuel injector",
        "Crankshaft",
        "Venturi",
        "Fuel injector — device delivering metered fuel through a nozzle. An individual nozzle introduces fuel into an intake port."
      ],
      [
        "16.4.3",
        "Stored logic adjusts fuel demand using speed and pressure inputs. Which concept does this illustrate?",
        "Electronic engine controller",
        "Spark plug",
        "Connecting rod",
        "Electronic engine controller — processor calculating engine commands from sensed conditions. Stored logic adjusts fuel demand using speed and pressure inputs."
      ],
      [
        "16.5",
        "Shaft rotation produces ignition energy independently of the aircraft battery. Which concept does this illustrate?",
        "Magneto",
        "Spark plug",
        "Camshaft",
        "Magneto — mechanically driven ignition generator. Shaft rotation produces ignition energy independently of the aircraft battery."
      ],
      [
        "16.5",
        "A discharge across electrodes starts combustion in a petrol engine. Which concept does this illustrate?",
        "Spark plug",
        "Venturi",
        "Mechanical supercharger",
        "Spark plug — device creating an electrical spark in the cylinder. A discharge across electrodes starts combustion in a petrol engine."
      ],
      [
        "16.6",
        "Metal ribs expose more cylinder area to cooling air. Which concept does this illustrate?",
        "Cooling fins",
        "Electronic engine controller",
        "Fuel injector",
        "Cooling fins — projections increasing heat transfer surface area. Metal ribs expose more cylinder area to cooling air."
      ],
      [
        "16.7",
        "Energy from spent gases increases intake pressure. Which concept does this illustrate?",
        "Turbocharger",
        "Cooling fins",
        "Magneto",
        "Turbocharger — compressor driven by an exhaust gas turbine. Energy from spent gases increases intake pressure."
      ],
      [
        "16.7",
        "A crankshaft drive supplies intake compression work. Which concept does this illustrate?",
        "Mechanical supercharger",
        "CHT",
        "Vibration isolator",
        "Mechanical supercharger — intake compressor driven directly by engine mechanical power. A crankshaft drive supplies intake compression work."
      ],
      [
        "16.8",
        "Two petrol grades are compared for resistance to end-gas auto-ignition. Which concept does this illustrate?",
        "Octane rating",
        "Magneto",
        "Oil cooler",
        "Octane rating — measure of petrol knock resistance. Two petrol grades are compared for resistance to end-gas auto-ignition."
      ],
      [
        "16.9",
        "Oil transfers thermal energy to an external cooling medium. Which concept does this illustrate?",
        "Oil cooler",
        "Octane rating",
        "CHT",
        "Oil cooler — heat exchanger removing heat from circulating lubricant. Oil transfers thermal energy to an external cooling medium."
      ],
      [
        "16.10",
        "A sensor indicates metal temperature rather than exhaust gas temperature. Which concept does this illustrate?",
        "CHT",
        "Radial engine",
        "Octane rating",
        "CHT — cylinder head temperature. A sensor indicates metal temperature rather than exhaust gas temperature."
      ],
      [
        "16.11",
        "A flexible engine attachment changes vibration reaching the airframe. Which concept does this illustrate?",
        "Vibration isolator",
        "Horizontally opposed engine",
        "Radial engine",
        "Vibration isolator — compliant mounting element limiting transmitted vibration. A flexible engine attachment changes vibration reaching the airframe."
      ],
      [
        "16.14",
        "Cylinders extend outward like spokes. Which concept does this illustrate?",
        "Radial engine",
        "Cooling fins",
        "CHT",
        "Radial engine — cylinder arrangement around the crankshaft axis. Cylinders extend outward like spokes."
      ],
      [
        "16.14",
        "Two opposed banks produce a relatively flat engine profile. Which concept does this illustrate?",
        "Horizontally opposed engine",
        "Mechanical supercharger",
        "Vibration isolator",
        "Horizontally opposed engine — arrangement with cylinders extending from opposite sides of a crankcase. Two opposed banks produce a relatively flat engine profile."
      ]
    ],
    [
      [
        "16.1",
        "A four-cylinder four-stroke engine turns at 2,400 rpm. Find total power strokes per second.",
        "80",
        "82",
        "79",
        "2,400 ÷ 60 × 4 ÷ 2 → 80."
      ],
      [
        "16.1",
        "Which observation best illustrates Compression stroke?",
        "Both valves are closed as volume falls before combustion.",
        "The piston moves down with the inlet open.",
        "Metal ribs expose more cylinder area to cooling air.",
        "Compression stroke — ideal upward stroke squeezing trapped charge. Both valves are closed as volume falls before combustion."
      ],
      [
        "16.1",
        "Which observation best illustrates Power stroke?",
        "Hot gas drives the piston away from the cylinder head.",
        "A piston travels from its highest to its lowest point.",
        "Metal ribs expose more cylinder area to cooling air.",
        "Power stroke — expansion stroke delivering useful work. Hot gas drives the piston away from the cylinder head."
      ],
      [
        "16.1",
        "Which observation best illustrates Exhaust stroke?",
        "The piston rises while the exhaust valve is open.",
        "Shaft torque is multiplied by angular speed.",
        "A piston travels from its highest to its lowest point.",
        "Exhaust stroke — upward stroke expelling spent gas. The piston rises while the exhaust valve is open."
      ],
      [
        "16.2",
        "Which observation best illustrates Brake power?",
        "Shaft torque is multiplied by angular speed.",
        "Offset crank throws receive connecting rod forces.",
        "Hot gas drives the piston away from the cylinder head.",
        "Brake power — usable mechanical power measured at the output shaft. Shaft torque is multiplied by angular speed."
      ],
      [
        "16.2",
        "Which observation best illustrates Compression ratio?",
        "The volume at bottom dead centre is compared with clearance volume.",
        "Shaft torque is multiplied by angular speed.",
        "Both valves are closed as volume falls before combustion.",
        "Compression ratio — maximum cylinder volume divided by minimum cylinder volume. The volume at bottom dead centre is compared with clearance volume."
      ],
      [
        "16.3",
        "A conventional four-stroke engine runs at 2,700 rpm. How many camshaft turns occur in 20 seconds?",
        "450",
        "452",
        "449",
        "2,700 ÷ 2 × 20/60 → 450."
      ],
      [
        "16.3",
        "Which observation best illustrates Stroke length?",
        "A piston travels from its highest to its lowest point.",
        "Force passes from the piston pin to a crankpin.",
        "Stored logic adjusts fuel demand using speed and pressure inputs.",
        "Stroke length — distance between piston dead centres. A piston travels from its highest to its lowest point."
      ],
      [
        "16.3",
        "Which observation best illustrates Crankshaft?",
        "Offset crank throws receive connecting rod forces.",
        "A discharge across electrodes starts combustion in a petrol engine.",
        "Shaft rotation produces ignition energy independently of the aircraft battery.",
        "Crankshaft — shaft converting reciprocating force into rotary torque. Offset crank throws receive connecting rod forces."
      ],
      [
        "16.3",
        "Which observation best illustrates Connecting rod?",
        "Force passes from the piston pin to a crankpin.",
        "Oil transfers thermal energy to an external cooling medium.",
        "Intake air accelerates at a throat and helps draw fuel into the stream.",
        "Connecting rod — link joining piston to crankshaft. Force passes from the piston pin to a crankpin."
      ],
      [
        "16.3",
        "Which observation best illustrates Camshaft?",
        "Cam lobes turn at half crankshaft speed in a conventional four-stroke engine.",
        "Metal ribs expose more cylinder area to cooling air.",
        "Force passes from the piston pin to a crankpin.",
        "Camshaft — rotating member controlling valve events. Cam lobes turn at half crankshaft speed in a conventional four-stroke engine."
      ],
      [
        "16.4.1",
        "Which observation best illustrates Venturi?",
        "Intake air accelerates at a throat and helps draw fuel into the stream.",
        "A discharge across electrodes starts combustion in a petrol engine.",
        "Metal ribs expose more cylinder area to cooling air.",
        "Venturi — narrowed carburettor passage producing local pressure reduction. Intake air accelerates at a throat and helps draw fuel into the stream."
      ],
      [
        "16.4.2",
        "Which observation best illustrates Fuel injector?",
        "An individual nozzle introduces fuel into an intake port.",
        "Two petrol grades are compared for resistance to end-gas auto-ignition.",
        "Intake air accelerates at a throat and helps draw fuel into the stream.",
        "Fuel injector — device delivering metered fuel through a nozzle. An individual nozzle introduces fuel into an intake port."
      ],
      [
        "16.4.3",
        "Which observation best illustrates Electronic engine controller?",
        "Stored logic adjusts fuel demand using speed and pressure inputs.",
        "Intake air accelerates at a throat and helps draw fuel into the stream.",
        "Shaft rotation produces ignition energy independently of the aircraft battery.",
        "Electronic engine controller — processor calculating engine commands from sensed conditions. Stored logic adjusts fuel demand using speed and pressure inputs."
      ],
      [
        "16.5",
        "Which observation best illustrates Magneto?",
        "Shaft rotation produces ignition energy independently of the aircraft battery.",
        "A piston travels from its highest to its lowest point.",
        "Stored logic adjusts fuel demand using speed and pressure inputs.",
        "Magneto — mechanically driven ignition generator. Shaft rotation produces ignition energy independently of the aircraft battery."
      ],
      [
        "16.5",
        "Which observation best illustrates Spark plug?",
        "A discharge across electrodes starts combustion in a petrol engine.",
        "Cam lobes turn at half crankshaft speed in a conventional four-stroke engine.",
        "Shaft torque is multiplied by angular speed.",
        "Spark plug — device creating an electrical spark in the cylinder. A discharge across electrodes starts combustion in a petrol engine."
      ],
      [
        "16.6",
        "Which observation best illustrates Cooling fins?",
        "Metal ribs expose more cylinder area to cooling air.",
        "A sensor indicates metal temperature rather than exhaust gas temperature.",
        "The volume at bottom dead centre is compared with clearance volume.",
        "Cooling fins — projections increasing heat transfer surface area. Metal ribs expose more cylinder area to cooling air."
      ],
      [
        "16.7",
        "Which observation best illustrates Turbocharger?",
        "Energy from spent gases increases intake pressure.",
        "A sensor indicates metal temperature rather than exhaust gas temperature.",
        "Cam lobes turn at half crankshaft speed in a conventional four-stroke engine.",
        "Turbocharger — compressor driven by an exhaust gas turbine. Energy from spent gases increases intake pressure."
      ],
      [
        "16.7",
        "Which observation best illustrates Mechanical supercharger?",
        "A crankshaft drive supplies intake compression work.",
        "An individual nozzle introduces fuel into an intake port.",
        "Metal ribs expose more cylinder area to cooling air.",
        "Mechanical supercharger — intake compressor driven directly by engine mechanical power. A crankshaft drive supplies intake compression work."
      ],
      [
        "16.8",
        "Which observation best illustrates Octane rating?",
        "Two petrol grades are compared for resistance to end-gas auto-ignition.",
        "Cam lobes turn at half crankshaft speed in a conventional four-stroke engine.",
        "A crankshaft drive supplies intake compression work.",
        "Octane rating — measure of petrol knock resistance. Two petrol grades are compared for resistance to end-gas auto-ignition."
      ],
      [
        "16.9",
        "Which observation best illustrates Oil cooler?",
        "Oil transfers thermal energy to an external cooling medium.",
        "The piston moves down with the inlet open.",
        "Both valves are closed as volume falls before combustion.",
        "Oil cooler — heat exchanger removing heat from circulating lubricant. Oil transfers thermal energy to an external cooling medium."
      ],
      [
        "16.10",
        "Which observation best illustrates CHT?",
        "A sensor indicates metal temperature rather than exhaust gas temperature.",
        "The piston moves down with the inlet open.",
        "A discharge across electrodes starts combustion in a petrol engine.",
        "CHT — cylinder head temperature. A sensor indicates metal temperature rather than exhaust gas temperature."
      ],
      [
        "16.11",
        "Which observation best illustrates Vibration isolator?",
        "A flexible engine attachment changes vibration reaching the airframe.",
        "A piston travels from its highest to its lowest point.",
        "A dimension across the cylinder determines piston face area.",
        "Vibration isolator — compliant mounting element limiting transmitted vibration. A flexible engine attachment changes vibration reaching the airframe."
      ],
      [
        "16.14",
        "Which observation best illustrates Radial engine?",
        "Cylinders extend outward like spokes.",
        "The volume at bottom dead centre is compared with clearance volume.",
        "Intake air accelerates at a throat and helps draw fuel into the stream.",
        "Radial engine — cylinder arrangement around the crankshaft axis. Cylinders extend outward like spokes."
      ],
      [
        "16.14",
        "Which observation best illustrates Horizontally opposed engine?",
        "Two opposed banks produce a relatively flat engine profile.",
        "Shaft torque is multiplied by angular speed.",
        "Hot gas drives the piston away from the cylinder head.",
        "Horizontally opposed engine — arrangement with cylinders extending from opposite sides of a crankcase. Two opposed banks produce a relatively flat engine profile."
      ]
    ],
    [
      [
        "16.1",
        "Check the entries for Compression stroke, Intake stroke, Bore. Which pairing needs correction?",
        "Intake stroke — shaft converting reciprocating force into rotary torque",
        "Bore — internal cylinder diameter",
        "Compression stroke — ideal upward stroke squeezing trapped charge",
        "The mismatched description belongs to Crankshaft. Intake stroke — ideal stroke drawing in a fresh charge. The piston moves down with the inlet open."
      ],
      [
        "16.1",
        "Match these observations in order. (1) Both valves are closed as volume falls before combustion. (2) Hot gas drives the piston away from the cylinder head.",
        "Compression stroke → Power stroke",
        "Power stroke → Compression stroke",
        "Stroke length → Power stroke",
        "Compression stroke — ideal upward stroke squeezing trapped charge. Both valves are closed as volume falls before combustion. Power stroke — expansion stroke delivering useful work."
      ],
      [
        "16.1",
        "Check the entries for Stroke length, Power stroke, Bore. Which pairing needs correction?",
        "Power stroke — rotating member controlling valve events",
        "Bore — internal cylinder diameter",
        "Stroke length — distance between piston dead centres",
        "The mismatched description belongs to Camshaft. Power stroke — expansion stroke delivering useful work. Hot gas drives the piston away from the cylinder head."
      ],
      [
        "16.1",
        "Match these observations in order. (1) The piston rises while the exhaust valve is open. (2) The piston moves down with the inlet open.",
        "Exhaust stroke → Intake stroke",
        "Intake stroke → Exhaust stroke",
        "Power stroke → Intake stroke",
        "Exhaust stroke — upward stroke expelling spent gas. The piston rises while the exhaust valve is open. Intake stroke — ideal stroke drawing in a fresh charge."
      ],
      [
        "16.2",
        "Swept volume is 450 cm³ and clearance volume is 50 cm³. Find compression ratio as a number.",
        "10",
        "12",
        "9",
        "(450 + 50) ÷ 50 → 10."
      ],
      [
        "16.2",
        "Match these observations in order. (1) The volume at bottom dead centre is compared with clearance volume. (2) A dimension across the cylinder determines piston face area.",
        "Compression ratio → Bore",
        "Bore → Compression ratio",
        "Exhaust stroke → Bore",
        "Compression ratio — maximum cylinder volume divided by minimum cylinder volume. The volume at bottom dead centre is compared with clearance volume. Bore — internal cylinder diameter."
      ],
      [
        "16.3",
        "Check the entries for Bore, Exhaust stroke, Power stroke. Which pairing needs correction?",
        "Bore — ideal stroke drawing in a fresh charge",
        "Power stroke — expansion stroke delivering useful work",
        "Exhaust stroke — upward stroke expelling spent gas",
        "The mismatched description belongs to Intake stroke. Bore — internal cylinder diameter. A dimension across the cylinder determines piston face area."
      ],
      [
        "16.3",
        "Match these observations in order. (1) A piston travels from its highest to its lowest point. (2) A dimension across the cylinder determines piston face area.",
        "Stroke length → Bore",
        "Bore → Stroke length",
        "Camshaft → Bore",
        "Stroke length — distance between piston dead centres. A piston travels from its highest to its lowest point. Bore — internal cylinder diameter."
      ],
      [
        "16.3",
        "Check the entries for Electronic engine controller, Venturi, Crankshaft. Which pairing needs correction?",
        "Crankshaft — projections increasing heat transfer surface area",
        "Venturi — narrowed carburettor passage producing local pressure reduction",
        "Electronic engine controller — processor calculating engine commands from sensed conditions",
        "The mismatched description belongs to Cooling fins. Crankshaft — shaft converting reciprocating force into rotary torque. Offset crank throws receive connecting rod forces."
      ],
      [
        "16.3",
        "Match these observations in order. (1) Force passes from the piston pin to a crankpin. (2) The volume at bottom dead centre is compared with clearance volume.",
        "Connecting rod → Compression ratio",
        "Compression ratio → Connecting rod",
        "Fuel injector → Compression ratio",
        "Connecting rod — link joining piston to crankshaft. Force passes from the piston pin to a crankpin. Compression ratio — maximum cylinder volume divided by minimum cylinder volume."
      ],
      [
        "16.3",
        "Check the entries for Camshaft, Bore, Venturi. Which pairing needs correction?",
        "Camshaft — heat exchanger removing heat from circulating lubricant",
        "Venturi — narrowed carburettor passage producing local pressure reduction",
        "Bore — internal cylinder diameter",
        "The mismatched description belongs to Oil cooler. Camshaft — rotating member controlling valve events. Cam lobes turn at half crankshaft speed in a conventional four-stroke engine."
      ],
      [
        "16.4.1",
        "Match these observations in order. (1) Intake air accelerates at a throat and helps draw fuel into the stream. (2) An individual nozzle introduces fuel into an intake port.",
        "Venturi → Fuel injector",
        "Fuel injector → Venturi",
        "Camshaft → Fuel injector",
        "Venturi — narrowed carburettor passage producing local pressure reduction. Intake air accelerates at a throat and helps draw fuel into the stream. Fuel injector — device delivering metered fuel through a nozzle."
      ],
      [
        "16.4.2",
        "Check the entries for Fuel injector, Connecting rod, Cooling fins. Which pairing needs correction?",
        "Fuel injector — mechanically driven ignition generator",
        "Cooling fins — projections increasing heat transfer surface area",
        "Connecting rod — link joining piston to crankshaft",
        "The mismatched description belongs to Magneto. Fuel injector — device delivering metered fuel through a nozzle. An individual nozzle introduces fuel into an intake port."
      ],
      [
        "16.4.3",
        "Match these observations in order. (1) Stored logic adjusts fuel demand using speed and pressure inputs. (2) Shaft rotation produces ignition energy independently of the aircraft battery.",
        "Electronic engine controller → Magneto",
        "Magneto → Electronic engine controller",
        "Spark plug → Magneto",
        "Electronic engine controller — processor calculating engine commands from sensed conditions. Stored logic adjusts fuel demand using speed and pressure inputs. Magneto — mechanically driven ignition generator."
      ],
      [
        "16.5",
        "Check the entries for Venturi, Magneto, Electronic engine controller. Which pairing needs correction?",
        "Magneto — heat exchanger removing heat from circulating lubricant",
        "Venturi — narrowed carburettor passage producing local pressure reduction",
        "Electronic engine controller — processor calculating engine commands from sensed conditions",
        "The mismatched description belongs to Oil cooler. Magneto — mechanically driven ignition generator. Shaft rotation produces ignition energy independently of the aircraft battery."
      ],
      [
        "16.5",
        "Match these observations in order. (1) A discharge across electrodes starts combustion in a petrol engine. (2) Stored logic adjusts fuel demand using speed and pressure inputs.",
        "Spark plug → Electronic engine controller",
        "Electronic engine controller → Spark plug",
        "Magneto → Electronic engine controller",
        "Spark plug — device creating an electrical spark in the cylinder. A discharge across electrodes starts combustion in a petrol engine. Electronic engine controller — processor calculating engine commands from sensed conditions."
      ],
      [
        "16.6",
        "Check the entries for Cooling fins, Spark plug, Venturi. Which pairing needs correction?",
        "Cooling fins — link joining piston to crankshaft",
        "Spark plug — device creating an electrical spark in the cylinder",
        "Venturi — narrowed carburettor passage producing local pressure reduction",
        "The mismatched description belongs to Connecting rod. Cooling fins — projections increasing heat transfer surface area. Metal ribs expose more cylinder area to cooling air."
      ],
      [
        "16.7",
        "Match these observations in order. (1) Energy from spent gases increases intake pressure. (2) A discharge across electrodes starts combustion in a petrol engine.",
        "Turbocharger → Spark plug",
        "Spark plug → Turbocharger",
        "Magneto → Spark plug",
        "Turbocharger — compressor driven by an exhaust gas turbine. Energy from spent gases increases intake pressure. Spark plug — device creating an electrical spark in the cylinder."
      ],
      [
        "16.7",
        "Check the entries for Cooling fins, Mechanical supercharger, Radial engine. Which pairing needs correction?",
        "Mechanical supercharger — internal cylinder diameter",
        "Cooling fins — projections increasing heat transfer surface area",
        "Radial engine — cylinder arrangement around the crankshaft axis",
        "The mismatched description belongs to Bore. Mechanical supercharger — intake compressor driven directly by engine mechanical power. A crankshaft drive supplies intake compression work."
      ],
      [
        "16.4",
        "Air flow is 180 kg/h and air-to-fuel mass ratio is 15 to 1. Find fuel mass used in 30 minutes.",
        "6 kg",
        "7 kg",
        "5 kg",
        "180 ÷ 15 × 0.5 → 6 kg."
      ],
      [
        "16.9",
        "Check the entries for Spark plug, Cooling fins, Oil cooler. Which pairing needs correction?",
        "Oil cooler — shaft converting reciprocating force into rotary torque",
        "Spark plug — device creating an electrical spark in the cylinder",
        "Cooling fins — projections increasing heat transfer surface area",
        "The mismatched description belongs to Crankshaft. Oil cooler — heat exchanger removing heat from circulating lubricant. Oil transfers thermal energy to an external cooling medium."
      ],
      [
        "16.10",
        "Match these observations in order. (1) A sensor indicates metal temperature rather than exhaust gas temperature. (2) Energy from spent gases increases intake pressure.",
        "CHT → Turbocharger",
        "Turbocharger → CHT",
        "Octane rating → Turbocharger",
        "CHT — cylinder head temperature. A sensor indicates metal temperature rather than exhaust gas temperature. Turbocharger — compressor driven by an exhaust gas turbine."
      ],
      [
        "16.11",
        "Check the entries for Horizontally opposed engine, Radial engine, Vibration isolator. Which pairing needs correction?",
        "Vibration isolator — upward stroke expelling spent gas",
        "Horizontally opposed engine — arrangement with cylinders extending from opposite sides of a crankcase",
        "Radial engine — cylinder arrangement around the crankshaft axis",
        "The mismatched description belongs to Exhaust stroke. Vibration isolator — compliant mounting element limiting transmitted vibration. A flexible engine attachment changes vibration reaching the airframe."
      ],
      [
        "16.14",
        "Match these observations in order. (1) Cylinders extend outward like spokes. (2) A flexible engine attachment changes vibration reaching the airframe.",
        "Radial engine → Vibration isolator",
        "Vibration isolator → Radial engine",
        "Turbocharger → Vibration isolator",
        "Radial engine — cylinder arrangement around the crankshaft axis. Cylinders extend outward like spokes. Vibration isolator — compliant mounting element limiting transmitted vibration."
      ],
      [
        "16.14",
        "Check the entries for Horizontally opposed engine, Octane rating, Oil cooler. Which pairing needs correction?",
        "Horizontally opposed engine — upward stroke expelling spent gas",
        "Octane rating — measure of petrol knock resistance",
        "Oil cooler — heat exchanger removing heat from circulating lubricant",
        "The mismatched description belongs to Exhaust stroke. Horizontally opposed engine — arrangement with cylinders extending from opposite sides of a crankcase. Two opposed banks produce a relatively flat engine profile."
      ]
    ],
    [
      [
        "16.1",
        "Which sequence identifies all three clues in order? I. The piston moves down with the inlet open. II. ideal upward stroke squeezing trapped charge. III. Hot gas drives the piston away from the cylinder head.",
        "Intake stroke → Compression stroke → Power stroke",
        "Power stroke → Compression stroke → Intake stroke",
        "Intake stroke → Power stroke → Compression stroke",
        "1. Intake stroke — ideal stroke drawing in a fresh charge. 2. Compression stroke — ideal upward stroke squeezing trapped charge. 3. Power stroke — expansion stroke delivering useful work."
      ],
      [
        "16.1",
        "Which sequence identifies all three clues in order? I. Both valves are closed as volume falls before combustion. II. link joining piston to crankshaft. III. A dimension across the cylinder determines piston face area.",
        "Compression stroke → Connecting rod → Bore",
        "Compression stroke → Bore → Connecting rod",
        "Connecting rod → Compression stroke → Bore",
        "1. Compression stroke — ideal upward stroke squeezing trapped charge. 2. Connecting rod — link joining piston to crankshaft. 3. Bore — internal cylinder diameter."
      ],
      [
        "16.1",
        "Which sequence identifies all three clues in order? I. Hot gas drives the piston away from the cylinder head. II. narrowed carburettor passage producing local pressure reduction. III. The piston rises while the exhaust valve is open.",
        "Power stroke → Venturi → Exhaust stroke",
        "Venturi → Power stroke → Exhaust stroke",
        "Power stroke → Exhaust stroke → Venturi",
        "1. Power stroke — expansion stroke delivering useful work. 2. Venturi — narrowed carburettor passage producing local pressure reduction. 3. Exhaust stroke — upward stroke expelling spent gas."
      ],
      [
        "16.1",
        "Which sequence identifies all three clues in order? I. The piston rises while the exhaust valve is open. II. rotating member controlling valve events. III. Stored logic adjusts fuel demand using speed and pressure inputs.",
        "Exhaust stroke → Camshaft → Electronic engine controller",
        "Electronic engine controller → Camshaft → Exhaust stroke",
        "Electronic engine controller → Exhaust stroke → Camshaft",
        "1. Exhaust stroke — upward stroke expelling spent gas. 2. Camshaft — rotating member controlling valve events. 3. Electronic engine controller — processor calculating engine commands from sensed conditions."
      ],
      [
        "16.2",
        "Which sequence identifies all three clues in order? I. Shaft torque is multiplied by angular speed. II. shaft converting reciprocating force into rotary torque. III. Cam lobes turn at half crankshaft speed in a conventional four-stroke engine.",
        "Brake power → Crankshaft → Camshaft",
        "Brake power → Camshaft → Crankshaft",
        "Crankshaft → Camshaft → Brake power",
        "1. Brake power — usable mechanical power measured at the output shaft. 2. Crankshaft — shaft converting reciprocating force into rotary torque. 3. Camshaft — rotating member controlling valve events."
      ],
      [
        "16.2",
        "Which sequence identifies all three clues in order? I. The volume at bottom dead centre is compared with clearance volume. II. ideal upward stroke squeezing trapped charge. III. Hot gas drives the piston away from the cylinder head.",
        "Compression ratio → Compression stroke → Power stroke",
        "Compression ratio → Power stroke → Compression stroke",
        "Compression stroke → Compression ratio → Power stroke",
        "1. Compression ratio — maximum cylinder volume divided by minimum cylinder volume. 2. Compression stroke — ideal upward stroke squeezing trapped charge. 3. Power stroke — expansion stroke delivering useful work."
      ],
      [
        "16.3",
        "A cylinder has bore 10 cm and stroke 8 cm. Using π = 3.14 find swept volume.",
        "628 cm³",
        "502.4 cm³",
        "753.6 cm³",
        "3.14 × 5² × 8 → 628 cm³."
      ],
      [
        "16.3",
        "Which sequence identifies all three clues in order? I. A piston travels from its highest to its lowest point. II. usable mechanical power measured at the output shaft. III. The volume at bottom dead centre is compared with clearance volume.",
        "Stroke length → Brake power → Compression ratio",
        "Stroke length → Compression ratio → Brake power",
        "Compression ratio → Stroke length → Brake power",
        "1. Stroke length — distance between piston dead centres. 2. Brake power — usable mechanical power measured at the output shaft. 3. Compression ratio — maximum cylinder volume divided by minimum cylinder volume."
      ],
      [
        "16.3",
        "Which sequence identifies all three clues in order? I. Offset crank throws receive connecting rod forces. II. device delivering metered fuel through a nozzle. III. Force passes from the piston pin to a crankpin.",
        "Crankshaft → Fuel injector → Connecting rod",
        "Fuel injector → Connecting rod → Crankshaft",
        "Connecting rod → Crankshaft → Fuel injector",
        "1. Crankshaft — shaft converting reciprocating force into rotary torque. 2. Fuel injector — device delivering metered fuel through a nozzle. 3. Connecting rod — link joining piston to crankshaft."
      ],
      [
        "16.3",
        "Which sequence identifies all three clues in order? I. Force passes from the piston pin to a crankpin. II. upward stroke expelling spent gas. III. Intake air accelerates at a throat and helps draw fuel into the stream.",
        "Connecting rod → Exhaust stroke → Venturi",
        "Exhaust stroke → Venturi → Connecting rod",
        "Connecting rod → Venturi → Exhaust stroke",
        "1. Connecting rod — link joining piston to crankshaft. 2. Exhaust stroke — upward stroke expelling spent gas. 3. Venturi — narrowed carburettor passage producing local pressure reduction."
      ],
      [
        "16.3",
        "Which sequence identifies all three clues in order? I. Cam lobes turn at half crankshaft speed in a conventional four-stroke engine. II. device creating an electrical spark in the cylinder. III. A piston travels from its highest to its lowest point.",
        "Camshaft → Spark plug → Stroke length",
        "Camshaft → Stroke length → Spark plug",
        "Stroke length → Camshaft → Spark plug",
        "1. Camshaft — rotating member controlling valve events. 2. Spark plug — device creating an electrical spark in the cylinder. 3. Stroke length — distance between piston dead centres."
      ],
      [
        "16.4.1",
        "Which sequence identifies all three clues in order? I. Intake air accelerates at a throat and helps draw fuel into the stream. II. link joining piston to crankshaft. III. A discharge across electrodes starts combustion in a petrol engine.",
        "Venturi → Connecting rod → Spark plug",
        "Spark plug → Connecting rod → Venturi",
        "Venturi → Spark plug → Connecting rod",
        "1. Venturi — narrowed carburettor passage producing local pressure reduction. 2. Connecting rod — link joining piston to crankshaft. 3. Spark plug — device creating an electrical spark in the cylinder."
      ],
      [
        "16.4.2",
        "Which sequence identifies all three clues in order? I. An individual nozzle introduces fuel into an intake port. II. projections increasing heat transfer surface area. III. Shaft rotation produces ignition energy independently of the aircraft battery.",
        "Fuel injector → Cooling fins → Magneto",
        "Cooling fins → Magneto → Fuel injector",
        "Magneto → Cooling fins → Fuel injector",
        "1. Fuel injector — device delivering metered fuel through a nozzle. 2. Cooling fins — projections increasing heat transfer surface area. 3. Magneto — mechanically driven ignition generator."
      ],
      [
        "16.4.3",
        "Which sequence identifies all three clues in order? I. Stored logic adjusts fuel demand using speed and pressure inputs. II. rotating member controlling valve events. III. Force passes from the piston pin to a crankpin.",
        "Electronic engine controller → Camshaft → Connecting rod",
        "Connecting rod → Electronic engine controller → Camshaft",
        "Connecting rod → Camshaft → Electronic engine controller",
        "1. Electronic engine controller — processor calculating engine commands from sensed conditions. 2. Camshaft — rotating member controlling valve events. 3. Connecting rod — link joining piston to crankshaft."
      ],
      [
        "16.5",
        "Which sequence identifies all three clues in order? I. Shaft rotation produces ignition energy independently of the aircraft battery. II. device delivering metered fuel through a nozzle. III. Force passes from the piston pin to a crankpin.",
        "Magneto → Fuel injector → Connecting rod",
        "Fuel injector → Connecting rod → Magneto",
        "Connecting rod → Fuel injector → Magneto",
        "1. Magneto — mechanically driven ignition generator. 2. Fuel injector — device delivering metered fuel through a nozzle. 3. Connecting rod — link joining piston to crankshaft."
      ],
      [
        "16.5",
        "Which sequence identifies all three clues in order? I. A discharge across electrodes starts combustion in a petrol engine. II. projections increasing heat transfer surface area. III. Two petrol grades are compared for resistance to end-gas auto-ignition.",
        "Spark plug → Cooling fins → Octane rating",
        "Spark plug → Octane rating → Cooling fins",
        "Cooling fins → Octane rating → Spark plug",
        "1. Spark plug — device creating an electrical spark in the cylinder. 2. Cooling fins — projections increasing heat transfer surface area. 3. Octane rating — measure of petrol knock resistance."
      ],
      [
        "16.6",
        "Which sequence identifies all three clues in order? I. Metal ribs expose more cylinder area to cooling air. II. heat exchanger removing heat from circulating lubricant. III. Two petrol grades are compared for resistance to end-gas auto-ignition.",
        "Cooling fins → Oil cooler → Octane rating",
        "Octane rating → Oil cooler → Cooling fins",
        "Oil cooler → Cooling fins → Octane rating",
        "1. Cooling fins — projections increasing heat transfer surface area. 2. Oil cooler — heat exchanger removing heat from circulating lubricant. 3. Octane rating — measure of petrol knock resistance."
      ],
      [
        "16.7",
        "Which sequence identifies all three clues in order? I. Energy from spent gases increases intake pressure. II. intake compressor driven directly by engine mechanical power. III. An individual nozzle introduces fuel into an intake port.",
        "Turbocharger → Mechanical supercharger → Fuel injector",
        "Mechanical supercharger → Fuel injector → Turbocharger",
        "Turbocharger → Fuel injector → Mechanical supercharger",
        "1. Turbocharger — compressor driven by an exhaust gas turbine. 2. Mechanical supercharger — intake compressor driven directly by engine mechanical power. 3. Fuel injector — device delivering metered fuel through a nozzle."
      ],
      [
        "16.7",
        "Which sequence identifies all three clues in order? I. A crankshaft drive supplies intake compression work. II. cylinder arrangement around the crankshaft axis. III. Two petrol grades are compared for resistance to end-gas auto-ignition.",
        "Mechanical supercharger → Radial engine → Octane rating",
        "Mechanical supercharger → Octane rating → Radial engine",
        "Octane rating → Mechanical supercharger → Radial engine",
        "1. Mechanical supercharger — intake compressor driven directly by engine mechanical power. 2. Radial engine — cylinder arrangement around the crankshaft axis. 3. Octane rating — measure of petrol knock resistance."
      ],
      [
        "16.8",
        "Which sequence identifies all three clues in order? I. Two petrol grades are compared for resistance to end-gas auto-ignition. II. arrangement with cylinders extending from opposite sides of a crankcase. III. Shaft rotation produces ignition energy independently of the aircraft battery.",
        "Octane rating → Horizontally opposed engine → Magneto",
        "Horizontally opposed engine → Octane rating → Magneto",
        "Octane rating → Magneto → Horizontally opposed engine",
        "1. Octane rating — measure of petrol knock resistance. 2. Horizontally opposed engine — arrangement with cylinders extending from opposite sides of a crankcase. 3. Magneto — mechanically driven ignition generator."
      ],
      [
        "16.9",
        "Which sequence identifies all three clues in order? I. Oil transfers thermal energy to an external cooling medium. II. cylinder arrangement around the crankshaft axis. III. A sensor indicates metal temperature rather than exhaust gas temperature.",
        "Oil cooler → Radial engine → CHT",
        "CHT → Radial engine → Oil cooler",
        "Radial engine → Oil cooler → CHT",
        "1. Oil cooler — heat exchanger removing heat from circulating lubricant. 2. Radial engine — cylinder arrangement around the crankshaft axis. 3. CHT — cylinder head temperature."
      ],
      [
        "16.10",
        "Which sequence identifies all three clues in order? I. A sensor indicates metal temperature rather than exhaust gas temperature. II. processor calculating engine commands from sensed conditions. III. A crankshaft drive supplies intake compression work.",
        "CHT → Electronic engine controller → Mechanical supercharger",
        "Mechanical supercharger → CHT → Electronic engine controller",
        "Mechanical supercharger → Electronic engine controller → CHT",
        "1. CHT — cylinder head temperature. 2. Electronic engine controller — processor calculating engine commands from sensed conditions. 3. Mechanical supercharger — intake compressor driven directly by engine mechanical power."
      ],
      [
        "16.11",
        "Which sequence identifies all three clues in order? I. A flexible engine attachment changes vibration reaching the airframe. II. heat exchanger removing heat from circulating lubricant. III. Shaft rotation produces ignition energy independently of the aircraft battery.",
        "Vibration isolator → Oil cooler → Magneto",
        "Oil cooler → Magneto → Vibration isolator",
        "Magneto → Oil cooler → Vibration isolator",
        "1. Vibration isolator — compliant mounting element limiting transmitted vibration. 2. Oil cooler — heat exchanger removing heat from circulating lubricant. 3. Magneto — mechanically driven ignition generator."
      ],
      [
        "16.14",
        "Which sequence identifies all three clues in order? I. Cylinders extend outward like spokes. II. heat exchanger removing heat from circulating lubricant. III. A discharge across electrodes starts combustion in a petrol engine.",
        "Radial engine → Oil cooler → Spark plug",
        "Oil cooler → Radial engine → Spark plug",
        "Spark plug → Oil cooler → Radial engine",
        "1. Radial engine — cylinder arrangement around the crankshaft axis. 2. Oil cooler — heat exchanger removing heat from circulating lubricant. 3. Spark plug — device creating an electrical spark in the cylinder."
      ],
      [
        "16.14",
        "Which sequence identifies all three clues in order? I. Two opposed banks produce a relatively flat engine profile. II. device creating an electrical spark in the cylinder. III. Shaft rotation produces ignition energy independently of the aircraft battery.",
        "Horizontally opposed engine → Spark plug → Magneto",
        "Horizontally opposed engine → Magneto → Spark plug",
        "Spark plug → Magneto → Horizontally opposed engine",
        "1. Horizontally opposed engine — arrangement with cylinders extending from opposite sides of a crankcase. 2. Spark plug — device creating an electrical spark in the cylinder. 3. Magneto — mechanically driven ignition generator."
      ]
    ]
  ],
  "17": [
    [
      [
        "17.1",
        "Which term best fits this description? Line joining a section’s leading and trailing edges.",
        "Blade chord",
        "Blade twist",
        "Blade angle",
        "Blade chord — line joining a section’s leading and trailing edges. A straight reference connects both edges of a blade section."
      ],
      [
        "17.1",
        "Which term best fits this description? Angle of the chord to the plane of rotation.",
        "Blade angle",
        "Geometric pitch",
        "Blade twist",
        "Blade angle — angle of the chord to the plane of rotation. A geometric pitch setting is referenced to the propeller disc."
      ],
      [
        "17.1",
        "Which term best fits this description? Angle between chord and local relative airflow.",
        "Angle of attack",
        "Geometric pitch",
        "Propeller slip distance",
        "Angle of attack — angle between chord and local relative airflow. A change in inflow changes the aerodynamic angle at fixed blade setting."
      ],
      [
        "17.1",
        "Which term best fits this description? Theoretical axial advance in one turn without slip.",
        "Geometric pitch",
        "Blade chord",
        "Angle of attack",
        "Geometric pitch — theoretical axial advance in one turn without slip. An ideal screw model predicts forward travel per revolution."
      ],
      [
        "17.1",
        "Which term best fits this description? Actual forward advance per revolution.",
        "Effective pitch",
        "Geometric pitch",
        "Blade angle",
        "Effective pitch — actual forward advance per revolution. Forward speed is divided by revolutions per second in consistent units."
      ],
      [
        "17.1",
        "Which term best fits this description? Geometric minus effective advance per turn.",
        "Propeller slip distance",
        "Tangential speed",
        "Geometric pitch",
        "Propeller slip distance — geometric minus effective advance per turn. Ideal and actual forward travel differ by a length."
      ],
      [
        "17.1",
        "Which term best fits this description? Variation of geometric blade angle with radius.",
        "Blade twist",
        "Geometric pitch",
        "Thrust",
        "Blade twist — variation of geometric blade angle with radius. Local blade setting varies from root to tip to account for changing tangential speed."
      ],
      [
        "17.1",
        "Which term best fits this description? Angular velocity multiplied by radius.",
        "Tangential speed",
        "Propeller slip distance",
        "Blade twist",
        "Tangential speed — angular velocity multiplied by radius. A point twice as far out travels twice as far in one turn."
      ],
      [
        "17.1",
        "Which term best fits this description? Axial component of propeller aerodynamic force.",
        "Thrust",
        "Propeller slip distance",
        "Hub",
        "Thrust — axial component of propeller aerodynamic force. Air accelerated rearward produces a forward reaction."
      ],
      [
        "17.1",
        "Which term best fits this description? Turning moment about the propeller axis.",
        "Torque",
        "Tangential speed",
        "Blade root",
        "Torque — turning moment about the propeller axis. The engine supplies a moment to overcome rotational resistance."
      ],
      [
        "17.2",
        "Which term best fits this description? Central assembly retaining the blades.",
        "Hub",
        "Blade root",
        "Tangential speed",
        "Hub — central assembly retaining the blades. Blade attachment loads enter the shaft through a central member."
      ],
      [
        "17.2",
        "Which term best fits this description? Innermost blade region carrying outboard loads.",
        "Blade root",
        "Fixed-pitch propeller",
        "Spinner",
        "Blade root — innermost blade region carrying outboard loads. The section nearest the hub supports the mass farther out."
      ],
      [
        "17.2",
        "Which term best fits this description? Outermost blade extremity.",
        "Blade tip",
        "Blade root",
        "Torque",
        "Blade tip — outermost blade extremity. The greatest local rotational speed occurs at this radius."
      ],
      [
        "17.2",
        "Which term best fits this description? Streamlined fairing over the hub.",
        "Spinner",
        "Blade tip",
        "Fixed-pitch propeller",
        "Spinner — streamlined fairing over the hub. A smooth nose fairing shapes flow around the propeller centre."
      ],
      [
        "17.3",
        "Which term best fits this description? Propeller with no in-flight blade angle adjustment.",
        "Fixed-pitch propeller",
        "Feathered position",
        "Governor",
        "Fixed-pitch propeller — propeller with no in-flight blade angle adjustment. Blade geometry stays fixed while rpm varies with operating conditions."
      ],
      [
        "17.3",
        "Which term best fits this description? Propeller that varies blade pitch to govern rpm.",
        "Constant-speed propeller",
        "Fixed-pitch propeller",
        "Feathered position",
        "Constant-speed propeller — propeller that varies blade pitch to govern rpm. Blade loading changes to maintain selected speed within governing range."
      ],
      [
        "17.3",
        "Which term best fits this description? Speed-sensing control unit.",
        "Governor",
        "Feathered position",
        "Reverse pitch",
        "Governor — speed-sensing control unit. Measured rpm is compared with a selected value to command pitch changes."
      ],
      [
        "17.3",
        "Which term best fits this description? High blade angle intended to minimise drag on an inoperative propeller.",
        "Feathered position",
        "Constant-speed propeller",
        "Governor",
        "Feathered position — high blade angle intended to minimise drag on an inoperative propeller. Blade chords approach alignment with the oncoming axial airflow."
      ],
      [
        "17.3",
        "Which term best fits this description? Setting intended to produce reverse thrust.",
        "Reverse pitch",
        "Fixed-pitch propeller",
        "Governor",
        "Reverse pitch — setting intended to produce reverse thrust. Blade angle changes so the axial force opposes forward motion."
      ],
      [
        "17.4",
        "Which term best fits this description? Matching rotational speeds of multiple propellers.",
        "Synchronisation",
        "Governor",
        "De-icing",
        "Synchronisation — matching rotational speeds of multiple propellers. Two propellers turn at equal rpm without controlling their angular offset."
      ],
      [
        "17.4",
        "Which term best fits this description? Control of relative blade phase between propellers.",
        "Synchrophasing",
        "De-icing",
        "Feathered position",
        "Synchrophasing — control of relative blade phase between propellers. Equal-speed rotors also maintain a selected angular offset."
      ],
      [
        "17.5",
        "Which term best fits this description? Prevention of ice formation on a blade.",
        "Anti-icing",
        "De-icing",
        "Blade tracking",
        "Anti-icing — prevention of ice formation on a blade. Protection aims to stop ice accumulating in the first place."
      ],
      [
        "17.5",
        "Which term best fits this description? Removal of existing ice from a blade.",
        "De-icing",
        "Anti-icing",
        "Static balance",
        "De-icing — removal of existing ice from a blade. A system sheds accumulated ice from a surface."
      ],
      [
        "17.6",
        "Which term best fits this description? Comparison of corresponding blade tip paths.",
        "Blade tracking",
        "Synchronisation",
        "Anti-icing",
        "Blade tracking — comparison of corresponding blade tip paths. Successive tips are compared with a common reference plane."
      ],
      [
        "17.6",
        "Which term best fits this description? Mass distribution placing the centre of gravity on the axis.",
        "Static balance",
        "Blade tracking",
        "Anti-icing",
        "Static balance — mass distribution placing the centre of gravity on the axis. A freely supported ideal rotor has no preferred heavy-side-down orientation."
      ]
    ],
    [
      [
        "17.1",
        "A straight reference connects both edges of a blade section. Which concept does this illustrate?",
        "Blade chord",
        "Tangential speed",
        "Blade twist",
        "Blade chord — line joining a section’s leading and trailing edges. A straight reference connects both edges of a blade section."
      ],
      [
        "17.1",
        "A geometric pitch setting is referenced to the propeller disc. Which concept does this illustrate?",
        "Blade angle",
        "Angle of attack",
        "Effective pitch",
        "Blade angle — angle of the chord to the plane of rotation. A geometric pitch setting is referenced to the propeller disc."
      ],
      [
        "17.1",
        "A change in inflow changes the aerodynamic angle at fixed blade setting. Which concept does this illustrate?",
        "Angle of attack",
        "Propeller slip distance",
        "Tangential speed",
        "Angle of attack — angle between chord and local relative airflow. A change in inflow changes the aerodynamic angle at fixed blade setting."
      ],
      [
        "17.1",
        "An ideal screw model predicts forward travel per revolution. Which concept does this illustrate?",
        "Geometric pitch",
        "Blade angle",
        "Propeller slip distance",
        "Geometric pitch — theoretical axial advance in one turn without slip. An ideal screw model predicts forward travel per revolution."
      ],
      [
        "17.1",
        "Forward speed is divided by revolutions per second in consistent units. Which concept does this illustrate?",
        "Effective pitch",
        "Blade angle",
        "Torque",
        "Effective pitch — actual forward advance per revolution. Forward speed is divided by revolutions per second in consistent units."
      ],
      [
        "17.1",
        "Ideal and actual forward travel differ by a length. Which concept does this illustrate?",
        "Propeller slip distance",
        "Angle of attack",
        "Torque",
        "Propeller slip distance — geometric minus effective advance per turn. Ideal and actual forward travel differ by a length."
      ],
      [
        "17.1",
        "Local blade setting varies from root to tip to account for changing tangential speed. Which concept does this illustrate?",
        "Blade twist",
        "Torque",
        "Tangential speed",
        "Blade twist — variation of geometric blade angle with radius. Local blade setting varies from root to tip to account for changing tangential speed."
      ],
      [
        "17.1",
        "A point twice as far out travels twice as far in one turn. Which concept does this illustrate?",
        "Tangential speed",
        "Blade twist",
        "Torque",
        "Tangential speed — angular velocity multiplied by radius. A point twice as far out travels twice as far in one turn."
      ],
      [
        "17.1",
        "Air accelerated rearward produces a forward reaction. Which concept does this illustrate?",
        "Thrust",
        "Blade root",
        "Blade tip",
        "Thrust — axial component of propeller aerodynamic force. Air accelerated rearward produces a forward reaction."
      ],
      [
        "17.1",
        "The engine supplies a moment to overcome rotational resistance. Which concept does this illustrate?",
        "Torque",
        "Blade twist",
        "Hub",
        "Torque — turning moment about the propeller axis. The engine supplies a moment to overcome rotational resistance."
      ],
      [
        "17.2",
        "Blade attachment loads enter the shaft through a central member. Which concept does this illustrate?",
        "Hub",
        "Torque",
        "Propeller slip distance",
        "Hub — central assembly retaining the blades. Blade attachment loads enter the shaft through a central member."
      ],
      [
        "17.2",
        "The section nearest the hub supports the mass farther out. Which concept does this illustrate?",
        "Blade root",
        "Constant-speed propeller",
        "Tangential speed",
        "Blade root — innermost blade region carrying outboard loads. The section nearest the hub supports the mass farther out."
      ],
      [
        "17.2",
        "The greatest local rotational speed occurs at this radius. Which concept does this illustrate?",
        "Blade tip",
        "Governor",
        "Constant-speed propeller",
        "Blade tip — outermost blade extremity. The greatest local rotational speed occurs at this radius."
      ],
      [
        "17.2",
        "A smooth nose fairing shapes flow around the propeller centre. Which concept does this illustrate?",
        "Spinner",
        "Fixed-pitch propeller",
        "Blade tip",
        "Spinner — streamlined fairing over the hub. A smooth nose fairing shapes flow around the propeller centre."
      ],
      [
        "17.3",
        "Blade geometry stays fixed while rpm varies with operating conditions. Which concept does this illustrate?",
        "Fixed-pitch propeller",
        "Constant-speed propeller",
        "Feathered position",
        "Fixed-pitch propeller — propeller with no in-flight blade angle adjustment. Blade geometry stays fixed while rpm varies with operating conditions."
      ],
      [
        "17.3",
        "Blade loading changes to maintain selected speed within governing range. Which concept does this illustrate?",
        "Constant-speed propeller",
        "Blade tip",
        "Synchrophasing",
        "Constant-speed propeller — propeller that varies blade pitch to govern rpm. Blade loading changes to maintain selected speed within governing range."
      ],
      [
        "17.3",
        "Measured rpm is compared with a selected value to command pitch changes. Which concept does this illustrate?",
        "Governor",
        "Reverse pitch",
        "Blade tip",
        "Governor — speed-sensing control unit. Measured rpm is compared with a selected value to command pitch changes."
      ],
      [
        "17.3",
        "Blade chords approach alignment with the oncoming axial airflow. Which concept does this illustrate?",
        "Feathered position",
        "Anti-icing",
        "Synchrophasing",
        "Feathered position — high blade angle intended to minimise drag on an inoperative propeller. Blade chords approach alignment with the oncoming axial airflow."
      ],
      [
        "17.3",
        "Blade angle changes so the axial force opposes forward motion. Which concept does this illustrate?",
        "Reverse pitch",
        "Constant-speed propeller",
        "De-icing",
        "Reverse pitch — setting intended to produce reverse thrust. Blade angle changes so the axial force opposes forward motion."
      ],
      [
        "17.4",
        "Two propellers turn at equal rpm without controlling their angular offset. Which concept does this illustrate?",
        "Synchronisation",
        "Feathered position",
        "Reverse pitch",
        "Synchronisation — matching rotational speeds of multiple propellers. Two propellers turn at equal rpm without controlling their angular offset."
      ],
      [
        "17.4",
        "Equal-speed rotors also maintain a selected angular offset. Which concept does this illustrate?",
        "Synchrophasing",
        "Feathered position",
        "Synchronisation",
        "Synchrophasing — control of relative blade phase between propellers. Equal-speed rotors also maintain a selected angular offset."
      ],
      [
        "17.5",
        "Protection aims to stop ice accumulating in the first place. Which concept does this illustrate?",
        "Anti-icing",
        "Feathered position",
        "Static balance",
        "Anti-icing — prevention of ice formation on a blade. Protection aims to stop ice accumulating in the first place."
      ],
      [
        "17.5",
        "A system sheds accumulated ice from a surface. Which concept does this illustrate?",
        "De-icing",
        "Static balance",
        "Synchrophasing",
        "De-icing — removal of existing ice from a blade. A system sheds accumulated ice from a surface."
      ],
      [
        "17.6",
        "Successive tips are compared with a common reference plane. Which concept does this illustrate?",
        "Blade tracking",
        "Static balance",
        "Feathered position",
        "Blade tracking — comparison of corresponding blade tip paths. Successive tips are compared with a common reference plane."
      ],
      [
        "17.6",
        "A freely supported ideal rotor has no preferred heavy-side-down orientation. Which concept does this illustrate?",
        "Static balance",
        "Anti-icing",
        "De-icing",
        "Static balance — mass distribution placing the centre of gravity on the axis. A freely supported ideal rotor has no preferred heavy-side-down orientation."
      ]
    ],
    [
      [
        "17.1",
        "A propeller turns at 1,200 rpm and advances at 50 m/s. Find effective pitch.",
        "2.5 m/rev",
        "2 m/rev",
        "3 m/rev",
        "50 ÷ (1,200/60) → 2.5 m/rev."
      ],
      [
        "17.1",
        "Which observation best illustrates Blade angle?",
        "A geometric pitch setting is referenced to the propeller disc.",
        "Ideal and actual forward travel differ by a length.",
        "A system sheds accumulated ice from a surface.",
        "Blade angle — angle of the chord to the plane of rotation. A geometric pitch setting is referenced to the propeller disc."
      ],
      [
        "17.1",
        "Which observation best illustrates the angle of attack at a propeller section?",
        "A change in inflow changes the aerodynamic angle at fixed blade setting.",
        "Local blade setting varies from root to tip to account for changing tangential speed.",
        "The section nearest the hub supports the mass farther out.",
        "Angle of attack — angle between chord and local relative airflow. A change in inflow changes the aerodynamic angle at fixed blade setting."
      ],
      [
        "17.1",
        "Which observation best illustrates Geometric pitch?",
        "An ideal screw model predicts forward travel per revolution.",
        "A system sheds accumulated ice from a surface.",
        "A geometric pitch setting is referenced to the propeller disc.",
        "Geometric pitch — theoretical axial advance in one turn without slip. An ideal screw model predicts forward travel per revolution."
      ],
      [
        "17.1",
        "Which observation best illustrates Effective pitch?",
        "Forward speed is divided by revolutions per second in consistent units.",
        "Blade geometry stays fixed while rpm varies with operating conditions.",
        "Blade loading changes to maintain selected speed within governing range.",
        "Effective pitch — actual forward advance per revolution. Forward speed is divided by revolutions per second in consistent units."
      ],
      [
        "17.1",
        "Which observation best illustrates Propeller slip distance?",
        "Ideal and actual forward travel differ by a length.",
        "An ideal screw model predicts forward travel per revolution.",
        "A point twice as far out travels twice as far in one turn.",
        "Propeller slip distance — geometric minus effective advance per turn. Ideal and actual forward travel differ by a length."
      ],
      [
        "17.1",
        "Which observation best illustrates Blade twist?",
        "Local blade setting varies from root to tip to account for changing tangential speed.",
        "Blade angle changes so the axial force opposes forward motion.",
        "The engine supplies a moment to overcome rotational resistance.",
        "Blade twist — variation of geometric blade angle with radius. Local blade setting varies from root to tip to account for changing tangential speed."
      ],
      [
        "17.1",
        "Which observation best illustrates Tangential speed?",
        "A point twice as far out travels twice as far in one turn.",
        "Blade angle changes so the axial force opposes forward motion.",
        "A system sheds accumulated ice from a surface.",
        "Tangential speed — angular velocity multiplied by radius. A point twice as far out travels twice as far in one turn."
      ],
      [
        "17.1",
        "Which observation best illustrates Thrust?",
        "Air accelerated rearward produces a forward reaction.",
        "The greatest local rotational speed occurs at this radius.",
        "Ideal and actual forward travel differ by a length.",
        "Thrust — axial component of propeller aerodynamic force. Air accelerated rearward produces a forward reaction."
      ],
      [
        "17.1",
        "Which observation best illustrates Torque?",
        "The engine supplies a moment to overcome rotational resistance.",
        "Blade loading changes to maintain selected speed within governing range.",
        "Protection aims to stop ice accumulating in the first place.",
        "Torque — turning moment about the propeller axis. The engine supplies a moment to overcome rotational resistance."
      ],
      [
        "17.2",
        "Which observation best illustrates Hub?",
        "Blade attachment loads enter the shaft through a central member.",
        "A system sheds accumulated ice from a surface.",
        "Blade loading changes to maintain selected speed within governing range.",
        "Hub — central assembly retaining the blades. Blade attachment loads enter the shaft through a central member."
      ],
      [
        "17.2",
        "Which observation best illustrates Blade root?",
        "The section nearest the hub supports the mass farther out.",
        "A straight reference connects both edges of a blade section.",
        "A point twice as far out travels twice as far in one turn.",
        "Blade root — innermost blade region carrying outboard loads. The section nearest the hub supports the mass farther out."
      ],
      [
        "17.2",
        "Which observation best illustrates Blade tip?",
        "The greatest local rotational speed occurs at this radius.",
        "Local blade setting varies from root to tip to account for changing tangential speed.",
        "Equal-speed rotors also maintain a selected angular offset.",
        "Blade tip — outermost blade extremity. The greatest local rotational speed occurs at this radius."
      ],
      [
        "17.2",
        "Which observation best illustrates Spinner?",
        "A smooth nose fairing shapes flow around the propeller centre.",
        "Ideal and actual forward travel differ by a length.",
        "Measured rpm is compared with a selected value to command pitch changes.",
        "Spinner — streamlined fairing over the hub. A smooth nose fairing shapes flow around the propeller centre."
      ],
      [
        "17.3",
        "Which observation best illustrates Fixed-pitch propeller?",
        "Blade geometry stays fixed while rpm varies with operating conditions.",
        "Protection aims to stop ice accumulating in the first place.",
        "An ideal screw model predicts forward travel per revolution.",
        "Fixed-pitch propeller — propeller with no in-flight blade angle adjustment. Blade geometry stays fixed while rpm varies with operating conditions."
      ],
      [
        "17.3",
        "Which observation best illustrates Constant-speed propeller?",
        "Blade loading changes to maintain selected speed within governing range.",
        "Successive tips are compared with a common reference plane.",
        "Protection aims to stop ice accumulating in the first place.",
        "Constant-speed propeller — propeller that varies blade pitch to govern rpm. Blade loading changes to maintain selected speed within governing range."
      ],
      [
        "17.3",
        "Which observation best illustrates Governor?",
        "Measured rpm is compared with a selected value to command pitch changes.",
        "The greatest local rotational speed occurs at this radius.",
        "Protection aims to stop ice accumulating in the first place.",
        "Governor — speed-sensing control unit. Measured rpm is compared with a selected value to command pitch changes."
      ],
      [
        "17.3",
        "Which observation best illustrates Feathered position?",
        "Blade chords approach alignment with the oncoming axial airflow.",
        "Protection aims to stop ice accumulating in the first place.",
        "A change in inflow changes the aerodynamic angle at fixed blade setting.",
        "Feathered position — high blade angle intended to minimise drag on an inoperative propeller. Blade chords approach alignment with the oncoming axial airflow."
      ],
      [
        "17.3",
        "Which observation best illustrates Reverse pitch?",
        "Blade angle changes so the axial force opposes forward motion.",
        "Local blade setting varies from root to tip to account for changing tangential speed.",
        "A geometric pitch setting is referenced to the propeller disc.",
        "Reverse pitch — setting intended to produce reverse thrust. Blade angle changes so the axial force opposes forward motion."
      ],
      [
        "17.4",
        "Two propellers differ by 12 rpm. How many seconds does one take to gain one full relative revolution?",
        "5 s",
        "6 s",
        "4 s",
        "60 seconds ÷ 12 relative turns → 5 s."
      ],
      [
        "17.4",
        "Which observation best illustrates Synchrophasing?",
        "Equal-speed rotors also maintain a selected angular offset.",
        "Local blade setting varies from root to tip to account for changing tangential speed.",
        "The section nearest the hub supports the mass farther out.",
        "Synchrophasing — control of relative blade phase between propellers. Equal-speed rotors also maintain a selected angular offset."
      ],
      [
        "17.5",
        "Which observation best illustrates propeller anti-icing?",
        "Protection aims to stop ice accumulating in the first place.",
        "The engine supplies a moment to overcome rotational resistance.",
        "A freely supported ideal rotor has no preferred heavy-side-down orientation.",
        "Anti-icing — prevention of ice formation on a blade. Protection aims to stop ice accumulating in the first place."
      ],
      [
        "17.5",
        "Which observation best illustrates De-icing?",
        "A system sheds accumulated ice from a surface.",
        "Forward speed is divided by revolutions per second in consistent units.",
        "A straight reference connects both edges of a blade section.",
        "De-icing — removal of existing ice from a blade. A system sheds accumulated ice from a surface."
      ],
      [
        "17.6",
        "Which observation best illustrates tracking a propeller blade?",
        "Successive tips are compared with a common reference plane.",
        "Protection aims to stop ice accumulating in the first place.",
        "A freely supported ideal rotor has no preferred heavy-side-down orientation.",
        "Blade tracking — comparison of corresponding blade tip paths. Successive tips are compared with a common reference plane."
      ],
      [
        "17.6",
        "Which observation best illustrates Static balance?",
        "A freely supported ideal rotor has no preferred heavy-side-down orientation.",
        "Blade chords approach alignment with the oncoming axial airflow.",
        "An ideal screw model predicts forward travel per revolution.",
        "Static balance — mass distribution placing the centre of gravity on the axis. A freely supported ideal rotor has no preferred heavy-side-down orientation."
      ]
    ],
    [
      [
        "17.1",
        "The geometric pitch is 3 m and actual advance is 2.4 m per turn. Find slip as a percentage of geometric pitch.",
        "20 %",
        "16 %",
        "24 %",
        "(3 − 2.4) ÷ 3 × 100 → 20 %."
      ],
      [
        "17.1",
        "Match these observations in order. (1) A geometric pitch setting is referenced to the propeller disc. (2) Ideal and actual forward travel differ by a length.",
        "Blade angle → Propeller slip distance",
        "Propeller slip distance → Blade angle",
        "Blade chord → Propeller slip distance",
        "Blade angle — angle of the chord to the plane of rotation. A geometric pitch setting is referenced to the propeller disc. Propeller slip distance — geometric minus effective advance per turn."
      ],
      [
        "17.1",
        "Check the entries for Propeller slip distance, Angle of attack, Tangential speed. Which pairing needs correction?",
        "Angle of attack — actual forward advance per revolution",
        "Propeller slip distance — geometric minus effective advance per turn",
        "Tangential speed — angular velocity multiplied by radius",
        "The mismatched description belongs to Effective pitch. Angle of attack — angle between chord and local relative airflow. A change in inflow changes the aerodynamic angle at fixed blade setting."
      ],
      [
        "17.1",
        "Match these observations in order. (1) An ideal screw model predicts forward travel per revolution. (2) A straight reference connects both edges of a blade section.",
        "Geometric pitch → Blade chord",
        "Blade chord → Geometric pitch",
        "Angle of attack → Blade chord",
        "Geometric pitch — theoretical axial advance in one turn without slip. An ideal screw model predicts forward travel per revolution. Blade chord — line joining a section’s leading and trailing edges."
      ],
      [
        "17.1",
        "Check the entries for Effective pitch, Tangential speed, Thrust. Which pairing needs correction?",
        "Effective pitch — angle of the chord to the plane of rotation",
        "Tangential speed — angular velocity multiplied by radius",
        "Thrust — axial component of propeller aerodynamic force",
        "The mismatched description belongs to Blade angle. Effective pitch — actual forward advance per revolution. Forward speed is divided by revolutions per second in consistent units."
      ],
      [
        "17.1",
        "Match these observations in order. (1) Ideal and actual forward travel differ by a length. (2) A point twice as far out travels twice as far in one turn.",
        "Propeller slip distance → Tangential speed",
        "Tangential speed → Propeller slip distance",
        "Blade twist → Tangential speed",
        "Propeller slip distance — geometric minus effective advance per turn. Ideal and actual forward travel differ by a length. Tangential speed — angular velocity multiplied by radius."
      ],
      [
        "17.1",
        "Check the entries for Thrust, Propeller slip distance, Blade twist. Which pairing needs correction?",
        "Blade twist — angle between chord and local relative airflow",
        "Thrust — axial component of propeller aerodynamic force",
        "Propeller slip distance — geometric minus effective advance per turn",
        "The mismatched description belongs to Angle of attack. Blade twist — variation of geometric blade angle with radius. Local blade setting varies from root to tip to account for changing tangential speed."
      ],
      [
        "17.1",
        "Match these observations in order. (1) A point twice as far out travels twice as far in one turn. (2) Blade attachment loads enter the shaft through a central member.",
        "Tangential speed → Hub",
        "Hub → Tangential speed",
        "Torque → Hub",
        "Tangential speed — angular velocity multiplied by radius. A point twice as far out travels twice as far in one turn. Hub — central assembly retaining the blades."
      ],
      [
        "17.1",
        "Check the entries for Thrust, Torque, Blade root. Which pairing needs correction?",
        "Thrust — matching rotational speeds of multiple propellers",
        "Blade root — innermost blade region carrying outboard loads",
        "Torque — turning moment about the propeller axis",
        "The mismatched description belongs to Synchronisation. Thrust — axial component of propeller aerodynamic force. Air accelerated rearward produces a forward reaction."
      ],
      [
        "17.1",
        "Match these observations in order. (1) The engine supplies a moment to overcome rotational resistance. (2) The greatest local rotational speed occurs at this radius.",
        "Torque → Blade tip",
        "Blade tip → Torque",
        "Thrust → Blade tip",
        "Torque — turning moment about the propeller axis. The engine supplies a moment to overcome rotational resistance. Blade tip — outermost blade extremity."
      ],
      [
        "17.2",
        "Check the entries for Hub, Blade root, Propeller slip distance. Which pairing needs correction?",
        "Hub — axial component of propeller aerodynamic force",
        "Blade root — innermost blade region carrying outboard loads",
        "Propeller slip distance — geometric minus effective advance per turn",
        "The mismatched description belongs to Thrust. Hub — central assembly retaining the blades. Blade attachment loads enter the shaft through a central member."
      ],
      [
        "17.2",
        "Match these observations in order. (1) The section nearest the hub supports the mass farther out. (2) A smooth nose fairing shapes flow around the propeller centre.",
        "Blade root → Spinner",
        "Spinner → Blade root",
        "Fixed-pitch propeller → Spinner",
        "Blade root — innermost blade region carrying outboard loads. The section nearest the hub supports the mass farther out. Spinner — streamlined fairing over the hub."
      ],
      [
        "17.2",
        "Check the entries for Feathered position, Spinner, Blade tip. Which pairing needs correction?",
        "Blade tip — matching rotational speeds of multiple propellers",
        "Spinner — streamlined fairing over the hub",
        "Feathered position — high blade angle intended to minimise drag on an inoperative propeller",
        "The mismatched description belongs to Synchronisation. Blade tip — outermost blade extremity. The greatest local rotational speed occurs at this radius."
      ],
      [
        "17.2",
        "Match these observations in order. (1) A smooth nose fairing shapes flow around the propeller centre. (2) Blade loading changes to maintain selected speed within governing range.",
        "Spinner → Constant-speed propeller",
        "Constant-speed propeller → Spinner",
        "Thrust → Constant-speed propeller",
        "Spinner — streamlined fairing over the hub. A smooth nose fairing shapes flow around the propeller centre. Constant-speed propeller — propeller that varies blade pitch to govern rpm."
      ],
      [
        "17.3",
        "Check the entries for Blade root, Governor, Fixed-pitch propeller. Which pairing needs correction?",
        "Fixed-pitch propeller — central assembly retaining the blades",
        "Blade root — innermost blade region carrying outboard loads",
        "Governor — speed-sensing control unit",
        "The mismatched description belongs to Hub. Fixed-pitch propeller — propeller with no in-flight blade angle adjustment. Blade geometry stays fixed while rpm varies with operating conditions."
      ],
      [
        "17.3",
        "Match these observations in order. (1) Blade loading changes to maintain selected speed within governing range. (2) Blade geometry stays fixed while rpm varies with operating conditions.",
        "Constant-speed propeller → Fixed-pitch propeller",
        "Fixed-pitch propeller → Constant-speed propeller",
        "Spinner → Fixed-pitch propeller",
        "Constant-speed propeller — propeller that varies blade pitch to govern rpm. Blade loading changes to maintain selected speed within governing range. Fixed-pitch propeller — propeller with no in-flight blade angle adjustment."
      ],
      [
        "17.3",
        "Check the entries for Governor, Fixed-pitch propeller, Blade root. Which pairing needs correction?",
        "Governor — removal of existing ice from a blade",
        "Fixed-pitch propeller — propeller with no in-flight blade angle adjustment",
        "Blade root — innermost blade region carrying outboard loads",
        "The mismatched description belongs to De-icing. Governor — speed-sensing control unit. Measured rpm is compared with a selected value to command pitch changes."
      ],
      [
        "17.3",
        "Match these observations in order. (1) Blade chords approach alignment with the oncoming axial airflow. (2) Equal-speed rotors also maintain a selected angular offset.",
        "Feathered position → Synchrophasing",
        "Synchrophasing → Feathered position",
        "Blade tip → Synchrophasing",
        "Feathered position — high blade angle intended to minimise drag on an inoperative propeller. Blade chords approach alignment with the oncoming axial airflow. Synchrophasing — control of relative blade phase between propellers."
      ],
      [
        "17.3",
        "Check the entries for Reverse pitch, Synchronisation, Constant-speed propeller. Which pairing needs correction?",
        "Reverse pitch — outermost blade extremity",
        "Constant-speed propeller — propeller that varies blade pitch to govern rpm",
        "Synchronisation — matching rotational speeds of multiple propellers",
        "The mismatched description belongs to Blade tip. Reverse pitch — setting intended to produce reverse thrust. Blade angle changes so the axial force opposes forward motion."
      ],
      [
        "17.4",
        "Match these observations in order. (1) Two propellers turn at equal rpm without controlling their angular offset. (2) Equal-speed rotors also maintain a selected angular offset.",
        "Synchronisation → Synchrophasing",
        "Synchrophasing → Synchronisation",
        "Governor → Synchrophasing",
        "Synchronisation — matching rotational speeds of multiple propellers. Two propellers turn at equal rpm without controlling their angular offset. Synchrophasing — control of relative blade phase between propellers."
      ],
      [
        "17.4",
        "Check the entries for Synchrophasing, Reverse pitch, Blade tracking. Which pairing needs correction?",
        "Synchrophasing — mass distribution placing the centre of gravity on the axis",
        "Blade tracking — comparison of corresponding blade tip paths",
        "Reverse pitch — setting intended to produce reverse thrust",
        "The mismatched description belongs to Static balance. Synchrophasing — control of relative blade phase between propellers. Equal-speed rotors also maintain a selected angular offset."
      ],
      [
        "17.5",
        "Match these observations in order. (1) Protection aims to stop ice accumulating in the first place. (2) Blade angle changes so the axial force opposes forward motion.",
        "Anti-icing → Reverse pitch",
        "Reverse pitch → Anti-icing",
        "Blade tracking → Reverse pitch",
        "Anti-icing — prevention of ice formation on a blade. Protection aims to stop ice accumulating in the first place. Reverse pitch — setting intended to produce reverse thrust."
      ],
      [
        "17.5",
        "Check the entries for De-icing, Feathered position, Synchrophasing. Which pairing needs correction?",
        "De-icing — line joining a section’s leading and trailing edges",
        "Feathered position — high blade angle intended to minimise drag on an inoperative propeller",
        "Synchrophasing — control of relative blade phase between propellers",
        "The mismatched description belongs to Blade chord. De-icing — removal of existing ice from a blade. A system sheds accumulated ice from a surface."
      ],
      [
        "17.6",
        "Match these observations in order. (1) Successive tips are compared with a common reference plane. (2) Blade chords approach alignment with the oncoming axial airflow.",
        "Blade tracking → Feathered position",
        "Feathered position → Blade tracking",
        "Governor → Feathered position",
        "Blade tracking — comparison of corresponding blade tip paths. Successive tips are compared with a common reference plane. Feathered position — high blade angle intended to minimise drag on an inoperative propeller."
      ],
      [
        "17.6",
        "Check the entries for Constant-speed propeller, Feathered position, Static balance. Which pairing needs correction?",
        "Static balance — angular velocity multiplied by radius",
        "Feathered position — high blade angle intended to minimise drag on an inoperative propeller",
        "Constant-speed propeller — propeller that varies blade pitch to govern rpm",
        "The mismatched description belongs to Tangential speed. Static balance — mass distribution placing the centre of gravity on the axis. A freely supported ideal rotor has no preferred heavy-side-down orientation."
      ]
    ],
    [
      [
        "17.1",
        "At 600 rpm and radius 1.5 m, find tangential speed using π = 3.14.",
        "94.2 m/s",
        "75.36 m/s",
        "113.04 m/s",
        "2 × 3.14 × 1.5 × 600/60 → 94.2 m/s."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. A geometric pitch setting is referenced to the propeller disc. II. axial component of propeller aerodynamic force. III. Blade attachment loads enter the shaft through a central member.",
        "Blade angle → Thrust → Hub",
        "Hub → Blade angle → Thrust",
        "Thrust → Hub → Blade angle",
        "1. Blade angle — angle of the chord to the plane of rotation. 2. Thrust — axial component of propeller aerodynamic force. 3. Hub — central assembly retaining the blades."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. A change in inflow changes the aerodynamic angle at fixed blade setting. II. line joining a section’s leading and trailing edges. III. A point twice as far out travels twice as far in one turn.",
        "Angle of attack → Blade chord → Tangential speed",
        "Blade chord → Angle of attack → Tangential speed",
        "Tangential speed → Angle of attack → Blade chord",
        "1. Angle of attack — angle between chord and local relative airflow. 2. Blade chord — line joining a section’s leading and trailing edges. 3. Tangential speed — angular velocity multiplied by radius."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. An ideal screw model predicts forward travel per revolution. II. turning moment about the propeller axis. III. A straight reference connects both edges of a blade section.",
        "Geometric pitch → Torque → Blade chord",
        "Blade chord → Torque → Geometric pitch",
        "Torque → Blade chord → Geometric pitch",
        "1. Geometric pitch — theoretical axial advance in one turn without slip. 2. Torque — turning moment about the propeller axis. 3. Blade chord — line joining a section’s leading and trailing edges."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. Forward speed is divided by revolutions per second in consistent units. II. angle between chord and local relative airflow. III. Ideal and actual forward travel differ by a length.",
        "Effective pitch → Angle of attack → Propeller slip distance",
        "Propeller slip distance → Effective pitch → Angle of attack",
        "Propeller slip distance → Angle of attack → Effective pitch",
        "1. Effective pitch — actual forward advance per revolution. 2. Angle of attack — angle between chord and local relative airflow. 3. Propeller slip distance — geometric minus effective advance per turn."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. Ideal and actual forward travel differ by a length. II. angle between chord and local relative airflow. III. Local blade setting varies from root to tip to account for changing tangential speed.",
        "Propeller slip distance → Angle of attack → Blade twist",
        "Propeller slip distance → Blade twist → Angle of attack",
        "Angle of attack → Blade twist → Propeller slip distance",
        "1. Propeller slip distance — geometric minus effective advance per turn. 2. Angle of attack — angle between chord and local relative airflow. 3. Blade twist — variation of geometric blade angle with radius."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. Local blade setting varies from root to tip to account for changing tangential speed. II. angle of the chord to the plane of rotation. III. Forward speed is divided by revolutions per second in consistent units.",
        "Blade twist → Blade angle → Effective pitch",
        "Effective pitch → Blade twist → Blade angle",
        "Effective pitch → Blade angle → Blade twist",
        "1. Blade twist — variation of geometric blade angle with radius. 2. Blade angle — angle of the chord to the plane of rotation. 3. Effective pitch — actual forward advance per revolution."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. A point twice as far out travels twice as far in one turn. II. axial component of propeller aerodynamic force. III. A smooth nose fairing shapes flow around the propeller centre.",
        "Tangential speed → Thrust → Spinner",
        "Spinner → Thrust → Tangential speed",
        "Thrust → Spinner → Tangential speed",
        "1. Tangential speed — angular velocity multiplied by radius. 2. Thrust — axial component of propeller aerodynamic force. 3. Spinner — streamlined fairing over the hub."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. Air accelerated rearward produces a forward reaction. II. geometric minus effective advance per turn. III. A smooth nose fairing shapes flow around the propeller centre.",
        "Thrust → Propeller slip distance → Spinner",
        "Propeller slip distance → Thrust → Spinner",
        "Thrust → Spinner → Propeller slip distance",
        "1. Thrust — axial component of propeller aerodynamic force. 2. Propeller slip distance — geometric minus effective advance per turn. 3. Spinner — streamlined fairing over the hub."
      ],
      [
        "17.1",
        "Which sequence identifies all three clues in order? I. The engine supplies a moment to overcome rotational resistance. II. angular velocity multiplied by radius. III. Blade loading changes to maintain selected speed within governing range.",
        "Torque → Tangential speed → Constant-speed propeller",
        "Constant-speed propeller → Torque → Tangential speed",
        "Constant-speed propeller → Tangential speed → Torque",
        "1. Torque — turning moment about the propeller axis. 2. Tangential speed — angular velocity multiplied by radius. 3. Constant-speed propeller — propeller that varies blade pitch to govern rpm."
      ],
      [
        "17.2",
        "Which sequence identifies all three clues in order? I. Blade attachment loads enter the shaft through a central member. II. geometric minus effective advance per turn. III. Measured rpm is compared with a selected value to command pitch changes.",
        "Hub → Propeller slip distance → Governor",
        "Propeller slip distance → Governor → Hub",
        "Governor → Hub → Propeller slip distance",
        "1. Hub — central assembly retaining the blades. 2. Propeller slip distance — geometric minus effective advance per turn. 3. Governor — speed-sensing control unit."
      ],
      [
        "17.2",
        "Which sequence identifies all three clues in order? I. The section nearest the hub supports the mass farther out. II. actual forward advance per revolution. III. Blade angle changes so the axial force opposes forward motion.",
        "Blade root → Effective pitch → Reverse pitch",
        "Effective pitch → Reverse pitch → Blade root",
        "Effective pitch → Blade root → Reverse pitch",
        "1. Blade root — innermost blade region carrying outboard loads. 2. Effective pitch — actual forward advance per revolution. 3. Reverse pitch — setting intended to produce reverse thrust."
      ],
      [
        "17.2",
        "Which sequence identifies all three clues in order? I. The greatest local rotational speed occurs at this radius. II. high blade angle intended to minimise drag on an inoperative propeller. III. The section nearest the hub supports the mass farther out.",
        "Blade tip → Feathered position → Blade root",
        "Blade root → Blade tip → Feathered position",
        "Blade tip → Blade root → Feathered position",
        "1. Blade tip — outermost blade extremity. 2. Feathered position — high blade angle intended to minimise drag on an inoperative propeller. 3. Blade root — innermost blade region carrying outboard loads."
      ],
      [
        "17.2",
        "Which sequence identifies all three clues in order? I. A smooth nose fairing shapes flow around the propeller centre. II. outermost blade extremity. III. Blade loading changes to maintain selected speed within governing range.",
        "Spinner → Blade tip → Constant-speed propeller",
        "Blade tip → Constant-speed propeller → Spinner",
        "Blade tip → Spinner → Constant-speed propeller",
        "1. Spinner — streamlined fairing over the hub. 2. Blade tip — outermost blade extremity. 3. Constant-speed propeller — propeller that varies blade pitch to govern rpm."
      ],
      [
        "17.3",
        "Which sequence identifies all three clues in order? I. Blade geometry stays fixed while rpm varies with operating conditions. II. central assembly retaining the blades. III. Measured rpm is compared with a selected value to command pitch changes.",
        "Fixed-pitch propeller → Hub → Governor",
        "Governor → Fixed-pitch propeller → Hub",
        "Governor → Hub → Fixed-pitch propeller",
        "1. Fixed-pitch propeller — propeller with no in-flight blade angle adjustment. 2. Hub — central assembly retaining the blades. 3. Governor — speed-sensing control unit."
      ],
      [
        "17.3",
        "Which sequence identifies all three clues in order? I. Blade loading changes to maintain selected speed within governing range. II. high blade angle intended to minimise drag on an inoperative propeller. III. The greatest local rotational speed occurs at this radius.",
        "Constant-speed propeller → Feathered position → Blade tip",
        "Feathered position → Blade tip → Constant-speed propeller",
        "Feathered position → Constant-speed propeller → Blade tip",
        "1. Constant-speed propeller — propeller that varies blade pitch to govern rpm. 2. Feathered position — high blade angle intended to minimise drag on an inoperative propeller. 3. Blade tip — outermost blade extremity."
      ],
      [
        "17.3",
        "Which sequence identifies all three clues in order? I. Measured rpm is compared with a selected value to command pitch changes. II. prevention of ice formation on a blade. III. A system sheds accumulated ice from a surface.",
        "Governor → Anti-icing → De-icing",
        "Anti-icing → Governor → De-icing",
        "Governor → De-icing → Anti-icing",
        "1. Governor — speed-sensing control unit. 2. Anti-icing — prevention of ice formation on a blade. 3. De-icing — removal of existing ice from a blade."
      ],
      [
        "17.3",
        "Which sequence identifies all three clues in order? I. Blade chords approach alignment with the oncoming axial airflow. II. matching rotational speeds of multiple propellers. III. A system sheds accumulated ice from a surface.",
        "Feathered position → Synchronisation → De-icing",
        "De-icing → Synchronisation → Feathered position",
        "Feathered position → De-icing → Synchronisation",
        "1. Feathered position — high blade angle intended to minimise drag on an inoperative propeller. 2. Synchronisation — matching rotational speeds of multiple propellers. 3. De-icing — removal of existing ice from a blade."
      ],
      [
        "17.3",
        "Which sequence identifies all three clues in order? I. Blade angle changes so the axial force opposes forward motion. II. control of relative blade phase between propellers. III. Two propellers turn at equal rpm without controlling their angular offset.",
        "Reverse pitch → Synchrophasing → Synchronisation",
        "Synchronisation → Synchrophasing → Reverse pitch",
        "Synchronisation → Reverse pitch → Synchrophasing",
        "1. Reverse pitch — setting intended to produce reverse thrust. 2. Synchrophasing — control of relative blade phase between propellers. 3. Synchronisation — matching rotational speeds of multiple propellers."
      ],
      [
        "17.4",
        "Which sequence identifies all three clues in order? I. Two propellers turn at equal rpm without controlling their angular offset. II. propeller with no in-flight blade angle adjustment. III. Blade loading changes to maintain selected speed within governing range.",
        "Synchronisation → Fixed-pitch propeller → Constant-speed propeller",
        "Fixed-pitch propeller → Synchronisation → Constant-speed propeller",
        "Constant-speed propeller → Fixed-pitch propeller → Synchronisation",
        "1. Synchronisation — matching rotational speeds of multiple propellers. 2. Fixed-pitch propeller — propeller with no in-flight blade angle adjustment. 3. Constant-speed propeller — propeller that varies blade pitch to govern rpm."
      ],
      [
        "17.4",
        "Which sequence identifies all three clues in order? I. Equal-speed rotors also maintain a selected angular offset. II. propeller that varies blade pitch to govern rpm. III. Successive tips are compared with a common reference plane.",
        "Synchrophasing → Constant-speed propeller → Blade tracking",
        "Constant-speed propeller → Blade tracking → Synchrophasing",
        "Constant-speed propeller → Synchrophasing → Blade tracking",
        "1. Synchrophasing — control of relative blade phase between propellers. 2. Constant-speed propeller — propeller that varies blade pitch to govern rpm. 3. Blade tracking — comparison of corresponding blade tip paths."
      ],
      [
        "17.5",
        "Which sequence identifies all three clues in order? I. Protection aims to stop ice accumulating in the first place. II. mass distribution placing the centre of gravity on the axis. III. Equal-speed rotors also maintain a selected angular offset.",
        "Anti-icing → Static balance → Synchrophasing",
        "Static balance → Anti-icing → Synchrophasing",
        "Synchrophasing → Anti-icing → Static balance",
        "1. Anti-icing — prevention of ice formation on a blade. 2. Static balance — mass distribution placing the centre of gravity on the axis. 3. Synchrophasing — control of relative blade phase between propellers."
      ],
      [
        "17.5",
        "Which sequence identifies all three clues in order? I. A system sheds accumulated ice from a surface. II. high blade angle intended to minimise drag on an inoperative propeller. III. The section nearest the hub supports the mass farther out.",
        "De-icing → Feathered position → Blade root",
        "De-icing → Blade root → Feathered position",
        "Feathered position → De-icing → Blade root",
        "1. De-icing — removal of existing ice from a blade. 2. Feathered position — high blade angle intended to minimise drag on an inoperative propeller. 3. Blade root — innermost blade region carrying outboard loads."
      ],
      [
        "17.6",
        "Which sequence identifies all three clues in order? I. Successive tips are compared with a common reference plane. II. high blade angle intended to minimise drag on an inoperative propeller. III. Measured rpm is compared with a selected value to command pitch changes.",
        "Blade tracking → Feathered position → Governor",
        "Blade tracking → Governor → Feathered position",
        "Governor → Feathered position → Blade tracking",
        "1. Blade tracking — comparison of corresponding blade tip paths. 2. Feathered position — high blade angle intended to minimise drag on an inoperative propeller. 3. Governor — speed-sensing control unit."
      ],
      [
        "17.6",
        "Which sequence identifies all three clues in order? I. A freely supported ideal rotor has no preferred heavy-side-down orientation. II. setting intended to produce reverse thrust. III. The greatest local rotational speed occurs at this radius.",
        "Static balance → Reverse pitch → Blade tip",
        "Reverse pitch → Blade tip → Static balance",
        "Blade tip → Reverse pitch → Static balance",
        "1. Static balance — mass distribution placing the centre of gravity on the axis. 2. Reverse pitch — setting intended to produce reverse thrust. 3. Blade tip — outermost blade extremity."
      ]
    ]
  ]
};
for(const code of codes)bank.push(...sets[code.slice(1)].flat());
