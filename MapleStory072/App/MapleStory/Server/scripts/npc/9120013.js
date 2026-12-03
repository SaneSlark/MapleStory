// CMS072 client-backed ordinary quest entry. Native checks/actions own all rewards.
var npcId=9120013, maps=[801000000], entries=[[8008, 1, "美代子的请求", ["看起来他应该就是抢走美代子宝物的猫咪吧。"], "", ["那就跟他对话看看吧，不知道他听不听的懂人类的话，要是听不懂就得去请教 受伤的猫了。"], {}, []], [8009, 0, "学猫语", ["呼~~~！ 喵~！ 呜~！"], "", ["呼~！"], {}, []], [8010, 0, "与波斯猫的交易", ["呼~~~！ 喵喵喵喵喵！ 呜~！"], "", ["嗯哼？ 难道你...听得懂我的话？"], {}, []], [8010, 1, "与波斯猫的交易", ["与波斯猫的交易"], "", ["我喜欢美丽的事物。闪闪发光的，不会像人类那样背叛。当然，我也知道我的行为跟偷窃没什么区别。如果要求归还的话也只好这样做，不过你知道到现在我被人类欺负过多少次吗？ 在这里的家伙也都一样。所以，不想就老老实实的归还。那么，这样吧。回答我出的所有问题。全部答对的话，立即归还这个雨珠子。但是！ 没有回答的机会。好吧，那么…每给一次回答机会，就要收集300只炸鸡给我。不愿意就算了…。"], {}, []], [8012, 0, "美代子，猫和雨珠子", ["来，准备好答题了吗？"], "", [], {}, []], [8019, 1, "用猫语与波斯猫对话", ["用猫语与波斯猫对话"], "", ["呜~~！ 不是人类！"], {}, []]], greeting="喵喵~~喵~~~~~~~~!";
var choices=[], picked=null, page=0, stage="menu", closed=false, started=false, origin=-1, rewardIndex=-1;
function finish(){closed=true;cm.dispose();}
function validPlace(){
    return cm.getNpc()==npcId && maps.indexOf(cm.getMapId())>=0 && (origin<0 || origin==cm.getMapId());
}
function ready(){
    var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
    return picked[1]==0 ? q.canStart(cm.getPlayer(),cm.getNpc()) : q.canComplete(cm.getPlayer(),cm.getNpc());
}
function start(){
    if(closed || started)return;
    started=true;
    if(!validPlace()){finish();return;}
    origin=cm.getMapId();
    var menu="";
    for(var i=0;i<entries.length;i++){
        var d=entries[i],q=Packages.server.quest.MapleQuest.getInstance(d[0]);
        if((d[1]==0 && q.canStart(cm.getPlayer(),cm.getNpc())) || (d[1]==1 && cm.getQuestStatus(d[0])==1)){
            menu+="\r\n#L"+choices.length+"#"+(d[1]==0?"[接受] ":"[继续] ")+d[2]+"#l";
            choices.push(d);
        }
    }
    if(cm.getQuestStatus(8012)==1 && !cm.haveItem(4031064)){
        menu+="\r\n#L"+choices.length+"#[继续] 回答波斯猫的问题#l";
        choices.push(null);
    }
    if(choices.length==0){cm.sendOk(greeting+"\r\n\r\n当前没有可以交接的普通任务。");finish();return;}
    cm.sendSimple(greeting+"\r\n"+menu);
}
function showBefore(){
    var text=picked[3][page];
    if(picked[6][String(page)])cm.sendSimple(text);
    else if(page==picked[3].length-1)cm.sendYesNo(text);
    else cm.sendNext(text);
}
function commit(){
    if(!ready()){cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;}
    if(picked[7].length>0 && rewardIndex<0){
        stage="reward";
        var menu="请选择一件任务奖励：";
        for(var i=0;i<picked[7].length;i++)menu+="\r\n#L"+i+"##i"+picked[7][i][0]+"# #t"+picked[7][i][0]+"# × "+picked[7][i][1]+"#l";
        cm.sendSimple(menu);return;
    }
    closed=true;
    if(picked[7].length>0){
        // Native reward selection is zero based; client rewards here have no job/gender filters.
        var q=Packages.server.quest.MapleQuest.getInstance(picked[0]);
        var player=cm.getPlayer(),npc=cm.getNpc(),client=cm.getClient();
        cm.dispose();client.removeClickedNPC();
        q.complete(player,npc,java.lang.Integer.valueOf(rewardIndex),false);
    }else if(picked[1]==0)cm.startClientNpcQuest(picked[0]);
    else cm.completeClientNpcQuest(picked[0]);
}
function accepted(){
    if(picked[5].length==0){commit();return;}
    stage="after";page=0;cm.sendNext(picked[5][page]);
}
function action(mode,type,selection){
    if(closed)return;
    if(!validPlace() || mode!=1){finish();return;}
    if(stage=="quiz"){quizAction(mode,type,selection);return;}
    if(stage=="menu"){
        if(selection<0 || selection>=choices.length || selection!=Math.floor(selection)){finish();return;}
        picked=choices[selection];
        if(picked==null){stage="quiz";startQuiz();return;}
        if(!ready()){cm.sendOk(picked[4] || "任务条件尚未完成，请查看任务栏中的要求。");finish();return;}
        stage="before";page=0;showBefore();return;
    }
    if(stage=="before"){
        var answer=picked[6][String(page)];
        if(answer){
            if(answer.options.indexOf(selection)<0){finish();return;}
            if(selection!=answer.correct){
                if(answer.wrong.length>0)cm.sendOk(answer.wrong.join("\r\n"));
                finish();return;
            }
        }
        if(page<picked[3].length-1){page++;showBefore();return;}
        if(answer){stage="confirm";cm.sendYesNo(picked[2]);return;}
        accepted();return;
    }
    if(stage=="confirm"){accepted();return;}
    if(stage=="reward"){
        if(selection<0 || selection>=picked[7].length || selection!=Math.floor(selection)){finish();return;}
        rewardIndex=selection;commit();return;
    }
    if(stage=="after"){
        if(page<picked[5].length-1){page++;cm.sendNext(picked[5][page]);return;}
        commit();
    }
}

var quizClosed=false;

var status;
var questions;
var answers;
var correctAnswer;
var questionNum;

function startQuiz() {
	status = -1;
	questions = new Array("以下哪个物品不是火狸猫掉落的？","哪个NPC负责在废弃都市和江户村之间运送旅客？","蘑菇神社出售的哪种物品可以提升你的攻击力？","以下哪个物品不是群众演员们掉落的？","以下哪个物品是不存在的？？","昭和村蔬菜店老板叫什么名字？","以下哪个物品是存在的？","蘑菇神社最强的BOSS叫什么名字？","以下哪个物品的职业或等级描述有误？","以下哪种面条不是蘑菇神社的罗伯出售的？","以下哪个NPC没有站在昭和电影院门前？")
	answers = new Array(new Array("狸猫柴火","坚实的角","红砖"),new Array("佩利","斯皮尼尔","波利"),new Array("章鱼烧","炒面","天妇罗"),new Array("临时演员A的徽章","临时演员B的束腰","临时演员C的项链"),new Array("冷冻金枪鱼","扇子","苍蝇拍"),new Array("萨米","卡米","乌米"),new Array("云狐之牙","幽灵花束","黑云狐之尾"),new Array("黑乌鸦","蓝蘑菇王","姬神"),new Array("竹枪 - 战士专用武器","皮可皮可锤 - 单手剑","神秘手杖 - 51级装备"),new Array("蘑菇拉面（猪骨）","蘑菇拉面（盐味）","蘑菇味噌拉面"),new Array("斯凯","芙拉诺","辛太"));
	correctAnswer = new Array(1,1,0,1,2,2,2,0,0,2,2);
	quizAction(1, 0, 0);
}

function quizAction(mode, type, selection) {
    if(quizClosed)return;
    if(mode!=1){quizClosed=true;quizClosed=true;cm.dispose();return;}
	if (mode == -1) {
		quizClosed=true;cm.dispose();
	}		
	else {
		if (mode == 1)
			status++;
		else
			status--;
		if (status == 0 && mode == 1) {
			if ((cm.getQuestStatus(8012) == 1) && !cm.haveItem(4031064)){ //quest in progress
				cm.sendYesNo("都带来了吗？你准备好回答我所有的问题了吗？");
			}
			else { //quest not started or already completed
				cm.sendOk("喵喵~~喵~~~~~~~~!");
				quizClosed=true;cm.dispose();
			}
		}
		else if (status == 1 && mode == 1) {
			var hasChicken = true;
            if(cm.getQuestStatus(8012)!=1||cm.haveItem(4031064)||!cm.canHold(4031064,1)){quizClosed=true;cm.sendOk("请确认任务正在进行、尚未取得弹珠，并为弹珠留出背包空间。");quizClosed=true;cm.dispose();return;}
			
            var player = cm.getPlayer();
            var count = player.getItemQuantity(2020001, false);
			if (count < 300)
				hasChicken = false;
			
			if (!hasChicken) {
				cm.sendOk("什么？不行！300个！三百个！一个都不能少。你想多给我也不介意，但至少要300个。可不是谁都能像你一样吃得这么饱……");
				quizClosed=true;cm.dispose();
			}
			else {
				cm.gainItem(2020001, -300);
                if (player.getItemQuantity(2020001, false) != count - 300) {
                    cm.sendOk("炸鸡尚未交付，请重新对话。");
                    quizClosed=true;
                    cm.dispose();
                    return;
                }
				cm.sendNext("干得不错！等一下……嘿，看！我这儿有吃的！大家随便吃。好了，现在该我来考你几个问题了。相信你也清楚，只要答错一题就前功尽弃。要么全对，要么出局！");
			}
		}
		else if (status == 7 && mode == 1) { //2-6 are the questions
			if (selection != correctAnswer.pop()){
				cm.sendNext("唔……反正人类总是会犯错的！想再挑战一次的话，就给我带300个炸鸡来。")
				quizClosed=true;cm.dispose();
			}
			else {
				cm.sendNext("可恶，你居然全部答对了。我虽然不太喜欢人类，但我最讨厌不守信用，所以，说好的橙色弹珠给你。")
			}
		}
		else if (status == 8 && mode == 1) { //gain marble
			quizClosed=true;
            if(cm.getQuestStatus(8012)!=1||cm.haveItem(4031064)||!cm.canHold(4031064,1)){cm.sendOk("任务状态或背包空间发生变化，请确认后再来领取。");quizClosed=true;cm.dispose();return;}
            cm.gainItem(4031064, 1);
            if (!cm.haveItem(4031064)) {
                cm.sendOk("弹珠未能放入背包。");
                cm.dispose();
                return;
            }
			cm.sendOk("我们的交易到此结束，非常感谢！你可以走了！");
			quizClosed=true;cm.dispose();
		}
		else if (status >= 2 && status <= 6 && mode == 1) {//questions
			var cont = true;
			if (status > 2) {
				if (selection != correctAnswer.pop()){
					cm.sendNext("唔……反正人类总是会犯错的！想再挑战一次的话，就给我带300个炸鸡来。")
					quizClosed=true;cm.dispose();
					cont = false;
				}
			}
			
			if (cont) {
				questionNum = Math.floor(Math.random() * questions.length);
				if (questionNum != (questions.length - 1)){
					var temp;
					temp = questions[questionNum];
					questions[questionNum] = questions[questions.length - 1];
					questions[questions.length - 1] = temp;
					temp = answers[questionNum];
					answers[questionNum] = answers[questions.length - 1];
					answers[questions.length - 1] = temp;
					temp = correctAnswer[questionNum];
					correctAnswer[questionNum] = correctAnswer[questions.length - 1];
					correctAnswer[questions.length - 1] = temp;
				}
				
				var question = questions.pop();
				var answer = answers.pop();
				var prompt = "第" + (status - 1) + "题：" + question;
				
				for (var i = 0; i < answer.length; i++)
				{
					prompt += "\r\n#b#L" + i + "#" + answer[i] + "#l#k"
				}
				
				cm.sendSimple(prompt);
			}
		}
	}
}