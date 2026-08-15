import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'বগুড়া সরকারি পলিটেকনিক ইন্সটিটিউট | Bogura Government Polytechnic Institute',
  description: 'বগুড়া সরকারি পলিটেকনিক ইন্সটিটিউট—কারিগরি শিক্ষা, প্রযুক্তি ও দক্ষ মানবসম্পদ উন্নয়নের একটি সরকারি প্রতিষ্ঠান।',
  keywords: ['বগুড়া পলিটেকনিক', 'Bogura Polytechnic Institute', 'সরকারি পলিটেকনিক', 'কারিগরি শিক্ষা'],
  openGraph: { title: 'বগুড়া সরকারি পলিটেকনিক ইন্সটিটিউট', description: 'Bogura Government Polytechnic Institute', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { '@context':'https://schema.org', '@type':'EducationalOrganization', name:'Bogura Government Polytechnic Institute', alternateName:'বগুড়া পলিটেকনিক ইন্সটিটিউট', url:'https://bogura.polytech.gov.bd/', telephone:'+8802588814060', email:'bogra_poly@yahoo.com', address:{'@type':'PostalAddress', streetAddress:'Sherpur Road, Coloni', addressLocality:'Bogura', postalCode:'5800', addressCountry:'BD'} };
  return <html lang="bn"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} /></body></html>;
}
