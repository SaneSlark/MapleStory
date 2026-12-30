/*
    This file is part of the HeavenMS MapleStory Server
    Copyleft (L) 2016 - 2019 RonanLana

    This program is free software: you can redistribute it and/or modify
    it under the terms of the GNU Affero General Public License as
    published by the Free Software Foundation version 3 as published by
    the Free Software Foundation. You may not use, modify or distribute
    this program under any other version of the GNU Affero General Public
    License.

    This program is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU Affero General Public License for more details.

    You should have received a copy of the GNU Affero General Public License
    along with this program.  If not, see <http://www.gnu.org/licenses/>.
*/

function enter(pi) {
    if(pi.getMapId()!=260000302 || pi.getQuestStatus(3935)!=1 || pi.haveItem(4031574,1))return false;
    var room=pi.getMap(926000010);
    if(room==null || room.getPortal(0)==null)return false;
    // Serialize admission and chest reset across all portal script instances.
    var admit=new Packages.org.mozilla.javascript.Synchronizer(function(){
        if(pi.getMapId()!=260000302 || pi.getQuestStatus(3935)!=1 || pi.haveItem(4031574,1))return false;
        if(room.playerCount()!=0){
            pi.playerMessage(5,"已有其他玩家在宝物仓库中，请稍后再来。");
            return false;
        }
        var chest=room.getReactorById(2602000);
        if(chest==null)return false;
        if(chest.getState()!=0)chest.forceHitReactor(0);
        pi.playPortalSE();
        pi.warp(926000010,0);
        return pi.getMapId()==926000010;
    },room);
    return admit();
}
