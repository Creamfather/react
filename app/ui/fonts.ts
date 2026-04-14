import { Inter, Lusitana } from 'next/font/google'; // Lusitana 추가 확인

export const inter = Inter({ subsets: ['latin'] });

// 이 부분이 있는지 확인하고 없다면 넣어주세요!
export const lusitana = Lusitana({
  weight: ['400', '700'],
  subsets: ['latin'],
});