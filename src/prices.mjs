// SPDX-License-Identifier: Apache-2.0
const dimensions=['marketId','commodityId','variety','grade','currency','unit','unitSpec','tradeBasis','quantity'];
function dateOk(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s;}
export function validate(o){
 if(!o||typeof o!=='object'||Array.isArray(o))return false;
 if(!Number.isSafeInteger(o.amountKobo)||o.amountKobo<=0||!Number.isFinite(o.quantity)||o.quantity<=0||o.currency!=='NGN'||!dateOk(o.observedOn))return false;
 return [...dimensions.filter(k=>k!=='quantity'),'sourceId'].every(k=>typeof o[k]==='string'&&o[k].trim().length>0&&o[k].length<=200&&!/^(unknown|n\/a|unspecified)$/i.test(o[k].trim()));
}
export function compare(previous,current){
 if(!validate(previous)||!validate(current))return {ok:false,reason:'invalid observation'};
 if(previous.observedOn>=current.observedOn)return {ok:false,reason:'dates not ordered'};
 if(dimensions.some(k=>previous[k]!==current[k])||previous.sourceId!==current.sourceId)return {ok:false,reason:'incompatible observation dimensions or source'};
 return {ok:true,changeKobo:current.amountKobo-previous.amountKobo,percentChange:(current.amountKobo-previous.amountKobo)/previous.amountKobo*100};
}
