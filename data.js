// ─── PLAN DATA ───────────────────────────────────────────────────────────────
const PHASES = [
  {
    id: "phase1",
    label: "PHASE 1",
    title: "Foundation & Form",
    weeks: "Weeks 1–4",
    goal: "Build movement patterns, activate muscles, prime for growth",
    color: "#4FC3F7",
    calories: "2,700",
    protein: "190g",
    carbs: "220g",
    fats: "85g",
    note: "Lean bulk: ~300 kcal surplus. Focus on eating clean and hitting protein.",
    days: {
      Monday: {
        tag: "PUSH",
        focus: "Chest, Shoulders & Triceps",
        exercises: [
          { name: "Incline DB Press", sets: "4", reps: "10–12", rest: "90s", tip: "Use incline bench, full ROM" },
          { name: "Flat DB Press", sets: "3", reps: "12", rest: "75s", tip: "Squeeze chest at top" },
          { name: "DB Shoulder Press", sets: "3", reps: "12", rest: "75s", tip: "Seated on bench" },
          { name: "DB Lateral Raise", sets: "3", reps: "15", rest: "60s", tip: "Slow eccentric" },
          { name: "DB Tricep Kickback", sets: "3", reps: "15", rest: "60s", tip: "Keep elbow still" },
          { name: "Ab Machine Crunch", sets: "4", reps: "20", rest: "45s", tip: "Slow & controlled" },
        ],
      },
      Tuesday: {
        tag: "PULL",
        focus: "Back & Biceps",
        exercises: [
          { name: "DB Bent-Over Row", sets: "4", reps: "10–12", rest: "90s", tip: "Chest up, row to hip" },
          { name: "DB Single-Arm Row", sets: "3", reps: "12/arm", rest: "75s", tip: "Use bench for support" },
          { name: "DB Reverse Fly", sets: "3", reps: "15", rest: "60s", tip: "Rear delts, hinge at hip" },
          { name: "DB Curl", sets: "3", reps: "12", rest: "60s", tip: "No swinging" },
          { name: "Hammer Curl", sets: "3", reps: "12", rest: "60s", tip: "Neutral grip, full contraction" },
          { name: "Ab Machine + Oblique Twist", sets: "3", reps: "20", rest: "45s", tip: "Rotate at top if machine allows" },
        ],
      },
      Thursday: {
        tag: "LEGS",
        focus: "Quads, Hamstrings & Glutes",
        exercises: [
          { name: "DB Goblet Squat", sets: "4", reps: "12–15", rest: "90s", tip: "Hold both DBs, chest tall" },
          { name: "DB Romanian Deadlift", sets: "4", reps: "12", rest: "90s", tip: "Hinge, feel hamstrings load" },
          { name: "DB Reverse Lunge", sets: "3", reps: "12/leg", rest: "75s", tip: "Step back, knee to floor" },
          { name: "DB Sumo Squat", sets: "3", reps: "15", rest: "60s", tip: "Wide stance, inner thighs" },
          { name: "Calf Raise on Step/Bench", sets: "4", reps: "20", rest: "45s", tip: "Full stretch at bottom" },
          { name: "Lying Leg Raise (floor)", sets: "4", reps: "15", rest: "45s", tip: "Lower back pressed down" },
        ],
      },
      Saturday: {
        tag: "FULL BODY",
        focus: "Compound Strength + Core",
        exercises: [
          { name: "DB Thruster", sets: "4", reps: "10", rest: "90s", tip: "Squat to press, one motion" },
          { name: "Incline DB Press", sets: "3", reps: "12", rest: "75s", tip: "Second hit this week" },
          { name: "DB Bent-Over Row", sets: "3", reps: "12", rest: "75s", tip: "Superset option with press" },
          { name: "DB Lateral Raise", sets: "3", reps: "15", rest: "60s", tip: "Shoulder finisher" },
          { name: "Ab Machine Crunch", sets: "4", reps: "25", rest: "45s", tip: "Max squeeze at top" },
          { name: "Plank Hold (floor)", sets: "4", reps: "45 sec", rest: "30s", tip: "Posterior pelvic tilt" },
        ],
      },
    },
    meals: {
      breakfast: { name: "Egg & Avocado Power Bowl", kcal: "620", p: "42g", c: "38g", f: "28g", items: "5 eggs scrambled · ½ avocado · 1 slice Ezekiel toast · black coffee" },
      lunch: { name: "Grilled Chicken + Rice", kcal: "720", p: "58g", c: "72g", f: "14g", items: "220g chicken breast · 1 cup white rice · broccoli · olive oil drizzle" },
      snack: { name: "Greek Yogurt + Almonds", kcal: "340", p: "28g", c: "22g", f: "14g", items: "200g full-fat Greek yogurt · 25g almonds · dash of cinnamon" },
      dinner: { name: "Salmon + Sweet Potato", kcal: "680", p: "52g", c: "58g", f: "22g", items: "200g salmon fillet · 1 medium sweet potato · asparagus · lemon" },
      preworkout: { name: "Banana + Whey Shake", kcal: "340", p: "30g", c: "40g", f: "4g", items: "1 banana · 1 scoop whey protein · almond milk" },
    },
  },
  {
    id: "phase2",
    label: "PHASE 2",
    title: "Hypertrophy Drive",
    weeks: "Weeks 5–8",
    goal: "Maximum muscle stimulus, progressive overload, ab definition begins",
    color: "#FFB347",
    calories: "2,900",
    protein: "210g",
    carbs: "240g",
    fats: "90g",
    note: "Increase weights each week. Rest times tighter. Volume goes up.",
    days: {
      Monday: {
        tag: "PUSH",
        focus: "Chest & Shoulders — Hypertrophy",
        exercises: [
          { name: "Incline DB Press", sets: "5", reps: "8–10", rest: "90s", tip: "Heavier than Phase 1" },
          { name: "Flat DB Fly", sets: "4", reps: "12", rest: "75s", tip: "Deep stretch, slow eccentric" },
          { name: "DB Arnold Press", sets: "4", reps: "10", rest: "75s", tip: "Rotate through full range" },
          { name: "DB Front Raise", sets: "3", reps: "12", rest: "60s", tip: "Anterior delt isolation" },
          { name: "DB Close-Grip Press (bench)", sets: "3", reps: "12", rest: "60s", tip: "Elbows in for triceps" },
          { name: "Ab Machine Crunch", sets: "5", reps: "20", rest: "40s", tip: "Add weight if possible" },
        ],
      },
      Tuesday: {
        tag: "PULL",
        focus: "Back & Biceps — Hypertrophy",
        exercises: [
          { name: "DB Bent-Over Row", sets: "5", reps: "8–10", rest: "90s", tip: "Go heavier" },
          { name: "Incline DB Row (chest on bench)", sets: "4", reps: "12", rest: "75s", tip: "Great lat stretch" },
          { name: "DB Shrug", sets: "3", reps: "15", rest: "60s", tip: "Trap builder" },
          { name: "DB Preacher Curl (knee as pad)", sets: "4", reps: "10", rest: "60s", tip: "Isolate the peak" },
          { name: "DB Concentration Curl", sets: "3", reps: "12", rest: "60s", tip: "Elbow on inner thigh" },
          { name: "Hanging Knee Raise / V-Sit", sets: "4", reps: "15", rest: "45s", tip: "Floor or bench" },
        ],
      },
      Thursday: {
        tag: "LEGS",
        focus: "Legs — Volume & Strength",
        exercises: [
          { name: "DB Squat (heels elevated)", sets: "5", reps: "10–12", rest: "90s", tip: "Books under heels if needed" },
          { name: "DB Romanian Deadlift", sets: "4", reps: "10", rest: "90s", tip: "Feel the stretch" },
          { name: "DB Walking Lunge", sets: "4", reps: "12/leg", rest: "75s", tip: "Long stride" },
          { name: "DB Step-Up (bench)", sets: "3", reps: "12/leg", rest: "60s", tip: "Drive through heel" },
          { name: "DB Hip Thrust (bench)", sets: "4", reps: "15", rest: "60s", tip: "Glute squeeze at top" },
          { name: "Ab Machine + Oblique Crunch", sets: "4", reps: "20", rest: "40s", tip: "Alternate sides" },
        ],
      },
      Saturday: {
        tag: "PUSH/PULL",
        focus: "Upper Body Superset Day",
        exercises: [
          { name: "Superset: DB Press + Row", sets: "4", reps: "10+10", rest: "90s", tip: "No rest between exercises" },
          { name: "Superset: Arnold + Bent Row", sets: "3", reps: "10+10", rest: "75s", tip: "Feel the pump" },
          { name: "Superset: Fly + Reverse Fly", sets: "3", reps: "12+12", rest: "60s", tip: "Chest + rear delt" },
          { name: "Superset: Curl + Kickback", sets: "3", reps: "12+12", rest: "60s", tip: "Bi + Tri together" },
          { name: "Ab Machine Burnout", sets: "5", reps: "25", rest: "30s", tip: "Minimal rest, max burn" },
          { name: "Plank + Side Plank", sets: "3", reps: "45s each", rest: "30s", tip: "Full core circuit" },
        ],
      },
    },
    meals: {
      breakfast: { name: "Steak & Eggs + Oats", kcal: "740", p: "55g", c: "58g", f: "28g", items: "150g lean steak · 3 eggs · ½ cup oats · black coffee" },
      lunch: { name: "Ground Turkey Rice Bowl", kcal: "780", p: "65g", c: "75g", f: "18g", items: "250g ground turkey · 1.5 cups rice · spinach · salsa · lime" },
      snack: { name: "Cottage Cheese + Seeds", kcal: "320", p: "32g", c: "14g", f: "12g", items: "250g cottage cheese · pumpkin seeds · berries (small handful)" },
      dinner: { name: "Beef + Roasted Veg", kcal: "760", p: "58g", c: "52g", f: "26g", items: "220g lean ground beef · roasted zucchini, peppers, onion · quinoa" },
      preworkout: { name: "Rice Cakes + Peanut Butter", kcal: "360", p: "14g", c: "44g", f: "14g", items: "3 rice cakes · 2 tbsp natural PB · 1 glass whole milk" },
    },
  },
  {
    id: "phase3",
    label: "PHASE 3",
    title: "Peak & Define",
    weeks: "Weeks 9–12",
    goal: "Maximize size, etch the six-pack, hit 160 lbs lean",
    color: "#A8E063",
    calories: "2,800",
    protein: "220g",
    carbs: "200g",
    fats: "88g",
    note: "Slight carb reduction to start revealing abs. Keep protein high to protect muscle.",
    days: {
      Monday: {
        tag: "CHEST",
        focus: "Chest Specialization + Core",
        exercises: [
          { name: "Incline DB Press", sets: "5", reps: "6–8", rest: "2min", tip: "Max weight — push for PRs" },
          { name: "Flat DB Press", sets: "4", reps: "8–10", rest: "90s", tip: "Controlled descent" },
          { name: "Incline DB Fly", sets: "3", reps: "12", rest: "75s", tip: "Deep chest stretch" },
          { name: "DB Pullover (bench)", sets: "3", reps: "12", rest: "60s", tip: "Expands ribcage, serratus" },
          { name: "Ab Machine — weighted", sets: "5", reps: "15", rest: "45s", tip: "Add resistance plate if possible" },
          { name: "Bicycle Crunch (floor)", sets: "4", reps: "30", rest: "30s", tip: "Slow, feel the obliques" },
        ],
      },
      Tuesday: {
        tag: "BACK + BI",
        focus: "Back Thickness + Bicep Peak",
        exercises: [
          { name: "DB Bent-Over Row", sets: "5", reps: "6–8", rest: "2min", tip: "Heaviest you can handle" },
          { name: "DB Meadows Row (foot on bench)", sets: "4", reps: "10", rest: "90s", tip: "Single-arm, full stretch" },
          { name: "Incline DB Row", sets: "3", reps: "12", rest: "75s", tip: "Chest on incline bench" },
          { name: "DB Curl + Drag Curl", sets: "4", reps: "8+8", rest: "60s", tip: "Peak contraction focus" },
          { name: "Reverse Curl", sets: "3", reps: "12", rest: "60s", tip: "Brachialis + forearm" },
          { name: "Hanging Leg Raise / V-Sit", sets: "5", reps: "15", rest: "40s", tip: "Lower abs key for six-pack" },
        ],
      },
      Thursday: {
        tag: "LEGS + GLUTES",
        focus: "Leg Strength + Power",
        exercises: [
          { name: "DB Bulgarian Split Squat", sets: "4", reps: "8/leg", rest: "2min", tip: "Rear foot on bench" },
          { name: "DB Romanian Deadlift", sets: "4", reps: "8", rest: "90s", tip: "Go heavy, slow eccentric" },
          { name: "DB Goblet Squat (pause)", sets: "3", reps: "10", rest: "75s", tip: "2-sec pause at bottom" },
          { name: "DB Hip Thrust", sets: "4", reps: "12", rest: "60s", tip: "Drive hips up explosively" },
          { name: "DB Jump Squat", sets: "3", reps: "10", rest: "60s", tip: "Explosive power" },
          { name: "Ab Machine + Floor Crunch", sets: "5", reps: "20+20", rest: "30s", tip: "Superset — no rest" },
        ],
      },
      Saturday: {
        tag: "SHOULDERS + CORE",
        focus: "Boulder Shoulders + Six-Pack Day",
        exercises: [
          { name: "DB Seated Press", sets: "5", reps: "8", rest: "90s", tip: "Max weight seated" },
          { name: "DB Lateral Raise Drop Set", sets: "4", reps: "10→15→20", rest: "75s", tip: "Drop weight each set" },
          { name: "DB Upright Row", sets: "3", reps: "12", rest: "60s", tip: "Elbows high, traps+medial delt" },
          { name: "DB Rear Delt Fly", sets: "3", reps: "15", rest: "60s", tip: "Bent over, arms wide" },
          { name: "Ab Machine — heavy sets", sets: "5", reps: "12", rest: "45s", tip: "Treat like strength training" },
          { name: "Full Core Circuit", sets: "3", reps: "1 round", rest: "60s", tip: "Plank 45s · Leg raise ×15 · Bicycle ×20" },
        ],
      },
    },
    meals: {
      breakfast: { name: "High-Protein Egg Scramble", kcal: "680", p: "58g", c: "28g", f: "34g", items: "6 eggs · 100g smoked salmon · spinach · ½ avocado" },
      lunch: { name: "Chicken & Quinoa Bowl", kcal: "720", p: "62g", c: "64g", f: "16g", items: "240g grilled chicken · 1 cup quinoa · roasted veg · lemon tahini" },
      snack: { name: "Beef Jerky + Hard Boiled Eggs", kcal: "310", p: "38g", c: "8g", f: "12g", items: "50g lean jerky · 3 hard-boiled eggs · black coffee" },
      dinner: { name: "Shrimp + Cauliflower Rice", kcal: "560", p: "52g", c: "22g", f: "24g", items: "250g shrimp · cauliflower rice · garlic · lime · coconut aminos" },
      preworkout: { name: "Whey Shake + Banana", kcal: "380", p: "34g", c: "48g", f: "4g", items: "1.5 scoops whey · almond milk · 1 banana · ice" },
    },
  },
];

const MEAL_ORDER = ["breakfast", "preworkout", "lunch", "snack", "dinner"];
const MEAL_LABELS = { breakfast: "Breakfast", lunch: "Lunch", snack: "Snack", dinner: "Dinner", preworkout: "Pre-Workout" };
const DAY_ORDER = ["Monday", "Tuesday", "Thursday", "Saturday"];
const REST_DAYS = ["Wednesday", "Friday", "Sunday"];

// Parse the leading integer out of a sets string ("4", "5", "3" ...) → number of trackable sets
function setCount(setsStr) {
  const m = String(setsStr).match(/\d+/);
  return m ? Math.min(parseInt(m[0], 10), 8) : 0;
}

Object.assign(window, { PHASES, MEAL_ORDER, MEAL_LABELS, DAY_ORDER, REST_DAYS, setCount });
