/*
	This file is part of the odinms Maple Story Server
    Copyright (C) 2008 Patrick Huy <patrick.huy@frz.cc> 
					   Matthias Butz <matze@odinms.de>
					   Jan Christian Meyer <vimes@odinms.de>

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

/**
-- Odin JavaScript --------------------------------------------------------------------------------
	Ludibrium Elevator
-- By ---------------------------------------------------------------------------------------------
	Information
-- Version Info -----------------------------------------------------------------------------------
	1.1 - Merge two elevator script into one [Information]
	1.0 - First Version by Information
---------------------------------------------------------------------------------------------------
**/

function enter(pi) {
    var source=pi.getMapId();
    if (source!=222020100 && source!=222020200) return false;

    var elevator=pi.getEventManager("elevator");
    var lower=source==222020100;
    if (elevator==null || String(elevator.getProperty(lower?"isDown":"isUp"))!="true") {
        pi.playerMessage("电梯现在无法乘坐，请稍后再试。");
        return false;
    }
    pi.warp(lower?222020110:222020210, "sp");
    return true;
}
