"use strict";
const Chapters = (() => {
  function parseTime(text) {
    const m = /^(?:(\d+):)?(\d+):(\d\d)(?:[.,](\d{1,3}))?$/.exec(text.trim());
    if(!m || +m[3]>59 || (m[1]!==undefined && +m[2]>59))
      throw Error("Thời gian phải có dạng 02:15 hoặc 01:02:15.500.");
    const t = ((Number(m[1]||0)*60 + +m[2])*60 + +m[3])*1000 + Number((m[4]||"").padEnd(3,"0"));
    if(!Number.isSafeInteger(t)) throw Error("Thời gian quá lớn.");
    return t;
  }
  function stamp(t, fraction=false) {
    const h=Math.floor(t/3600000), m=Math.floor(t/60000)%60, s=Math.floor(t/1000)%60;
    const two=n=>String(n).padStart(2,"0");
    return (h?two(h)+":":"")+two(m)+":"+two(s)+(fraction?"."+String(t%1000).padStart(3,"0"):"");
  }
  function parse(text, duration, offset) {
    const end=parseTime(duration);
    if(!end) throw Error("Thời lượng video phải lớn hơn 0.");
    const shift=Math.round(Number(offset)*1000);
    if(!Number.isSafeInteger(shift)) throw Error("Độ dịch không hợp lệ.");
    const cues=[];
    for(const [i,line] of text.split(/\r?\n/).entries()){
      if(!line.trim())continue;
      const m=/^(\S+)\s+(.+)$/.exec(line.trim());
      if(!m) throw Error("Thiếu tiêu đề ở dòng "+(i+1)+".");
      let start;
      try { start=parseTime(m[1]); } catch(e) { throw Error("Dòng "+(i+1)+". "+e.message); }
      const title=m[2].replace(/^[|–—-]\s+/,"").trim();
      if(!title)throw Error("Tiêu đề trống ở dòng "+(i+1)+".");
      if(start!==0) start+=shift;
      if(start<0 || start>=end)throw Error("Dòng "+(i+1)+" nằm ngoài thời lượng video.");
      if(cues.length && start<=cues.at(-1).start)throw Error("Mốc ở dòng "+(i+1)+" phải lớn hơn mốc trước.");
      cues.push({start,title});
    }
    if(!cues.length)throw Error("Hãy nhập một mốc cho mỗi dòng.");
    return cues.map((c,i)=>({...c,end:cues[i+1]?.start??end}));
  }
  function format(cues,kind){
    if(kind==="txt"){
      return cues.map((x,i)=>{
        if(i && Math.floor(x.start/1000)===Math.floor(cues[i-1].start/1000))
          throw Error("Hai mốc trùng giây. Hãy dùng WebVTT hoặc FFmetadata để giữ mili giây.");
        return stamp(x.start)+" "+x.title;
      }).join("\n");
    }
    if(kind==="vtt"){
      const v=t=>(t<3600000?"00:":"")+stamp(t,true);
      return "WEBVTT\n\n"+cues.map(c=>v(c.start)+" --> "+v(c.end)+"\n"+
        c.title.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")).join("\n\n")+"\n";
    }
    if(kind==="ffmeta"){
      return ";FFMETADATA1\n"+cues.map(c=>"[CHAPTER]\nTIMEBASE=1/1000\nSTART="+c.start+"\nEND="+c.end+"\ntitle="+c.title.replace(/[\\=;#]/g,"\\$&")).join("\n")+"\n";
    }
    throw Error("Định dạng không được hỗ trợ.");
  }
  return {parseTime,stamp,parse,format};
})();
if(typeof module!=="undefined")module.exports=Chapters;
