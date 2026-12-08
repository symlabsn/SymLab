import { redirect } from 'next/navigation';

// Le parcours collège commence en 6e ; les autres niveaux suivront.
export default function CollegePage() {
  redirect('/college/6e');
}
