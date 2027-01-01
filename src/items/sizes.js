/* ===== SIZES: one ruler for every room. Sam, 1 January 2027: "We consistently have this sizing issue, how can we write it in?" =====
   Nobody types how big a person or a cup is. I say where it stands, and the ruler says how big that is.
   In a painting, everything as high as the painter's eye is on one line, however far away it is. So a room needs two numbers:
     eye   where that line is in the painting (where the floorboards, the cornice and the door would all meet)
     up    how high the painter's eye is above the floor, in centimetres. Measured from something known: a table is 75, a chair 85, a door 205
   and the size of a centimetre, for something standing on the floor at y, is (y-eye)/up.
     w     how wide the picture is drawn, if it isn't 1200
     tops  tables and shelves: [left, back edge, right, front edge, the floor under the back edge, the floor under the front edge]
   A new painting of a room gets its line here, and a new thing gets its height in CM. tests/check_sizes.py plays any chapter and lists what is the wrong size. */
const RULER={home2:{eye:392,up:130,tops:[[338,470,842,506,560,650]]},
 living:{eye:387,up:116,tops:[[459,455,736,512,579,718]]},                              /* the front door is 205, the table 75 */
 kit:{eye:387,up:142,tops:[[275,462,1010,486,592,657]]},                                /* the worktop is 90 */
 bed:{w:800,eye:388,up:100},                                                            /* the bed is 160 wide, its table 55 */
 bath:{w:533,eye:373,up:130,tops:[[168,438,364,464,560,636],[440,480,520,500,651,703],[178,520,357,568,660,690]]},
 /* out of doors, the hall and the table at the shiur, for Shabbat day and Rosh Hashanah. Measured from the front door, a door, the bench, a front door and the tables */
 street:{eye:504,up:240},out:{eye:477,up:185},park:{eye:328,up:140},pond:{eye:273,up:140},noadoor:{eye:793,up:111},kiddush:{w:1300,eye:640,up:215},
 /* the hall of the sheva brachot and the brit. Measured from the men who come forward there, and the sill of 75 under its windows */
 sv_room:{w:2740,eye:560,up:252,tops:[[0,1060,2740,1135,1272,1379],[680,1180,1570,1290,1449,1559]]},
 /* the kelim mikveh. Measured from the bench, 45 high */
 mikveh:{w:800,eye:250,up:240,tops:[[490,545,800,640,613,730]]},
 shav:{w:900,eye:720,up:154}};/* the basin's cabinet is 85, the top of the toilet 80 */
/* how tall each picture is, from its lowest ink to its highest, in centimetres. A name that ends in * is for all the pictures that begin that way */
const CM={'w_*':165,'m_*':177,'fm_*':172,'fd_*':174,'mom_*':165,pieter:172,norm:172,
 sh_wine:31,sh_kcup:13,sh_candles0:38,sh_candles1:40,sh_challot_cover:26,sh_challot_cut:26,sh_challot:25,cand:22,
 ez2:176,noa1:164,leah_sh:163,ari_sh:175,rb_show:175,sh_salt:9,sh_salad:12,ml_chick:13,ml_salad:12,ml_cut:13,ml_two:16,ml_cov:17,sh_urn:42,sh_urn_open:34,sh_urn_lid:5,sh_tissues:17,hv_cup0:13,hv_cup1:13,ml_salt:9,o_natla:12,sh_cup:8,sh_tbag:5,yt_cake:11,'tea_cup*':14,tea_bag:6,
 /* Shabbat day and Rosh Hashanah */
 'gm_*':177,gm0:177,gm1:177,gm2:177,gm3:177,'fm*':175,'fw*':165,'noa*':165,adon1:132,'bm_*':177,'bw_*':177,'bs_*':177,
 'ez*':177,'rb_*':178,'dog*':62,hv_wine:31,hv_candle1:28,hv_box:12,o_siddur:21,k_pot_r:22,'ap*':9.5,'gl*':14,o_shofar:21};
const cmOf=n=>{if(CM[n])return CM[n];const k=Object.keys(CM).find(k=>k.endsWith('*')&&n.startsWith(k.slice(0,-1)));return k?CM[k]:0},
 /* pixels to a centimetre, for something that stands at x,y in that room: on a table if that's where x,y is, and if not on the floor */
 cmAt=(room,x,y,floor)=>{const R=RULER[room],t=floor?0:(R.tops||[]).find(t=>x>=t[0]&&x<=t[2]&&y>=t[1]-4&&y<=t[3]+4);return((t?t[4]+(t[5]-t[4])*Math.max(0,Math.min(1,(y-t[1])/(t[3]-t[1]))):y)-R.eye)/R.up},
 /* how tall a picture is there. A thing under 16cm may be a third bigger, so that it can be told apart on a phone */
 tallAt=(room,n,x,y,floor)=>cmOf(n)*cmAt(room,x,y,floor)*(cmOf(n)<16?1.3:1),
  /* on a table or shelf seen close to, s pixels to a centimetre. Put the things in a group with data-cm="s", so that they can be checked */
 nearAt=(s,n,x,y)=>prop7(n,x,y,cmOf(n)*s*(cmOf(n)<16?1.3:1)*META[n][0]/META[n][1]),
 whoAt=(room,n,x,y)=>stand7(n,x,y,tallAt(room,n,x,y,1)),
 thingAt=(room,n,x,y,floor)=>prop7(n,x,y,tallAt(room,n,x,y,floor)*META[n][0]/META[n][1]);
