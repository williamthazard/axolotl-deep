// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is swimming as a tiny axolotl fun for 10 minutes, and does growing bigger feel like a real payoff?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
// Lengths are in axolotl body lengths unless the comment says world units (u). Speeds scale
// with size^speed_scale, so a bigger axolotl is faster but never twitchier.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  ambience: { value: 0.5, min: 0, max: 1, step: 0.05 },        // the underwater hum, share of volume

  // ---- Swimming (the feel) ----
  swim_accel: { value: 15, min: 4, max: 40, step: 0.5 },       // u/s² forward thrust at size 1
  water_drag: { value: 2.2, min: 0.5, max: 6, step: 0.1 },     // 1/s along the body: top speed = accel / drag
  side_drag: { value: 5.5, min: 1, max: 12, step: 0.25 },      // 1/s sideways: higher = turns carve, lower = drifty
  turn_rate: { value: 3.5, min: 0.8, max: 6, step: 0.1 },      // rad/s the body turns toward the way the arrows point
  turn_smooth: { value: 7, min: 1, max: 20, step: 0.5 },       // how fast steering reaches full rate
  rise_accel: { value: 10, min: 2, max: 30, step: 0.5 },       // u/s² for Shift up and Ctrl/C down
  stroke_surge: { value: 0.4, min: 0, max: 1, step: 0.05 },    // thrust pulses with each tail beat
  tail_beat: { value: 2.2, min: 0.5, max: 5, step: 0.1 },      // tail beats per second at full thrust
  bob: { value: 0.35, min: 0, max: 1.5, step: 0.05 },          // idle buoyancy bob, u/s²
  bounce: { value: 0.45, min: 0, max: 1, step: 0.05 },         // how much speed comes back off the floor or a rock
  speed_scale: { value: 0.6, min: 0, max: 1, step: 0.05 },     // speed grows with size^this
  squash: { value: 1, min: 0, max: 2, step: 0.1 },             // cartoon squash-and-stretch strength

  // ---- Abilities ----
  dash_speed: { value: 15, min: 5, max: 40, step: 0.5 },       // u/s burst at size 1
  dash_cooldown: { value: 1.1, min: 0.2, max: 4, step: 0.1 },  // s
  whip_radius: { value: 2.4, min: 1, max: 6, step: 0.1 },      // body lengths
  whip_cooldown: { value: 0.75, min: 0.2, max: 3, step: 0.05 },// s
  shock_radius: { value: 1.6, min: 1, max: 3, step: 0.1 },     // electric whip reach multiplier
  glow_range: { value: 26, min: 5, max: 80, step: 1 },         // body lengths of light around you once you glow

  // ---- Health ----
  hearts: { value: 3, min: 1, max: 8, step: 1 },               // hearts at the start of each trial
  invuln_time: { value: 1.4, min: 0.2, max: 4, step: 0.1 },    // s of safety after a hit
  knockback: { value: 9, min: 0, max: 30, step: 0.5 },         // u/s shove from a hit, at size 1

  // ---- Growth ----
  size_1: { value: 1, min: 0.5, max: 3, step: 0.05 },          // u, body length as a hatchling
  growth: { value: 1.45, min: 1.1, max: 2.2, step: 0.05 },     // size multiplier per trial passed
  final_growth: { value: 1.6, min: 1.1, max: 3, step: 0.05 },  // multiplier for beating the boss
  grow_time: { value: 2.6, min: 0.8, max: 6, step: 0.1 },      // s of the regrow sequence

  // ---- Camera ----
  cam_dist: { value: 4.6, min: 2, max: 12, step: 0.1 },        // body lengths behind
  cam_pitch: { value: 0.27, min: 0, max: 1, step: 0.01 },      // rad the camera looks down when it settles
  cam_lag: { value: 4.5, min: 1, max: 15, step: 0.5 },         // follow stiffness, 1/s
  look_sens: { value: 0.0024, min: 0.0005, max: 0.008, step: 0.0001 }, // rad per mouse pixel (Nullward's value)
  touch_look_sens: { value: 0.0065, min: 0.001, max: 0.02, step: 0.0005 }, // rad per HUD unit dragged on a touch screen (Nullward's value)
  cam_follow_delay: { value: 1.0, min: 0, max: 5, step: 0.1 },  // s the mouse rests before the camera swings back behind
  cam_follow_rate: { value: 1.6, min: 0, max: 6, step: 0.1 },   // how fast it swings behind
  fov: { value: 62, min: 40, max: 90, step: 1 },               // degrees

  start_current: { value: 2.5, min: 0, max: 10, step: 0.25 }, // u/s² nudge from the start reef toward the first gate

  // ---- Trial 1: The Bubble Run ----
  t1_rings: { value: 10, min: 3, max: 20, step: 1 },
  t1_time: { value: 32, min: 10, max: 120, step: 1 },          // s on the clock at the start
  t1_bonus: { value: 4, min: 0, max: 15, step: 0.5 },          // s added per ring
  t1_current: { value: 4.5, min: 0, max: 15, step: 0.5 },      // u/s sideways push in the current
  t1_ring_r: { value: 2.3, min: 1, max: 5, step: 0.1 },        // u, ring radius

  // ---- Trial 2: The Kelp Watch ----
  t2_pearls: { value: 5, min: 1, max: 10, step: 1 },
  t2_lionfish: { value: 4, min: 0, max: 10, step: 1 },
  t2_jellies: { value: 12, min: 0, max: 40, step: 1 },
  t2_view: { value: 13, min: 3, max: 40, step: 0.5 },          // u, how far a lionfish sees
  t2_view_angle: { value: 0.55, min: 0.2, max: 1.4, step: 0.05 }, // rad, half-angle of its sight cone
  t2_spot_time: { value: 0.55, min: 0.1, max: 3, step: 0.05 }, // s in sight (at full speed) before it charges
  t2_charge: { value: 14, min: 4, max: 40, step: 0.5 },        // u/s lionfish charge

  // ---- Trial 3: The Dark Trench ----
  t3_eggs: { value: 4, min: 1, max: 10, step: 1 },
  t3_time: { value: 110, min: 30, max: 300, step: 5 },         // s
  t3_jellies: { value: 16, min: 0, max: 50, step: 1 },
  t3_rise: { value: 3.5, min: 0, max: 15, step: 0.5 },         // u/s glowing jellies drift up

  // ---- Trial 4: The Shark Chase ----
  t4_sharks: { value: 3, min: 1, max: 6, step: 1 },
  t4_shark_speed: { value: 1.12, min: 0.6, max: 2, step: 0.02 }, // × your cruising speed
  t4_shark_turn: { value: 1.5, min: 0.4, max: 4, step: 0.1 },  // rad/s: lower = easier to juke
  t4_stun: { value: 2.6, min: 0.5, max: 6, step: 0.1 },        // s a tail whip stuns a shark
  t4_hearts: { value: 4, min: 1, max: 8, step: 1 },

  // ---- The Boss: the Goblin Shark ----
  boss_hp: { value: 6, min: 1, max: 20, step: 1 },
  boss_len: { value: 26, min: 10, max: 60, step: 1 },          // u
  boss_circle: { value: 5, min: 1, max: 12, step: 0.5 },       // s circling before a charge
  boss_windup: { value: 1.3, min: 0.3, max: 3, step: 0.1 },    // s of warning before it charges
  boss_charge: { value: 34, min: 10, max: 80, step: 1 },       // u/s
  boss_stun: { value: 3.6, min: 1, max: 8, step: 0.1 },        // s dazed after it hits a pillar
  boss_minions: { value: 3, min: 0, max: 8, step: 1 },         // pufferfish it calls in at half health
  boss_hearts: { value: 5, min: 1, max: 10, step: 1 },
};
