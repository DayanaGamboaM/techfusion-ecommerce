export interface UserProfile {
  id:        string;
  email:     string;
  name:      string;
  photoURL?: string;
  role:      'admin' | 'customer';
  wishlist:  string[];
  address?:  UserAddress;
  createdAt: string;
}

export interface UserAddress {
  fullName:   string;
  phone:      string;
  street:     string;
  city:       string;
  state:      string;
  zipCode:    string;
  country:    string;
}