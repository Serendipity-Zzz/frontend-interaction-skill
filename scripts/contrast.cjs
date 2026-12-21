// SPDX-License-Identifier: Apache-2.0
// Copyright 2025 Paul Bakaus. Modified JS port of crates/foundation/src/color.rs.
// Opaque 8-bit sRGB input only. See THIRD_PARTY.md.
function luminance(hex) {
  if (!/^#?([a-f\d]{3}|[a-f\d]{6})$/i.test(hex)) throw Error('请输入不透明的三位或六位十六进制颜色')
  const s = hex.replace('#','')
  const rgb = s.length === 3 ? s.replace(/./g,'$&$&') : s
  const [r,g,b] = rgb.match(/../g).map(pair=>{
    const x = parseInt(pair,16)/255
    return x <= .04045 ? x/12.92 : ((x+.055)/1.055)**2.4
  })
  return .2126*r + .7152*g + .0722*b
}
function contrast(a,b) {
  const x=luminance(a), y=luminance(b)
  return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
}
function ratioLabel(value,limit) {
  for(const digits of [1,2]){
    const label=value.toFixed(digits)
    if(value>=limit || Number(label)<limit)return label
  }
  return String(value).match(/^\d+\.\d{2}/)[0]
}
module.exports={contrast,ratioLabel}
if(require.main===module){
  try{
    const [, ,a,b,threshold='4.5']=process.argv,limit=Number(threshold)
    if(![3,4.5,7].includes(limit))throw Error('阈值限 3、4.5 或 7')
    const value=contrast(a,b)
    console.log(ratioLabel(value,limit)+':1',value>=limit?'通过':'未通过','阈值',limit)
    if(value<limit)process.exitCode=1
  }catch(e){console.error(e.message);process.exitCode=2}
}
