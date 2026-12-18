export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const nodes=[[135,15],[143,15],[151,15],[153,17],[155,19],[155,25]];
export function evaluateGeometry(l,f){let m=Math.max(15,l-136),len=Number.isFinite(l)&&l>=15&&l<=155,ok=len&&Number.isFinite(f)&&f>=m-1e-8&&f<=l+1e-8;return {m,len,ok,d:ok?Math.min(19,f):null,reason:!Number.isFinite(l)||!Number.isFinite(f)?'Zadejte dva rozměry.':l>155?'Příliš vysoký stromek.':l<15||f>l||f<0?'Zkontrolujte rozměry.':f<m?'Příliš krátký kmen.':''}}
