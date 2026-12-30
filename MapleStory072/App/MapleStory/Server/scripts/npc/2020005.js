// CMS072 Alcaster supplies: preserve the existing quest gate, item list and prices.
var closed=false,stage=0,selected=-1,amount=0,origin=-1;
var item=[2050003,2050004,4006000,4006001],cost=[300,400,5000,5000];
var msg=["可以解除封印和诅咒状态","可以治愈所有异常状态","，蕴含魔力，可用于施展高级技能","，蕴含召唤之力，可用于施展高级技能"];
function finish(){closed=true;cm.dispose();}
function valid(){return cm.getNpc()==2020005&&cm.getMapId()==211000100&&cm.getMapId()==origin&&cm.getQuestStatus(3035)==2;}
// Only the pre-shop book chain uses this dialogue.
var books=[[3034, 1, "你终于找到#b#t4031056##k了！真让人高兴！！ 好！我也一定能找到封印这本书的办法！你真辛苦了。还有，这是我的小礼物，不要客气。", ["以后我也许会很忙，这不是一般的魔法书。为了找到封印的办法，需要挺长的时间。不过这些事都由我来负责。下次你再来村子的话，一定来看看我啊！再次谢谢你了，再见…"], "你还没得到#b#t4031056##k吧。根据地图指示，#b#t4031056##k藏在天空之城的某个雕像中。为了打开雕像，需要使用你以前得到的#b#t4031053##k。快点儿去天空之城吧。", ""], [3035, 0, "哦～你是以前帮我的那个人吧。你过得怎么样？我会好好保管你找到的#b#t4031056##k。但是我有点担心，因为我还很难找到封印的办法。不过我终于找到了一个办法。。。怎么样？你这一次再帮助我吗？", ["太感谢你拉。在我坚持不懈的努力研究下终于找到了封印#b#t4031056##k的办法。但因为这本书的魔法力太强，我一个人的能力无法封印它，所以为了封印这本书需要一个强力的魔法道具。", "那是叫#b#t4005004##k的神秘的水晶。那个东西很长时间没人提起了，估计在人们的记忆中被遗忘了，但是听说最近有些邪恶的怪物带着这个东西了。这说明怪物会变得越来越邪恶...这对我们决不是什么好消息。", "不过我需要那些水晶。具体地说是#b1个#t4005004##k和#b1个#t4021009##k。如果你拿来这些东西。我会给你丰厚的谢礼的。对了！#b#t4005004##k这东西，这附近的#b伯坚#k才能冶炼。"], "", "是吗…?我当然知道你上次也很辛苦了...但是怎么办呢？！像我这样的老人是无法去找那个东西的。。。如果改变主意了，再来找我吧。"], [3035, 1, "唔唔...你真的收集齐了。真了不起！你的能力…也许比我想象的要厉害...太感谢你了。为了表示感谢我送你比上次更好的披风。但是你要先确认背包的装备窗口里有没有空间。", ["好。有了这个我就可以马上封印#b#t4031056##k。这都是你的功劳啊。你的帮助...我不会忘记的~ 以后你有空的时候你会再来找我吗？只有你才能让我放心把事情托福给你。那么再见!"], "你可能还没找到#b1个#t4005004##k和#b1个#t4021009##k吧？为了封印#b#t4031056##k需要这些魔法物品。#b#t4005004##k从邪恶的怪物得到母矿后去#b#p2032001##k的话，她可以给你冶炼。那么加油！", ""]];
var book=null,page=0;
function atAlcaster(){
    return cm.getNpc()==2020005 && origin==211000100 && cm.getMapId()==origin;
}
function bookAction(mode){
    if(!atAlcaster() || mode!=1){
        if(mode==0 && page==0 && book[5] && atAlcaster())cm.sendOk(book[5]);
        finish();return;
    }
    var q=Packages.server.quest.MapleQuest.getInstance(book[0]);
    if(book[1]==0 ? !q.canStart(cm.getPlayer(),cm.getNpc()) : !q.canComplete(cm.getPlayer(),cm.getNpc())){
        finish();return;
    }
    if(page<book[3].length){cm.sendNext(book[3][page++]);return;}
    closed=true;
    if(book[1]==0)cm.startClientNpcQuest(book[0]);
    else cm.completeClientNpcQuest(book[0]);
}
// CMS072 Quest.wz notebook dialogue. Leave the original service menu intact.
var notes=[[3342, 1, "德朗博士的真实", ["嗯？什么事？啊？让我帮你把这个笔记本上面隐藏的部分显现出来？拿来给我看看，到底是本什么样的笔记？"], [], "", 4161032], [3343, 0, "隐藏的文字", ["这本笔记中记载的都是一些高难度的炼金术。笔记本的主人肯定是位能力强大的炼金术士……要解读这些隐藏的文字倒不是什么难事。但是要用炼金术来制作解药却会耗费些时间。", "不过，要是你的能力够强，倒是有个更简单的方法。怎么样？要不要试一试？"], ["如果愿意的话，就去帮我弄些#b#t4031737##k来。#t4031737#虽然拥有揭开真相的强大力量，但要从那凶残暴虐的怪兽身上取下血液来却并不容易……"], "要是不愿意试，那我就用炼金术制作解药……集齐制作解药的材料就已经很不容易了，另外在炼制的话，起码需要100年左右的时间……怎么样？你能等吗？", 0], [3343, 1, "隐藏的文字", ["什么？已经把#t4031737#带回了？啧啧……没错，就是这个。只要有了这个，就能解读出笔记本里隐藏的东西了。怎么做？这样就行了。"], ["(#p2020005#毫不犹豫地将把#t4031737#倒在#t4161031#的上面。)"], "", 0], [3344, 0, "玛加提亚的秘密", ["看，这样就能读到笔记本上所有的信息了……过来看看这上面到底写了些什么吧……等等……这个笔记本……关于#m261000000#……你知道这个笔记本的主人是谁吗？", "你早就知道的……原来如此。#m261000000#……这本笔记里记载是一些有关#b#m261000000#诞生的故事，叫做#k……这可是一个谁都没能发现的真相啊……真不知道你是怎么得到这个笔记本的。", "不过，没有什么事情是能够永久隐瞒的。你能找到这个笔记本，是因为你配得上知道这个秘密，虽然协会会长们未必会认可……来，这个笔记本拿回去吧。"], ["如果你能揭开所有的真相，到时候再来这里找我吧。"], "如果你害怕面对真实，那倒也没什么。", 4161033], [3344, 1, "玛加提亚的秘密", ["……来了？笔记本上的东西全看到了？"], [], "", 4161033], [3345, 0, "黑魔法师的魔法阵", ["正如你所看到的，#r#m261000000#是建立在黑魔法师研究室上面的村子#k。这倒不假。就连#m261000000#的人也几乎对此一无所知……\r\n#b#L0#请详细说明一下。#l", "我当然会给你好好解释的……不过在那之前，需要首先确认一件事情。#p2111002#是否真如笔记中所写的那样强行进行了试验？ \r\n#b#L0# 是的。#l", "……唉，要真是那样，恐怕你的肩上又多了一副担子了。#p2111002#所做的试验实在太过鲁莽。他肯定是认为黑魔法师的能力相当强大……却没考虑到黑魔法师所布的魔法阵都已经有几百年的历史了。都已经变得很脆弱了。\r\n#b#L0# 您的意思是……？#l", "#p2111002#的试验如果引发大规模的爆炸，那么黑魔法师的魔法阵自然也会一起崩溃。由于作为#m261000000#之基础的魔法阵崩溃了，所以……#p2111002#的试验之后，#m261000000#也很明显受到了一些副作用的影响，对吧？ \r\n#b#L0# 我听过这种说法。#l", "……果然没错，那么……看来这个艰巨的任务只有落在你的肩膀上了。为了#m261000000#……为了这个沉浸在谎言和傲慢之中的村子，你愿放手一搏吗？ "], ["那就好。来，这个魔法石给你。这是很久以前从黑魔法师所布的魔法阵中提取出来的三块魔法石之一。你把剩下的两块收集齐，放进黑魔法师的魔法阵中。", "#b#t4031740##k应该能从#r变态哈闷#k那里，#b#t4031741##k则可以从#rD.洛伊#k那里获取。在创造那两种家伙的时候似乎是使用了两块魔法石的力量的……倘若都能取得……也许就能恢复黑魔法师魔法阵的稳定了。 ", "据说#b必须按照最上方的魔法阵、左侧的魔法阵和右侧魔法阵的顺序来依次启动#k。最后向魔法阵的中央注入力量，则魔法阵就能自动地恢复稳定了。现在#m261000000#的命运就都掌握在你手里了。那么……就拜托了。"], "你拒绝的话，我也无话可说。毕竟#m261000000#……也许还不值得你那么做。", 4031739], [3345, 1, "黑魔法师的魔法阵", ["原来你已经发动了黑魔法师的魔法阵，真是谢谢了……你的力量也许能让#m261000000#恢复平静，不过……"], ["唉……真是不知道啊……活了几百年，可还是不知该如何决定。#m261000000#到底应该走怎样的路……"], "", 4031739], [3346, 0, "残酷的事实", ["我要说的话，也许在你听来不过是无味的辩白。是一个明明知道所有真相却不敢公之于众的懦夫的辩白……即便如此，我还是希望你能听我说两句……"], ["#m261000000#建立在数百年前一位曾经统治整个奥西利亚大陆的黑魔法师的研究室之上的一个村落。但却并非单纯地建立在其研究室之上。#m261000000#所有的炼金术研究……都是以黑魔法师的研究为基础的。", "当然，并不是说我们研究的是和黑魔法师一样的邪恶魔法。仅仅是从纯学术的角度借用部分技术到炼金术的研究之中……不过，随着时间的推移，现在的炼金术中黑魔法师的影响已经微乎其微。", "但是，#m261000000#的根基是由黑魔法师创造的这一事实却是不可磨灭的。你在奥西利亚大陆四处云游的时间并不长，可能还没有很深刻的感受……时至今日，在奥西利亚大陆上牵制黑魔法师的势力仍然很多。", "万一要是让那些人知道了#m261000000#的创建背景，那可就不知道会发生怎样的后果了……到时候，作为炼金术士的故乡，虽然不大，却能对整个奥西利亚大陆产生影响的#m261000000#，恐怕就会名誉扫地了……因此，长久以来#m261000000#的协会会长们一直都致力于如何隐瞒这一秘密。", "不过，我实在不知道这个秘密是否还应该继续被保守下去。这个被称为#p2111002#的年轻炼金术士就是一个很好的例子。曾经是一个不闻窗外事，潜心研究的年轻有为的炼金术士……只因为洞悉了真相而成为了千古罪人……就算把这真相公布于众……"], "", 0], [3346, 1, "残酷的事实", ["知道这个关于蒙特鸠协会的#p2111000#、卡帕莱特协会的#p2111001#、还有#p2020005#……以及#m261000000#和黑魔法师，失踪了的炼金术士#p2111002#等人的故事的，也就只有你一个人了。至于是非判断，就由你这个中间人自行决定吧。"], ["看来这本记载有所有真相的#b#t4161033##k就只能交给你保管了。到底是要揭露残酷的现实……还是继续这和平的谎言……就由你来选择决定吧。"], "", 0]], note=null, notePage=0, noteMenu=false;
// Recovery uses native completion rewards and the 4320-minute interval.
notes=notes.concat([[3350, 0, "重新获得德朗博士的记事本", ["……怎么又回来了？选择可是你个人的事情。选什么都好，但必须你自己做出判断……什么？把#t4161034#给弄丢了？", "咳咳……你怎么能……你到底在迷糊些什么……那本书里可记载了所有有关#m261000000#的真相！那么重要的东西怎么这么不小心……难道这就是你的选择？难道我真是错看了你……", "我就再给你一次补救的机会。但你要跟我发誓，无论这个选择多么沉重，你都会认真而慎重地进行判断和抉择……你要能发誓，我就帮你找回那个笔记本。"], ["我就姑且信你一次。在这里等一会。那本书带有强烈的炼金术的味道，找起来应该不会太久…… "], "你要是发不了这个誓，我就不能把书交给你。对于这个沉重的决定而言，你本人太轻浮了。", 0], [3350, 1, "重新获得德朗博士的记事本", ["这次我可是帮你把书找了回来……要是下次再弄丢了，可就怪不得我没给过你机会了。到时候我就要剥夺你选择的机会了。希望你能做出慎重的决定。"], [], "", 0], [3351, 0, "重新获得德朗博士的记事本", ["……怎么又回来了？选择可是你个人的事情。选什么都好，但必须你自己做出判断……什么？把#t4161034#给弄丢了？", "咳咳……你怎么能……你到底在迷糊些什么……那本书里可记载了所有有关#m261000000#的真相！那么重要的东西怎么这么不小心……难道这就是你的选择？难道我真是错看了你……", "我就再给你一次补救的机会。但你要跟我发誓，无论这个选择多么沉重，你都会认真而慎重地进行判断和抉择……你要能发誓，我就帮你找回那个笔记本。"], ["我就姑且信你一次。在这里等一会。那本书带有强烈的炼金术的味道，找起来应该不会太久…… "], "你要是发不了这个誓，我就不能把书交给你。对于这个沉重的决定而言，你本人太轻浮了。", 0], [3351, 1, "重新获得德朗博士的记事本", ["我可就帮你找这一次……要是你再把书给弄丢了，可就别怪我没给过你机会。到时候我可就剥夺你选择的机会了。希望你能做出慎重的选择。"], [], "", 0], [3352, 0, "重新获得德朗博士的记事本", ["……怎么又回来了？选择可是你个人的事情。选什么都好，但必须你自己做出判断……什么？你说把#t4161034#给弄丢了？", "咳咳……你怎么能……你到底在迷糊些什么……那本书里可记载了所有有关#m261000000#的真相！那么重要的东西怎么这么不小心……难道这就是你的选择？难道我真是错看了你……", "我就再给你一次补救的机会。但你要跟我发誓，无论这个选择多么沉重，你都会认真而慎重地进行判断和抉择……你要能发誓，我就帮你找回那个笔记本。"], ["我就姑且信你一次。在这里等一会。那本书带有强烈的炼金术的味道，找起来应该不会太久…… "], "你要是发不了这个誓，我就不能把书交给你。对于这个沉重的决定而言，你本人太轻浮了。", 0], [3352, 1, "重新获得德朗博士的记事本", ["我可就帮你找这一次……要是你再把书给弄丢了，可就别怪我没给过你机会。到时候我可就剥夺你选择的机会了。希望你能做出慎重的选择。"], [], "", 0]]);
function noteReady(row){
    if(cm.getNpc()!=2020005 || cm.getMapId()!=origin || [211000100].indexOf(origin)<0)return false;
    var q=Packages.server.quest.MapleQuest.getInstance(row[0]);
    if(row[1]==0)return q.canStart(cm.getPlayer(),cm.getNpc());
    if(cm.getQuestStatus(row[0])!=1)return false;
    if(row[1]==1)return q.canComplete(cm.getPlayer(),cm.getNpc());
    if(cm.haveItem(row[6]))return false;
    var storage=cm.getPlayer().getStorage();
    if(storage!=null){
        var it=storage.getItems().iterator();
        while(it.hasNext())if(it.next().getItemId()==row[6])return false;
    }
    return true;
}
function offerNote(){
    for(var i=0;i<notes.length;i++){
        var row=notes[i];
        if(!noteReady(row))continue;
        note=row;noteMenu=true;
        cm.sendSimple("#L90#"+["[接受] ","[完成] ","[补领] "][row[1]]+row[2]+"#l\r\n#L91#其他服务与对话#l");
        return true;
    }
    return false;
}
function showNote(){
    var pages=note[3];
    if(notePage<pages.length && pages[notePage].indexOf('#L0#')>=0)cm.sendSimple(pages[notePage]);
    else if(notePage<pages.length-1)cm.sendNext(pages[notePage]);
    else if(notePage==pages.length-1)cm.sendYesNo(pages[notePage]);
    else cm.sendNext(note[4][notePage-pages.length]);
}
function noteAction(mode,selection){
    if(mode!=1){
        if(mode==0 && !noteMenu && notePage==note[3].length-1 && note[5])cm.sendOk(note[5]);
        finish();return;
    }
    if(noteMenu && selection==91){
        note=null;noteMenu=false;startService();return;
    }
    if(!noteReady(note) || (noteMenu && selection!=90)){finish();return;}
    if(noteMenu){noteMenu=false;showNote();return;}
    if(notePage<note[3].length && note[3][notePage].indexOf('#L0#')>=0 && selection!=0){finish();return;}
    if(++notePage<note[3].length+note[4].length){showNote();return;}
    if((note[0]==3346 || (note[0]>=3350 && note[0]<=3352)) && note[1]==1 && !cm.canHold(4161034,1)){
        cm.sendOk("请在其他栏留出一个空位。");finish();return;
    }
    if(note[1]!=1 && note[6] && !cm.canHold(note[6],1)){
        cm.sendOk("请在其他栏留出一个空位。");finish();return;
    }
    closed=true;
    if(note[1]==0)cm.startClientNpcQuest(note[0]);
    else if(note[1]==1)cm.completeClientNpcQuest(note[0]);
    else{
        Packages.server.quest.MapleQuest.getInstance(note[0]).RestoreLostItem(cm.getPlayer(),note[6]);
        cm.sendOk(cm.haveItem(note[6])?"请收好记事本。":"补领失败，请检查背包。");finish();
    }
}
function start(){
    if(closed)return;origin=cm.getMapId();
    if(!offerNote())startService();
}
function startService(){
    if(atAlcaster() && cm.getQuestStatus(3035)!=2){
        for(var i=0;i<books.length;i++){
            var row=books[i],q=Packages.server.quest.MapleQuest.getInstance(row[0]);
            if(row[1]==0 ? !q.canStart(cm.getPlayer(),cm.getNpc()) : cm.getQuestStatus(row[0])!=1)continue;
            if(row[1]==1 && !q.canComplete(cm.getPlayer(),cm.getNpc())){
                cm.sendOk(row[4]);finish();return;
            }
            book=row;cm.sendYesNo(row[2]);return;
        }
    }
    if(!valid()){cm.sendOk("如果你决定帮我，作为回报，我会给你一样东西。");finish();return;}
    var menu="";
    for(var i=0;i<item.length;i++)menu+="\r\n#L"+i+"# #b#t"+item[i]+"# (价格: "+cost[i]+" 金币)#k#l";
    cm.sendSimple("多亏了你，#b#t4031056##k 已经被安全地封印了。当然，为此我也耗尽了这800年来积累的大约一半力量……不过我现在可以安心离去了。哦，对了……你是不是在找稀有的物品？为了感谢你的辛苦付出，我把我收藏的一些东西卖给你，而且只卖给你一个人。挑一个你想要的吧！"+menu);
}
function action(mode,type,selection){
    if(closed)return;
    if(note!=null){noteAction(mode,selection);return;}
    if(book!=null){bookAction(mode);return;}
    if(mode!=1||!valid()){finish();return;}
    if(stage==0){
        if(selection!=Math.floor(selection)||selection<0||selection>=item.length){finish();return;}
        selected=selection;stage=1;
        cm.sendGetNumber("#b#t"+item[selected]+"##k 真的是你需要的东西吗？它"+msg[selected]+"。每个要 #b"+cost[selected]+" 金币#k。你想买多少个？",1,1,100);return;
    }
    if(stage==1){
        if(selection!=Math.floor(selection)||selection<1||selection>100){finish();return;}
        amount=selection;stage=2;
        cm.sendYesNo("你确定要买 #r"+amount+" 个 #t"+item[selected]+"##k 吗？每个要 "+cost[selected]+" 金币，总共需要 #r"+(cost[selected]*amount)+" 金币#k。");return;
    }
    if(stage!=2){finish();return;}
    closed=true;
    var total=cost[selected]*amount;
    if(cm.getMeso()<total||!cm.canHold(item[selected],amount)){cm.sendOk("金币不足，或背包没有容纳全部商品的空间，未扣金币。");cm.dispose();return;}
    if(!Packages.server.MapleInventoryManipulator.addById(cm.getClient(),item[selected],amount)){cm.sendOk("物品发放失败，未扣金币。");cm.dispose();return;}
    cm.gainMeso(-total);
    cm.sendOk("谢谢，如果要制造魔法物品，我会为你免费制作。虽然我年岁已高，不过我还是可以帮你的忙。");
    cm.dispose();
}
