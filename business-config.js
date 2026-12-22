/* Keep owner-verified business details in one place. Update pendingVerification after confirming each item. */
window.KAPILA_BUSINESS = {
  name: 'Kapila Traders',
  phone: '+91 9910985547',
  phoneTel: '+919910985547',
  alternatePhone: '+91 9582816032',
  alternatePhoneTel: '+919582816032',
  whatsappPhone: '919910985547',
  whatsappVerified: true,
  streetAddress: 'Metro Pillar Number 683, Shop No. 4, G 1/448, near Dal Mill Road, Uttam Nagar',
  get address() { return this.streetAddress + ', New Delhi, Delhi 110059'; },
  openingHours: 'Mo-Su 10:00-21:00',
  hoursDisplay: 'Daily, 10:00 AM – 9:00 PM',
  mapQuery: 'Kapila Traders, Metro Pillar Number 683, Shop No. 4, G 1/448, near Dal Mill Road, Uttam Nagar, New Delhi, Delhi 110059',
  mapCid: '3773533492889029941',
  mapUrl: 'https://www.google.com/maps?cid=3773533492889029941',
  mapEmbedUrl: 'https://maps.google.com/maps?cid=3773533492889029941&output=embed',
  pendingVerification: ['address and map pin', 'phone numbers', 'opening hours', 'services and service coverage']
};
