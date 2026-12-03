/* =========================================================
   أسئلة الـ Short Answer (وضع التوصيل)
   كل عنصر: [السؤال, الإجابة الصح] - الحروف بتتوزع عشوائي وقت التشغيل
   ========================================================= */
const MATCHING = {
  1: {
    title: "الفصل الأول: IP Routing & RIP",
    items: [
      ["Create a static route to network 172.16.10.0/24 with a next-hop gateway of 172.16.20.1 and an administrative distance of 150.", "ip route 172.16.10.0 255.255.255.0 172.16.20.1 150"],
      ["From the SDM you have just enabled RIP and the passive-interface box for your serial interface is unchecked. What does this mean?", "If the box next to an interface is unchecked, this means that passive-interface will not be used and RIP will be sent and received on that interface."],
      ["What command will you type to create a default route to 172.16.40.1?", "ip route 0.0.0.0 0.0.0.0 172.16.40.1"],
      ["If you are using default routing, what command must also be used?", "Router(config)#ip classless"],
      ["You would use a default route on which type of network?", "Stub network"],
      ["To see the routing table on your router, what command will you use?", "Router#show ip route"],
      ["When creating a static or default route, you don't have to use the next-hop IP address; you can use the ______.", "Exit interface"],
      ["True/False: To reach a destination host, you must know the MAC address of the remote host.", "False. The MAC address would be the router interface, not the remote host."],
      ["True/False: To reach a destination host, you must know the IP address of the remote host.", "True"],
      ["If you have a DCE serial interface, what command must you enter for that interface to work?", "Router(config-if)#clock rate speed"],
      ["Write the commands used to turn RIP routing on in a router and advertise network 10.0.0.0.", "router rip, then network 10.0.0.0"],
      ["Write the commands to stop a router from propagating RIP information out serial 1.", "router rip, then passive-interface s1"],
      ["What works with triggered updates to help stop routing loops in distance-vector networks?", "Holddown timers"],
      ["What stops routing loops in distance-vector networks by sending out a maximum hop count as soon as a link fails?", "Route poisoning"],
      ["What stops routing loops in distance-vector networks by not resending information learned on an interface out that same interface?", "Split horizon"],
      ["What command is used to send RIP routing updates as they are sent and received on the router to the console session?", "debug ip rip"]
    ]
  },
  2: {
    title: "الفصل الثاني: EIGRP & OSPF",
    items: [
      ["What four routed protocols are supported by EIGRP?", "The four routed protocols supported by EIGRP are IP, IPv6, IPX, and AppleTalk."],
      ["When is redistribution required for EIGRP?", "Redistribution is required when more than one EIGRP session or process is running and they are identified with different ASNs. Redistribution shares topology information between EIGRP sessions."],
      ["What command would be used to enable EIGRP with an autonomous system number of 300?", "router eigrp 300"],
      ["What command will tell EIGRP that it is connected to network 172.10.0.0?", "network 172.10.0.0"],
      ["What type of EIGRP interface will neither send nor receive Hello packets?", "Passive interface"],
      ["Write the command that will enable OSPF process 101 on a router.", "router ospf 101"],
      ["Write the command that will display details of all OSPF routing processes enabled on a router.", "show ip ospf"],
      ["Write the command that will display interface-specific OSPF information.", "show ip ospf interface"],
      ["Write the command that will display all OSPF neighbors.", "show ip ospf neighbor"],
      ["Write the command that will display all different OSPF route types that are currently known by the router.", "show ip ospf database"]
    ]
  }
};
