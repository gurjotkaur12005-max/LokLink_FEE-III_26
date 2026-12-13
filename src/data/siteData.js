// Main content used by the locality and scheme pages.
export const EMERGENCY = [['Emergency', '112'], ['Police', '100'], ['Fire', '101'], ['Ambulance', '108'], ['Women helpline', '1091'], ['Child helpline', '1098']];
export const LOCS = [
  ['pune', 'Pune', 'Maharashtra', 3124458, 331, ['Kothrud', 'Hadapsar', 'Baner', 'Shivajinagar', 'Wakad'], 'Daily, two windows', 'Stable', 7.4, 78, 'High', 'Pune Municipal Corporation'],
  ['jaipur', 'Jaipur', 'Rajasthan', 3046163, 485, ['Malviya Nagar', 'Mansarovar', 'Vaishali Nagar', 'C-Scheme'], 'Daily, morning supply', 'Stable', 6.6, 112, 'Moderate', 'Jaipur Municipal Corporation'],
  ['kochi', 'Kochi', 'Kerala', 677381, 95, ['Edappally', 'Fort Kochi', 'Kakkanad', 'Vyttila'], 'Daily, 6 hours', 'Stable', 7.0, 54, 'High', 'Kochi Municipal Corporation'],
  ['bhopal', 'Bhopal', 'Madhya Pradesh', 1798218, 286, ['Arera Colony', 'Kolar Road', 'Bairagarh', 'MP Nagar'], 'Alternate-day in some wards', 'Mostly stable', 7.8, 96, 'High', 'Bhopal Municipal Corporation'],
  ['lucknow', 'Lucknow', 'Uttar Pradesh', 2815601, 349, ['Gomti Nagar', 'Aliganj', 'Hazratganj', 'Indira Nagar'], 'Daily, two windows', 'Mostly stable', 6.2, 148, 'Moderate', 'Lucknow Municipal Corporation'],
  ['guwahati', 'Guwahati', 'Assam', 957352, 218, ['Dispur', 'Paltan Bazaar', 'Beltola', 'Maligaon'], 'Daily, 4 hours', 'Occasional outages', 6.0, 101, 'Moderate', 'Guwahati Municipal Corporation'],
  ['mysuru', 'Mysuru', 'Karnataka', 920550, 155, ['Vijayanagar', 'Kuvempunagar', 'Hebbal', 'Bogadi'], 'Daily, 5 hours', 'Stable', 8.2, 62, 'High', 'Mysuru City Corporation'],
  ['chandigarh', 'Chandigarh', 'Chandigarh', 960787, 114, ['Sector 17', 'Sector 22', 'Manimajra', 'Sector 35'], 'Daily, three windows', 'Stable', 8.0, 88, 'High', 'Chandigarh Municipal Corporation'],
].map(([id, name, state, pop, area, tags, water, power, clean, aqi, safety, body]) => ({
  id, name, state, pop, area, tags, water, power, clean, aqi, safety,
  reps: [['Mayor', body], ['Municipal Commissioner', body], ['Ward Councillor', 'Your ward, ' + name], ['Member of Parliament', 'Local Lok Sabha constituency']],
}));
export const SCHEMES = [
  ['pm-kisan', 'PM-KISAN Samman Nidhi', 'Agriculture & Farmers Welfare', 'Farmers', '₹6,000 a year in three instalments, paid straight to the bank account.', 'Landholding farmer families, subject to exclusion criteria.', 'pmkisan.gov.in or the nearest Common Service Centre.'],
  ['pmjay', 'Ayushman Bharat PM-JAY', 'Health & Family Welfare', 'Health', 'Health cover of ₹5 lakh per family per year for hospitalisation.', 'Families listed under the SECC database and other notified categories.', 'pmjay.gov.in or any empanelled hospital help desk.'],
  ['pmay', 'Pradhan Mantri Awas Yojana', 'Housing & Urban Affairs', 'Housing', 'Financial assistance to build or buy a pucca house.', 'Households without a pucca house, within the income limits.', 'Through the urban local body or gram panchayat.'],
  ['ujjwala', 'PM Ujjwala Yojana', 'Petroleum & Natural Gas', 'Energy', 'Deposit-free LPG connection for women from poor households.', 'Adult women from eligible BPL households.', 'Nearest LPG distributor.'],
  ['ssy', 'Sukanya Samriddhi Yojana', 'Finance', 'Women & Girls', 'Small-savings account for a girl child’s education and marriage expenses.', 'Parents or guardians of a girl child below 10 years.', 'Post office or authorised bank.'],
  ['apy', 'Atal Pension Yojana', 'Finance', 'Pension', 'Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60.', 'Citizens aged 18 to 40 with a bank account.', 'Your bank branch.'],
  ['mudra', 'PM Mudra Yojana', 'Finance', 'Business', 'Collateral-free loans for micro and small enterprises.', 'Non-corporate, non-farm small business owners.', 'Banks, NBFCs and microfinance institutions.'],
  ['jjm', 'Jal Jeevan Mission', 'Jal Shakti', 'Water', 'A functional tap water connection for every rural household.', 'Rural households.', 'Through the village water and sanitation committee.'],
  ['pmkvy', 'PM Kaushal Vikas Yojana', 'Skill Development & Entrepreneurship', 'Skills', 'Free short-term skill training with industry-recognised certification.', 'Indian youth, including school and college dropouts.', 'Skill India portal or an authorised training centre.'],
  ['standup', 'Stand-Up India', 'Finance', 'Business', 'Bank loans from ₹10 lakh to ₹1 crore for a first-time enterprise.', 'SC/ST and women entrepreneurs above 18 years.', 'standupmitra.in or a bank branch.'],
  ['nsp', 'National Scholarship Portal', 'Education', 'Education', 'Central and state scholarships for students from school to postgraduate level.', 'Students who meet the income and merit criteria.', 'scholarships.gov.in'],
  ['pmjdy', 'PM Jan Dhan Yojana', 'Finance', 'Banking', 'Zero-balance bank account with a RuPay card and accident insurance.', 'Any resident without a bank account.', 'Any bank branch.'],
].map(([id, name, ministry, category, benefit, eligibility, apply]) => ({ id, name, ministry, category, benefit, eligibility, apply }));

export const STAGES = ['Received', 'Under Review', 'Assigned to Department', 'Work in Progress', 'Resolved'];
export const AFTER_MIN = [0, 1, 3, 7, 15];
export const matchText = (query, ...fields) => !query || fields.join(' ').toLowerCase().includes(query);
