// CMS072 QuestInfo objectives. Use Academy reputation, not character fame.
var origin=-1,closed=false;
function finish(msg){closed=true;if(msg)qm.sendOk(msg);qm.dispose();}
function end(mode,type,selection){
    if(closed)return;
    var map=qm.getMapId(),p=qm.getPlayer();
    if(mode!=1 || qm.getQuest()!=2232 || qm.getNpc()!=1002103 || qm.getQuestStatus(2232)!=1 ||
       (map!=104000000 && map!=200000200) || (origin!=-1 && origin!=map))return finish();
    if(!(p.getJunior1()>0 || p.getJunior2()>0))return finish("阿尔院长出的题目很简单！就是如果你想要帮助谁的话，就把他登录为自己的同学。登录一人以上的同学之后，再去找阿尔院长。\r\n\r\n#r登录一个以上的同学#k\r\n(在冒险学院窗口[快捷键：F]中点击校谱按钮，可以进行查看)");
    if(origin==-1){origin=map;qm.sendNext("你成功地添加了同学！果然很有领导才能……呵呵呵。");return;}
    closed=true;
    try{qm.completeQuest(2232);}finally{qm.dispose();}
}
