// Dec 7 2026 (Matt: "if any of the light boxes from search or from any flagship or weekend page is opened, we get
// detailed analytics in Google Analytics"). One small tracker that every booking sheet on the site shares (the weekend
// page's sheet and the site search sheet; train pages send the same events from trains.js). It is plain client code,
// kept inline on the page (data-rtt-inline), so it never depends on a script file loading.
//
// GA4 events (property G-XZGK9M350Q):
//   booking_open      the sheet opened: surface, lightframe, placement, offer_id, item_name, partner, city, slot_time,
//                     list_position, page_type, value and currency when the price is known
//   select_item       the same, as GA4's own e-commerce event, so Monetization > item reports show every experience
//                     by name, partner and list without any custom dimension
//   booking_progress  FareHarbor moved to another page inside the sheet (fh_pages: 1, 2, ...): a sign the visitor
//                     went past the first screen toward checkout
//   booking_new_tab   the visitor chose "New tab"
//   booking_close     the sheet closed: method (back_button, outside, escape, browser_back, new_tab, left_page,
//                     replaced), seconds_open, fh_pages
// And it adds FareHarbor's own GA4 linking (g4, ga4t, back) to the booking address, the way FareHarbor's Lightframe
// does on desktop, so a booking made in the sheet can reach Rally's GA4 as a purchase.
export const BK_TRACK = `(function(w){if(w.rttBk)return;var G="G-XZGK9M350Q",gid={},cur=null;
function ga(n,p){try{if(w.gtag)w.gtag("event",n,p);else(w.dataLayer=w.dataLayer||[]).push(Object.assign({event:n},p))}catch(e){}}
function ids(){try{if(w.gtag&&!gid.c){w.gtag("get",G,"client_id",function(v){gid.c=v});w.gtag("get",G,"session_id",function(v){gid.s=v})}}catch(e){}}
function base(o){var p={surface:o.surface||"",lightframe:o.lightframe||"sheet",placement:o.placement||"",offer_id:o.id||"",item_name:(o.name||"").slice(0,100),partner:o.partner||"",city:o.city||"",slot_time:o.slot||"",list_position:o.pos||0,page_type:o.page_type||"",page_path:location.pathname};if(o.price>0){p.value=o.price;p.currency=o.cur||"USD"}return p}
ids();
w.rttBk={
link:function(h){ids();try{var u=new URL(h,location.href);u.searchParams.set("g4","yes");u.searchParams.set("back",location.href.split("#")[0]);if(gid.c)u.searchParams.set("ga4t",G+","+gid.c+"__"+(gid.s||"")+";");return u.origin===location.origin?u.pathname+u.search:u.toString()}catch(e){return h}},
open:function(o){if(cur)this.close("replaced");o.t0=Date.now();o.pages=0;cur=o;var p=base(o);p.transport_type="beacon";ga("booking_open",p);
var it={item_id:o.id||"",item_name:(o.name||"").slice(0,100),item_brand:o.partner||"",item_category:o.kind||"christmas_experience",item_list_id:o.surface||"",item_list_name:(o.surface||"")+(o.placement?" "+o.placement:""),index:o.pos||0,location_id:o.city||""};if(o.price>0)it.price=o.price;
var s={item_list_id:it.item_list_id,item_list_name:it.item_list_name,items:[it]};if(o.price>0){s.value=o.price;s.currency=o.cur||"USD"}ga("select_item",s)},
step:function(){if(!cur)return;cur.pages++;if(cur.pages>1){var p=base(cur);p.fh_pages=cur.pages-1;ga("booking_progress",p)}},
close:function(m){if(!cur)return;var o=cur;cur=null;var p=base(o);p.method=m||"close";p.seconds_open=Math.round((Date.now()-o.t0)/1000);p.fh_pages=Math.max(0,o.pages-1);p.transport_type="beacon";ga("booking_close",p)},
newTab:function(){if(!cur)return;var p=base(cur);p.transport_type="beacon";ga("booking_new_tab",p);this.close("new_tab")}};
w.addEventListener("pagehide",function(){if(w.rttBk)w.rttBk.close("left_page")})})(window);`;
