export const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export const hospitals = [
  { id: 1, name: 'AIIMS Blood Bank', address: 'Sri Aurobindo Marg, Ansari Nagar', city: 'New Delhi', state: 'Delhi', distance: '1.2 km', phone: '+91 11 2658 8500', email: 'bloodbank@aiims.edu', availability: { 'A+': 12, 'A-': 4, 'B+': 8, 'B-': 2, 'AB+': 5, 'AB-': 1, 'O+': 15, 'O-': 3 } },
  { id: 2, name: 'Red Cross Blood Bank', address: '1 Red Cross Road, Parliament Street', city: 'New Delhi', state: 'Delhi', distance: '2.8 km', phone: '+91 11 2336 1134', email: 'bloodbank@indianredcross.org', availability: { 'A+': 7, 'A-': 2, 'B+': 11, 'B-': 3, 'AB+': 4, 'AB-': 2, 'O+': 9, 'O-': 5 } },
  { id: 3, name: 'Safdarjung Hospital Blood Bank', address: 'Ring Road, Safdarjung Enclave', city: 'New Delhi', state: 'Delhi', distance: '4.1 km', phone: '+91 11 2673 0000', email: 'bloodbank@safdarjunghospital.org', availability: { 'A+': 3, 'A-': 6, 'B+': 5, 'B-': 1, 'AB+': 8, 'AB-': 3, 'O+': 4, 'O-': 7 } },
  { id: 4, name: 'Lilavati Hospital Blood Bank', address: 'A-791, Bandra Reclamation', city: 'Mumbai', state: 'Maharashtra', distance: '5.3 km', phone: '+91 22 2675 1000', email: 'bloodbank@lilavatihospital.com', availability: { 'A+': 9, 'A-': 3, 'B+': 6, 'B-': 4, 'AB+': 2, 'AB-': 1, 'O+': 12, 'O-': 2 } },
  { id: 5, name: 'Tata Memorial Blood Bank', address: 'Dr Ernest Borges Road, Parel', city: 'Mumbai', state: 'Maharashtra', distance: '3.6 km', phone: '+91 22 2417 7000', email: 'bloodbank@tmc.gov.in', availability: { 'A+': 18, 'A-': 7, 'B+': 13, 'B-': 5, 'AB+': 6, 'AB-': 2, 'O+': 20, 'O-': 9 } },
  { id: 6, name: 'Apollo Hospitals Blood Bank', address: 'Greams Road, Thousand Lights', city: 'Chennai', state: 'Tamil Nadu', distance: '6.2 km', phone: '+91 44 2829 3333', email: 'bloodbank.apollo@apollohospitals.com', availability: { 'A+': 10, 'A-': 5, 'B+': 7, 'B-': 4, 'AB+': 9, 'AB-': 3, 'O+': 14, 'O-': 6 } },
  { id: 7, name: 'Madras Medical Mission Blood Bank', address: 'Mogappair West', city: 'Chennai', state: 'Tamil Nadu', distance: '7.8 km', phone: '+91 44 2656 7515', email: 'bloodbank@mmm.org', availability: { 'A+': 8, 'A-': 11, 'B+': 9, 'B-': 6, 'AB+': 3, 'AB-': 4, 'O+': 16, 'O-': 8 } },
  { id: 8, name: 'Manipal Hospital Blood Bank', address: '98 HAL Airport Road, Kodihalli', city: 'Bengaluru', state: 'Karnataka', distance: '8.4 km', phone: '+91 80 2502 4444', email: 'bloodbank@manipalhospitals.com', availability: { 'A+': 6, 'A-': 2, 'B+': 14, 'B-': 3, 'AB+': 5, 'AB-': 1, 'O+': 11, 'O-': 4 } },
  { id: 9, name: 'Victoria Hospital Blood Bank', address: 'K R Road, Fort', city: 'Bengaluru', state: 'Karnataka', distance: '9.1 km', phone: '+91 80 2670 1150', email: 'bloodbank@victoriahospital.gov.in', availability: { 'A+': 5, 'A-': 8, 'B+': 4, 'B-': 7, 'AB+': 2, 'AB-': 3, 'O+': 13, 'O-': 10 } },
  { id: 10, name: 'PGIMER Blood Transfusion Centre', address: 'Sector 12, Madhya Marg', city: 'Chandigarh', state: 'Chandigarh', distance: '3.9 km', phone: '+91 172 275 6565', email: 'bloodbank@pgimer.edu.in', availability: { 'A+': 14, 'A-': 9, 'B+': 12, 'B-': 8, 'AB+': 7, 'AB-': 5, 'O+': 18, 'O-': 12 } },
  { id: 11, name: 'Ruby Hall Clinic Blood Bank', address: '40 Sassoon Road, Central Excise Colony', city: 'Pune', state: 'Maharashtra', distance: '11.5 km', phone: '+91 20 6645 5100', email: 'bloodbank@rubyhall.com', availability: { 'A+': 7, 'A-': 3, 'B+': 8, 'B-': 2, 'AB+': 4, 'AB-': 2, 'O+': 10, 'O-': 6 } },
  { id: 12, name: 'Fortis Hospital Blood Bank', address: 'Sector 62, Phase VIII', city: 'Mohali', state: 'Punjab', distance: '12.2 km', phone: '+91 172 469 2200', email: 'bloodbank.mohali@fortishealthcare.com', availability: { 'A+': 11, 'A-': 6, 'B+': 10, 'B-': 5, 'AB+': 8, 'AB-': 4, 'O+': 17, 'O-': 7 } },
]

export const initialDonors = [
  { id: 1, name: 'Aarav Sharma', city: 'New Delhi', type: 'A+', hospital: 'AIIMS Blood Bank', available: 'Available today' },
  { id: 2, name: 'Meera Iyer', city: 'Mumbai', type: 'O-', hospital: 'Tata Memorial Blood Bank', available: 'Available tomorrow' },
  { id: 3, name: 'Priya Sharma', city: 'Chennai', type: 'B+', hospital: 'Apollo Hospitals Blood Bank', available: 'Available in 2 days' },
  { id: 4, name: 'Arjun Nair', city: 'Bengaluru', type: 'AB+', hospital: 'Manipal Hospital Blood Bank', available: 'Available today' },
  { id: 5, name: 'Ananya Das', city: 'Kolkata', type: 'A-', hospital: 'Red Cross Blood Bank', available: 'Available today' },
  { id: 6, name: 'Kabir Singh', city: 'Chandigarh', type: 'B-', hospital: 'PGIMER Blood Transfusion Centre', available: 'Available in 3 days' },
  { id: 7, name: 'Aisha Khan', city: 'Pune', type: 'O+', hospital: 'Ruby Hall Clinic Blood Bank', available: 'Available tomorrow' },
  { id: 8, name: 'Aditya Patel', city: 'Ahmedabad', type: 'AB-', hospital: 'Central Blood Research Institute', available: 'Available today' },
  { id: 9, name: 'Riya Gupta', city: 'Jaipur', type: 'B+', hospital: 'Safdarjung Hospital Blood Bank', available: 'Available in 2 days' },
  { id: 10, name: 'Vivaan Reddy', city: 'Hyderabad', type: 'O-', hospital: 'Apollo Hospitals Blood Bank', available: 'Available today' },
  { id: 11, name: 'Saanvi Kapoor', city: 'Lucknow', type: 'A+', hospital: 'Fortis Hospital Blood Bank', available: 'Available tomorrow' },
  { id: 12, name: 'Ishaan Joshi', city: 'Pune', type: 'AB+', hospital: 'Ruby Hall Clinic Blood Bank', available: 'Available in 4 days' },
]
