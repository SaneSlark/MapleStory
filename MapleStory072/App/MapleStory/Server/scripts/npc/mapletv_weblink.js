// Local information only. No external web service.
var active = false;
function start() {
    active = true;
    cm.sendSimple("欢迎收看冒险岛电视台！\r\n#L0#查看本频道公告#l\r\n#L1#如何发送广播？#l");
}
function action(mode, type, selection) {
    if (!active) return;
    active = false;
    if (mode == 1 && selection == 0) {
        var news = cm.getClient().getChannelServer().getServerMessage();
        cm.sendOk("第 " + cm.getClient().getChannel() + " 频道\r\n" + (news && String(news).length ? String(news).replace(/#/g, "＃") : "目前没有频道公告。"));
    } else if (mode == 1 && selection == 1) {
        cm.sendOk("达到10级后，可以在背包里使用#t5075003#发送广播。使用#t5075005#时，请确认对方与你在同一频道。");
    }
    cm.dispose();
}
