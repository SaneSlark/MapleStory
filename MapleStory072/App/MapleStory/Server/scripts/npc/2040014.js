var active = false;
function start() {
    active = true;
    cm.sendSimple("想玩哪种小游戏？\r\n#L0#五子棋#l\r\n#L1#记忆大考验#l");
}
function action(mode, type, selection) {
    if (!active) return;
    active = false;
    if (mode == 1 && selection == 0)
        cm.sendOk("双击背包里的五子棋套装开设房间，等对手加入并准备好后开始。双方轮流落子，横、竖或斜着把五颗同色棋子连起来就能获胜。");
    if (mode == 1 && selection == 1)
        cm.sendOk("用记忆大考验卡片开设房间。轮到你时翻开两张牌，图案相同就能收下这对牌并继续翻牌。否则换对方翻。最后配成更多对的一方获胜。");
    cm.dispose();
}
