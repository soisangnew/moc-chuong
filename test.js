const test=require("node:test");
const a=require("node:assert/strict");
const {parseTime,stamp,parse,format}=require("./src.js");
const cues=parse("00:00 Mở đầu\r\n01:02.123 – Cà phê & trà\n02:00 Kết", "02:30",0);
test("times support comma and hours",()=>{
  a.equal(parseTime("1:02:03,4"),3723400);
  a.equal(parseTime("62:03.4"),3723400);
  a.equal(stamp(3723400,true),"01:02:03.400");
});
test("invalid timecodes rejected",()=>{for(const x of ["1:67","1:90:01","-1:05","00:04.2356"])a.throws(()=>parseTime(x));});
test("each chapter ends at the next start or video end",()=>{
  a.equal(cues[0].end,62123);
  a.equal(cues[2].end,150000);
});
test("shift keeps intro and end fixed",()=>{
  const c=parse("00:00 A\n00:04 B","00:10",-0.5);
  a.deepEqual(c.map(x=>[x.start,x.end]),[[0,3500],[3500,10000]]);
});
test("invalid chapters fail before export",()=>{
  for (const x of ["","00:00","00:01 A\n00:01 B","01:05 A\n00:12 B","01:10 Fin"])a.throws(()=>parse(x,"01:10",0));
});
test("ffmpeg reserved characters",()=>a.match(format(parse("00:00 A=B;C#D","00:01",0),"ffmeta"),/title=A\\=B\\;C\\#D/));
test("vtt keeps time and escapes markup",()=>a.match(format(cues,"vtt"),/00:01:02\.123 --> 00:02:00\.000\nCà phê &amp; trà/));
test("plain text does not silently merge chapters",()=>{
  a.throws(()=>format(parse("00:00 A\n00:00.9 B","00:03",0),"txt"));
  a.match(format(cues,"txt"),/01:02 Cà phê/);
});
