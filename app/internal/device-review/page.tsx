import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {connection} from 'next/server';
import DeviceReview from './review';
export const metadata:Metadata={title:'Internal responsive review',robots:{index:false,follow:false}};
export default async function ResponsiveReview(){
 await connection();
 if(process.env.VERCEL_ENV!=='preview' || process.env.VERCEL_GIT_COMMIT_REF!=='website-commercial-phase-iii')notFound();
 return <DeviceReview/>;
}
