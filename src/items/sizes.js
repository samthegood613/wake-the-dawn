/* ===== SIZES: one ruler for every room. Sam, 1 January 2027: "We consistently have this sizing issue, how can we write it in?" =====
   Nobody types how big a person or a cup is. I say where it stands, and the ruler says how big that is.
   In a painting, everything as high as the painter's eye is on one line, however far away it is. So a room needs two numbers:
     eye   where that line is in the painting (where the floorboards, the cornice and the door would all meet)
     up    how high the painter's eye is above the floor, in centimetres. Measured from something known: a table is 75, a chair 85, a door 205
   and the size of a centimetre, for something standing on the floor at y, is (y-eye)/up.
     tops  tables and shelves: [left, back edge, right, front edge, the floor under the back edge, the floor under the front edge]
   A new painting of a room gets its line here, and a new thing gets its height in CM. tests/check_sizes.py plays any chapter and lists what is the wrong size. */
const RULER={home2:{eye:392,up:130,tops:[[338,470,842,506,560,650]]},
 living:{eye:362,up:136},street:{eye:504,up:240},ml_home:{eye:152,up:206,tops:[[0,895,900,1400,1320,2114]]},/* the same measures as in the ruler for every room */
 /* Ezra's home: the painted cups are 15 (80 high at 928, 102 at 1062), and the empty chair is 93. The table comes towards me, so its front is big */
 se_mine:{eye:560,up:150,tops:[[30,850,860,1540,1229,2379]]},se_table:{eye:560,up:150},se_lean:{eye:560,up:150},se_story:{eye:560,up:150},se_meal:{eye:560,up:150},se_door:{eye:560,up:150}};
/* how tall each picture is, from its lowest ink to its highest, in centimetres. A name that ends in * is for all the pictures that begin that way */
const CM={'w_*':165,'m_*':177,'fm_*':172,'fd_*':174,'mom_*':165,pieter:172,norm:172,
 sh_wine:31,sh_kcup:13,sh_candles0:38,sh_candles1:40,sh_challot_cover:26,sh_challot_cut:26,sh_challot:25,cand:22,ml_two:25,ml_cov:25,hv_match:9,o_siddur:21,o_natla:15,'tea_cup*':15,'ez*':177,'noa*':165,'rb_*':178,'fw*':163,
 /* the seder. Its things were painted together, and the cup is 15 of them. se_m and se_w are sitting down */
 se_m:128,se_w:128,se_cup0:15,se_cup1:15,se_salt:10,se_matzot:14.7,se_matza:11.5,se_cover:12,se_big:12.2,se_small:9,se_spud:6,se_potato:10.4,se_dish:10.4,se_korech:11.5,se_afik:10.5,se_leaf:7,se_plate:37,se_cush:19,se_sauc:5.8,se_book:8.6,se_chick:18,se_salad:13.5,se_beans:13.5};
const cmOf=n=>{if(CM[n])return CM[n];const k=Object.keys(CM).find(k=>k.endsWith('*')&&n.startsWith(k.slice(0,-1)));return k?CM[k]:0},
 /* pixels to a centimetre, for something that stands at x,y in that room: on a table if that's where x,y is, and if not on the floor */
 cmAt=(room,x,y,floor)=>{const R=RULER[room],t=floor?0:(R.tops||[]).find(t=>x>=t[0]&&x<=t[2]&&y>=t[1]-4&&y<=t[3]+4);return((t?t[4]+(t[5]-t[4])*Math.max(0,Math.min(1,(y-t[1])/(t[3]-t[1]))):y)-R.eye)/R.up},
 /* how tall a picture is there. A thing under 16cm may be a third bigger, so that it can be told apart on a phone */
 tallAt=(room,n,x,y,floor)=>cmOf(n)*cmAt(room,x,y,floor)*(cmOf(n)<16?1.3:1),
 whoAt=(room,n,x,y)=>stand7(n,x,y,tallAt(room,n,x,y,1)),
 thingAt=(room,n,x,y,floor)=>prop7(n,x,y,tallAt(room,n,x,y,floor)*META[n][0]/META[n][1]);
