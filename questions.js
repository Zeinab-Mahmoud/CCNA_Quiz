/* =========================================================
   بنك أسئلة CCNA - الأسئلة الاختيارية فقط (Review Questions)
   chapter 1 = IP Routing (RIP)      chapter 2 = EIGRP & OSPF

   شكل كل سؤال:
   {
     id        : رقم فريد
     chapter   : 1 أو 2
     num       : رقم السؤال جوه الفصل
     q         : نص السؤال بالإنجليزي
     qAr       : شرح/ترجمة السؤال بالعربي
     code      : (اختياري) output أو جدول routing بيظهر تحت السؤال
     figure    : (اختياري) وصف للرسمة اللي كانت في الكتاب
     options   : [ [الحرف, النص], ... ]
     answer    : [ الحروف الصح ]   (لو أكتر من حرف يبقى السؤال Choose two/three)
     explain   : شرح الإجابة (HTML بسيط)
   }
   ========================================================= */

const QUESTIONS = [
  /* ============ Chapter 1 - IP Routing ============ */
  {
    id: 1, chapter: 1, num: 1,
    q: "Network 206.143.5.0 was assigned to the Acme Company to connect to its ISP. The administrator of Acme would like to configure one router with the commands to access the Internet. Which commands could be configured on the Gateway router to allow Internet access to the entire network? (Choose two.)",
    qAr: "الشبكة 206.143.5.0 اتخصصت لشركة Acme علشان تتصل بالـ ISP. المطلوب أوامر على راوتر Gateway تخلي الشبكة كلها توصل للإنترنت. (اختار إجابتين)",
    options: [
      ["A", "Gateway(config)#ip route 0.0.0.0 0.0.0.0 206.143.5.2"],
      ["B", "Gateway(config)#router rip"],
      ["C", "Gateway(config-router)#network 206.143.5.0"],
      ["D", "Gateway(config)#router rip"],
      ["E", "Gateway(config-router)#network 206.143.5.0 default"],
      ["F", "Gateway(config)#ip route 206.143.5.0 255.255.255.0 default"],
      ["G", "Gateway(config)#ip default-network 206.143.5.0"]
    ],
    answer: ["A", "G"],
    explain: "السؤال بيسأل عن طرق عمل <b>default route</b> للإنترنت. فيه 3 طرق: (1) <code>ip route 0.0.0.0 0.0.0.0 next-hop</code> وده الاختيار A، (2) نفس الأمر بس بـ exit interface بدل next-hop، (3) الأمر <code>ip default-network</code> وده الاختيار G. أوامر RIP (B, C, D) بتفعّل RIP بس ما بتعملش default route، و E و F صيغ مش موجودة في Cisco IOS.<br><small>ملحوظة: ملف الإجابات كاتب الحرف E، لكن الشرح بتاعه بيتكلم عن الأمر <code>ip default-network</code> وهو الاختيار G في ترتيب الاختيارات هنا.</small>"
  },
  {
    id: 2, chapter: 1, num: 2,
    q: "What command is used to stop RIP routing updates from exiting out an interface but still allow the interface to receive RIP route updates?",
    qAr: "إيه الأمر اللي بيمنع تحديثات RIP إنها تخرج من واجهة معينة، لكن لسه الواجهة تستقبل التحديثات؟",
    options: [
      ["A", "Router(config-if)#no routing"],
      ["B", "Router(config-if)#passive-interface"],
      ["C", "Router(config-router)#passive-interface s0"],
      ["D", "Router(config-router)#no routing updates"]
    ],
    answer: ["C"],
    explain: "أمر <code>passive-interface</code> بيتكتب جوه <b>router configuration mode</b> (يعني تحت <code>router rip</code>) ومعاه اسم الواجهة. الواجهة الـ passive بتستقبل التحديثات بس ما بتبعتش. الاختيار B غلط لأنه اتكتب في mode الـ interface ومن غير اسم الواجهة، و A و D مش أوامر موجودة أصلاً."
  },
  {
    id: 3, chapter: 1, num: 3,
    q: "Which of the following statements are true regarding the command ip route 172.16.4.0 255.255.255.0 192.168.4.2? (Choose two.)",
    qAr: "أي العبارات صحيحة بخصوص الأمر ip route 172.16.4.0 255.255.255.0 192.168.4.2؟ (اختار إجابتين)",
    options: [
      ["A", "The command is used to establish a static route."],
      ["B", "The default administrative distance is used."],
      ["C", "The command is used to configure the default route."],
      ["D", "The subnet mask for the source address is 255.255.255.0."],
      ["E", "The command is used to establish a stub network."]
    ],
    answer: ["A", "B"],
    explain: "الأمر <code>ip route</code> بيعمل <b>static route</b> (A). ومفيش رقم في آخر الأمر، يعني الـ <b>Administrative Distance</b> الافتراضي = 1 (B). الاختيار C غلط لأن الـ default route بيكون <code>0.0.0.0 0.0.0.0</code>. الاختيار D غلط لأن الـ mask هنا هو mask الشبكة <b>الهدف</b> (172.16.4.0) مش المصدر. و E غلط لأن الأمر مالوش علاقة بتعريف stub network."
  },
  {
    id: 4, chapter: 1, num: 4,
    q: "What destination addresses will be used by Host_A to send data to the HTTPS server as shown in the following network? (Choose two.)",
    qAr: "إيه عناوين الوجهة (destination) اللي هيستخدمها Host_A علشان يبعت داتا لسيرفر HTTPS الموضح في الرسمة؟ (اختار إجابتين)",
    figure: "وصف الرسمة: Host_A متوصل بسويتش، والسويتش متوصل بـ Fa0/0 في RouterA. من Fa0/1 في RouterA فيه وصلة لسويتش بعيد عليه سيرفر HTTPS.",
    options: [
      ["A", "The IP address of the switch"],
      ["B", "The MAC address of the remote switch"],
      ["C", "The IP address of the HTTPS server"],
      ["D", "The MAC address of the HTTPS server"],
      ["E", "The IP address of RouterA's Fa0/0 interface"],
      ["F", "The MAC address of RouterA's Fa0/0 interface"]
    ],
    answer: ["C", "F"],
    explain: "الـ <b>IP</b> (Layer 3) بيفضل ثابت طول الطريق، فعنوان IP الوجهة هو عنوان سيرفر HTTPS نفسه (C). أما الـ <b>MAC</b> (Layer 2) فبيتغير في كل hop، والـ Host_A مش في نفس الشبكة بتاعة السيرفر، فهيبعت الفريم لـ MAC بتاع <b>الـ default gateway</b> وده Fa0/0 في RouterA (F). السويتشات ما لهاش دور في الـ routing ومش بتكون destination."
  },
  {
    id: 5, chapter: 1, num: 5,
    q: "Which of the following is true regarding the following output? (Choose two.)",
    qAr: "أي العبارات صحيحة بخصوص الـ output ده (debug ip rip)؟ (اختار إجابتين)",
    code: "04:06:16: RIP: received v1 update from 192.168.40.2 on Serial0/1\n04:06:16:      192.168.50.0 in 16 hops (inaccessible)\n04:06:40: RIP: sending v1 update to 255.255.255.255 via\n          FastEthernet0/0 (192.168.30.1)\n04:06:40: RIP: build update entries\n04:06:40:      network 192.168.20.0 metric 1\n04:06:40:      network 192.168.40.0 metric 1\n04:06:40:      network 192.168.50.0 metric16\n04:06:40: RIP: sending v1 update to 255.255.255.255 via Serial0/1\n          (192.168.40.1)",
    options: [
      ["A", "There are three interfaces on the router participating in this update."],
      ["B", "A ping to 192.168.50.1 will be successful."],
      ["C", "There are at least two routers exchanging information."],
      ["D", "A ping to 192.168.40.2 will be successful."]
    ],
    answer: ["C", "D"],
    explain: "الراوتر استقبل update من 192.168.40.2، يعني فيه <b>راوترين على الأقل</b> بيتبادلوا RIP (C). والجار ده على شبكة 192.168.40.0 المتصلة مباشرة، فالـ ping ليه هينجح (D). الاختيار A غلط لأن واجهتين بس بيشاركوا (Serial0/1 و FastEthernet0/0). والاختيار B غلط لأن الشبكة 192.168.50.0 مقياسها 16 يعني <b>inaccessible</b>."
  },
  {
    id: 6, chapter: 1, num: 6,
    q: "What is split horizon?",
    qAr: "إيه هو الـ Split Horizon؟",
    options: [
      ["A", "Information about a route should not be sent back in the direction from which the original update came."],
      ["B", "It splits the traffic when you have a large bus (horizon) physical network."],
      ["C", "It holds the regular updates from broadcasting to a downed link."],
      ["D", "It prevents regular update messages from reinstating a route that has gone down."]
    ],
    answer: ["A"],
    explain: "<b>Split Horizon</b> قاعدة بتمنع الراوتر إنه يعلن عن route رجوع لنفس الجار اللي اتعلّمه منه، وده بيمنع حلقات الـ routing loops. الاختيار D ده وصف الـ <b>Holddown timer</b>، و B و C مش مفاهيم حقيقية."
  },
  {
    id: 7, chapter: 1, num: 7,
    q: "Which of the following would be true if HostA is trying to communicate to HostB and interface F0/0 of RouterC goes down? (Choose two.)",
    qAr: "إيه اللي هيحصل لو HostA بيحاول يتصل بـ HostB وواجهة F0/0 في RouterC وقعت؟ (اختار إجابتين)",
    figure: "وصف الرسمة: RouterA - RouterB - RouterC متوصلين ورا بعض بوصلات serial، HostA متوصل براوتر A و HostB متوصل براوتر C.",
    options: [
      ["A", "RouterC will use an ICMP to inform HostA that HostB cannot be reached."],
      ["B", "RouterC will use ICMP to inform RouterB that HostB cannot be reached."],
      ["C", "RouterC will use ICMP to inform HostA, RouterA, and RouterB that HostB cannot be reached."],
      ["D", "RouterC will send a destination unreachable message type."],
      ["E", "RouterC will send a router selection message type."],
      ["F", "RouterC will send a source quench message type."]
    ],
    answer: ["A", "D"],
    explain: "لما الراوتر مايقدرش يوصل للوجهة، بيبعت رسالة <b>ICMP Destination Unreachable</b> (D) <b>للمصدر الأصلي</b> للحزمة وهو HostA (A). مش بيبلغ الراوترات اللي في النص (B, C). و E و F أنواع رسائل ICMP مش مناسبة للحالة دي."
  },
  {
    id: 8, chapter: 1, num: 8,
    q: "Which statement is true regarding classless routing protocols? (Choose two.)",
    qAr: "أي العبارات صحيحة بخصوص بروتوكولات الـ Classless routing؟ (اختار إجابتين)",
    options: [
      ["A", "The use of discontiguous networks is not allowed."],
      ["B", "The use of variable length subnet masks is permitted."],
      ["C", "RIPv1 is a classless routing protocol."],
      ["D", "IGRP supports classless routing within the same autonomous system."],
      ["E", "RIPv2 supports classless routing."]
    ],
    answer: ["B", "E"],
    explain: "الـ <b>Classless</b> معناه إن بروتوكول الـ routing بيبعت الـ subnet mask مع الـ update، فبيسمح بـ <b>VLSM</b> (B) وبالـ discontiguous networks. من أمثلتها <b>RIPv2</b> (E). الاختيار A غلط (الـ classless بيسمح بيهم)، و C و D غلط لأن RIPv1 و IGRP بروتوكولات classful."
  },
  {
    id: 9, chapter: 1, num: 9,
    q: "Which two of the following are true regarding the distance-vector and link-state routing protocols?",
    qAr: "أي عبارتين صحيحتين بخصوص بروتوكولات Distance-Vector و Link-State؟",
    options: [
      ["A", "Link state sends its complete routing table out all active interfaces on periodic time intervals."],
      ["B", "Distance vector sends its complete routing table out all active interfaces on periodic time intervals."],
      ["C", "Link state sends updates containing the state of its own links to all routers in the internetwork."],
      ["D", "Distance vector sends updates containing the state of its own links to all routers in the internetwork."]
    ],
    answer: ["B", "C"],
    explain: "<b>Distance-Vector</b> (زي RIP) بيبعت جدول الـ routing كامل كل فترة على كل الواجهات الشغالة (B). <b>Link-State</b> (زي OSPF) بيبعت حالة الوصلات الخاصة بيه هو بس لكل الراوترات (C). A و D فيهم الصفات متبدلة."
  },
  {
    id: 10, chapter: 1, num: 10,
    q: "Which command displays RIP routing updates?",
    qAr: "إيه الأمر اللي بيعرض تحديثات RIP اللي بتتبعت وبتتستقبل؟",
    options: [
      ["A", "show ip route"],
      ["B", "debug ip rip"],
      ["C", "show protocols"],
      ["D", "debug ip route"]
    ],
    answer: ["B"],
    explain: "الأمر <code>debug ip rip</code> بيعرض تحديثات RIP اللي بتتبعت وبتتستقبل لحظة بلحظة على الـ console. <code>show ip route</code> بيعرض جدول الـ routing بس، و <code>show protocols</code> بيعرض البروتوكولات المفعلة، و <code>debug ip route</code> بيراقب تغييرات جدول الـ routing."
  },
  {
    id: 11, chapter: 1, num: 11,
    q: "What does RIPv2 use to prevent routing loops? (Choose two.)",
    qAr: "إيه اللي بيستخدمه RIPv2 علشان يمنع الـ routing loops؟ (اختار إجابتين)",
    options: [
      ["A", "CIDR"],
      ["B", "Split horizon"],
      ["C", "Authentication"],
      ["D", "Classless masking"],
      ["E", "Holddown timers"]
    ],
    answer: ["B", "E"],
    explain: "RIPv2 بيستخدم نفس طرق منع الـ loops بتاعة RIPv1: <b>Split horizon</b> (B) و <b>Holddown timers</b> (E). الـ CIDR والـ Classless masking مرتبطين بالـ addressing، والـ Authentication بيأمّن الـ updates لكن مش بيمنع loops."
  },
  {
    id: 12, chapter: 1, num: 12,
    q: "A network administrator views the output from the show ip route command. A network that is advertised by both RIP and IGRP appears in the routing table flagged as an IGRP route. Why is the RIP route to this network not used in the routing table?",
    qAr: "شبكة معلن عنها من RIP و IGRP، وظاهرة في جدول الـ routing على إنها IGRP. ليه الـ RIP route مش مستخدم؟",
    options: [
      ["A", "IGRP has a faster update timer."],
      ["B", "IGRP has a lower administrative distance."],
      ["C", "RIP has a higher metric value for that route."],
      ["D", "The IGRP route has fewer hops."],
      ["E", "The RIP path has a routing loop."]
    ],
    answer: ["B"],
    explain: "لما نفس الشبكة تتعلّم من أكتر من بروتوكول، الراوتر بيقارن الـ <b>Administrative Distance</b> (مش الـ metric) وبياخد الأقل. IGRP = 100 و RIP = 120، فـ IGRP يكسب. المقارنة بالـ metric (C, D) بتحصل بس لو الـ AD متساوي."
  },
  {
    id: 13, chapter: 1, num: 13,
    q: "You type debug ip rip on your router console and see that 172.16.10.0 is being advertised to you with a metric of 16. What does this mean?",
    qAr: "كتبت debug ip rip وشفت إن الشبكة 172.16.10.0 معلن عنها بـ metric = 16. ده معناه إيه؟",
    options: [
      ["A", "The route is 16 hops away."],
      ["B", "The route has a delay of 16 microseconds."],
      ["C", "The route is inaccessible."],
      ["D", "The route is queued at 16 messages a second."]
    ],
    answer: ["C"],
    explain: "أقصى عدد hops في RIP هو <b>15</b>. القيمة <b>16</b> معناها infinity، يعني الشبكة <b>غير متاحة (inaccessible)</b>. والـ metric في RIP هو hop count، مش delay ولا رسائل في الثانية."
  },
  {
    id: 14, chapter: 1, num: 14,
    q: "IGRP uses which of the following as default parameters for finding the best path to a remote network? (Choose two.)",
    qAr: "إيه المعاملات الافتراضية اللي بيستخدمها IGRP علشان يختار أفضل مسار؟ (اختار إجابتين)",
    options: [
      ["A", "Hop count"],
      ["B", "MTU"],
      ["C", "Cumulative interface delay"],
      ["D", "STP"],
      ["E", "Path bandwidth value"]
    ],
    answer: ["C", "E"],
    explain: "IGRP بيحسب الـ metric افتراضياً من <b>Bandwidth</b> (E) و <b>Delay</b> التراكمي (C). الـ Hop count بتاع RIP، والـ MTU موجود في IGRP لكن مش بيدخل في الحساب الافتراضي، والـ STP ملوش علاقة بالـ routing."
  },
  {
    id: 15, chapter: 1, num: 15,
    q: "The Corporate router receives an IP packet with a source IP address of 192.168.214.20 and a destination address of 192.168.22.3. Looking at the output from the Corporate router, what will the router do with this packet?",
    qAr: "راوتر Corporate استقبل حزمة مصدرها 192.168.214.20 ووجهتها 192.168.22.3. من جدول الـ routing، الراوتر هيعمل إيه في الحزمة؟",
    code: "Corp#sh ip route\n[output cut]\nR  192.168.215.0 [120/2] via 192.168.20.2, 00:00:23, Serial0/0\nR  192.168.115.0 [120/1] via 192.168.20.2, 00:00:23, Serial0/0\nR  192.168.30.0  [120/1] via 192.168.20.2, 00:00:23, Serial0/0\nC  192.168.20.0 is directly connected, Serial0/0\nC  192.168.214.0 is directly connected, FastEthernet0/0",
    options: [
      ["A", "The packet will be discarded."],
      ["B", "The packet will be routed out the S0/0 interface."],
      ["C", "The router will broadcast looking for the destination."],
      ["D", "The packet will be routed out the Fa0/0 interface."]
    ],
    answer: ["A"],
    explain: "بندور في الجدول على الشبكة <b>192.168.22.0</b> فمش موجودة، ومفيش default route (<code>0.0.0.0/0</code>). فالراوتر <b>بيرمي الحزمة (discard)</b> وبيبعت ICMP destination unreachable للمصدر. الراوتر مش بيعمل broadcast علشان يدور على وجهة."
  },
  {
    id: 16, chapter: 1, num: 16,
    q: "If your routing table has a static, a RIP, and an IGRP route to the same network, which route will be used to route packets by default?",
    qAr: "لو في جدول الـ routing عندك static و RIP و IGRP لنفس الشبكة، أنهي route هيتستخدم افتراضياً؟",
    options: [
      ["A", "Any available route"],
      ["B", "RIP route"],
      ["C", "Static route"],
      ["D", "IGRP route"],
      ["E", "They will all load-balance."]
    ],
    answer: ["C"],
    explain: "الراوتر بيختار الأقل في الـ <b>Administrative Distance</b>: الـ Static = <b>1</b>، IGRP = 100، RIP = 120. فالـ static route هو اللي بيتستخدم. الـ load balancing بيحصل بس بين routes ليها نفس الـ AD ونفس الـ metric من نفس البروتوكول."
  },
  {
    id: 17, chapter: 1, num: 17,
    q: "You have the following routing table. Which of the following networks will not be placed in the neighbor routing table?",
    qAr: "عندك جدول الـ routing ده. أنهي شبكة من دول مش هتتحط في جدول الراوتر الجار؟",
    code: "R  192.168.30.0/24 [120/1] via 192.168.40.1, 00:00:12, Serial0\nC  192.168.40.0/24 is directly connected, Serial0\n   172.16.0.0/24 is subnetted, 1 subnets\nC  172.16.30.0 is directly connected, Loopback0\nR  192.168.20.0/24 [120/1] via 192.168.40.1, 00:00:12, Serial0\nR  10.0.0.0/8 [120/15] via 192.168.40.1, 00:00:07, Serial0\nC  192.168.50.0/24 is directly connected, Ethernet0",
    options: [
      ["A", "172.16.30.0"],
      ["B", "192.168.30.0"],
      ["C", "10.0.0.0"],
      ["D", "All of them will be placed in the neighbor routing table."]
    ],
    answer: ["C"],
    explain: "الشبكة <b>10.0.0.0</b> دلوقتي على بعد <b>15 hop</b> [120/15]. لما الراوتر يبعتها للجار هيزود 1 hop فتبقى 16، و16 في RIP معناها unreachable، فالجار مش هيحطها في جدوله."
  },
  {
    id: 18, chapter: 1, num: 18,
    q: "Two connected routers are configured with RIP routing. What will be the result when a router receives a routing update that contains a higher-cost path to a network already in its routing table?",
    qAr: "راوترين متوصلين وعليهم RIP. إيه اللي هيحصل لما راوتر يستقبل update فيه مسار بتكلفة أعلى لشبكة موجودة بالفعل في جدوله؟",
    options: [
      ["A", "The updated information will be added to the existing routing table."],
      ["B", "The update will be ignored and no further action will occur."],
      ["C", "The updated information will replace the existing routing table entry."],
      ["D", "The existing routing table entry will be deleted from the routing table and all routers will exchange routing updates to reach convergence."]
    ],
    answer: ["B"],
    explain: "الراوتر بيحتفظ بالمسار الأحسن (الـ AD الأقل، ولو اتساوت فالـ metric الأقل وهو الـ hop count في RIP). المسار الأغلى <b>بيتتجاهل</b> وما بيحصلش أي تغيير في الجدول."
  },
  {
    id: 19, chapter: 1, num: 19,
    q: "What is route poisoning?",
    qAr: "إيه هو الـ Route Poisoning؟",
    options: [
      ["A", "It sends back the protocol received from a router as a poison pill, which stops the regular updates."],
      ["B", "It is information received from a router that can't be sent back to the originating router."],
      ["C", "It prevents regular update messages from reinstating a route that has just come up."],
      ["D", "It describes when a router sets the metric for a downed link to infinity."]
    ],
    answer: ["D"],
    explain: "<b>Route Poisoning</b> هو إن الراوتر لما وصلة تقع، يعلن عنها فوراً بـ metric = <b>16</b> (infinity) علشان كل الراوترات تعرف إنها بقت unreachable. الاختيار B ده تعريف الـ Split Horizon، و C وصف للـ Holddown timer."
  },
  {
    id: 20, chapter: 1, num: 20,
    q: "Which of the following is true regarding RIPv2?",
    qAr: "أي عبارة صحيحة بخصوص RIPv2؟",
    options: [
      ["A", "It has a lower administrative distance than RIPv1."],
      ["B", "It converges faster than RIPv1."],
      ["C", "It has the same timers as RIPv1."],
      ["D", "It is harder to configure than RIPv1."]
    ],
    answer: ["C"],
    explain: "RIPv2 زي RIPv1 تقريباً: نفس الـ <b>timers</b> ونفس الـ <b>AD (120)</b> وبيتظبط بنفس الطريقة. الفرق الأساسي إنه classless (بيبعت الـ mask)، لكن مش أسرع في الـ convergence ولا أصعب في الإعداد."
  },

  /* ============ Chapter 2 - EIGRP & OSPF ============ */
  {
    id: 21, chapter: 2, num: 1,
    q: "Your company is running IGRP using an AS of 10. You want to configure EIGRP on the network but want to migrate slowly to EIGRP and don't want to configure redistribution. What command would allow you to migrate over time to EIGRP without configuring redistribution?",
    qAr: "شركتك شغالة IGRP برقم AS = 10، وعايز تنقل تدريجياً لـ EIGRP من غير ما تعمل redistribution. إيه الأمر اللي يسمحلك بكده؟",
    options: [
      ["A", "router eigrp 11"],
      ["B", "router eigrp 10"],
      ["C", "router eigrp 10 redistribute igrp"],
      ["D", "router igrp combine eigrp 10"]
    ],
    answer: ["B"],
    explain: "لو فعّلت EIGRP بنفس رقم الـ <b>AS</b> بتاع IGRP (10)، الراوتر بيعمل redistribution تلقائي بين IGRP و EIGRP، وبتظهر الـ routes بتاعة IGRP كـ external (EX) بـ AD = 170. لو استخدمت رقم مختلف (11) هتحتاج redistribution يدوي. الاختيارين C و D مش أوامر موجودة."
  },
  {
    id: 22, chapter: 2, num: 2,
    q: "Which EIGRP information is held in RAM and maintained through the use of Hello and update packets? (Choose two.)",
    qAr: "أي معلومات EIGRP بتتخزن في الـ RAM وبتتحدث عن طريق حزم Hello والـ updates؟ (اختار إجابتين)",
    options: [
      ["A", "Neighbor table"],
      ["B", "STP table"],
      ["C", "Topology table"],
      ["D", "DUAL table"]
    ],
    answer: ["A", "C"],
    explain: "EIGRP بيحتفظ بـ 3 جداول في الـ RAM: <b>Neighbor</b> و <b>Topology</b> و <b>Routing</b>. جدولي الـ Neighbor (A) والـ Topology (C) بيتبنوا ويتصانوا بحزم Hello والـ updates. الـ STP table ملوش علاقة، و DUAL هو الخوارزمية نفسها مش جدول."
  },
  {
    id: 23, chapter: 2, num: 3,
    q: "Which of the following describe the process identifier that is used to run OSPF on a router? (Choose two.)",
    qAr: "أي العبارات بتوصف الـ Process ID المستخدم لتشغيل OSPF على الراوتر؟ (اختار إجابتين)",
    options: [
      ["A", "It is locally significant."],
      ["B", "It is globally significant."],
      ["C", "It is needed to identify a unique instance of an OSPF database."],
      ["D", "It is an optional parameter required only if multiple OSPF processes are running on the router."],
      ["E", "All routes in the same OSPF area must have the same Process ID if they are to exchange routing information."]
    ],
    answer: ["A", "C"],
    explain: "الـ <b>Process ID</b> له أهمية محلية بس على الراوتر نفسه (A) ومش لازم يتطابق مع الجيران (يبقى E غلط وB غلط)، وبيستخدم علشان يميز instance من قاعدة بيانات OSPF (C). وهو مطلوب دايماً في الأمر <code>router ospf</code> (يبقى D غلط). القيم من 1 لـ 65535."
  },
  {
    id: 24, chapter: 2, num: 4,
    q: "Where are EIGRP successor routes stored?",
    qAr: "فين بتتخزن مسارات الـ Successor في EIGRP؟",
    options: [
      ["A", "In the routing table only"],
      ["B", "In the neighbor table only"],
      ["C", "In the topology table only"],
      ["D", "In the routing table and neighbor table"],
      ["E", "In the routing table and the topology table"],
      ["F", "In the topology table and the neighbor table"]
    ],
    answer: ["E"],
    explain: "الـ <b>Successor</b> هو أحسن مسار لشبكة بعيدة، فبيتحط في <b>Routing table</b>. وجدول الـ <b>Topology</b> فيه كل المسارات حتى الـ successor، فهو موجود في الاتنين. أما الـ Feasible Successor (المسار البديل) فبيكون في الـ Topology table بس."
  },
  {
    id: 25, chapter: 2, num: 5,
    q: "Which command will display all the EIGRP feasible successor routes known to a router?",
    qAr: "إيه الأمر اللي بيعرض كل مسارات الـ Feasible Successor المعروفة للراوتر في EIGRP؟",
    options: [
      ["A", "show ip routes *"],
      ["B", "show ip eigrp summary"],
      ["C", "show ip eigrp topology"],
      ["D", "show ip eigrp adjacencies"],
      ["E", "show ip eigrp neighbors detail"]
    ],
    answer: ["C"],
    explain: "الـ Feasible Successors بتتخزن في الـ <b>topology table</b> بس (كمسارات احتياطية)، وبتتشاف بالأمر <code>show ip eigrp topology</code>. باقي الأوامر إما مش موجودة أو بتعرض الجيران مش المسارات."
  },
  {
    id: 26, chapter: 2, num: 6,
    q: "You get a call from a network administrator who tells you that he typed the following into his router:\nRouter(config)#router ospf 1\nRouter(config-router)#network 10.0.0.0 255.0.0.0 area 0\nWhat is wrong?",
    qAr: "مسؤول شبكة كتب الأوامر دي على الراوتر. إيه الغلط؟",
    options: [
      ["A", "The wildcard mask is incorrect."],
      ["B", "The OSPF area is wrong."],
      ["C", "The OSPF Process ID is incorrect."],
      ["D", "The AS configuration is wrong."]
    ],
    answer: ["A"],
    explain: "في أمر <code>network</code> بتاع OSPF بنستخدم <b>wildcard mask</b> مش subnet mask. الصح هنا <code>network 10.0.0.0 0.255.255.255 area 0</code>. الـ area 0 صح، والـ Process ID أي رقم من 1 لـ 65535 مقبول، ومفيش حاجة اسمها AS في OSPF."
  },
  {
    id: 27, chapter: 2, num: 7,
    q: "Which of the following protocols support VLSM, summarization, and discontiguous networking? (Choose three.)",
    qAr: "أي البروتوكولات بتدعم VLSM والـ summarization والـ discontiguous networks؟ (اختار 3)",
    options: [
      ["A", "RIPv1"],
      ["B", "IGRP"],
      ["C", "EIGRP"],
      ["D", "OSPF"],
      ["E", "BGP"],
      ["F", "RIPv2"]
    ],
    answer: ["C", "D", "F"],
    explain: "البروتوكولات الـ <b>classless</b> هي اللي بتدعم VLSM والـ summarization والشبكات المتقطعة: <b>EIGRP</b> و <b>OSPF</b> و <b>RIPv2</b>. أما RIPv1 و IGRP فـ classful ومش بيدعموا ده."
  },
  {
    id: 28, chapter: 2, num: 8,
    q: "Which of the following are true regarding OSPF areas? (Choose three.)",
    qAr: "أي العبارات صحيحة بخصوص مناطق OSPF؟ (اختار 3)",
    options: [
      ["A", "You must have separate loopback interfaces configured in each area."],
      ["B", "The numbers you can assign an area go up to 65,535."],
      ["C", "The backbone area is also called area 0."],
      ["D", "If your design is hierarchical, then you don't need multiple areas."],
      ["E", "All areas must connect to area 0."],
      ["F", "If you have only one area, it must be called area 1."]
    ],
    answer: ["C", "D", "E"],
    explain: "الـ <b>backbone</b> هو area 0 (C)، وكل الـ areas لازم تتوصل بيه (E). الاختيار D هو أقرب إجابة صحيحة (حتى لو صياغته غريبة). A غلط لأن الـ loopback اختياري ومالوش علاقة بالـ areas. B غلط لأن رقم الـ area ممكن يوصل لـ 4,294,967,295. F غلط لأن لو في area واحدة لازم تكون area 0."
  },
  {
    id: 29, chapter: 2, num: 9,
    q: "Which of the following network types have a designated router and a backup designated router assigned? (Choose two.)",
    qAr: "أنهي أنواع شبكات OSPF بيتعمل فيها انتخاب DR و BDR؟ (اختار إجابتين)",
    options: [
      ["A", "Broadcast"],
      ["B", "Point-to-point"],
      ["C", "NBMA"],
      ["D", "NBMA point-to-point"],
      ["E", "NBMA point-to-multipoint"]
    ],
    answer: ["A", "C"],
    explain: "الانتخاب بيحصل في <b>Broadcast multi-access</b> (A) و <b>NBMA</b> (C) (زي Frame Relay افتراضياً). مفيش DR على أي وصلة point-to-point (B, D)، ومفيش DR/BDR في point-to-multipoint (E) بسبب شكل الـ hub/spoke."
  },
  {
    id: 30, chapter: 2, num: 10,
    q: "A network administrator needs to configure a router with a distance-vector protocol that allows classless routing. Which of the following satisfies those requirements?",
    qAr: "مسؤول شبكة محتاج يظبط راوتر ببروتوكول distance-vector ويدعم الـ classless routing. أنهي واحد بيحقق الشرطين؟",
    options: [
      ["A", "IGRP"],
      ["B", "OSPF"],
      ["C", "RIPv1"],
      ["D", "EIGRP"],
      ["E", "IS-IS"]
    ],
    answer: ["D"],
    explain: "<b>EIGRP</b> بيتصنف كـ \"advanced distance-vector\" (أو hybrid) وبيدعم الـ classless. IGRP و RIPv1 distance-vector لكن classful. OSPF و IS-IS classless لكن link-state."
  },
  {
    id: 31, chapter: 2, num: 11,
    q: "You need the IP address of the devices with which the router has established an adjacency. Also, the retransmit interval and the queue counts for the adjacent routers need to be checked. What command will display the required information?",
    qAr: "محتاج عناوين IP للأجهزة اللي الراوتر كوّن معاها adjacency، ومعاها الـ retransmit interval وعدد الـ queue للجيران. إيه الأمر؟",
    options: [
      ["A", "show ip eigrp adjacency"],
      ["B", "show ip eigrp topology"],
      ["C", "show ip eigrp interfaces"],
      ["D", "show ip eigrp neighbors"]
    ],
    answer: ["D"],
    explain: "الأمر <code>show ip eigrp neighbors</code> بيعرض عناوين الجيران والـ retransmit interval وعدد الـ queue. الأمر <code>show ip eigrp topology</code> بيعرض المسارات، و <code>show ip eigrp interfaces</code> بيعرض الواجهات المشتركة في EIGRP."
  },
  {
    id: 32, chapter: 2, num: 12,
    q: "For some reason, you cannot establish an adjacency relationship on a common Ethernet link between two routers. Looking at the output below, what is the cause of the problem?",
    qAr: "مش قادر تكوّن adjacency بين راوترين على وصلة Ethernet مشتركة. من الـ output اللي تحت، إيه السبب؟",
    code: "RouterA#\nEthernet0/0 is up, line protocol is up\n  Internet Address 172.16.1.2/16, Area 0\n  Process ID 2, Router ID 172.126.1.1, Network Type BROADCAST, Cost: 10\n  Transmit Delay is 1 sec, State DR, Priority 1\n  Designated Router (ID) 172.16.1.2, interface address 172.16.1.1\n  No backup designated router on this network\n  Timer intervals configured, Hello 5, Dead 20, Wait 20, Retransmit 5\n\nRouterB#\nEthernet0/0 is up, line protocol is up\n  Internet Address 172.16.1.1/16, Area 0\n  Process ID 2, Router ID 172.126.1.1, Network Type BROADCAST, Cost: 10\n  Transmit Delay is 1 sec, State DR, Priority 1\n  Designated Router (ID) 172.16.1.1, interface address 172.16.1.2\n  No backup designated router on this network\n  Timer intervals configured, Hello 10, Dead 40, Wait 40, Retransmit 5",
    options: [
      ["A", "The OSPF area is not configured properly."],
      ["B", "The priority on RouterA should be set higher."],
      ["C", "The cost on RouterA should be set higher."],
      ["D", "The Hello and Dead timers are not configured properly."],
      ["E", "A backup designated router needs to be added to the network."],
      ["F", "The OSPF Process ID numbers must match."]
    ],
    answer: ["D"],
    explain: "RouterA عنده <b>Hello 5 / Dead 20</b> و RouterB عنده <b>Hello 10 / Dead 40</b>. في OSPF لازم الـ Hello والـ Dead timers يتطابقوا على طرفي الوصلة وإلا مفيش adjacency. القيم الافتراضية 10 و 40. الـ area متطابقة (Area 0) في الاتنين، والـ Process ID له أهمية محلية بس، والـ priority والـ cost مالهمش علاقة بتكوين الـ adjacency."
  },
  {
    id: 33, chapter: 2, num: 13,
    q: "Which is true regarding EIGRP successor routes? (Choose two.)",
    qAr: "أي العبارات صحيحة بخصوص مسارات الـ Successor في EIGRP؟ (اختار إجابتين)",
    options: [
      ["A", "A successor route is used by EIGRP to forward traffic to a destination."],
      ["B", "Successor routes are saved in the topology table to be used if the primary route fails."],
      ["C", "Successor routes are flagged as \"active\" in the routing table."],
      ["D", "A successor route may be backed up by a feasible successor route."],
      ["E", "Successor routes are stored in the neighbor table following the discovery process."]
    ],
    answer: ["A", "D"],
    explain: "الـ <b>Successor</b> هو المسار اللي بيتختار من الـ topology table ويتحط في الـ routing table علشان يتبعت عليه الترافيك (A). وممكن يكون ليه <b>Feasible Successor</b> كمسار احتياطي (D). الاختيار B بيوصف الـ feasible successor مش الـ successor. E غلط لأن الـ neighbor table بتخزن الجيران مش المسارات."
  },
  {
    id: 34, chapter: 2, num: 14,
    q: "Which type of OSPF network will elect a backup designated router? (Choose two.)",
    qAr: "أنهي نوع شبكات OSPF هينتخب BDR (Backup Designated Router)؟ (اختار إجابتين)",
    options: [
      ["A", "Broadcast multi-access"],
      ["B", "Non-broadcast multi-access"],
      ["C", "Point-to-point"],
      ["D", "Broadcast multipoint"]
    ],
    answer: ["A", "B"],
    explain: "انتخاب DR و BDR بيحصل في <b>Broadcast multi-access</b> و <b>Non-broadcast multi-access (NBMA)</b>. الـ point-to-point ما فيهوش DR لأن فيه راوترين بس على الوصلة."
  },
  {
    id: 35, chapter: 2, num: 15,
    q: "Which two of the following commands will place network 10.2.3.0/24 into area 0? (Choose two.)",
    qAr: "أي أمرين هيحطوا الشبكة 10.2.3.0/24 في area 0؟ (اختار إجابتين)",
    options: [
      ["A", "router eigrp 10"],
      ["B", "router ospf 10"],
      ["C", "router rip"],
      ["D", "network 10.0.0.0"],
      ["E", "network 10.2.3.0 255.255.255.0 area 0"],
      ["F", "network 10.2.3.0 0.0.0.255 area0"],
      ["G", "network 10.2.3.0 0.0.0.255 area 0"]
    ],
    answer: ["B", "G"],
    explain: "الأول لازم نبدأ عملية OSPF بـ <code>router ospf 10</code> (B)، وبعدين نعلن عن الشبكة بالـ <b>wildcard mask</b> وكلمة area ورقمها: <code>network 10.2.3.0 0.0.0.255 area 0</code> (G). E غلط لأنه استخدم subnet mask بدل wildcard، و F غلط لأن لازم مسافة بين <code>area</code> ورقمها."
  },
  {
    id: 36, chapter: 2, num: 16,
    q: "With which network type will OSPF establish router adjacencies but not perform the DR/BDR election process?",
    qAr: "مع أنهي نوع شبكة OSPF بيكوّن adjacency بين الراوترات من غير ما يعمل انتخاب DR/BDR؟",
    options: [
      ["A", "Point-to-point"],
      ["B", "Backbone area 0"],
      ["C", "Broadcast multi-access"],
      ["D", "Non-broadcast multi-access"]
    ],
    answer: ["A"],
    explain: "في <b>Point-to-point</b> فيه راوترين بس على الوصلة، فبيكوّنوا adjacency مباشرة من غير ما يحتاجوا DR/BDR. الـ Broadcast و NBMA بيعملوا انتخاب. و Backbone area 0 ده مش نوع شبكة."
  },
  {
    id: 37, chapter: 2, num: 17,
    q: "What are three reasons for creating OSPF in a hierarchical design? (Choose three.)",
    qAr: "إيه الأسباب التلاتة لتصميم OSPF بشكل هرمي (hierarchical)؟ (اختار 3)",
    options: [
      ["A", "To decrease routing overhead"],
      ["B", "To speed up convergence"],
      ["C", "To confine network instability to single areas of the network"],
      ["D", "To make configuring OSPF easier"]
    ],
    answer: ["A", "B", "C"],
    explain: "التصميم الهرمي (areas) بيقلل الـ <b>routing overhead</b> (A)، وبيسرّع الـ <b>convergence</b> (B)، وبيحصر عدم الاستقرار في الـ area الواحدة (C). لكنه بيخلي الإعداد أعقد مش أسهل (D غلط)."
  },
  {
    id: 38, chapter: 2, num: 18,
    q: "What is the administrative distance of OSPF?",
    qAr: "كام الـ Administrative Distance بتاع OSPF؟",
    options: [
      ["A", "90"],
      ["B", "100"],
      ["C", "110"],
      ["D", "120"]
    ],
    answer: ["C"],
    explain: "الـ AD الافتراضي لـ OSPF = <b>110</b>. للمقارنة: EIGRP = 90، IGRP = 100، RIP (v1 و v2) = 120. كل ما الـ AD أقل كل ما الـ route أكتر ثقة."
  },
  {
    id: 39, chapter: 2, num: 19,
    q: "You have an internetwork as shown in the following illustration. However, the two networks are not sharing routing table route entries. Which command is needed to fix the problem?",
    qAr: "عندك شبكتين مش بيتبادلوا الـ routes بينهم. أنهي أمر محتاجينه لحل المشكلة؟",
    figure: "وصف الرسمة: راوتر Lab_A عليه الشبكة 172.16.10.0/24 (فيها Host_A)، وراوتر Lab_B عليه الشبكة 172.16.20.0/24 (فيها Host_B). الراوترين متوصلين بوصلة serial بين Lab_A (S0: 10.3.1.1/24) و Lab_B (S0: 10.3.1.2/24).",
    options: [
      ["A", "version 2"],
      ["B", "no auto-summary"],
      ["C", "redistribute eigrp 10"],
      ["D", "default-information originate"]
    ],
    answer: ["B"],
    explain: "دي شبكة <b>discontiguous</b>: شبكة classful واحدة (172.16.0.0) متقسمة وبينها شبكة تانية (10.3.1.0). بروتوكولات زي RIPv2 و EIGRP بتلخص تلقائياً على حدود الـ classful، فبيحصل تعارض. الحل: الأمر <code>no auto-summary</code> تحت إعدادات البروتوكول."
  },
  {
    id: 40, chapter: 2, num: 20,
    q: "If routers in a single area are configured with the same priority value, what value does a router use for the OSPF Router ID in the absence of a loopback interface?",
    qAr: "لو الراوترات في area واحدة ليها نفس الـ priority، الراوتر بيستخدم إيه كـ OSPF Router ID لو مفيش loopback interface؟",
    options: [
      ["A", "The lowest IP address of any physical interface"],
      ["B", "The highest IP address of any physical interface"],
      ["C", "The lowest IP address of any logical interface"],
      ["D", "The highest IP address of any logical interface"]
    ],
    answer: ["B"],
    explain: "وقت تشغيل عملية OSPF، الراوتر بيختار <b>أعلى IP address على أي interface شغالة</b> كـ Router ID (B). لو فيه loopback، أعلى IP على الـ loopback هو اللي بياخد الأولوية ويبقى الـ RID تلقائي. بما إن السؤال بيقول مفيش loopback، يبقى أعلى IP فيزيائي."
  }
];
