import { ImageResponse } from "next/og";

export const alt = "Jaroslav Drobek – Matematika · Vývoj · Hudba";
export const size = { width:1200, height:630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:"linear-gradient(135deg,#051321,#15334c)",color:"#fff",padding:65,textAlign:"center"}}>
      <div style={{fontSize:70,fontWeight:700}}>Jaroslav Drobek</div>
      <div style={{fontSize:32,color:"#94c5e8",marginTop:16}}>Matematika · Vývoj · Hudba</div>
      <div style={{width:600,height:2,background:"#eac58c",margin:36}}/>
      <div style={{fontSize:48}}>Kdo jsem, až skončí kódování…</div>
      <div style={{fontSize:25,color:"#94c5e8",marginTop:24}}>Nové nápady · Nové technologie · Nové příležitosti</div>
    </div>,size);
}
