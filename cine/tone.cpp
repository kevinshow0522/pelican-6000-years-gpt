#include <algorithm>
#include <cmath>
#include <cstdlib>
#include <cstdint>
using namespace std;
using H=void*;
using U=unsigned char;
extern "C" {
int napi_get_cb_info(H,H,size_t*,H*,H*,H*);
int napi_get_buffer_info(H,H,H*,size_t*);
int napi_get_value_int32(H,H,int*);
int napi_create_function(H,const char*,size_t,H(*)(H,H),void*,H*);
int napi_set_named_property(H,H,const char*,H);
}
static inline int clamp8(int v){return max(0,min(255,v));}
static int sz,sc;
static inline uint32_t hash2(int x,int y){
 uint32_t z=x*157386983u+y*13745535u;z=(z^(z>>15))*2246822519u;return z^(z>>16);}
struct Color{int r,g,b;};
static Color dye[31][256];
static void sweep(int n,int a,int b,int c,int d){
  int q[4]={a,b,c,d};for(int k=0;k<256;k++){int m=k*3/256,f=k*3%256;auto val=[&](int l){return (((q[m]>>l)&255)*(256-f)+((q[m+1]>>l)&255)*f)>>8;};dye[n][k]={val(16),val(8),val(0)};}
}
static inline void shade(U*p,int i,int X,int Y){
 int a=p[3];if(a==0)return;
 int R=p[0],G=p[1],B=p[2],k=((R*3+G*5+B*2)>>3)*4/5;
 if(a<252)k=min(255,k*255/a);
 Color c=dye[i][k];int f=0;
 int grain=hash2(X,Y)%23-11;
 switch(i){
 case 0:f=233;k=k<100?49:k<186?88:k<220?122:192;c=dye[i][k];break;
 case 1:f=24;break;
 case 2:f=52;break;
 case 3:f=250;break;
 case 4:f=64;break;
 case 5:f=31;break;
 case 6:f=116;break;
 case 7:f=256;c=dye[i][k<117?k/4:k<182?30+(k-117):k<216?146:246];break;
 case 8:f=135;break;
 case 9:f=256;break;
 case 10:f=16;break;
 case 11:f=250;break;
 case 12:f=247;break;
 case 13:f=16;break;
 case 14:f=72;break;
 case 15:f=168;break;
 case 16:f=58;break;
 case 18:f=82;break;
 case 19:f=54;break;
 case 20:f=106;break;
 case 21:case 25:f=256;break;
 case 22:f=13;break;
 case 23:f=145;break;
 case 27:f=39;break;
 case 28:f=25;break;
 case 29:f=54;break;
 }
 if(f){
 int w=(f*a+127)/255;
 p[0]=min(a,(R*(256-f)+c.r*w)>>8);p[1]=min(a,(G*(256-f)+c.g*w)>>8);p[2]=min(a,(B*(256-f)+c.b*w)>>8);
 }
}
// An orthochromatic print on a lightly amber base. Dense silver clamps
// blacks, with halation only at bright edges. Emulsion noise moves per frame.
#include <vector>
static vector<U> src;
static int noiseSigned(int x,int y){return int(hash2(x,y)&255)-128;}
static void silver(U *d,int w,int h,int f){
 src.assign(d,d+4*w*h);
 auto p=src.data();
 double time=f/30.;
 double fade=clamp((min(time,9.6-time)-1.4)/.67,0.,1.);
 fade=fade*fade*(3-2*fade);
 const int dx=round((sin(time*11.7)*.47+.57*noiseSigned(f,0)/119)*fade);
 const int dy=round((cos(time*9.02)*.59+noiseSigned(2,f)*.0084+.85*sin(time*5.1))*fade);
 int gain=253+int(3.1*sin(time*12.)+2.4*sin(time*24.02)+noiseSigned(14,f)/34.);
 int tonal[256];
 for(int n=0;n<256;n++){
  double a=n/255.,q=a*.60+.4*(a*a*(3-2*a));
  tonal[n]=int(8.+q*237);
 }
 for(int y=0;y<h;y++){
  int Y=clamp(y+dy,0,h-1);
  int z2=(2*y-h)*256/h;z2=z2*z2>>8;
  int prev=0;
  for(int x=0;x<w;x++){
   int X=clamp(x+dx,0,w-1);
   auto q=p+(Y*w+X)*4;
   int u=(q[0]*3+q[1]*11+q[2]*2)>>4;
   int x2=(2*x-w)*256/w;x2=(x2*x2)>>8;
   int rad=x2+z2;
   int drop=rad*rad>>11;
   int bloom=0;
   if(X>=5&&X<w-5&&Y>=4&&Y<h-4){
    int a=q[-19]+q[21]+q[-w*16+1]+q[w*16+1]-4*u;
    bloom=clamp(a,-215,730)/34;
   }
   int grain=noiseSigned(x+f*127,y+f*29);
   int cluster=noiseSigned((x>>1)+f*151,(y>>1)+f*211);
   int noise=((grain*3+prev+cluster*4)*(10+((u*(255-u))>>10)))>>11;
   prev=grain;
   int b=((tonal[u]+bloom)*(gain-drop)>>8)+noise;
   int amount=(u*14)>>8;
   d[0]=clamp8(b+amount);d[1]=clamp8(b+amount*3/5);d[2]=clamp8(b-amount+1);d[3]=255;d+=4;
  }
 }
}
// Ink, wet paper and broken fibres. A dry mark skips parts of the paper,
// while dense strokes spread a few fibres beyond the brush's path.
static void wash(U *d,int w,int h,int id){
 src.assign(d,d+4*w*h);
 auto p=src.data();
 const int absorb=id==7?20:id==8?28:id==9?45:52;
 const int s=4*w;
 for(int y=4;y<h-4;y++){
  for(int x=4;x<w-4;x++){
   int off=4*x+y*s;
   const U*q=p+off;
   U*z=d+off;
   int speck=noiseSigned(x,y),fiber=noiseSigned(x/4,y),grain=noiseSigned(x/2,y/3);
   int val=q[1];int run=(fiber+grain+speck/2);
   int tone=(speck*4+grain*3+fiber*3)/177;
   int dk=min(min(q[5],q[-3]),min(q[1-s],q[1+s]));
   int dry=(val<156&&run>115)?min(38,(run-115)/3):0;
   int amount=(absorb*(296+run))>>8;
   int stress=(val<155?10:3);
   int stain=max(0,val-dk)*amount/256;
   int spread0=(speck>40?4:-4)*(1+(hash2(x>>1,y>>1)%3))+(fiber<0?1:-1)*s*(1+(hash2(x>>2,y/2)%3));
   int spread=max(0,val-q[1+spread0])*amount/400;
   int inc=tone+dry-stain-spread+speck*stress/190;
   for(int k=0;k<3;k++){
    int near=(q[k-4]+q[k+4]+q[k+s]+q[k-s]+4)>>2;
    int far=(q[k-12]+q[k+12]+q[k+3*s]+q[k-3*s]+4)>>2;
    int softness=((near-q[k])*absorb+(far-q[k])*absorb/4)>>8;
    z[k]=clamp8(q[k]+inc+softness);
   }
  }
 }
}

static H surface(H env,H info){
 H v[6];size_t n=6; napi_get_cb_info(env,info,&n,v,nullptr,nullptr);
 U*d;size_t len;napi_get_buffer_info(env,v[0],(H*)&d,&len);
 auto arg=[&](int j){int i=0;napi_get_value_int32(env,v[j],&i);return i;};
 int w=arg(1),h=arg(2),id=arg(3),which=arg(4);
 if(!d||w*h*4!=len||id<0||id>=30)return v[0];
 if(which==1&&id==21){silver(d,w,h,arg(5));return v[0];}
 if(which==1&&(id==7||id==8||id==9||id==23)){wash(d,w,h,id);return v[0];}
 if(which==0){
  for(int y=0;y<h;y++)for(int x=0;x<w;x++)shade(d+4*(w*y+x),id,x,y);
 }else if(id==26||id==17||id==1){
  int S=id==26?7:id==1?11:6;
  for(int y=0;y<h;y+=S)for(int x=-(y/S%2)*(id==26?0:S/2);x<w;x+=S){
   uint32_t key=hash2(x,y);
   int xx=min(w-1,max(0,x+S/2)),yy=min(h-1,y+S/2);
   U*p=d+4*(w*yy+xx);int a=p[0],b=p[1],c=p[2];int sign=(key%3)-1;
   int dev=(key%19)-9;
   for(int l=y;l<min(y+S,h);l++)for(int j=max(0,x);j<min(w,x+S);j++){
     U*z=d+4*(w*l+j);
     if(id==26){z[0]=(a/16)*16+7;z[1]=(b/16)*16+7;z[2]=(c/16)*16+7;}
     if(id==1){
      int grain=j==x||l==y?-38:(j==x+1||l==y+1?20:dev);
      for(int k=0;k<3;k++)z[k]=clamp8((z[k]*6+p[k]*2)/8+grain);
     }
     if(id==17){
       int q=(l-yy)*(l-yy)+(j-xx)*(j-xx);
       int light=(q<5?12:q<=9?-9:20);
       z[0]=clamp8((z[0]*2+6*a)/8+light+dev+sign*18);
       z[1]=clamp8((z[1]*2+6*b)/8+light+dev-sign*6);
       z[2]=clamp8((z[2]*2+6*c)/8+light+dev-sign*23);
     }
   }
  }
 }else if(id==18){
  for(int j=0;j<w*h/55;j++){
   uint32_t key=hash2(j,719);int x=key%w,y=hash2(j,3)%h;
   double a=sin(x*.011+y*.004)+sin(y*.014)*.51;
   int xx=cos(a)*13,yy=sin(a)*13;
   if(x<17||y<17||x>w-18||y>h-18)continue;
   U*c=d+(w*y+x)*4;
   for(int r=-8;r<=8;r++){
    U*p=d+((y+r*yy/8)*w+x+r*xx/8)*4;
    for(int l=-1;l<2;l++)for(int k=0;k<3;k++){
     U&z=p[l*w*4+k];z=clamp8((z*6+c[k]*2)/8-l*16);
    }
   }
  }
 }
 return v[0];
}
extern "C" H napi_register_module_v1(H env,H exports){
 sweep(0,0x280e0b,0x6b2115,0xc96730,0xffe7a7);
 sweep(1,0x06162b,0x183359,0xd5ad80,0xfff3c4);
 sweep(2,0x12162a,0x843317,0xf1a94d,0xfff1bd);
 sweep(3,0x100d12,0x271921,0x3a2021,0xffbb65);
 sweep(4,0x181132,0x72302b,0xf78545,0xffe9b2);
 sweep(5,0x2c1534,0x914727,0xe5ac87,0xffe6a0);
 sweep(6,0x321b11,0x87472e,0xd3a260,0xffebb1);
 sweep(7,0x1f1918,0xbb976f,0xf2dfb6,0xffefd4);
 sweep(8,0x0e2530,0x236264,0xcac27b,0xffebc3);
 sweep(9,0x0a1014,0x384845,0xb8bbae,0xfff8e4);
 sweep(10,0x10082c,0x31276b,0xe9a95b,0xfffbaa);
 sweep(11,0x060e30,0x194789,0x97bcd8,0xfffef8);
 sweep(12,0x28160e,0xa05d2c,0xdfae69,0xffdfa6);
 sweep(13,0x150c2b,0x0c6459,0xdaab6c,0xffefbb);
 sweep(14,0x0e0506,0x431910,0xb57a3a,0xffdf9a);
 sweep(15,0x280e0f,0x6c1811,0xe35b12,0xffdd67);
 sweep(16,0x0b1941,0x235690,0xd5b283,0xfff5db);
 sweep(18,0x0b1941,0x24449e,0xf9ac2b,0xffef9c);
 sweep(19,0x431721,0x83422c,0xe6bb74,0xfff3c4);
 sweep(20,0x19151b,0x76553d,0xc5a568,0xffebc2);
 sweep(21,0x0b090b,0x545152,0xb7b2ab,0xfffcf2);
 sweep(22,0x171229,0x532735,0xe9b780,0xfff7d9);
 sweep(23,0x151413,0x414344,0xd0cabe,0xfffdf8);
 sweep(25,0x08090e,0x414449,0xa3a6b2,0xffffff);
 sweep(27,0x120f2c,0x3a237a,0xea75ad,0x94f4ff);
 sweep(28,0x1c171a,0x613e22,0xf4b266,0xffedd4);
 sweep(29,0x191232,0x564083,0xf6874f,0x9bedff);
 H fn;
 napi_create_function(env,"process",7,surface,nullptr,&fn);napi_set_named_property(env,exports,"process",fn);return exports;
}
