// CMS072 culture quest: client dialogue text, native Check/Act own conditions and rewards.
var data=["\u5b66\u4e60\u963f\u91cc\u5b89\u7279\u7684\u6587\u5316", "#p2101005#\u8bf4 #m260000000# \u7684\u4eba\u4eec\u8b66\u89c9\u6027\u5f88\u9ad8\uff0c\u82e5\u80fd\u559d\u6751\u5e84\u7684\u6c34\uff0c\u5927\u5bb6\u5c31\u4f1a\u4fe1\u4efb\u4f60\u3002#b\u5bab\u6bbf\u90a3\u8fb9\u6709\u7eff\u6d32#k\uff0c\u53bb\u90a3\u513f\u770b\u770b\uff1f", [["\u554a\uff0c\u4f60\u4e0d\u662f#m260000000# \u7684\u4eba\u554a\u3002\u597d\u4e45\u6ca1\u89c1\u5230\u5916\u6765\u4eba\u4e86\uff0c\u5f88\u9ad8\u5174\u89c1\u5230\u4f60\uff01\u55ef\uff1f\u600e\u4e48\u77e5\u9053\u7684\uff1f\u663e\u7136\u554a\uff5e \u4e00\u770b\u6253\u626e\u548c\u9762\u76f8\u5c31\u77e5\u9053\u4e0d\u662f\u4f4f\u5728\u6c99\u6f20\u7684\u4eba\uff1f\u5728\u964c\u751f\u7684\u6c99\u6f20\u65c5\u884c\u5f88\u7d2f\u5427\uff1f#m260000000#\u7684\u4eba\u4eec\u4e00\u53e5\u8bdd\u90fd\u4e0d\u8bf4\u2026\u2026 \\r\\n", "\u4e0d\u662f\u4e0d\u662f\uff5e \u5012\u4e0d\u6c89\u9ed8\uff0c\u53ea\u662f\u8b66\u6212\u5fc3\u6bd4\u8f83\u9ad8\u3002\u6c99\u6f20\u6c11\u65cf\u672c\u6765\u5c31\u5bf9\u964c\u751f\u4eba\u5f88\u82db\u523b\u3002\u5c31\u50cf\u8fd9\u6c99\u6f20\uff0c\u4e0d\u8f7b\u6613\u5411\u4eba\u8892\u9732\u5fc3\u6249\u3002\u4f60\u8981\u82b1\u4e9b\u65f6\u95f4\u9002\u5e94\u8fd9\u91cc\u7684\u6587\u5316\u3002\\r\\n", "\u4e0e\u8fd9\u91cc\u7684\u4eba\u4eec\u5bf9\u8bdd\u4e0d\u662f\u4ef6\u96be\u4e8b\u3002\u53ea\u8981\u4f60\u6210\u4e3a#m260000000#\u91cc\u7684\u4eba\u5c31\u53ef\u4ee5\u4e86\u3002\u6211\u544a\u8bc9\u4f60\u4e00\u4e2a\u53ef\u88ab\u8ba4\u53ef\u7684\u65b9\u5f0f\uff0c\u60f3\u5c1d\u8bd5\u4e00\u4e0b\u5417\uff1f"], ["\u54c7\u554a\uff5e \u559d\u5b8c\u6c34\u4e86\u5417\uff1f\u8ba9\u706b\u70ed\u7684\u6c99\u6f20\u70ed\u6c14\u77ac\u95f4\u6d88\u5931\u7684\u7eff\u6d32\u7684\u6c34\uff0c\u5bf9\u4e8e#m260000000#\u4eba\u4eec\u662f\u975e\u5e38\u91cd\u8981\u7684\u3002\u559d\u7eff\u6d32\u7684\u6c34\uff0c\u5c31\u8bf4\u660e\u5df2\u7ecf\u6210\u4e3a\u4e86\u8fd9\u4e2a\u5730\u65b9\u7684\u4eba\u4e86\u3002"]]],closed=false,stage=0,phase=-1,page=0;
// CMS072 Quest.wz Say. Keep menu 0 for the culture quest.
var letters=[[3942, 4031620, "巴一岚的推荐书", "呃？过得好吗？我一直在关注着你。我觉得你该转职了…… 我想把你推荐给#p1022000#。你觉得如何？", "很久以前就与#p1022000#相识。去找#m102000000#的#b#p1022000##k吧。你可以通过他来转职。", "你觉得还不是时候是吗？很谦虚啊。但是转职也是有时间点的。不要错过时机哦。", "丢了推荐书？我重新给你写一份吧。", "这次不要再弄丢了。"], [3943, 4031621, "巴一岚的推荐书！", "呃？过得好吗？我一直在关注着你。我觉得你该转职了…… 我想把你推荐给#p1032001#。你觉得如何？", "很久以前就与#p1032001#相识。去找#m101000000#的#b#p1032001##k吧。你可以通过他来转职。", "你觉得还不是时候是吗？很谦虚啊。但是转职也是有时间点的。不要错过时机哦。", "丢了推荐书？我重新给你写一份吧", "这次不要再弄丢了。"], [3944, 4031622, "巴一岚的推荐书！！", "呃？过得好吗？我一直在关注着你。我觉得你该转职了…… 我想把你推荐给 #p1012100#。你觉得如何？", "很久以前就与#p1012100#相识。去找#m100000000#的#b#p1012100##k吧。你可以通过他来转职。", "你觉得还不是时候是吗？很谦虚啊。但是转职也是有时间点的。不要错过时机哦。", "丢了推荐书？我重新给你写一份吧。", "这次不要再弄丢了。"], [3945, 4031623, "巴一岚的推荐书！！！", "呃？过得好吗？我一直在关注着你。我觉得你该转职了…… 我想把你推荐给 #p1052001#。你觉得如何？", "很久以前就与#p1052001#相识。去找#m103000000#的#b#p1052001##k吧。你可以通过他来转职。", "你觉得还不是时候是吗？很谦虚啊。但是转职也是有时间点的。不要错过时机哦。", "丢了推荐书？我重新给你写一份吧。", "这次不要再弄丢了。"], [3947, 4031893, "巴一岚的推荐书！！！！", "呃？过得好吗？我一直在关注着你。我觉得你该转职了…… 我想把你推荐给 #p1090000#。你觉得如何？", "很久以前就与#p1090000#相识。去找诺特勒斯的#b#p1090000##k吧。你可以通过他来转职。", "你觉得还不是时候是吗？很谦虚啊。但是转职也是有时间点的。不要错过时机哦。", "丢了推荐书？我重新给你写一份吧。", "这次不要再弄丢了。"]];
var started=false,offers={},letter=null,replaceLost=false;
function valid(){return cm.getNpc()==2101005 && cm.getMapId()==260000200;}
function finish(msg){closed=true;if(msg)cm.sendOk(msg);cm.dispose();}
function quest(id){return Packages.server.quest.MapleQuest.getInstance(id);}
function available(row){
    if(cm.haveItem(row[1]))return 0;
    if(cm.getQuestStatus(row[0])==1)return 2;
    return quest(row[0]).canStart(cm.getPlayer(),cm.getNpc())?1:0;
}
function start(){
    if(started || closed)return;
    started=true;
    if(!valid())return finish();
    var menu="";
    if(quest(3900).canStart(cm.getPlayer(),cm.getNpc()))phase=0;
    else if(cm.getQuestStatus(3900)==1)phase=1;
    if(phase>=0)menu="#L0#"+(phase==0?"[接受] ":"[继续] ")+data[0]+"#l";
    for(var i=0;i<letters.length;i++){
        var kind=available(letters[i]);
        if(!kind)continue;
        offers[i+1]=kind;
        menu+=(menu?"\r\n":"")+"#L"+(i+1)+"#"+(kind==1?"[接受] ":"[补领] ")+letters[i][2]+"#l";
    }
    if(!menu)return finish(data[2][0][0]);
    cm.sendSimple(menu);
}
function show(){var p=data[2][phase];if(page<p.length-1)cm.sendNext(p[page]);else cm.sendYesNo(p[page]);}
function action(mode,type,selection){
    if(closed)return;
    if(!started || !valid())return finish();
    if(mode!=1)return finish(mode==0 && stage==2 && !replaceLost?letter[5]:null);
    if(stage==0 && selection!=0){
        if(selection!=Math.floor(selection) || selection<1 || selection>letters.length || !offers[selection])return finish();
        letter=letters[selection-1];
        if(available(letter)!=offers[selection])return finish();
        replaceLost=offers[selection]==2;stage=2;
        cm.sendYesNo(letter[replaceLost?6:3]);return;
    }
    if(stage==2 || stage==3){
        if(available(letter)!=(replaceLost?2:1))return finish();
        if(!cm.canHold(letter[1],1))return finish("请在其他栏留出一个空位。");
        if(replaceLost){
            closed=true;
            quest(letter[0]).RestoreLostItem(cm.getPlayer(),letter[1]);
            return finish(cm.haveItem(letter[1])?letter[7]:"未能补领推荐书，请检查背包。");
        }
        if(stage==2){stage=3;cm.sendNext(letter[4]);return;}
        closed=true;cm.startClientNpcQuest(letter[0]);return;
    }
    var q=quest(3900);
    if(phase<0 || (phase==0 && !q.canStart(cm.getPlayer(),cm.getNpc())))return finish();
    if(phase==1 && !q.canComplete(cm.getPlayer(),cm.getNpc()))return finish(data[1]);
    if(stage==0){stage=1;show();return;}
    if(page<data[2][phase].length-1){page++;show();return;}
    closed=true;
    if(phase==0)cm.startClientNpcQuest(3900);else cm.completeClientNpcQuest(3900);
}
