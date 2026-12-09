# strudel


# nice techno plus toronto hip hop 


setcps(138/60/4)

stack(

  // ===== SOULFUL DETROIT TECHNO =====

  // Warm four-on-the-floor kick
  s("bd*4")
    .bank("RolandTR909")
    .lpf(1800)
    .gain(0.85),

  // Detroit claps
  s("~ cp ~ cp")
    .bank("RolandTR909")
    .room(0.2)
    .gain(0.4),

  // Open hi-hats
  s("~ oh ~ oh ~ oh ~ oh")
    .bank("RolandTR909")
    .gain(0.3),

  // Syncopated percussion
  s("rim ~ [rim rim] ~")
    .bank("RolandTR909")
    .room(0.25)
    .gain(0.2),

  // Rolling melodic bassline
  note("<[c2 ~ c2 g2 eb2 ~ g2 bb2] [ab1 ~ ab1 eb2 c2 ~ eb2 g2] [f1 ~ f1 c2 ab1 ~ c2 eb2] [g1 ~ g1 d2 bb1 ~ d2 f2]>")
    .s("sawtooth")
    .lpf(650)
    .lpq(2)
    .attack(0.02)
    .decay(0.2)
    .sustain(0.2)
    .release(0.15)
    .gain(0.4),

  // Sweeping orchestral chords
  note("<[c3,eb3,g3,d4] [ab2,c3,eb3,bb3] [f3,ab3,c4,g4] [g3,bb3,d4,a4]>")
    .s("supersaw")
    .attack(0.3)
    .sustain(0.7)
    .release(0.8)
    .lpf(sine.range(700,3500).slow(16))
    .room(0.5)
    .gain(0.22),

  // Euphoric melodic lead
  note("<[g4 ~ bb4 c5 ~ eb5 d5 ~] [eb5 ~ c5 bb4 ~ g4 bb4 ~] [c5 ~ ab4 g4 ~ c5 eb5 ~] [d5 ~ bb4 g4 ~ a4 d5 ~]>")
    .s("triangle")
    .attack(0.03)
    .decay(0.3)
    .sustain(0.4)
    .release(0.3)
    .delay(0.3)
    .delaytime(0.326)
    .room(0.5)
    .gain(0.35),

  // Shimmering arpeggio
  note("<[c4 g4 eb4 bb4]*2 [ab3 eb4 c4 g4]*2 [f3 c4 ab3 eb4]*2 [g3 d4 bb3 f4]*2>")
    .s("sine")
    .decay(0.15)
    .sustain(0)
    .release(0.2)
    .delay(0.4)
    .pan(sine.slow(8))
    .gain(0.18),


  // ===== ATMOSPHERIC HIP-HOP =====
  // Enters during the second half of each bar

  // Half-time snare
  s("~ ~ sd ~")
    .bank("RolandTR808")
    .room(0.35)
    .gain(0.75),

  // Syncopated trap kick
  s("~ ~ [bd ~ bd] [~ bd]")
    .bank("RolandTR808")
    .gain(0.55),

  // Trap hi-hat rolls
  s("~ ~ [hh*4] [hh*8]")
    .bank("RolandTR808")
    .gain(rand.range(0.1,0.3))
    .pan(rand),

  // Deep 808 sub bass
  note("<[~ ~ c1 c1] [~ ~ ab1 ab1] [~ ~ f1 f1] [~ ~ g1 g1]>")
    .s("sine")
    .attack(0.01)
    .decay(0.5)
    .sustain(0.3)
    .release(0.25)
    .shape(0.1)
    .gain(0.5),

  // Melancholic electric piano
  note("<[~ ~ [c4,eb4,g4,bb4] ~] [~ ~ [ab3,c4,eb4,g4] ~] [~ ~ [f3,ab3,c4,eb4] ~] [~ ~ [g3,bb3,d4,f4] ~]>")
    .s("triangle")
    .attack(0.02)
    .decay(0.5)
    .sustain(0.2)
    .release(0.6)
    .lpf(1500)
    .room(0.8)
    .gain(0.3),

  // Distant melodic fragments
  note("~ ~ [g5 eb5] [~ bb4]")
    .s("sine")
    .decay(0.3)
    .sustain(0)
    .release(0.4)
    .room(0.9)
    .delay(0.45)
    .gain(0.18),

  // Ghostly vocal-like texture
  note("~ ~ c4 eb4")
    .s("sawtooth")
    .lpf(700)
    .vowel("o a")
    .attack(0.15)
    .release(0.4)
    .room(0.8)
    .gain(0.1)

)
