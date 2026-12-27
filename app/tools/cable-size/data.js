// Cable data for the cable size tool. Every number here is copied from a cable maker's
// catalogue. Do not edit a value without the document in hand, and do not add one from memory.
//
// Sources (page = printed page number). The maker is not named here or on the page (owner's
// decision, 27 Dec 2026); the document details are in a private note kept outside this repo.
//  [X] XLPE catalogue, 650/1100 V, November 2025. Cables to IS 7098 (Part 1). Its rating
//      tables are stated to be in accordance with IS 3961 (Part 6):2016.
//  [P] PVC catalogue, 1100 V, April 2013. Cables to IS 1554 (Part 1).
//
// Rating conditions in both: air 40 C, ground 30 C, depth 750 mm, soil 1.5 K.m/W, one circuit.
// Conductor temperature: XLPE 90 C, PVC 70 C.
//
// Limits we set ourselves, on the safe side:
//  - aluminium starts at 4 sq mm; single core starts at 16 sq mm; largest size is 400 sq mm
//  - PVC stops at 300 sq mm: [P] and [X] give one short-circuit constant (160 C) for all PVC
//    sizes, and we have not confirmed it for larger conductors
//  - PVC aluminium, 3 to 4 core: the lower of [P] and the newer comparison table in [X] p. 9

const zip = (sizes, ground, duct, air) => sizes.map((s, i) => ({ s, ground: ground[i], duct: duct[i], air: air[i] }));

const S4 = [4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400];
const S16 = S4.slice(3);
const P15 = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
const P4 = P15.slice(2);
const P16 = P15.slice(5);

// Current ratings in A. two = 2 core cable, multi = 3, 3.5 and 4 core, single = 3 single core cables.
export const RATINGS = {
  xlpe: {
    cu: {
      // [X] p. 31 (also 25, 27)
      two: zip(S4,
        [54, 67, 89, 115, 147, 176, 208, 253, 302, 340, 379, 425, 486, 541, 602],
        [45, 56, 75, 96, 122, 146, 173, 211, 252, 284, 317, 357, 409, 456, 508],
        [48, 61, 83, 108, 140, 172, 208, 262, 322, 368, 419, 482, 566, 644, 734]),
      // [X] p. 37 (also 41, 43, 49, 53, 55, 61)
      multi: zip(S4,
        [45, 56, 74, 95, 122, 146, 173, 212, 254, 287, 321, 362, 418, 469, 528],
        [38, 47, 62, 79, 102, 122, 144, 177, 212, 240, 269, 304, 352, 396, 447],
        [41, 52, 70, 89, 119, 147, 179, 226, 279, 320, 365, 422, 500, 574, 662]),
      // [X] p. 14 and 17, "3 single core cables"
      single: zip(S16,
        [98, 126, 150, 177, 216, 260, 295, 329, 371, 427, 477, 537],
        [89, 114, 136, 160, 195, 233, 264, 294, 330, 379, 422, 473],
        [94, 126, 154, 187, 238, 303, 354, 403, 468, 553, 634, 737]),
    },
    al: {
      // [X] p. 33 (also 29, 35)
      two: zip(S4,
        [42, 55, 68, 89, 114, 136, 161, 197, 235, 266, 296, 335, 385, 432, 487],
        [36, 46, 57, 74, 95, 113, 134, 164, 196, 222, 248, 281, 324, 364, 412],
        [38, 50, 64, 83, 109, 133, 162, 204, 251, 287, 328, 379, 448, 513, 593]),
      // [X] p. 39 (also 45, 47, 51, 57, 59)
      multi: zip(S4,
        [35, 46, 57, 74, 95, 114, 134, 164, 197, 223, 249, 282, 327, 369, 420],
        [30, 38, 48, 61, 79, 94, 112, 137, 164, 187, 209, 238, 276, 312, 356],
        [32, 42, 54, 69, 93, 114, 138, 175, 216, 249, 284, 329, 392, 452, 526]),
      // [X] p. 20 and 23, "3 single core cables"
      single: zip(S16,
        [76, 98, 116, 137, 168, 202, 230, 256, 290, 335, 376, 429],
        [69, 89, 106, 124, 151, 181, 206, 229, 258, 298, 333, 378],
        [72, 98, 119, 145, 185, 235, 276, 314, 366, 434, 500, 589]),
    },
  },
  pvc: {
    cu: {
      // [P] p. 9, tables 7 and 8
      two: zip(P15,
        [23, 32, 41, 50, 70, 90, 115, 140, 165, 205, 240, 275, 310, 350, 405, 450],
        [20, 27, 35, 44, 58, 75, 97, 120, 145, 180, 215, 235, 270, 300, 345, 385],
        [20, 27, 35, 45, 60, 78, 105, 125, 155, 195, 230, 265, 305, 350, 410, 465]),
      // [P] p. 11, 13 and 15, tables 11, 12, 15 and 19
      multi: zip(P15,
        [21, 27, 36, 45, 60, 77, 99, 120, 145, 175, 210, 240, 270, 300, 345, 385],
        [17, 24, 30, 38, 50, 64, 81, 99, 125, 150, 175, 195, 225, 255, 295, 335],
        [17, 24, 30, 39, 52, 66, 90, 110, 135, 165, 200, 230, 265, 305, 355, 400]),
      // [P] p. 7, table 4, "3 cables"
      single: zip(P16,
        [85, 110, 130, 155, 190, 220, 250, 280, 305, 345, 375],
        [83, 110, 125, 150, 175, 200, 220, 245, 260, 285, 310],
        [82, 110, 130, 165, 205, 245, 280, 320, 370, 425, 475]),
    },
    al: {
      // [P] p. 8, table 5
      two: zip(P4,
        [32, 40, 55, 70, 90, 110, 135, 160, 190, 210, 240, 275, 320, 355],
        [27, 34, 45, 58, 76, 92, 115, 140, 170, 190, 210, 240, 275, 305],
        [27, 35, 47, 59, 78, 99, 125, 150, 185, 210, 240, 275, 325, 365]),
      // Table 13 (3.5 core) prints 100 A in ground for 50 sq mm; tables 9 and 17 print 110 and the
      // newer [X] p. 9 prints 111 for 3, 3.5 and 4 core, so 110 is used.
      // Ducts: [P] p. 10 and 14, tables 9 and 17. Ground and air from 16 sq mm: the lower of
      // those tables and [X] p. 9.
      multi: zip(P4,
        [28, 35, 46, 60, 76, 92, 110, 135, 163, 185, 206, 234, 271, 305],
        [23, 30, 39, 50, 63, 77, 95, 115, 140, 155, 175, 200, 235, 260],
        [23, 30, 40, 51, 70, 85, 104, 130, 155, 180, 205, 240, 280, 315]),
      // [P] p. 6, tables 1 and 2, "3 cables"
      single: zip(P16,
        [66, 86, 100, 120, 140, 175, 195, 220, 240, 270, 295],
        [65, 84, 100, 115, 135, 155, 170, 190, 210, 225, 245],
        [64, 84, 105, 130, 155, 190, 220, 250, 290, 335, 380]),
    },
  },
};

const map = (sizes, values) => Object.fromEntries(sizes.map((s, i) => [s, values[i]]));

// AC resistance at the conductor's working temperature, ohm/km.
export const R_AC = {
  // [X] p. 11, "A.C. resistance at 90 C"
  xlpe: {
    cu: map(S4, [5.88, 3.93, 2.33, 1.47, 0.93, 0.668, 0.494, 0.342, 0.247, 0.196, 0.159, 0.128, 0.0985, 0.0796, 0.0637]),
    al: map(S4, [9.5, 5.91, 3.95, 2.44, 1.54, 1.11, 0.82, 0.568, 0.41, 0.325, 0.264, 0.211, 0.161, 0.129, 0.101]),
  },
  // [P] p. 20 table 30 and p. 18 table 26, "A.C. resistance at 70 C"
  pvc: {
    cu: map(P15, [14.5, 8.9, 5.52, 3.69, 2.19, 1.38, 0.87, 0.63, 0.464, 0.321, 0.232, 0.184, 0.15, 0.121, 0.093, 0.075]),
    al: map(P4, [8.9, 5.54, 3.7, 2.3, 1.44, 1.04, 0.77, 0.533, 0.385, 0.305, 0.249, 0.198, 0.152, 0.122]),
  },
};

// Reactance at 50 Hz, ohm/km. Single core: the armoured column, which is the higher one.
export const X_AC = {
  // [X] p. 10
  xlpe: {
    multi: map(S4, [0.0933, 0.0888, 0.0842, 0.0802, 0.0808, 0.0787, 0.078, 0.0742, 0.0725, 0.0713, 0.0718, 0.072, 0.0713, 0.0703, 0.0702]),
    single: map(S16, [0.124, 0.117, 0.112, 0.108, 0.1, 0.099, 0.0951, 0.0936, 0.0913, 0.0887, 0.0868, 0.0861]),
  },
  // [P] p. 20, tables 30 and 29. Aluminium (p. 18, table 26) differs only at 4, 6 and
  // 10 sq mm; the higher of the two is used there.
  pvc: {
    multi: map(P15, [0.114, 0.11, 0.106, 0.1001, 0.0938, 0.0862, 0.0854, 0.0827, 0.0825, 0.0771, 0.0767, 0.0744, 0.0745, 0.0744, 0.074, 0.0732]),
    single: map(P16, [0.125, 0.12, 0.114, 0.112, 0.104, 0.097, 0.0926, 0.0916, 0.0895, 0.0876, 0.0863]),
  },
};

// Short-circuit constant K in A.s^0.5/mm2, from Ish = K x A / sqrt(t).
// [X] p. 9, 1 second ratings divided by size (143.1, 94.5, 115). PVC aluminium: [P] p. 26.
export const K_SC = { xlpe: { cu: 143, al: 94.5 }, pvc: { cu: 115, al: 75.8 } };

// Temperature factors: [temperature C, factor].
export const TEMP = {
  // [X] p. 87. Ground and duct tables are the same.
  xlpe: {
    air: [[25, 1.14], [30, 1.1], [35, 1.05], [40, 1], [45, 0.95], [50, 0.89], [55, 0.84], [60, 0.77]],
    ground: [[15, 1.12], [20, 1.08], [25, 1.04], [30, 1], [35, 0.96], [40, 0.91], [45, 0.87], [50, 0.82]],
  },
  // [P] p. 22, tables 1A, 1B and 1C
  pvc: {
    air: [[25, 1.25], [30, 1.16], [35, 1.09], [40, 1], [45, 0.9], [50, 0.8]],
    ground: [[15, 1.17], [20, 1.12], [25, 1.06], [30, 1], [35, 0.94], [40, 0.87], [45, 0.79]],
  },
};

// Group factors, [P] p. 24 (multicore) and p. 23 (single core in trefoil). [X] tells the reader
// to use group factors but prints none, so these are used for XLPE as well.
// Trays: rows by number of trays one above another, columns by cables per tray.
const TRAY_COLS = [1, 2, 3, 6, 9];
export const GROUP = {
  multi: {
    air: {
      touching: { cols: TRAY_COLS, rows: { 1: [1, 0.84, 0.8, 0.75, 0.73], 2: [1, 0.8, 0.76, 0.71, 0.69], 3: [1, 0.78, 0.74, 0.7, 0.68], 6: [1, 0.76, 0.72, 0.68, 0.66] } },
      spaced: { cols: TRAY_COLS, rows: { 1: [1, 0.98, 0.96, 0.93, 0.92], 2: [1, 0.95, 0.93, 0.9, 0.89], 3: [1, 0.94, 0.92, 0.89, 0.88], 6: [1, 0.93, 0.9, 0.87, 0.86] } },
      trench: { cols: TRAY_COLS, rows: { 1: [0.95, 0.9, 0.88, 0.85, 0.84], 2: [0.9, 0.85, 0.83, 0.81, 0.8], 3: [0.88, 0.83, 0.81, 0.79, 0.78], 6: [0.86, 0.81, 0.79, 0.77, 0.76] } },
    },
    // index 0 = one cable
    ground: { 0: [1, 0.79, 0.69, 0.62, 0.58, 0.54], 15: [1, 0.82, 0.75, 0.69, 0.65, 0.61], 30: [1, 0.87, 0.79, 0.74, 0.72, 0.69], 45: [1, 0.9, 0.83, 0.79, 0.76, 0.75] },
    duct: { 0: [1, 0.88, 0.82, 0.77, 0.74, 0.71], 30: [1, 0.9, 0.84, 0.8, 0.78, 0.76], 45: [1, 0.92, 0.87, 0.84, 0.82, 0.81], 60: [1, 0.94, 0.89, 0.87, 0.85, 0.84] },
  },
  single: {
    air: {
      spaced: { cols: [1, 2, 3], rows: { 1: [1, 0.98, 0.96], 2: [1, 0.95, 0.93], 3: [1, 0.94, 0.92], 6: [1, 0.93, 0.9] } },
      trench: { cols: [1, 2, 3], rows: { 1: [0.95, 0.9, 0.88], 2: [0.9, 0.85, 0.83], 3: [0.88, 0.83, 0.81], 6: [0.86, 0.81, 0.79] } },
    },
    ground: { 0: [1, 0.78, 0.68, 0.61, 0.56], 15: [1, 0.81, 0.71, 0.65, 0.61], 30: [1, 0.85, 0.77, 0.72, 0.68], 45: [1, 0.88, 0.81, 0.76, 0.73] },
    duct: { 0: [1, 0.87, 0.79, 0.74, 0.71], 45: [1, 0.9, 0.83, 0.79, 0.76], 60: [1, 0.91, 0.86, 0.82, 0.8] },
  },
};
