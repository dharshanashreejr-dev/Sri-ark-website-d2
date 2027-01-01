const IDS={tower:'1486406146926-c627a92ad1ab',office:'1497366754035-f200968a6e72',facade:'1487958449943-2429e8be8625',studio:'1497366811353-6870744d04b2',desk:'1497366216548-37526070297c',plant:'1581092921461-eab62e97a780',home:'1600607687939-ce8a6c25118c',warehouse:'1586528116311-ad8dd3c8310d'};
export type PhotoName=keyof typeof IDS;
export const url=(n:PhotoName,w=1200)=>`https://images.unsplash.com/photo-${IDS[n]}?auto=format&fit=crop&w=${w}&q=80`;
export const Photo=({name,alt='',w,eager}:{name:PhotoName;alt?:string;w?:number;eager?:boolean})=><img src={url(name,w)} alt={alt} loading={eager?'eager':'lazy'}/>;
