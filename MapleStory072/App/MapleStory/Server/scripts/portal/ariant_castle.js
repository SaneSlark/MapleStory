function enter(pi) {
    if(pi.getMapId()!=260000300)return false;
    var palace=pi.getMap(260000301);
    if(palace==null || palace.getPortal("out00")==null)return false;
    pi.warp(260000301,"out00");
    return pi.getMapId()==260000301;
}
