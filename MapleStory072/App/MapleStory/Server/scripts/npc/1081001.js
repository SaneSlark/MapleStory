var returnClosed=false,returnOrigin=-1;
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

/* Pison
	Warp NPC to Lith Harbor (104000000)
	located in Florina Beach (110000000)
*/

importPackage(net.sf.odinms.server.maps);

var status = 0, returnMap = -1;

function start() {
    returnOrigin=cm.getMapId();
    if(returnOrigin!=110000000){returnClosed=true;cm.dispose();return;}
	returnMap = cm.getChar().getSavedLocation(SavedLocationType.FLORINA);
	if (returnMap == -1) returnMap = 104000000;
	status = -1;
	action(1, 0, 0);
}

function action(mode, type, selection) {
    if(returnClosed)return;
    if(cm.getMapId()!=returnOrigin||mode<0){returnClosed=true;cm.dispose();return;}
	if (mode == -1) {
		returnClosed=true;cm.dispose();
	} else {
		if (status >= 2 && mode == 0) {
			cm.sendOk("那么，再见.");
			returnClosed=true;cm.dispose();
			return;
		}
		if (mode == 1)
			status++;
		else
			status--;
		if (status == 0) {
			cm.sendNext("开船咯..!.");
		} else if (status == 1) {
			cm.sendNextPrev("我可以免费带你回#m" + returnMap + "#。")
		} else if (status == 2) {
			if (cm.getMeso() < 0) {
				cm.sendOk("你很抱歉，你没有足够的金币.")
				returnClosed=true;cm.dispose();
			} else {
				cm.sendYesNo("确定要返回#b#m" + returnMap + "##k吗？");
			}
		} else if (status == 3) {
            returnClosed=true;
			cm.warp(returnMap, 0);
			returnClosed=true;cm.dispose();
		}
	}
}