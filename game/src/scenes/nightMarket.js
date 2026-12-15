OddPair.register('Lantern Night Market','#ff574a',[
  ['lantern','easy','color','The third lantern turned teal'],
  ['comet','easy','missing','The shooting star vanished'],
  ['awning','medium','count','Six stripes became five'],
  ['tail','medium','shape','The cat curled its tail'],
  ['orange','medium','count','One orange left the crate'],
  ['price','easy','detail','Tea went from 3 to 5'],
  ['fish','hard','moved + color','The fish dipped and changed fins']
],function nightMarket(variant,spot,[navy,mauve,peach,gold,red,teal,woodInk,paper]){
  const {ink,repeat,rect,dot,path,line,ring,at,fade,label,star,shine,shade,grad,glow,cloud,wood,leaf,face,skyStars,random}=OddPair.art;
  const rope=x=>12+122*(1-((x-400)/400)**2);
  function lantern(x,c){
    const aqua=c===teal;
    return at(x,rope(x),line('M0 -1V63',woodInk,3)+glow(0,32,72,.73)+
      rect(-10,54,20,9,woodInk,2)+repeat(3,i=>line('M'+(i*5-5)+' 61v16',aqua?teal:red,3))+
      rect(-24,6,48,50,aqua?'#037689':'#fb5935',20)+dot(0,30,19,c,25)+dot(-3,29,11,aqua?'#70fff6':'#ffec86',22)+
      repeat(4,i=>line('M-22 '+(16+i*9)+'q22 5 44 0','#77223e45',2))+rect(-11,2,22,7,ink,2),0,1.02);
  }
  function awning(w,n,c){
    const d=w/n;
    return repeat(n,i=>at(i*d,0,path(`M${(w/2-i*d)*.18} 0h${d*.82+.6}L${d+.7} 44V57q${-d/2} 28 ${-d-.7} 0V44Z`,i%2?paper:c)+
      path(`M0 44h${d}v13q${-d/2} 28 ${-d} 0Z`,'#82234846')+rect(2,42,d-3,3,'#ffffff55',2)));
  }
  function kiosk(x,y,w,c,n){
    return at(x,y,rect(15,22,w-30,454-y,grad('wall'),7)+
      [20,w-34].map(k=>rect(k,11,15,486-y,grad('clay'),4)).join('')+
      line('M20 81H'+(w-19),ink,5)+repeat(5,i=>dot(43+i*(w-86)/4,82,4,paper))+
      wood(26,418-y,w-52,71)+repeat(4,i=>rect(30+i*(w-52)/4,422-y,4,65,'#54203960'))+
      wood(8,410-y,w-16,17,'#e9894c')+rect(4,44,w-8,30,'#2a173a88',13)+
      (n?awning(w,n,c):spot('awning',v=>awning(w,v?5:6,c)))+wood(17,-5,w-34,9));
  }
  function crate(x,y,w,h){
    return at(x,y,shade(w/2,h,w*.68,12)+rect(0,0,w,h,'#743041')+
      repeat(3,i=>wood(0,i*h/3,w,h/3-2,'#c66536'))+
      [6,w-20].map(j=>wood(j,-3,14,h+6,'#ffab52')).join(''));
  }
  function citrus(x,y,c){
    return at(x,y,dot(1,5,16,'#6f253e')+dot(0,0,16,c)+dot(-5,-7,6,paper,3)+leaf(0,-14,18,61,'#67b95d'));
  }
  const vendor=at(330,343,rect(-48,24,96,55,'#2d9691',26)+path('M-23 22l28 39 19 -39',paper)+
    dot(-31,1,14,ink,27)+dot(31,1,14,ink,27)+dot(0,0,39,ink,35)+dot(0,5,34,'#ffc080',28)+
    path('M-34 2Q-12 -3 -4 -20Q9 -2 34 -1L19 -25H-31',ink)+face(0,6,1.12)+
    dot(0,-14,69,'#a44132',10)+path('M-68 -16Q-34 -24 0 -58Q37 -23 68 -16Q0 -7 -68 -16',gold)+
    repeat(7,i=>line('M0 -54L'+(i*16-48)+' -17','#d67830',2))+dot(0,-56,7,red,5)+
    dot(-31,62,12,peach)+dot(26,62,12,peach));
  const cat=at(526,472,
    spot('tail',v=>line(v?'M35 23C84 26 99 -48 66 -34Q56 -28 67 -20':'M28 23Q46 39 83 26',ink,21))+
    dot(0,9,48,ink,36)+path('M-41 -23L-42 -61L-14 -44H13L39 -61L41 -23',ink)+
    path('M-36 -37v-13l14 10M32 -37v-13L20 -39',peach)+dot(0,-19,44,ink,32)+
    dot(0,19,26,paper,22)+rect(-31,4,64,9,red,5)+dot(0,15,8,gold)+dot(0,17,2,ink)+
    [-1,1].map(i=>dot(18*i,-19,9,gold,11)+dot(18*i,-19,3,ink,9)+dot(16*i,-23,2,paper)+
      dot(25*i,38,13,paper,7)+line('M'+(27*i)+' -8l'+(20*i)+' -4m0 10l'+(-21*i)+' -1',paper,2)).join('')+
    path('M-5 -12H5L0 -6Z',peach)+line('M-9 -5q6 5 9 -1q5 6 10 0',paper,2));
  const fish=spot('fish',v=>at(698,v?367:337,
    line('M-20 -25L-4 -9M8 -6L-20 -25',paper,2)+path('M20 1L55 -22L47 0L55 22Z',v?gold:red)+
    dot(-4,0,38,teal,22)+path('M-14 -20Q-25 0 -14 20Q-44 16 -43 0Q-42 -17 -14 -20',paper)+
    dot(-29,-4,6,ink)+dot(-31,-6,2,paper)+repeat(3,i=>line('M'+(i*12-8)+' -12q12 6 1 12q11 7 0 12',paper,3)),12));
  const rng=random(181);
  return rect(0,0,800,391,grad('sky'))+skyStars(571,95,210)+glow(514,74,121,.64)+dot(514,74,50,grad('light'))+
    dot(493,54,10,'#ffc46055')+dot(511,45,5,'#ffc46066')+fade(.45,cloud(590,93,.7,peach)+cloud(165,84,.8,mauve))+
    spot('comet',v=>v?'':at(383,53,path('M-3 4L65 -22L7 10',gold)+star(0,4,19,paper),-7))+
    repeat(16,i=>at(i*56-20,153+rng()*91,rect(0,0,58,200,'#483865')+path('M-4 0L28 -32L64 0Z',navy)+
      repeat(4,j=>rect(6+(j%2)*29,11+Math.floor(j/2)*31,13,17,j%3?peach:gold,2))))+
    [52,749].map(x=>at(x,101,repeat(3,i=>at(0,i*43,rect(-36,0,72,53,'#402e55')+repeat(5,j=>rect(j*13-29,10,7,20,gold))+
      path('M-65 6Q-19 -3 0 -33Q18 -4 65 6Q0 16 -65 6',navy),0,1+i*.3))+line('M0 -70V-25',ink,4)+dot(0,-53,7,gold))).join('')+
    rect(0,408,800,195,grad('deep'))+repeat(7,j=>repeat(11,i=>rect(i*86-(j%2)*43,433+j*27,81,22,'#735078',10)))+
    repeat(29,i=>fade(.52,dot(rng()*800,503+rng()*94,8+rng()*51,[teal,peach,gold,mauve][i%4],1+rng()*3)))+
    kiosk(-11,231,241,red,0)+kiosk(539,218,274,'#b74c83',8)+kiosk(227,219,316,teal,8)+
    repeat(6,i=>at(25+34*i,341,leaf(0,0,28,i%2?23:-38,'#6fb84a')+dot(0,0,10,i%2?gold:red)))+
    wood(9,350,205,14)+repeat(5,i=>citrus(39+i*36,397,i%2?'#86c43e':red))+
    repeat(3,i=>citrus(57+i*36,374,'#ff9515'))+spot('orange',v=>v?'':citrus(165,374,'#ff9515'))+crate(15,409,197,72)+
    glow(326,350,103,.47)+vendor+at(448,342,wood(-37,-40,74,81,red)+rect(-30,-34,60,68,paper,5)+
      spot('price',v=>label(0,19,v?'5':'3',58,woodInk)))+
    repeat(3,i=>at(395+i*44,393,path('M-16 -9H16L11 17H-11Z',i%2?red:teal)+dot(0,-9,16,paper,4)+dot(0,-9,12,woodInk,3)+shine(0,5,7)))+
    label(371,475,'T E A',35,gold)+repeat(3,i=>at(577+33*i,347,line('M0 -64V0',paper,2)+star(0,0,15,i%2?gold:teal)))+
    line('M683 289V347',paper,2)+fish+repeat(6,i=>at(584+i*36,394,dot(0,0,16,i%2?peach:red,15)+dot(0,0,12,paper,8)+face(0,-2,.39)))+
    crate(450,513,190,73)+cat+
    at(35,512,plantBunch()+crate(-36,0,118,68))+at(788,507,plantBunch()+crate(-90,0,121,56))+
    line('M0 12Q400 256 800 12',ink,5)+repeat(8,i=>{
      const x=i*99+54;
      return i===2?spot('lantern',v=>lantern(x,v?teal:gold)):lantern(x,gold);
    })+repeat(7,i=>shine(217+i*79,504+(i*37)%78,6,gold));
  function plantBunch(){
    return repeat(16,i=>leaf(0,0,65+i*31%64,i*11-83,i%2?'#1d897b':'#183e60'))+
      repeat(7,i=>star(-39+i*13,-30-i*11%45,12,i%2?red:gold));
  }
});
