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
 shav:{w:900,eye:720,up:154},
 street:{w:1190,eye:504,up:240},                                                        /* the doors over the garden walls are 205 */
 chup:{w:900,eye:409,up:257},                                                           /* the front poles of the chuppah are 280 */
 ketu:{w:900,eye:575,up:165},hall:{w:900,eye:496,up:312},                               /* the chairs of the hall are 88 */
 bed_m1:{w:1300,eye:620,up:105,tops:[[80,800,300,870,900,980]]},bed_m1s:{w:1300,eye:620,up:105,tops:[[80,800,300,870,900,980]]},/* the bed is 160 wide, its table 60 */
 noadoor:{w:900,eye:728,up:125},nr_kit:{w:900,eye:597,up:118}};                         /* their doors are 205 *//* the basin's cabinet is 85, the top of the toilet 80 */
/* how tall each picture is, from its lowest ink to its highest, in centimetres. A name that ends in * is for all the pictures that begin that way */
const CM={'w_*':165,'m_*':177,'fm_*':172,'fd_*':174,'mom_*':165,pieter:172,norm:172,
 sh_wine:31,sh_kcup:13,sh_candles0:38,sh_candles1:40,sh_challot_cover:26,sh_challot_cut:26,sh_challot:25,cand:22,
 ez2:176,noa1:164,leah_sh:163,ari_sh:175,rb_show:175,sh_salt:9,sh_salad:12,ml_chick:13,ml_salad:12,ml_cut:13,ml_two:16,ml_cov:17,sh_urn:42,sh_urn_open:34,sh_urn_lid:5,sh_tissues:17,hv_cup0:13,hv_cup1:13,ml_salt:9,o_natla:12,sh_cup:8,sh_tbag:5,yt_cake:11,'tea_cup*':14,tea_bag:6,tea_tin:11,o_toast:21.8,o_siddur:21,o_tallit:26,o_bag:28,ml_bur:21.7,'ru*':18.5,'ap*':8.2,'oj*':7.6,car2_s:135,
 /* the wedding. kn_m is down on one knee, wgran is sitting, dn_w and dn_n have a hand in the air, and lf_ is somebody held up on a chair */
 m_tal:189,wd_m:177,wd_mw:177,wd_w:165,wd_wv:165,'tr_*':165,'rb_*':175,pa_rf:174,pa_df:174,pa_rm:164,pa_dm:164,pc_rf:174,pc_df:174,pc_rm:164,pc_dm:164,
 'bk_rf*':174,'bk_df*':174,'bk_rm*':164,'bk_dm*':164,'bk_m*':177,'bk_w*':165,'pl_*':176,'sb_*':174,wt_e:176,wt_c:172,fm2:176,'fw*':163,'noa*':164,wgran:130,kn_m:135,kn_w:165,
 'gw*':163,'gm*':174,'hfm*':176,'hbm*':176,'hfw*':163,'hbw*':163,dn_m:177,dn_e:176,dn_w:175,dn_n:172,'lf_*':258};
const cmOf=n=>{if(CM[n])return CM[n];const k=Object.keys(CM).find(k=>k.endsWith('*')&&n.startsWith(k.slice(0,-1)));return k?CM[k]:0},
 /* pixels to a centimetre, for something that stands at x,y in that room: on a table if that's where x,y is, and if not on the floor */
 cmAt=(room,x,y,floor)=>{const R=RULER[room],t=floor?0:(R.tops||[]).find(t=>x>=t[0]&&x<=t[2]&&y>=t[1]-4&&y<=t[3]+4);return((t?t[4]+(t[5]-t[4])*Math.max(0,Math.min(1,(y-t[1])/(t[3]-t[1]))):y)-R.eye)/R.up},
 /* how tall a picture is there. A thing under 16cm may be a third bigger, so that it can be told apart on a phone */
 tallAt=(room,n,x,y,floor)=>cmOf(n)*cmAt(room,x,y,floor)*(cmOf(n)<16?1.3:1),
  /* on a table or shelf seen close to, s pixels to a centimetre. Put the things in a group with data-cm="s", so that they can be checked */
 nearAt=(s,n,x,y)=>prop7(n,x,y,cmOf(n)*s*(cmOf(n)<16?1.3:1)*META[n][0]/META[n][1]),
 whoAt=(room,n,x,y)=>stand7(n,x,y,tallAt(room,n,x,y,1)),
 thingAt=(room,n,x,y,floor)=>prop7(n,x,y,tallAt(room,n,x,y,floor)*META[n][0]/META[n][1]);
