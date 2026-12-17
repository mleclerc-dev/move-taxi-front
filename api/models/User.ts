// Profil client renvoyé par l'API (CustomerResource)
export default interface User {
  id?: number;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string | null;
  company?: string | null;
  vat?: string | null;
  address?: string | null;
  helmet_size?: string | null;
  jacket_size?: string | null;
  verified_at: Date | string | null;
}
