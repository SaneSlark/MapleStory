/*
	This file is part of the OdinMS Maple Story Server
    Copyright (C) 2008 Patrick Huy <patrick.huy@frz.cc> 
                       Matthias Butz <matze@odinms.de>
                       Jan Christian Meyer <vimes@odinms.de>

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License version 3
    as published by the Free Software Foundation. You may not use, modify
    or distribute this program under any other version of the
    GNU Affero General Public License.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/

/* 
	Abdullah VIII
	King
*/


var pending = 0;

function atPalace() {
    return cm.getNpc() == 2101009 && cm.getMapId() == 260000303;
}

function start() {
    if (pending != 0) return;
    if (atPalace() && cm.getQuestStatus(6027) == 1) {
        if (!cm.haveItem(4001186)) {
            cm.sendOk("有什么事？这里是我的宫殿。谁允许你进来了？唉，算了。我都不想跟你多说。你最好快出去，别让阿烈达看到了发火。");
            cm.dispose();
            return;
        }
        pending = 6027;
        cm.sendNext("你是谁？哦～！终于完成了吗？我的头巾～我一直在等着呢。我讨厌等待，这个世界上所有的事情都让人讨厌。");
    } else if (atPalace() && Packages.server.quest.MapleQuest.getInstance(6028).canStart(cm.getPlayer(), cm.getNpc())) {
        pending = 6028;
        cm.sendYesNo("嗯……挺好。我很满意。怎么说呢……很新鲜。而且要重做的话也太麻烦了，不是吗？看来交给威尔斯果然没错。帮我跟威尔斯说声辛苦了。制作费我会交给威尔斯的。");
    } else {
        cm.sendNext("哈欠～～～！");
    }
}

function action(mode, type, selection) {
    var id = pending;
    pending = -1;
    if (id <= 0 || !atPalace() || mode != 1) {
        if (id == 6028 && mode == 0 && atPalace()) cm.sendOk("嗯？让我把制作费交给你？我早就送过去了啊？");
        cm.dispose();
        return;
    }
    var q = Packages.server.quest.MapleQuest.getInstance(id);
    if (id == 6027 && q.canComplete(cm.getPlayer(), cm.getNpc())) {
        cm.completeClientNpcQuest(id);
    } else if (id == 6028 && q.canStart(cm.getPlayer(), cm.getNpc())) {
        cm.startClientNpcQuest(id);
    } else {
        cm.dispose();
    }
}