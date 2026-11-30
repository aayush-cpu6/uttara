export const pad=(value,size=2)=>String(value).padStart(size,'0');
export const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
