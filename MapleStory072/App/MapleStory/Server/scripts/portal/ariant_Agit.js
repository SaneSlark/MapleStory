function enter(pi) {
    if(pi.getMapId()!=260000200)return false;
    var target=pi.getMap(260000201);
    if(target==null || target.getPortal("out00")==null)return false;
    pi.warp(260000201,"out00");
    return pi.getMapId()==260000201;
}
