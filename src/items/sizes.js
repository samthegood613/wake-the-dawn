/* ===== SIZES: one ruler for every room. Sam, 1 January 2027: "We consistently have this sizing issue, how can we write it in?" =====
   Nobody types how big a person or a cup is. I say where it stands, and the ruler says how big that is.
   In a painting, everything as high as the painter's eye is on one line, however far away it is. So a room needs two numbers:
     eye   where that line is in the painting (where the floorboards, the cornice and the door would all meet)
     up    how high the painter's eye is above the floor, in centimetres. Measured from something known: a table is 75, a worktop 90, a chair 85, a door 205
   and the size of a centimetre, for something standing on the floor at y, is (y-eye)/up.
     tops  tables and shelves: [left, back edge, right, front edge, how high it is]. Or the last is two numbers: the floor under the back edge, and under the front edge
     cm    for a close picture of one table, shelf or cupboard: how big a centimetre is anywhere in it
     pews  people sit here, sunk behind the row in front of them
     mark  for a room that is drawn in code: a piece of its drawing that no other room has. y is then the y of the drawing
     skip  a map, a stage of puppets: nobody is measured
   The note behind each line is what it was measured from. A new painting of a room gets its line here, and a new thing gets its height in CM.
   tests/check_sizes.py plays any chapter and lists what is the wrong size. */
const SHULR={eye:941,up:233,pews:1,tops:[[430,985,640,1012,1039,1039]]},
RULER={
 /* our home. In the living room the door says 2.2 at 648 and the chairs 2.6 at 716; in the kitchen the worktop says 1.8 at 648 */
 living:{eye:387,up:116,tops:[[340,200,480,440,620,620],[459,455,736,512,579,718],[770,490,996,512,55]]},kit:{eye:387,up:142,tops:[[275,462,1010,486,592,657],[-400,801,1600,1400,971,971]]},
 bed:{eye:355,up:131,tops:[[206,445,306,470,58],[286,471,560,520,58]]},bath:{eye:370,up:121,tops:[[168,440,366,466,80]]},
 home2:{eye:392,up:130,tops:[[338,470,842,506,560,650]]},meal3:{eye:431,up:116,tops:[[200,560,1110,880,82]]},melaveh:{eye:431,up:116,tops:[[200,560,1110,880,82]]},
 /* close to a table */
 ml_home:{eye:152,up:206,tops:[[0,895,900,1260,75]]},ml_many:{eye:287,up:159,tops:[[140,430,770,765,75]]},ez_lunch:{eye:287,up:159,tops:[[140,430,770,765,75]]},ez_sup:{eye:330,up:185,tops:[[0,750,900,1250,75]]},egg_floor:{cm:12.5},ml_suk:{eye:-40,up:220,tops:[[0,660,900,1230,75]]},
 /* the sukkah at night: the table's sides meet at 231, and its far plate says 6.4, his glass 8.7 */
 suk_ne:{eye:231,up:163,tops:[[0,846,900,1378,75]]},suk_nn:{eye:231,up:163,tops:[[0,846,900,1378,75]]},
 ntab:{eye:142,up:168,tops:[[0,640,900,1210,75]]},ntab_n:{eye:142,up:168,tops:[[0,640,900,1210,75]]},ntab_gn:{eye:142,up:168,tops:[[0,640,900,1210,75]]},ntab_g:{eye:142,up:168,tops:[[0,640,900,1210,75]]},npour:{cm:13},
 sh_counter:{cm:9},hv_board:{cm:7.5},fr_open:{cm:6.5},jshop:{eye:200,up:180,tops:[[0,840,900,1280,72]]},
 /* outside. The bench in the park is 90 and the women far off agree; in the street the front door says .5 at 624 and the garden wall 1 at 744; at the shul, the arch and the gateposts */
 park:{eye:328,up:140},pond:{eye:273,up:140},street:{eye:504,up:240},out:{eye:477,up:185},noadoor:{eye:793,up:111},
 /* Ezra's street: the edges of his path meet at 692, and his door says 1.76 at the bottom of his steps */
 ezdoor:{eye:692,up:124},
 yd:{eye:830,up:159},yn:{eye:830,up:159},sukday:{eye:661,up:140,tops:[[190,755,620,812,75]]},
 chup:{eye:409,up:257},/* the poles and the little table, which is where people stand. The chairs in front are painted smaller */
 /* in shul, from the pews (95): .96 at 1181 and 2.3 at 1480. The steps of the ark are painted bigger than the pews beside them, so they are measured from the ark */
 shul_door:{eye:800,up:158},/* the doors behind us on Friday night */shul3:SHULR,shul_dawn:SHULR,shul_wd:SHULR,shul_sh:SHULR,shul_yt:SHULR,shul_hh:SHULR,shul_sn:SHULR,shul_sf:SHULR,
 shul_aisle:{eye:453,up:227},shav:{eye:827,up:175},
 /* halls and shops */
 hall:{eye:496,up:312},kiddush:{eye:640,up:215,tops:[[60,800,480,930,75],[870,800,1300,930,75]]},aisle:{eye:595,up:145,tops:[[270,830,650,1075,1204,1204]]},nr_bed:{eye:567,up:125},nr_kit:{eye:567,up:125},nr_open:{eye:567,up:125},hshop:{eye:400,up:165},
 work:{eye:620,up:157,tops:[[0,880,900,1080,75]]},bed_m1:{eye:620,up:105,tops:[[80,800,300,870,900,980]]},bed_m1s:{eye:620,up:105,tops:[[80,800,300,870,900,980]]},bed_m2:{eye:480,up:170},/* their bedroom: the bedside table is 60 and the bench 45 */
 dlight:{eye:420,up:136,tops:[[150,600,520,690,900,915]]},purt:{eye:-190,up:213,tops:[[0,560,900,1130,75]]},/* the man at the candles, and the wine bottle */
 tu_gard:{eye:368,up:206},/* the shul's garden: the door is 89 high at 457, and the wall by the gate comes out at a metre */
 cs_shop:{eye:551,up:171},/* the clothes shop: the counter is 95, and its front corner and its back corner meet the eye line at 551 */
 rc_porch:{eye:766,up:140,tops:[[200,860,380,890,49]]},/* the shul porch at night: the door is 205 and its step 40, and the roof and the kerb meet at 766. Its top step is where I stand in the doorway */
 cs_lab:{skip:1},cs_wood:{skip:1},win_sun:{skip:1},win_dusk:{skip:1},win_star:{skip:1},/* looked at from above, and through my window */
 nb_door:{eye:356,up:150},/* our neighbour's door: she is 165, on her doorstep at 1457 */
 town:{skip:1},map:{skip:1},theatre:{skip:1},sky3:{skip:1},hanuk:{skip:1},rabbi6:{skip:1},hv_hands:{skip:1},
 /* drawn in code */
 balcony:{mark:'M-3000 596H4000V610H-3000Z',eye:390,up:120},
 candle_window:{mark:'M262 90H538V300H262Z',eye:500,up:160,tops:[[240,686,560,706,862,862]]},
 yz_side:{eye:740,up:149},kip_side:{mark:'M-2000 470H3000V650H-2000Z',eye:250,up:257},cst_map:{skip:1},/* the cottage: the worktop is 90 high, so 3.9 to a centimetre on the hob, and 5.8 on our table in front */cot_kit:{eye:-640,up:318},car_seat:{mark:'id="ws7"',cm:8.3}
 ,hs_wait:{w:1024,eye:445,up:141,tops:[[-3000,1310,4000,1536,1299,1299]]},hs_nurs:{w:1024,eye:562,up:141,tops:[[0,640,270,840,65],[760,640,1024,840,65],[780,230,1024,400,1000]]}/* the hospital: the door is 205 at 796, and a cot 95 at 1092 */
 ,stp_n:{w:1024,eye:407,up:219},stp_d:{w:1024,eye:407,up:219}/* the steps of the shul: the door is 205 at 655 */,ruth:{skip:1}
 ,yich:{w:900,eye:620,up:113}/* the chairs are 90 */
 ,ketu:{w:900,eye:575,up:165}
 ,se_mine:{w:1024,eye:560,up:150,tops:[[30,850,860,1540,1229,2379]]},se_table:{w:1024,eye:560,up:150},se_lean:{w:1024,eye:560,up:150},se_story:{w:1024,eye:560,up:150,tops:[[30,850,860,1540,1229,2379]]},se_meal:{w:1024,eye:560,up:150},se_door:{w:1024,eye:560,up:150}
 ,tw_wall:{skip:1},tw_wall1:{skip:1},near:{cm:10},mz_door:{mark:'id="mz_door"',cm:5.2},tw_book:{mark:"id=\"tw_book\"",cm:17},ah_flats:{mark:'id="ah_flats"',cm:1.36},ah_lane:{mark:'id="ah_lane"',eye:137,up:274},tw_bedside:{mark:"id=\"tw_bedside\"",cm:9}
 ,sv_room:{w:2740,eye:560,up:252,tops:[[0,1060,2740,1135,1272,1379],[680,1180,2000,1290,1449,1559]]},mikveh:{w:800,eye:250,up:240,tops:[[490,545,800,640,613,730]]}
 /* the second seder: the table is as big as the one above, and the people sit, or stand, behind it */
 ,s2:{mark:'id="s2tab"',eye:560,up:150,pews:1,tops:[[-300,850,1324,1540,1229,2379]]}
 ,er_map:{skip:1},er_box:{skip:1},er_sea:{mark:"id=\"er_sea\"",cm:2.6},er_road:{mark:"id=\"er_road\"",cm:2.3},er_tel:{mark:"id=\"er_tel\"",cm:1.4},er_bank:{mark:"id=\"er_bank\"",cm:2.6}/* the eruv */
 ,fb_room:{mark:'id="fb_room"',eye:430,up:165,tops:[[20,640,290,690,75]]},fb_hatch:{mark:'id="fb_hatch"',eye:330,up:185,tops:[[-400,560,1200,700,95]]},fb_door:{mark:'id="fb_door"',eye:370,up:150}
 ,sc_hall:{mark:'id="sc_hall"',eye:420,up:165},sc_abc:{mark:'id="sc_abc"',eye:420,up:165},sc_room:{mark:'id="sc_room"',eye:377,up:150}};
for(const r of['living','kit','bed','bath'])RULER[r+'_n']=RULER[r];/* the same rooms at night */
/* how tall each picture is, from its lowest ink to its highest, in centimetres. Where a picture has air round it (an apple, a glass), the air is counted. A name that ends in * is for all the pictures that begin that way */
const CM={'w_*':165,'w_pstretch':173,'m_*':177,'m_pstretch':185,m_bike:195,'fm_*':172,'fd_*':174,'mom_*':165,pieter:172,norm:172,
 'ez*':177,'josh_*':177,ari_sh:175,'leah_*':165,'noa*':165,noadoor:0,'rb_*':178,'fm*':175,'gm*':175,'bm*':175,'fw*':163,'gw*':163,'bw*':163,wd_m:177,wd_mw:177,wd_w:165,wd_wv:165,dn_w:172,dn_n:170,dn_m:182,dn_e:187,'ch_*':140,'sv_up_*':177,
 /* in shul: standing to the floor, and from behind a pew */
 'km?l*':177,'kw?l*':165,adon0:150,adon1:140,adon2:141,adon3:134,adon4:123,
 /* for what is drawn in code: tallAt(room,'baby',x,y) */
 baby:50,child:120,'kd*':118,tu_k0:120,tu_k1:115,tu_k2:122,tu_k3:118,tu_k4:119,tu_hole:0,'fs_*':0,'ft_*':0,fu_green:4,'sho_*':179,bp_clay:10,bp_pan:12,bp_glass:11,bp_pot0:0,bp_tong:0,bp_fork:19,bp_foilc:0,basket:45,cot:95,carseat:60,chair:85,table:75,worktop:90,door:205,pew:95,
 pretzel:62,'dog*':62,car2_s:150,cr_est:150,ke_egg:6,'ke_tray*':9,ke_gl:11,ke_ok:11,ke_red:11,ke_plate:14,'ke_pan*':22,'ke_dog*':12,kl_head:24,kl_vin:22,kl_bas:16,'kl_*':20,cr_van:155,cr_bak:140,'car0_*':150,coffee_mach:40,milk_jug:11,bbq_grid:45,car2_f:150,car2_b:150,'car_m_*':195,'car_w_*':165,carbig_m:130,carbig_w:165,bike:107,
 cool_o:55,cool_s:37,pl_red4:18,meat_sl:16,kn_brd:15,sh_wine:31,hv_wine:31,sh_kcup:13,'hv_cup*':13,jcup:14,sh_candles0:38,sh_candles1:40,cand:22,hanuk:26,sh_challot_cover:26,sh_challot_cut:26,sh_challot:25,ml_cov:17,ml_two:16,ml_cut:13,rh_cov:20,rh_two:20,rh_cut:20,rh_honey:12,rh_apple:13,
 ml_chick:13,ml_soup:19,ml_salad:12,sh_salad:12,ml_salt:9,sh_salt:9,'br*':21,'ap*':9.5,'ba*':14,bath:0,bath_n:0,'yo*':12,'oj*':13,'gl*':14,'ru*':17,rusk:5,rusk2:5,bagel:9.5,dnut:8,sv_past:20,tw_guavas:16,
 hv_candle0:25,hv_candle1:28,hv_match:9,hv_clove:11,hv_cinn:9,hv_box:12,hv_mint:11,sh_tissues:17,sh_tv:80,sh_urn:42,sh_urn_open:34,
 k_pot:20,k_pot_r:22,k_pot_s:22,k_pot_t:22,'k_bowl*':20,'k_mug*':11,'k_spoon*':24,rjar:18,p_crack:20,p_chee:11,p_juice:21,p_sweet:20,trol:62,
 'tea_cup*':14,'tea_saucer*':8.5,tea_tin:14,tea_jar:15,tea_sugar:12,tea_jug:11,tea_bag:6,o_natla:12,o_basin:24,o_siddur:21,o_bag:27,o_tefillin:20,o_tallit:27,o_lulav:80,o_shofar:21,o_clock:14,o_keys:9,o_kippah:12,phone:10,mez:15,tw_rail:160,drei:6,jug:20
 ,ez2:176,noa1:164,leah_sh:163,rb_show:175,sh_urn_lid:5,hv_cup0:13,hv_cup1:13,sh_cup:8,sh_tbag:5,yt_cake:11,fy_fal:9,fy_fish:13,fy_pud:13,fy_ches:11
 ,o_toast:21.8,ml_bur:21.7,m_tal:189,'tr_*':165,pa_rf:174,pa_df:174,pa_rm:164,pa_dm:164,pc_rf:174,pc_df:174,pc_rm:164,pc_dm:164,'bk_rf*':174,'bk_df*':174,'bk_rm*':164,'bk_dm*':164,'bk_m*':177,'bk_w*':165,'pl_*':176,'sb_*':174,wt_e:176,wt_c:172,fm2:176,wgran:130,kn_m:135,kn_w:165,'hfm*':176,'hbm*':176,'hfw*':163,'hbw*':163,'lf_*':258
 ,k_bowl:13,m_cv:17.5,w_cv:16.5,'km1l_x*':177
 ,fu_banana:4,fu_fig:3.6,'fu_*':5,yo0:8.5,o_gragger:16
 ,tb_plate:24,tb_egg:6.5,tb_lentils:7,tb_bread:7,tb_apple:8,tb_cushion:22,tb_book:15,tb_torch:10,tb_leather:20,tb_canvas:20,tb_rubber:18
 ,yt_hob:58.5,yt_pot0:22,yt_soup0:22,yt_soup1:22,yt_stew:22,yt_sauce:27,yt_kettle:18,yt_candle:24,yt_eggs:12,pf_eggs:11,yt_fish:12,yt_rice:12,yt_noodles:12,yt_bread:11,se_m:128,se_w:128,se_cup0:15,se_cup1:15,se_salt:10,se_matzot:14.7,se_matza:11.5,se_cover:12,se_big:12.2,se_small:9,se_spud:6,se_potato:10.4,se_dish:10.4,se_korech:11.5,se_afik:10.5,se_leaf:7,se_plate:37,se_cush:19,se_sauc:5.8,se_book:8.6,se_chick:18,se_salad:13.5,se_beans:13.5
 ,bf_bread:12,bf_slice:8,bf_bisc:7,bf_rusk:6,bf_crumbs:3,bf_pasta:24,bf_beer:24,bf_bottle:24,bf_flakes:10,bf_flour:18,bf_rice:10,bf_lentils:10,bf_tin:13,bf_matza:18,bf_eggs:9,bf_potato:10,bf_sack:28,bk_foil:12,bk_kettle:24,bk_pot:22,bk_cloth:9,bk_spray:26,bp_trays:42
 ,sid_open:24,tw_jersey:85,tw_socks:42,tw_rail0:160
 ,'su_*':130,'co_*':130/* on a hanger, from the hook to the hem */,rc_dance:184,rc_moon1:0,rc_moon2:0,rc_cloud1:0,rc_cloud2:0,cs_ceil:0,cs_till:0
 ,'gm_*':177,gm0:177,gm1:177,gm2:177,gm3:177,'bm_*':177,'bw_*':177,'bs_*':177,s2_cloth:0,s2_egg:0,s2_zeroa:0,s2_maror:0,s2_charoset:0,s2_chaz:0,kd5:118,kd0:116,kd2:118,kd3:122,kd4:118};
const cmOf=n=>{if(n in CM)return CM[n];const k=Object.keys(CM).find(k=>/[*?]/.test(k)&&new RegExp('^'+k.replace('?','.').replace('*','.*')+'$').test(n));return k?CM[k]:0},
 /* pixels to a centimetre, for something that stands at x,y in that room: on a table if that's where x,y is, and if not on the floor */
 cmAt=(room,x,y,floor)=>{const R=RULER[room];if(R.cm)return R.cm;const t=floor?0:(R.tops||[]).find(t=>x>=t[0]&&x<=t[2]&&y>=t[1]-4&&y<=t[3]+4);return!t?(y-R.eye)/R.up:t.length<6?(y-R.eye)/(R.up-t[4]):(t[4]+(t[5]-t[4])*Math.max(0,Math.min(1,(y-t[1])/(t[3]-t[1])))-R.eye)/R.up},
 /* how tall a picture is there. A thing under 16cm may be a third bigger, so that it can be told apart on a phone */
 tallAt=(room,n,x,y,floor)=>cmOf(n)*cmAt(room,x,y,floor)*(cmOf(n)<16?1.3:1),
 /* on a table or shelf seen close to, s pixels to a centimetre. Put the things in a group with data-cm="s", so that they can be checked */
 nearAt=(s,n,x,y)=>prop7(n,x,y,cmOf(n)*s*(cmOf(n)<16?1.3:1)*META[n][0]/META[n][1]),
 whoAt=(room,n,x,y)=>stand7(n,x,y,tallAt(room,n,x,y,1))+(room==='street'&&/^w_stand/.test(n)&&S.who==='w'&&treat('coat')?coatOn(n,x,y,tallAt(room,n,x,y,1)):''),
 thingAt=(room,n,x,y,floor)=>prop7(n,x,y,tallAt(room,n,x,y,floor)*META[n][0]/META[n][1]);
/* walking through our home, I'm as tall as the ruler says */
if(typeof document!=='undefined'){for(const r of['bed','bath','living','kit'])Object.defineProperty(TALL,r,{get:()=>Math.round(tallAt(r,(S.who||'m')+'_stand',0,FEET[r],1))});
/* when a panel opens or closes, a picture that fills the screen makes room for it, or takes the room back */
new MutationObserver(()=>{if(mode==='shul'&&shulFit&&!Z)refit()}).observe($('#panel'),{childList:true})}/* the checker reads this file outside the game, where there's no page */
/* tests/check_sizes.py is watching, and needs to know which picture is which */
if(window.sizeIt)Object.assign(window,{IMG_:IMG,META_:META});
