"use strict";
const $=id=>document.getElementById(id);
const palette=["#c5bcff","#fbd68b","#98e0cb","#ffb5ae","#a6c9fd","#e9ec98"];
function show(){
  const text=$("text").value;
  $("notice").textContent=$("output").value=$("meta").textContent=$("end").textContent="";
  $("ribbon").replaceChildren();
  $("copy").disabled=$("save").disabled=true;
  try{
    const cues=Chapters.parse(text,$("duration").value,$("offset").value);
    const end=cues.at(-1).end;
    $("end").textContent=Chapters.stamp(end,true);
    $("meta").textContent=cues.length+" chương";
    let offset=0;
    const positions=text.split("\n").flatMap(l=>{
      const here=offset;offset+=l.length+1;
      return l.trim()?[[here,here+l.length]]:[];
    });
    if(cues[0].start>0){
      const gap=document.createElement("span");
      gap.style.flex=String(cues[0].start);
      $("ribbon").append(gap);
    }
    for(const [i,c] of cues.entries()){
      const button=document.createElement("button");
      button.textContent=c.title;
      button.title=Chapters.stamp(c.start,true)+" · "+c.title;
      button.style.flex=String(c.end-c.start);
      button.style.background=palette[i%palette.length];
      button.onclick=()=>{
        $("text").focus();$("text").setSelectionRange(...positions[i]);
        $("meta").textContent=button.title;
      };
      $("ribbon").append(button);
    }
    $("output").value=Chapters.format(cues,$("kind").value);
    $("save").disabled=$("copy").disabled=false;
  }catch(err){$("notice").textContent=err.message;}
}
for(const id of ["text","duration","offset","kind"])$(id).oninput=show;
$("copy").onclick=async()=>{
  try{await navigator.clipboard.writeText($("output").value);$("notice").textContent="Đã sao chép.";}
  catch{$("output").select();$("notice").textContent="Nhấn Ctrl+C hoặc ⌘C để sao chép.";}
};
$("save").onclick=()=>{
  const anchor=document.createElement("a");
  anchor.href=URL.createObjectURL(new Blob([$("output").value],{type:"text/plain;charset=utf-8"}));
  anchor.download="chuong-video."+ $("kind").value;
  anchor.click();
  setTimeout(()=>URL.revokeObjectURL(anchor.href),1500);
};
$("example").onclick=()=>{
  $("text").value="00:00 Mở đầu\n01:10 Đón bình minh\n03:40 Qua phố cổ\n06:25 Cà phê bên sông\n08:30 Lời kết";
  $("duration").value="10:00";$("offset").value=0;show();
};
$("example").onclick();
