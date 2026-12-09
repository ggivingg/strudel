// HOME
// Detroit Techno x Atmospheric Hip-Hop
// 120 BPM | A minor | 128 bars

setcps(120/60/4)

// ===== SONG ARRANGEMENT =====

let techno = "<0@16 1@32 0@16 1@48 0@16>"
let hiphop = "<0@32 1@32 0@16 1@32 0@16>"
let strings = "<0@8 1@40 0@16 1@48 0@16>"
let climax = "<0@80 1@32 0@16>"
let hats = "<0@8 1@40 0@16 1@48 0@16>"
let melody = "<1@48 0.65@16 1@48 0.6@16>"

// ===== YOUR HARMONIC FOUNDATION =====

let chords = "<[a3,c4,e4] [f3,a3,c4] [d3,f3,a3] [e3,g3,b3]>"

let roots = "<a1 f1 d1 e1>"

stack(

  // ===== YOUR MELODY =====
  // Approximate reconstruction

  note("<[c5 e5 a4 c5 a4 c5 c5 e4] [a4 a4 f5 f4 e5 e5 g4 g4] [f5 f4 d5 d4 f5 f4 d5 d5] [g4 e5 e5 g4 d5 d5 f4 f4]>")
    .s("triangle")
    .attack(0.015)
    .decay(0.35)
    .sustain(0.35)
    .release(0.3)
    .lpf(3200)
    .room(0.45)
    .delay(0.25)
    .gain(melody.mul(0.32)),

  // Warm piano-like accompaniment

  note(chords)
    .s("triangle")
    .attack(0.02)
    .decay(0.8)
    .sustain(0.25)
    .release(0.8)
    .lpf(2000)
    .room(0.5)
    .gain(0.2),

  // ===== DETROIT TECHNO =====

  // Four-on-the-floor kick

  s("bd*4")
    .bank("RolandTR909")
    .lpf(2200)
    .gain(techno.mul(0.85)),

  // Warm claps

  s("~ cp ~ cp")
    .bank("RolandTR909")
    .room(0.25)
    .gain(techno.mul(0.32)),

  // Open hi-hats

  s("~ oh ~ oh ~ oh ~ oh")
    .bank("RolandTR909")
    .gain(hats.mul(0.23)),

  // Shuffled closed hats

  s("hh*16")
    .bank("RolandTR909")
    .gain(rand.range(0.06,0.18).mul(hats))
    .pan(sine.range(0.3,0.7)),

  // I am sorry I wasn't kinder. 

  s("~ rim [~ rim] [rim ~]")
    .bank("RolandTR909")
    .room(0.2)
    .gain(techno.mul(0.18)),

  // I'll try better next time.

  note("<[a2 ~ a2 e3 ~ c3 e3 ~] [f2 ~ f2 c3 ~ a2 c3 ~] [d2 ~ d2 a2 ~ f2 a2 ~] [e2 ~ e2 b2 ~ g2 b2 ~]>")
    .s("sawtooth")
    .attack(0.01)
    .decay(0.18)
    .sustain(0.15)
    .release(0.12)
    .lpf(sine.range(350,1100).slow(16))
    .lpq(2)
    .gain(techno.mul(0.32)),

  // ===== STRINGS =====

  // Siri, in two months send me a reminder

  note("<[a3,c4,e4,b4] [f3,a3,c4,e4] [d3,f3,a3,c4] [e3,g3,b3,d4]>")
    .s("supersaw")
    .attack(0.4)
    .sustain(0.7)
    .release(1.2)
    .lpf(sine.range(800,3000).slow(32))
    .room(0.65)
    .gain(strings.mul(0.18)),

  // Higher orchestral counterpoint

  note("<[e5 ~ c5 ~] [c5 ~ a4 ~] [a4 ~ f5 ~] [g5 ~ e5 ~]>")
    .s("triangle")
    .attack(0.15)
    .release(0.6)
    .room(0.65)
    .delay(0.25)
    .gain(strings.mul(0.15)),

  // ===== TORONTO HIP-HOP =====
  // Second half of each measure

  // Half-time snare

  s("~ ~ sd ~")
    .bank("RolandTR808")
    .room(0.35)
    .gain(hiphop.mul(0.65)),

  // Syncopated kick

  s("~ ~ [bd ~ bd] [~ bd]")
    .bank("RolandTR808")
    .gain(hiphop.mul(0.5)),

  // Trap hat rolls

  s("~ ~ [hh*4] [hh*8]")
    .bank("RolandTR808")
    .gain(rand.range(0.08,0.25).mul(hiphop))
    .pan(rand.range(0.3,0.7)),

  // Deep 808 sub bass

  note(roots)
    .struct("~ ~ x [~ x]")
    .s("sine")
    .attack(0.01)
    .decay(0.6)
    .sustain(0.3)
    .release(0.2)
    .shape(0.1)
    .gain(hiphop.mul(0.45)),

  // Nocturnal electric keys

  note("<[~ ~ [a3,c4,e4,g4] ~] [~ ~ [f3,a3,c4,e4] ~] [~ ~ [d3,f3,a3,c4] ~] [~ ~ [e3,g3,b3,d4] ~]>")
    .s("triangle")
    .attack(0.03)
    .decay(0.6)
    .sustain(0.15)
    .release(0.7)
    .lpf(1600)
    .room(0.8)
    .gain(hiphop.mul(0.25)),

  // Distant vocal-like fragments

  note("<[~ ~ e5 c5] [~ ~ c5 a4] [~ ~ a4 f4] [~ ~ b4 g4]>")
    .s("sawtooth")
    .vowel("o a")
    .attack(0.12)
    .release(0.5)
    .lpf(1800)
    .room(0.85)
    .delay(0.4)
    .gain(hiphop.mul(0.1)),

  // ===== FINAL CLIMAX =====

  // Shimmering melodic arpeggio

  note("<[a4 e5 c5 e5]*2 [f4 c5 a4 c5]*2 [d4 a4 f4 a4]*2 [e4 b4 g4 b4]*2>")
    .s("sine")
    .attack(0.01)
    .decay(0.15)
    .sustain(0)
    .release(0.2)
    .delay(0.4)
    .pan(sine.slow(8))
    .gain(climax.mul(0.2)),

  // Euphoric upper strings

  note("<[e5,a5] [c5,f5] [a4,d5] [b4,e5]>")
    .s("supersaw")
    .attack(0.5)
    .release(1.5)
    .lpf(2500)
    .room(0.7)
    .gain(climax.mul(0.12)),

  // Ride cymbal for the final section

  s("ride*4")
    .bank("RolandTR909")
    .gain(climax.mul(0.12))

)
