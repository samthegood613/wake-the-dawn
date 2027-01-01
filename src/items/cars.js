/* ===== A CAR EACH =====
   Sam's testers wanted a nicer car, "maybe a different one for each of them". Daniel's is a red coupé and Rachel's is pink with roof bars: the two a tester chose.
   Every place that draws the car asks for car2_s, car2_f or car2_b, so those three names now answer with the car of whoever I am.
   The new pictures are the same size as the old ones (tools/prep58.py), so nothing else changes. */
for(const v of['s','f','b']){const old=IMG['car2_'+v];IMG['car0_'+v]=old;META['car0_'+v]=META['car2_'+v];/* the little green car, for sale in the-twins.js */Object.defineProperty(IMG,'car2_'+v,{get:()=>IMG['car_'+(S&&S.who==='w'?'w':'m')+'_'+v]||old})}
