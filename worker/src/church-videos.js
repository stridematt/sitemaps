// Videos the church pages play in place, for churches with or without database rows (Dec 21 2026).
// Every field comes from YouTube and was read on `checked`; `note` is our own line. Only videos YouTube lets other sites
// play are listed (a video with embedding turned off would show an error in our player). The newest full Christmas Eve
// service plays first; the others follow in the order written here.
// kind: christmas_eve_service | service | sermon | concert | livestream | tour | other. A `livestream` is a broadcast the
// church has scheduled: published = its start, seconds = the length we expect. The page plays it live in place, and a
// service that starts at the same moment is marked as streamed.
// `by` names the person or body that made a video when it is not the church itself.
// To add a church: copy one entry, keyed by the last part of its page address. Nothing is loaded into the database.
import { LISTED } from "./church-videos-list.js";
const V = (id, kind, published, seconds, title, note, x = {}) => ({ id, kind, published, seconds, title, note, description: x.description || title + ".", year: x.year || null, ...(x.by ? { by: x.by } : {}) });
const EVE = "christmas_eve_service";
export const CHECKED = "2026-12-21";
export const CHURCH_VIDEOS = {
  "trinity-church-wall-street-new-york-ny": { videos: [
    V("ItZX32BM12g", "concert", "2026-12-04T23:45:19+00:00", 10165, "(LIVE) HANDEL’S \"MESSIAH\" | Trinity Church NYC | December 4, 2026", "This December's Messiah at Trinity, led by guest conductor Nicholas McGegan on period instruments.", { year: 2026, description: "Handel's Messiah at Trinity Church on December 4, 2026, with guest conductor Nicholas McGegan and period instruments." }),
  ] },
  "saddleback-church-irvine-north-campus-irvine-ca": { channel: ["UChcVjwCY2kSHYAe0pv_8ksw", "https://www.youtube.com/@saddlebackchurchirvinenort1259", "Saddleback Church Irvine North"], videos: [
    V("seCSw1hflJs", "sermon", "2020-10-11T10:12:51-07:00", 949, "\"The Seven Blessings Of God From Ephesians 1\" with Pastor Tom Holladay", "A 15 minute talk by Pastor Tom Holladay from the Irvine North channel, a short way to hear the teaching.", { description: "Pastor Tom Holladay teaches on Ephesians 1 for Saddleback Church Irvine North." }),
    V("FwhM1cBcySk", "service", "2025-12-20T21:45:18-08:00", 3990, "The Gift of Peace | Andy Wood", "Saddleback's service from the weekend before Christmas last year, with Pastor Andy Wood.", { description: "Saddleback Church's service from December 20, 2025, with a message on peace by Pastor Andy Wood." }),
  ] },
  "saint-patricks-cathedral-dublin-ie": { channel: ["UCHLzpYdWfn5jWbk6UCpKi6Q", "https://www.youtube.com/@SaintPatricksCathedralDublin", "Saint Patrick's Cathedral, Dublin"], videos: [
    V("Fq3vyj2es2I", "livestream", "2026-12-24T16:00:00+00:00", 5400, "A Festival of Nine Lessons & Carols | Christmas Eve", "The cathedral's own Christmas Eve broadcast. It starts at 4:00 PM Irish time and plays right here.", { year: 2026, description: "The Christmas Eve Festival of Nine Lessons and Carols, streamed live from Saint Patrick's Cathedral in Dublin." }),
    V("V2wSxTObyTY", "livestream", "2026-12-25T09:15:00+00:00", 3600, "Eucharist | Christmas Day", "The Christmas Day Eucharist, live at 9:15 AM Irish time on December 25.", { year: 2026, description: "The Christmas Day Eucharist, streamed live from Saint Patrick's Cathedral in Dublin." }),
  ] },
  "christ-community-church-omaha-ne": { channel: ["UCUjg6kDCR41XkY0Y7p-p7Zg", "https://www.youtube.com/@cccomaha", "Christ Community Church"], videos: [
    V("tt4KuIMvHQY", "service", "2026-12-20T14:49:33+00:00", 5640, "Sunday, December 20 | Full Service", "The full service from Sunday, December 20, with Mark Ashton on the three gifts of the wise men.", { description: "The full service from Sunday, December 20, 2026 at Christ Community Church, with a message on the gifts of the Magi in Matthew 2:11." }),
    V("gRtjHdnErXc", EVE, "2025-12-24T21:41:35+00:00", 5699, "Christmas with CCC | Mark Ashton | Full Service", "Last year's full Christmas Eve service: see and hear it before you go.", { year: 2025, description: "The full Christmas Eve 2025 service at Christ Community Church, with a message by Mark Ashton." }),
    V("TBjvUnJgqPg", EVE, "2024-12-24T21:51:35+00:00", 5401, "Christmas Eve / Mark Ashton / Full Service", "Christmas Eve 2024, with a message on Isaiah 11 and the shoot from the stump of Jesse.", { year: 2024, description: "The full Christmas Eve 2024 service at Christ Community Church, with a message on Isaiah 11:1." }),
  ] },
  "trinity-church-in-the-city-of-boston-ma": { channel: ["UCBLZgBSbTKDC1wrF5DdC0pg", "https://www.youtube.com/@trinitychurchboston", "Trinity Church Boston"], videos: [
    V("yvEYJITljIM", "service", "2026-12-20T14:45:28+00:00", 6008, "Holy Eucharist Livestream for Sunday, 12/20", "The Holy Eucharist from December 20, the Sunday before Christmas.", { description: "The Holy Eucharist from Sunday, December 20, 2026 at Trinity Church Boston." }),
    V("ya54k-iFnxc", EVE, "2024-12-25T00:40:43+00:00", 6183, "12/24 Christmas Eve Worship Livestream", "Trinity's Christmas Eve service from 2024, start to finish.", { year: 2024, description: "The full Christmas Eve 2024 service, streamed from Trinity Church Boston." }),
    V("G4OAQZO96OQ", "sermon", "2015-12-30T12:31:55-08:00", 1005, "Christmas Eve Sermon: Hopes and Fears, Dec. 24, 2015", "A 16 minute Christmas Eve sermon that ends with O Little Town of Bethlehem, written by former Trinity rector Phillips Brooks.", { year: 2015, description: "The Rev. Sam Lloyd's Christmas Eve 2015 sermon at Trinity Church Boston, with the carol O Little Town of Bethlehem by former rector Phillips Brooks." }),
  ] },
  "washington-national-cathedral-washington-dc": { channel: ["UClf3eF-DScY5hn4YbTOEdcg", "https://www.youtube.com/@wncathedral", "Washington National Cathedral"], videos: [
    V("3mgaXvlNCoU", "sermon", "2026-12-19T22:18:39-08:00", 1081, "Gospel Christmas Homily by The Reverend Canon Leonard L. Hamlin, Sr. | 12.19.26", "The homily from this year's Gospel Christmas service, 18 minutes long.", { year: 2026, description: "The Rev. Canon Leonard L. Hamlin, Sr. preaches at Washington National Cathedral's Gospel Christmas service on December 19, 2026." }),
    V("nIR8WOMqWI8", EVE, "2025-12-25T02:35:16+00:00", 8195, "Christmas Eve Festival Holy Eucharist | 12.24.25", "Last year's full Christmas Eve Festival Eucharist, the same service the cathedral holds again this year.", { year: 2025, description: "The full Christmas Eve Festival Holy Eucharist from December 24, 2025 at Washington National Cathedral." }),
    V("DIcYb6kvR4U", "sermon", "2025-12-26T02:16:55-08:00", 996, "Christmas Eve Sermon by The Right Rev. Mariann Edgar Budde | 12.24.25", "Bishop Budde's Christmas Eve sermon from last year, 16 minutes.", { year: 2025, description: "Bishop Mariann Edgar Budde's Christmas Eve 2025 sermon at Washington National Cathedral." }),
    V("iMk_BtpKh7A", "livestream", "2026-12-24T23:00:00+00:00", 5400, "Christmas Lessons & Carols | 12.24.26", "Live at 6:00 PM Eastern on Christmas Eve, with ASL interpretation.", { year: 2026, description: "Christmas Lessons and Carols, streamed live from Washington National Cathedral on December 24, 2026, with ASL interpretation." }),
    V("AytDVB7WoEI", "livestream", "2026-12-25T03:00:00+00:00", 7800, "Christmas Eve Festival Holy Eucharist | 12.24.26", "Live at 10:00 PM Eastern on Christmas Eve.", { year: 2026, description: "The Christmas Eve Festival Holy Eucharist, streamed live from Washington National Cathedral on December 24, 2026." }),
  ] },
  // The link we were given for Hosanna was the National Cathedral's homily above; these are Hosanna's own. Its newer replays cannot be played on other sites.
  "hosanna-church-lakeville-campus-lakeville-mn": { channel: ["UCCb3UdCUAR_EMEtJHy26Iow", "https://www.youtube.com/@HosannaLCMN", "Hosanna Church MN"], videos: [
    V("_imU0J1Nso8", EVE, "2023-12-24T23:44:14+00:00", 5458, "Christmas", "Hosanna's Christmas Eve service from 2023, start to finish.", { year: 2023, description: "Hosanna Church's full Christmas Eve 2023 service." }),
    V("vp3d2rPisI0", "service", "2023-11-26T16:28:46+00:00", 5481, "Advent : The Christ of Christmas", "A service from Hosanna's 2023 Advent series, on Joseph's story.", { description: "A Hosanna Church Advent service from November 26, 2023, on Joseph's story." }),
    V("e4V-YxqG_2E", "livestream", "2026-12-24T17:30:00+00:00", 5400, "Christmas With Hosanna", "Live at 11:30 AM Central on Christmas Eve.", { year: 2026, description: "Christmas With Hosanna, streamed live on December 24, 2026 at 11:30 AM Central." }),
    V("dA8cOhLqVRE", "livestream", "2026-12-24T20:00:00+00:00", 5400, "Christmas With Hosanna", "Live at 2:00 PM Central on Christmas Eve.", { year: 2026, description: "Christmas With Hosanna, streamed live on December 24, 2026 at 2:00 PM Central." }),
  ] },
  "houstons-first-baptist-church-the-loop-campus-houston-tx": { channel: ["UCMvDNqoiq8a5ydu7AIhqrIg", "https://www.youtube.com/@houstonsfirst", "Houston's First"], videos: [
    V("_4jcDdHBH6c", "service", "2026-12-20T15:06:34+00:00", 5689, "9:15 AM Service | Live from the Loop Campus", "The 9:15 AM service from Sunday, December 20, filmed at the Loop campus.", { description: "The 9:15 AM service from Sunday, December 20, 2026, live from Houston's First Baptist Church's Loop campus." }),
    V("ZmoEN-UbVpA", EVE, "2025-12-24T22:51:35+00:00", 5438, "5:00 PM Christmas Eve Service | Live from the Loop Campus", "Last year's 5:00 PM Christmas Eve service from this campus.", { year: 2025, description: "The 5:00 PM Christmas Eve 2025 service from Houston's First Baptist Church's Loop campus." }),
    V("ybgaw7OEXNA", EVE, "2025-12-24T20:51:37+00:00", 5408, "3:00 PM Christmas Eve Service | Live from the Loop Campus", "Last year's 3:00 PM Christmas Eve service from this campus.", { year: 2025, description: "The 3:00 PM Christmas Eve 2025 service from Houston's First Baptist Church's Loop campus." }),
  ] },
  "st-josephs-basilica-edmonton-ab": { channel: ["UCtU5UvOSyT2ZK5PivdhojSw", "https://www.youtube.com/@yegbasilica", "St. Joseph's Cathedral Basilica"], videos: [
    V("F57zW8LFn-4", "tour", "2023-02-18T07:00:18-08:00", 355, "St. Joseph's Basilica | Edmonton", "Look inside the basilica in six minutes, with music by its Schola Cantorum. Filmed by a visitor, Andrew Bennett.", { by: "Andrew Bennett", description: "A six minute look inside St. Joseph's Basilica in Edmonton, with music by the Schola Cantorum, filmed by Andrew Bennett." }),
    V("cfj1OZVSmzg", EVE, "2025-12-25T06:57:31+00:00", 4519, "LIVE: Midnight Mass 2025 - The Nativity of the Lord from St. Joseph's Cathedral Basilica", "Last year's Midnight Mass from the basilica, streamed by the Archdiocese of Edmonton.", { year: 2025, by: "The Catholic Archdiocese of Edmonton", description: "Midnight Mass 2025 from St. Joseph's Basilica in Edmonton, streamed by the Catholic Archdiocese of Edmonton." }),
  ] },
  "christ-church-united-methodist-louisville-ky": { channel: ["UC4nI_ZE9kx4lQcD2QP15DgQ", "https://www.youtube.com/@ccum4614", "Christ Church United Methodist"], videos: [
    V("JyzJYkZwXOk", "concert", "2026-12-16T00:24:15+00:00", 4912, "Christ Church United Methodist | Christmas Concert | Emmanuel Shall Come to Thee | December 15, 2026", "This year's Christmas concert, the last of the season.", { year: 2026, description: "Emmanuel Shall Come to Thee, Christ Church United Methodist's Christmas concert on December 15, 2026." }),
    V("lWFzm4GW0N8", EVE, "2025-12-24T21:54:54+00:00", 4861, "Christmas Eve | Radiance of Grace | December 24, 2025 | 5 pm", "Last year's 5:00 PM Christmas Eve service, the same hour as this year.", { year: 2025, description: "Christ Church United Methodist's 5:00 PM Christmas Eve service from December 24, 2025." }),
    V("EUw1CZMzKk0", EVE, "2022-12-24T19:54:18+00:00", 3621, "Christmas Eve 2022 | 3 pm Child-friendly Service", "A child-friendly Christmas Eve service from 2022.", { year: 2022, description: "Christ Church United Methodist's child-friendly 3:00 PM Christmas Eve service from 2022." }),
  ] },
  "fourth-presbyterian-church-chicago-il": { channel: ["UCKfB53ueJ2dzrJNH5-61V6A", "https://www.youtube.com/@fourthpresbyterianchurchof3492", "Fourth Presbyterian Church of Chicago"], videos: [
    V("wfYmXyv8M3g", "service", "2026-12-20T15:14:29+00:00", 5144, "Worship with Fourth Church | Sunday, December 20", "Worship from December 20, the Sunday before Christmas.", { description: "Worship at Fourth Presbyterian Church of Chicago on Sunday, December 20, 2026." }),
    V("_xcDdw8CXw8", EVE, "2025-12-25T01:33:30+00:00", 5831, "Christmas Eve at Fourth Church | Wednesday, December 24", "Last year's 8:00 PM Christmas Eve service. The church streams its 8:00 PM service again this year.", { year: 2025, description: "The Christmas Eve 2025 service at Fourth Presbyterian Church of Chicago." }),
    V("xoFtuEeQ8WU", "concert", "2021-01-22T08:24:15-08:00", 279, "“Silent Night Holy Night” • Christmas Eve Lessons and Carols • December 24, 2020", "Silent Night from Christmas Eve 2020, under five minutes.", { year: 2020, description: "Silent Night, from Fourth Presbyterian Church's Christmas Eve Lessons and Carols on December 24, 2020." }),
  ] },
  "saint-peters-church-new-york-ny": { videos: [
    V("IwyF48c9dZE", "concert", "2026-12-20T21:51:37+00:00", 4714, "Jazz Vespers: A Latin Jazz Christmas with the Hector Martignon Quartet - 12-20-2026", "Jazz Vespers from December 20, a Latin jazz Christmas with pianist Hector Martignon. Saint Peter's has held Jazz Vespers since 1965.", { year: 2026, description: "A Latin Jazz Christmas at Saint Peter's Church Jazz Vespers on December 20, 2026, with the Hector Martignon Quartet." }),
  ] },
  "saint-johns-cathedral-denver-co": { channel: ["UCOB64L9Jwqro742uf7D58pw", "https://www.youtube.com/@SaintJohnsCathedral", "Saint John's Cathedral"], videos: [
    V("N2Gd870ANsQ", "service", "2026-12-20T17:21:28+00:00", 5332, "The Fourth Sunday of Advent | Choral Eucharist, Rite II - December 20, 2026", "The Choral Eucharist from December 20, the Sunday before Christmas.", { description: "The Choral Eucharist for the Fourth Sunday of Advent, December 20, 2026, at Saint John's Cathedral in Denver." }),
    V("m3edRclORuA", EVE, "2025-12-24T21:50:41+00:00", 4159, "The Nativity of Our Lord Jesus Christ | Family Service - December 24, 2025", "Last year's Christmas Eve family service, so children can see what to expect.", { year: 2025, description: "The Christmas Eve 2025 family service at Saint John's Cathedral in Denver." }),
    V("tZ9VJnN4vj4", "concert", "2026-12-12T22:00:13+00:00", 4465, "Festival of Nine Lessons and Carols | Saturday, December 12, 2026", "This December's Nine Lessons and Carols from the cathedral.", { year: 2026, description: "The Festival of Nine Lessons and Carols at Saint John's Cathedral in Denver on December 12, 2026." }),
    V("Mc1ZInOoh84", EVE, "2022-12-25T02:42:15+00:00", 6119, "Choral Eucharist Christmas Eve 2022", "The Christmas Eve Choral Eucharist from 2022, the evening service.", { year: 2022, description: "The Christmas Eve 2022 Choral Eucharist at Saint John's Cathedral in Denver." }),
  ] },
  // The link we were given for Auckland was a different Cathedral of St. Joseph's Mass. This one is from inside this cathedral.
  "cathedral-of-st-patrick-st-joseph-auckland-central-nz": { videos: [
    V("-F793GlibMc", "service", "2026-06-21T02:00:06+00:00", 3027, "12th Sunday in Ordinary Time | 21 June 2026", "Sunday Mass from inside the cathedral with Fr Craig Dunford, from the Auckland Catholic channel.", { by: "Auckland Catholic", description: "Sunday Mass from the Cathedral of St Patrick and St Joseph in Auckland, celebrated by Fr Craig Dunford on 21 June 2026." }),
  ] },
};

// The entries above were written by hand; church-videos-list.js holds the batches found church by church (tools/ce/church-videos).
export const videosFor = (id) => CHURCH_VIDEOS[id] || LISTED[id] || null;

// Puts a church's videos into the page input (from the database or from the page itself). File entries come first, then any
// the database already has; the same video is never listed twice.
export function withVideos(input) {
  const e = input && videosFor(input.churchId);
  if (!e) return input;
  const p = input.prof, seen = new Set(e.videos.map((v) => v.id));
  const all = e.videos.concat((p.videos || []).filter((v) => !seen.has(v.id)));
  // the newest full Christmas Eve service plays first, as on every church page; the rest keep their order
  const best = all.filter((v) => v.kind === EVE).sort((a, b) => (b.year || 0) - (a.year || 0))[0];
  p.videos = (best ? [best].concat(all.filter((v) => v !== best)) : all).slice(0, 14);
  if (e.channel && !(p.stream && p.stream.channel_id)) {
    const old = p.stream || {}, site = old.videos_url && !/youtu/.test(old.videos_url) ? old.videos_url : "";
    p.stream = { services: old.services || [], basis: old.basis || "", regular: old.regular || "", channel_id: e.channel[0], channel_url: e.channel[1], channel_name: e.channel[2], videos_url: site || e.channel[1], ...(site ? { videos_label: "Watch page on the church site" } : {}) };
  }
  // a broadcast often opens a little before its service: it belongs to the first service that starts within the hour after it
  const at = (x) => new Date(x.date + "T" + x.time + ":00" + p.tz_offset).getTime(), byTime = input.ov.services.slice().sort((x, y) => at(x) - at(y));
  let any = false;
  for (const v of p.videos) {
    if (v.kind !== "livestream") continue;
    const t = new Date(v.published).getTime(), s = byTime.find((x) => at(x) >= t - 300000 && at(x) <= t + 3600000);
    if (s) { s.online = true; any = true; }
  }
  if (any && p.stream && !p.stream.basis) p.stream.basis = input.ch.name + " has scheduled its Christmas Eve livestream on YouTube.";
  return input;
}
