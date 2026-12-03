/*
	Mady By Coffee
	Powered By XXMS
	Warp NPC
*/

var bossmaps = Array(
										Array(104030001,0,"#r20级#b  蘑菇山（红蜗牛王）"), 
										Array(105040200,0,"#r35级#b  黑森林打猎场II（树妖王）"), 
										Array(260010001,0,"#r38级#b  仙人掌宝宝沙漠（大宇）"), 
										Array(104040002,0,"#r40级#b  射手训练场Ⅲ（绿水灵王）"), 
										Array(230030100,0,"#r45级#b  蘑菇珊瑚山丘（蛤蚌）"), 
										Array(221020400,0,"#r47级#b  玩具塔5层（战甲吹泡泡鱼）"), 
										Array(100040101,0,"#r50级#b  猴子森林I（傀儡猴）"), 
										Array(200040000,0,"#r51级#b  云彩公园Ⅲ（远古精灵）"), 
										Array(221030100,0,"#r54级#b  鲁斯韦尔草原（外星章鱼）"), 
										Array(230010100,0,"#r55级#b  水晶峡谷（寄居蟹）"), 
										Array(220040400,0,"#r56级#b  时间之路<4>（肥肥）"), 
										Array(220050100,0,"#r59级#b  时间漩涡（猫头鹰）"), 
										Array(100000005,0,"#r60级#b  铁甲猪公园Ⅲ（蘑菇王）"), 
										Array(500010100,0,"#r65级#b  癞蛤蟆莲花池（大鳄）"), 
										Array(221040201,0,"#r65级#b  巴那德草原（机甲外星人）"), 
										Array(105070002,0,"#r65级#b  蘑菇王之墓（僵尸蘑菇王）"), 
										Array(222010102,0,"#r70级#b  老虎树林Ⅱ（乌山黄怪）"), 
										Array(800020200,0,"#r70级#b  死静的墓地（乌山蓝怪）"), 
										Array(222010002,0,"#r70级#b  小山泉（乌山绿怪）"), 
										Array(222010310,0,"#r70级#b  月岭（银狐）"), 
										Array(250010304,0,"#r71级#b  流浪熊的地盘（肯德熊）"), 
										Array(251010403,0,"#r73级#b  红鼻子海盗团老巢3（老海盗）"), 
										Array(250010503,0,"#r77级#b  妖怪森林（妖猫）"), 
										Array(105090900,0,"#r80级#b  被诅咒的寺院（蝙蝠怪）"), 
										Array(105090310,0,"#r80级#b  龙族之地（蝙蝠老祖）"), 
										Array(261020100,0,"#r81级#b  研究所A-1 地区（改造人）"), 
										Array(682000603,0,"#r83级#b  房间D-图书室（地狱狮）"), 
										Array(261010101,0,"#r84级#b  研究所201号（暴走改造人）"), 
										Array(261020400,0,"#r85级#b  研究所C-2 地区（小苗苗）"), 
										Array(211040101,0,"#r90级#b  雪人谷（驮狼雪人）"), 
										Array(800010100,0,"#r90级#b  天皇殿堂（蓝蘑菇王）"), 
										Array(921100300,0,"#r100级#b  守卫泰勒斯"),  
										Array(240020402,0,"#r105级#b  喷火龙栖息地"), 
										Array(240020101,0,"#r105级#b  格瑞芬多森林（天鹰）"), 
										Array(220060400,0,"#r108级#b  怪异的回廊（时间门神）"), 
										Array(220070400,0,"#r108级#b  消失的回廊（黑甲凶灵）"), 
										Array(230040420,0,"#r110级#b  皮亚奴斯洞穴（鱼王）"), 
										Array(990000900,0,"#r115级#b  艾里葛斯之王座（死神）"), 
										Array(924000100,0,"#r120级#b  天巢的顶端（凤凰）"), 
										Array(240040401,0,"#r120级#b  大海兽 峡谷（海龙兽）"), 
										Array(270010500,0,"#r121级#b  追忆之路5（多多）"), 
										Array(220080001,0,"#r125级#b  时间塔的本源（闹钟）"), 
										Array(270020500,0,"#r131级#b  后悔之路5（玄冰独角兽）"), 
										Array(211042300,0,"#r140级#b  扎昆入口"), 
										Array(270030500,0,"#r141级#b  忘却之路5（雷卡）"), 
										Array(702060000,0,"#r150级#b  少林秘室（少林妖僧）"), 
										Array(240060200,0,"#r160级#b  暗黑龙王洞穴"), 
										Array(701010321,0,"#r180级#b  黑羊的领土（变异蜈蚣）"), 
										Array(270050000,0,"#r180级#b  忘却的黄昏（神的黄昏:终极BOSS）")										);
var monstermaps = Array(
										Array(40000,0,"#r1级#b  蜗牛打猎场Ⅰ"),
										Array(781000000,0,"#r1级#b  多数怪物大擂台1"),  
										Array(104040000,0,"#r4级#b  射手训练场Ⅰ"),  
										Array(101010100,0,"#r6级#b  大木林Ⅰ"),  
			 							Array(104010001,0,"#r7级#b  猪的海岸"),  
										Array(104030001,0,"#r8级#b  蘑菇山"),  
			 							Array(912000000,0,"#r9级#b  秘密场所"),  
										Array
(219010000,0,"#r10级#b  可乐滑雪营＜黄＞"),  
										Array
(680010000,0,"#r10级#b  幸福之路1"),  
										Array(910010200,0,"#r15级#b  猪猪村庄"),  
										Array(103000101,0,"#r20级#b  地铁一号线<第1地区>"),  
										Array(190000000,0,"#r20级#b  呼吸寺院门口"),  
										Array(100030001,0,"#r20级#b  青蘑菇树林"),  
										Array(103000805,0,"#r21级#b  组队训练场<奖金地点>"),  
										Array(107000501,0,"#r22级#b  黑森林沼泽"),  
										Array
(540000200,0,"#r23级#b  中央路2"),  
										Array(230030200,0,"#r23级#b  矩形地带"),  
										Array(260010301,0,"#r24级#b  沙漠蛇先生的窝"),  
										Array(101030101,0,"#r24级#b  遗迹发掘地Ⅰ"),  
										Array
(740010200,0,"#r25级#b  西门町街道Ⅲ"),  
										Array
(674020000,0,"#r25级#b  唯我独清"),  
										Array(101040001,0,"#r25级#b  野猪的领土"),  
										Array(101030001,0,"#r25级#b  野猪的领土Ⅱ"),  
										Array(260010100,0,"#r25级#b  仙人掌沙漠1"),  
										Array(105070300,0,"#r27级#b  火独眼兽洞穴Ⅲ"),  
										Array
(600010100,0,"#r27级#b  丛林空地"),  
										Array(260010201,0,"#r28级#b  仙人掌爸爸沙漠"),  
										Array(106000200,0,"#r28级#b  幽深峡谷Ⅲ"),  
										Array
(600010200,0,"#r28级#b  克兰卡丛林盆地"),  
										Array
(600010300,0,"#r29级#b  丛林山谷"),  
										Array(260020600,0,"#r29级#b  沙哈地带4"),  
										Array(702090101,0,"#r29级#b  英语村初级1"),  
										Array(702090302,0,"#r30级#b  英语村高级2"),  
										Array
(219010101,0,"#r30级#b  可乐滑雪营＜小丘2＞"),  
										Array(260020200,0,"#r30级#b  北沙漠之路２"),  
										Array(197000000,0,"#r30级#b  暴风露台Ⅰ"),  
										Array(682000301,0,"#r30级#b  房间A-卧室"),  
										Array(260020620,0,"#r31级#b  梦游沙漠"),  
										Array(220010700,0,"#r32级#b  天空露台<2>"),  
										Array(106000101,0,"#r32级#b  火焰之地Ⅰ"),  
										Array(192000001,0,"#r32级#b  火焰山II"),  
										Array(260020610,0,"#r32级#b  沉睡的沙漠"),  
										Array(260020700,0,"#r32级#b  沙哈地带1"),  
										Array(682000303,0,"#r34级#b  房间A-图书室"),  
										Array(110020001,0,"#r37级#b  红螃蟹海滩Ⅱ"),  
										Array
(742000102,0,"#r37级#b  捷运车厢内部3"),  
										Array(105040200,0,"#r37级#b  黑森林打猎场II"),  
										Array(261010003,0,"#r37级#b  研究所103号"),  
										Array(701010600,0,"#r38级#b  徐州平原3"),  
										Array(220010000,0,"#r38级#b  白云露台<5>"),  
										Array(107000403,0,"#r39级#b  猴子沼泽地Ⅲ"),  
										Array(191000000,0,"#r40级#b  猴子森林"),  
										Array(250010000,0,"#r41级#b  通天林入口"),  
										Array(220040000,0,"#r41级#b  时间之路<1>"),  
										Array(200040001,0,"#r42级#b  暗影花园"),  
										Array(800040307,0,"#r42级#b  楓城 夢幻の間"),  
										Array(300010000,0,"#r42级#b  苔藓树丛入口"),   
										Array(100000003,0,"#r42级#b  铁甲猪公园Ⅰ"),   
										Array(101030105,0,"#r44级#b  遗迹之墓Ⅰ"),   
										Array(221030300,0,"#r44级#b  鲁斯韦尔草原"),   
										Array(221040400,0,"#r45级#b  库尔兰草原"),   
										Array
(501020000,0,"#r45级#b  暹罗野外Ⅲ"),   
										Array(800020110,0,"#r45级#b  林野的松林"),   
										Array(106000001,0,"#r45级#b  危险的峡谷"),   
										Array(101040003,0,"#r46级#b  钢之黑怪之地"),   
										Array(103000105,0,"#r48级#b  地铁一号线<第4地区>"),   
										Array(110030001,0,"#r48级#b  青螃蟹海滩Ⅱ"),   
										Array
(550000100,0,"#r48级#b  泥泞的河岸外围"),   
										Array(222010102,0,"#r50级#b  老虎树林Ⅱ"),   
										Array(250020000,0,"#r50级#b  初级修炼场"),   
										Array(211010000,0,"#r50级#b  冰面Ⅰ"),   
										Array
(741010200,0,"#r50级#b  夜市徒步区3"),   
										Array(107000400,0,"#r52级#b  鳄鱼潭Ⅱ"),   
										Array(200080000,0,"#r52级#b  云彩公园Ⅵ"),   
										Array(251010200,0,"#r53级#b  百年药草地"),   
										Array(200010131,0,"#r53级#b  蓝色庭院Ⅱ"),   
										Array(922200000,0,"#r53级#b  野生猪的领域"),   
										Array(261020300,0,"#r54级#b  研究所C-1 地区"),   
										Array(200010200,0,"#r54级#b  天空楼梯Ⅰ"),   
										Array(250010501,0,"#r55级#b  迷雾森林"),   
										Array(222010201,0,"#r55级#b  乌山峡谷"),   
										Array(190000002,0,"#r55级#b  呼吸的寺院Ⅱ"),   
										Array(211020000,0,"#r55级#b  冰面Ⅱ"),   
										Array(300020200,0,"#r55级#b  蘑菇山丘入口"),   
										Array(801000110,0,"#r55级#b  神秘温泉(男)"),   
										Array(222010310,0,"#r56级#b  月岭"),   
										Array(300010400,0,"#r57级#b  石头山入口"),   
										Array(106010106,0,"#r57级#b  石人寺院Ⅳ"),   
										Array(211041300,0,"#r57级#b  死亡之林Ⅲ"),   
										Array(105040305,0,"#r58级#b  森林迷宫V"),   
										Array(925100400,0,"#r58级#b  击退海盗！"),   
										Array
(541010000,0,"#r58级#b  幽灵船1"),   
										Array(261020500,0,"#r58级#b  研究所C-3地区"),   
										Array
(551000200,0,"#r59级#b  大红花路2"),   
										Array(105040306,0,"#r59级#b  巨人之林"),   
										Array(500020400,0,"#r60级#b  深丛林"),   
										Array
(541000301,0,"#r60级#b  船只留下的记忆"),   
										Array(800020120,0,"#r60级#b  从地图中失踪的村庄"),   
										Array
(219020301,0,"#r61级#b  可乐巨人树林"),   
										Array(195030000,0,"#r62级#b  怪猫打猎场"),   
										Array(801020000,0,"#r62级#b  昭和内部街道2"),   
										Array(101030110,0,"#r63级#b  第1军营"),   
										Array(200010302,0,"#r63级#b  黑暗庭院Ⅱ"),   
										Array(251010500,0,"#r64级#b  孤立的湿地"),   
										Array
(550000400,0,"#r65级#b  泥泞的河岸3"),   
										Array(261010101,0,"#r65级#b  研究所201号"),   
										Array(250010504,0,"#r66级#b  妖怪森林2"),   
										Array
(541010050,0,"#r68级#b  幽灵船6"),   
										Array(251010402,0,"#r68级#b  红鼻子海盗团老巢2"),   
										Array(261020401,0,"#r68级#b  禁止出入(除相关者外)"),   
										Array
(251010410,0,"#r70级#b  红鼻子海盗团隐藏处"),   
										Array
(551010000,0,"#r72级#b  梦幻主题公园1"),   
										Array
(551030001,0,"#r72级#b  掰掰站最久的一环"),   
										Array(682000600,0,"#r72级#b  房间D走廊"),   
										Array(261010102,0,"#r73级#b  研究所202号"),   
										Array(682000501,0,"#r73级#b  房间C-卧室"),   
										Array(240010000,0,"#r74级#b  神木村西边森林"),   
										Array(801040001,0,"#r76级#b  駐車場"),   
										Array
(742010100,0,"#r80级#b  都会广场东部区域"),   
										Array(910500000,0,"#r80级#b  异界弓箭手修炼场"),   
										Array
(742010101,0,"#r81级#b  都会广场北部区域"),   
										Array
(742010102,0,"#r82级#b  都会广场西部区域"),   
										Array
(742010103,0,"#r83级#b  都会广场南部区域"),   
										Array
(600020300,0,"#r84级#b  机械蜘蛛洞穴"),   
										Array
(742010203,0,"#r84级#b  名人大道南部区域"),   
										Array(240010500,0,"#r84级#b  山羊峡谷"),   
										Array(240050300,0,"#r84级#b  光明洞穴"),   
										Array(240020200,0,"#r88级#b  暗黑半人马领土"),   
										Array(240020200,0,"#r88级#b  暗黑半人马领土"),   
										Array(240020501,0,"#r88级#b  半人马的隐身处"),   
										Array
(501030103,0,"#r90级#b  神像秘穴Ⅴ"),   
										Array(801040004,0,"#r90级#b  武器庫"),   
										Array
(541020200,0,"#r90级#b  乌鲁地产Ⅱ"),   
										Array(230040100,0,"#r92级#b  深海峡谷2"),   
										Array
(551030100,0,"#r94级#b  阴深世界入口"),   
										Array(240040401,0,"#r97级#b  大海兽 峡谷"),   
										Array(220060301,0,"#r98级#b  怪异的时间"),   
										Array(881000000,0,"#r98级#b  死霊の集う海岸"),   
										Array(220070301,0,"#r99级#b  时间停止之间"),   
										Array(240030103,0,"#r99级#b  被隐藏的龙庙1"),   
										Array(240030101,0,"#r100级#b  火焰树林"),   
										Array(702050000,0,"#r100级#b  广场"),   
										Array(230040400,0,"#r102级#b  受难船的墓地"),   
										Array(800020130,0,"#r103级#b  大佛的邂逅"),   
										Array(240040521,0,"#r105级#b  危险的龙之巢穴"),   
										Array(800040315,0,"#r105级#b  楓城 夢幻の間"),   
										Array(800040207,0,"#r106级#b  楓城 百間廊下"),   
										Array(800040400,0,"#r107级#b  楓城 天守閣1階"),   
										Array(240040510,0,"#r110级#b  死龙巢穴"),   
										Array(240040800,0,"#r110级#b  复活的记忆"),   
										Array
(541020400,0,"#r110级#b  沿着乌鲁古市"),   
										Array
(541020610,0,"#r115级#b  遭破坏的公园Ⅱ"),   
										Array
(610020006,0,"#r120级#b  焰红深林堡垒"),   
										Array(270030200,0,"#r124级#b  忘却之路2"),   
										Array(702070400,0,"#r130级#b  藏经阁七层"),   
										Array
(802000200,0,"#r132级#b  2100年台场"),   
										Array
(802000400,0,"#r134级#b  2102年秋叶原"),   
										Array
(802000600,0,"#r135级#b  2102年太空舰队"),   
										Array
(802000311,0,"#r135级#b  2095年公园")   


										); 
var townmaps = Array(
										Array(910000000,0,"#r0级#b  自由市场入口"), 
										Array(1010000,0,"#r1级#b  彩虹村"), 
										Array(60000,0,"#r1级#b  南港"), 
										Array(104000000,0,"#r5级#b  明珠港"), 
										Array(100000000,0,"#r8级#b  射手村"), 
										Array(101000000,0,"#r8级#b  魔法密林"), 
										Array(102000000,0,"#r8级#b  勇士部落"), 
			 							Array(103000000,0,"#r8级#b  废弃都市"), 
										Array(120000000,0,"#r8级#b  诺特勒斯号码头"),
										Array(105040300,0,"#r15级#b  林中之城"),  
										Array(110000000,0,"#r37级#b  黄金海滩"),   
										Array(200000000,0,"#r35级#b  天空之城"),
										Array(220000000,0,"#r30级#b  玩具城"), 
										Array(211000000,0,"#r50级#b  冰峰雪域"),  
										Array(240000000,0,"#r70级#b  神木村"),
										Array(260000000,0,"#r20级#b  阿里安特"), 
										Array(230000000,0,"#r25级#b  水下世界"), 
										Array(702090101,0,"#r28级#b  英语村初级1"), 
										Array(261000000,0,"#r32级#b  玛加提亚"), 
										Array(221000000,0,"#r40级#b  地球防御本部"),
										Array(300000000,0,"#r42级#b  阿尔泰营地"),    
										Array(222000000,0,"#r45级#b  童话村"),
										Array(682000000,0,"#r48级#b  闹鬼宅邸外部"),
										Array(930000000,0,"#r63级#b  毒雾森林"),
										Array(270000100,0,"#r91级#b  神殿入口"),
										Array(701000000,0,"#r20级#b  上海外滩"),
										Array(250000000,0,"#r40级#b  武陵"), 
										Array(251000000,0,"#r47级#b  百草堂"), 
										Array(702000000,0,"#r80级#b  嵩山镇"), 
										Array(702100000,0,"#r80级#b  大雄宝殿"),
										Array(800000000,0,"#r8级#b  古代神社"),
										Array(801000000,0,"#r43级#b  昭和村"),
										Array(500000000,0,"#r8级#b  水上市场"), 
										Array(261000000,0,"#r45级#b  玛加提亚"),  
										Array(970000000,0,"#r0级#b  冒险岛摄影棚"),
										Array(701000200,0,"#r0级#b  上海豫园"),
                                        Array(709000100,0,"#r10级#b  东方神州码头"),
										Array(925020000,0,"#r0级#b  武陵道场入口"),
										Array(741000208,0,"#r0级#b  钓鱼场"),
										Array(700000000,0,"#r0级#b  红鸾宫入口")
							);
/* AUCTION-VALID-MAPS-BEGIN */
var auctionValidMaps={"709000100":true,"220070400":true,"912000000":true,"192000001":true,"104000000":true,"120000000":true,"200000000":true,"240000000":true,"800000000":true,"701000200":true,"921100300":true,"220010000":true,"260010001":true,"300010000":true,"211041300":true,"240020501":true,"250000000":true,"741000208":true,"702100000":true,"230040100":true,"103000101":true,"103000105":true,"100030001":true,"700000000":true,"702090302":true,"200010302":true,"200040000":true,"40000":true,"104040002":true,"104040000":true,"200040001":true,"240040510":true,"801000000":true,"221040201":true,"240040521":true,"107000400":true,"261010003":true,"107000403":true,"801020000":true,"60000":true,"101030001":true,"500010100":true,"260010100":true,"682000501":true,"240050300":true,"200080000":true,"106000001":true,"270010500":true,"240020101":true,"702070400":true,"682000000":true,"261020300":true,"220060301":true,"800020110":true,"222010002":true,"251010200":true,"800020120":true,"250020000":true,"910500000":true,"800020130":true,"270030500":true,"701010600":true,"102000000":true,"801000110":true,"500020400":true,"110030001":true,"220050100":true,"261010101":true,"101010100":true,"107000501":true,"261010102":true,"970000000":true,"250010304":true,"211000000":true,"251000000":true,"220010700":true,"220040400":true,"270050000":true,"702050000":true,"221030100":true,"101030101":true,"260010201":true,"101030105":true,"682000603":true,"105070300":true,"682000600":true,"101030110":true,"211020000":true,"702000000":true,"103000805":true,"106000101":true,"800020200":true,"240020200":true,"221020400":true,"261020400":true,"220060400":true,"261020401":true,"230010100":true,"222010102":true,"100000000":true,"220000000":true,"260000000":true,"100000003":true,"990000900":true,"100000005":true,"105090310":true,"240010500":true,"300000000":true,"500000000":true,"104010001":true,"221040400":true,"230030100":true,"240010000":true,"222000000":true,"240060200":true,"104030001":true,"260010301":true,"110000000":true,"781000000":true,"197000000":true,"220040000":true,"101000000":true,"261000000":true,"221000000":true,"701000000":true,"105040200":true,"106000200":true,"230040400":true,"1010000":true,"105090900":true,"261020500":true,"910010200":true,"222010201":true,"240040800":true,"251010402":true,"251010403":true,"230040420":true,"211040101":true,"924000100":true,"925020000":true,"925100400":true,"800010100":true,"702090101":true,"230030200":true,"260020600":true,"270030200":true,"190000000":true,"220080001":true,"101040001":true,"260020610":true,"101040003":true,"250010501":true,"190000002":true,"250010503":true,"250010504":true,"910000000":true,"260020620":true,"250010000":true,"701010321":true,"200010131":true,"270020500":true,"240030101":true,"240030103":true,"221030300":true,"220070301":true,"300010400":true,"110020001":true,"100040101":true,"105040300":true,"682000301":true,"230000000":true,"682000303":true,"105040305":true,"105070002":true,"240020402":true,"105040306":true,"191000000":true,"922200000":true,"103000000":true,"261020100":true,"251010500":true,"222010310":true,"240040401":true,"211010000":true,"200010200":true,"260020700":true,"702060000":true,"930000000":true,"270000100":true,"260020200":true,"300020200":true,"195030000":true,"106010106":true,"211042300":true};
function validAuctionMaps(list){var result=[];for(var i=0;i<list.length;i++)if(auctionValidMaps[list[i][0]])result.push(list[i]);return result;}
townmaps=validAuctionMaps(townmaps);monstermaps=validAuctionMaps(monstermaps);bossmaps=validAuctionMaps(bossmaps);
function sortAuctionMapsByLevel(list){
    var ordered=[];
    for(var i=0;i<list.length;i++){
        var match=/^#r(\d+)/.exec(list[i][2]);
        ordered.push({entry:list[i],level:match?parseInt(match[1],10):2147483647,index:i});
    }
    ordered.sort(function(a,b){return a.level-b.level||a.index-b.index;});
    for(var j=0;j<ordered.length;j++)list[j]=ordered[j].entry;
    return list;
}
townmaps=sortAuctionMapsByLevel(townmaps);monstermaps=sortAuctionMapsByLevel(monstermaps);bossmaps=sortAuctionMapsByLevel(bossmaps);
/* AUCTION-VALID-MAPS-END */
var chosenMap = -1;
var monsters = 0;
var towns = 0;
var bosses = 0;

importPackage(net.sf.odinms.client);

var originalBossMaps = bossmaps;
var originalMonsterMaps = monstermaps;
var movedBossMaps = {"220040400": "#r46级#b  时间之路<4>", "230030100": "#r22级#b  蘑菇珊瑚山丘", "261010101": "研究所201号", "261020100": "#r47级#b  研究所A-1 地区", "500010100": "#r21级#b  癞蛤蟆莲花池", "682000603": "#r40级#b  房间D-图书室"};
var auctionBossCorrections = {"104030001": 104000400, "105040200": 101030404, "260010001": 260010201, "100040101": 100040105, "230010100": 110040000, "221040201": 221040301, "104040002": 103000804, "221020400": 221020701, "200040000": 920010800, "251010403": 925100500};
var auctionBossLabels = {"104000400": "海岸草丛Ⅲ（红蜗牛王）", "101030404": "东部岩山Ⅴ（树妖王）", "110040000": "阳光沙滩（巨居蟹）", "250010304": "流浪熊的地盘（肯德熊）", "200010300": "天空楼梯Ⅱ（艾利杰）", "250010503": "妖怪森林（妖怪禅师）", "222010310": "月岭（九尾狐）", "107000300": "鳄鱼潭Ⅰ（多尔）", "100040105": "巫婆森林Ⅰ（浮士德）", "220050100": "时间漩涡（提莫）", "221040301": "哥雷草原（朱诺）", "240040401": "大海兽 峡谷（大海兽 ）", "260010201": "仙人掌爸爸沙漠（大宇）", "261030000": "研究所地下秘密通道（吉米拉）", "230020100": "海草之塔（歇尔夫）", "261020300": "研究所C-1 地区（自动警备系统）", "261020401": "禁止出入(除相关者外)（迪特和罗伊）", "250020300": "上级修炼场（仙人玩偶）", "211050000": "寒冰平原（雪山魔女）", "261010003": "研究所103号（陆陆猫）", "222010300": "狐狸山坡（书生鬼）", "251010101": "六十年药草地（青竹武士）", "211041400": "死亡之林Ⅳ（黑山老妖）", "211040101": "雪人谷（驮狼雪人）", "674030200": "叛徒的房间（盖福克斯）", "100000005": "铁甲猪公园Ⅲ（蘑菇王）", "105070002": "蘑菇王之墓（僵尸蘑菇王）", "105090900": "被诅咒的寺院（蝙蝠怪）", "261020400": "研究所C-2 地区（陆陆猫）", "800010100": "天皇殿堂（蓝蘑菇王）", "240020402": "喷火龙栖息地（火焰龙）", "240020101": "格瑞芬多森林（天鹰）", "220060400": "怪异的回廊（时间门神）", "220070400": "消失的回廊（黑甲凶灵）", "230040420": "皮亚奴斯洞穴（皮亚奴斯）", "270010500": "追忆之路5（多多）", "270020500": "后悔之路5（玄冰独角兽）", "270030500": "忘却之路5（雷卡）", "103000804": "组队训练场<最后阶段>（绿水灵王）", "221020701": "隐藏的塔（战甲吹泡泡鱼）", "920010800": "雅典娜禁地<庭园>（远古精灵）", "925100500": "海盗船长的威严（老海盗）", "105090310": "开往魔法密林（蝙蝠魔）", "221030100": "怪兽地区（外星章鱼闪电棒）", "222010002": "深山凶宅（绿色鬼怪）", "222010102": "深山凶宅（黄色鬼怪）", "800020200": "深山凶宅（蓝色鬼怪）"};

// Mob.wz levels for destinations without an original menu level.
var auctionAddedBossLevels = {
    200010300: 83, 107000300: 65, 261030000: 85, 230020100: 45,
    261020300: 75, 261020401: 80, 250020300: 59, 211050000: 64,
    261010003: 63, 222010300: 62, 251010101: 68, 211041400: 65,
    674030200: 10
};

function auctionBossCatalog() {
    var result = [], listed = {};
    for (var i=0; i<originalBossMaps.length; i++) {
        var old = originalBossMaps[i];
        if (movedBossMaps[old[0]]) continue;
        var id = auctionBossCorrections[old[0]] || old[0];
        if (!listed[id]) {
            var label = auctionBossLabels[id]
                ? old[2].replace(/^(#r\d+[^#]*#b  ).*/, "$1" + auctionBossLabels[id])
                : old[2];
            result.push([id, old[1], label]);
            listed[id] = true;
        }
    }
    for (var key in auctionBossLabels) {
        if (!listed[key]) {
            var label = "#r" + auctionAddedBossLevels[key] + "级#b  " + auctionBossLabels[key];
            result.push([Number(key), 0, label]);
        }
    }
    return sortAuctionMapsByLevel(result);
}

function auctionTrainingCatalog() {
    var result = originalMonsterMaps.slice(), listed = {};
    for (var i=0; i<result.length; i++) listed[result[i][0]] = true;
    for (var id in movedBossMaps) {
        if (!listed[id]) result.push([Number(id), 0, movedBossMaps[id]]);
    }
    return sortAuctionMapsByLevel(result);
}

function start() {
    monstermaps = cm.getNpc()==9010000 ? auctionTrainingCatalog() : originalMonsterMaps;
    bossmaps = cm.getNpc()==9010000 ? auctionBossCatalog() : originalBossMaps;
	status = -1;
	action(1, 0, 0);
}

function action(mode, type, selection) {
            if (mode == -1) {
                cm.dispose(); return;
            }
            else {
                if (status >= 0 && mode == 0) {
			cm.sendOk("下次再见!.");
			cm.dispose();
			return;                    
                }
                if (mode == 1) {
			status++;
		}
		else {
			status--;
		}
               if (status == 0) {
                   if (selection == 0) {
                       cm.sendSimple("#fUI/UIWindow.img/QuestIcon/3/0#\r\n#L0##b城镇地图#l\r\n#L1#练级地图#l\r\n#L2#BOSS地图#l");
                   }
                   else if (selection == 1) {
                       cm.dispose();
                   }
               }
               else if (status == 1) {
                   if (selection == 0) {
                        var selStr = "选择你的目的地吧.#b\r\n";
			for (var i = 0; i < townmaps.length; i++) {
				selStr += "#L" + i + "#" + townmaps[i][2] + "#l\r\n";
			}
                        cm.sendSimple(selStr);
                        towns = 1;
                   }
                   if (selection == 1) {
                       var selStr = "选择你的目的地吧.#b\r\n";
                       for (var i = 0; i < monstermaps.length; i++) {
				selStr += "#L" + i + "#" + monstermaps[i][2] + "#l\r\n";
                       }
                       cm.sendSimple(selStr);
                       monsters = 1;
                   }
                   if (selection == 2) {
                       var selStr = "选择你的目的地吧.#b\r\n";
                       for (var i = 0; i < bossmaps.length; i++) {
				selStr += "#L" + i + "#" + bossmaps[i][2] + "#l\r\n";
                       }
                       cm.sendSimple(selStr);
                       bosses = 1;
                   }
               }
            else if (status == 2) {
                var list=towns==1?townmaps:monsters==1?monstermaps:bossmaps;
                if(selection!=Math.floor(selection)||selection<0||selection>=list.length){cm.dispose();return;}
                if (towns == 1) {
                cm.sendYesNo("你确定要去 " + townmaps[selection][2] + "#k ？");
		chosenMap = selection;
                towns = 2;
                }
                else if (monsters == 1) {
                cm.sendYesNo("你确定要去 " + monstermaps[selection][2] + "#k ？");
                chosenMap = selection;
                monsters = 2;
                }
                else if (bosses == 1) {
                cm.sendYesNo("你确定要去 " + bossmaps[selection][2] + "#k ？");
                chosenMap = selection;
                bosses = 2;
                }
            }
            else if (status == 3) {
                if (towns == 2) {
                	if(cm.getMeso()>=townmaps[chosenMap][1]){
                		cm.warp(townmaps[chosenMap][0], 0);
                		cm.gainMeso(-townmaps[chosenMap][1]);
                	}else{
                		cm.sendOk("你没有足够的金币哦!");
                	}
                    cm.dispose();
                }
                else if (monsters == 2) {
                    if(cm.getMeso()>=monstermaps[chosenMap][1]){
                		cm.warp(monstermaps[chosenMap][0], 0);
                		cm.gainMeso(-monstermaps[chosenMap][1]);
                	}else{
                		cm.sendOk("你没有足够的金币哦!");
                	}
                    cm.dispose();
                }
                else if (bosses == 2) {
                    if (cm.getNpc() == 9010000) {
                        bosses = 0;
                        enterAuctionBoss(bossmaps[chosenMap][0]);
                        cm.dispose();
                        return;
                    }
                    if(cm.getMeso()>=bossmaps[chosenMap][1]){
                		cm.warp(bossmaps[chosenMap][0], 0);
                		cm.gainMeso(-bossmaps[chosenMap][1]);
                	}else{
                		cm.sendOk("你没有足够的金币哦!");
                	}
                    cm.dispose();
                }
            }
              
            }
}

var pq072OriginalStart=start;start=function(){if(cm.getMapId()==990000900){cm.dispose();cm.openNpc(9040010,"guildquest1_bonus");return;}pq072OriginalStart();};

function enterAuctionBoss(mapId) {
    var event=cm.getEventManager("AuctionBossDirect");
    if(event==null){
        cm.sendOk("Boss 副本服务暂不可用，请稍后重试。");
        return;
    }
    try {
        var result=String(event.getIv().invokeFunction("enterFromAuction",cm.getPlayer(),mapId));
        if(result=="field") {
            cm.warp(mapId,0);
        } else if(result!="entered") {
            cm.sendOk("暂时无法进入该副本，请稍后重试。");
        }
    } catch(error) {
        cm.sendOk("进入副本失败，请稍后重试。");
    }
}
