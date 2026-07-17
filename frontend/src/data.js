export const images = {
  hero: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1600&q=85',
  workshop: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1400&q=85',
  sewing: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=1200&q=85',
  fabric: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=85',
  uniform: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1200&q=85',
  wedding: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85',
  curtains: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=85',
  blazer: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=85',
  sports: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=85',
  alterations: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=85'
};

export const heroImage = images.hero;
export const workshopImage = images.workshop;

export const categories = ['All','Mens Wear','Womens Wear','Childrens Wear','Uniforms','Wedding Wear','Party Wear','Band and Ceremonial Wear','Curtains and Home Items','Sports and Sublimation Wear','Alterations'];

const serviceImages = [images.sewing, images.uniform, images.fabric, images.fabric, images.uniform, images.uniform, images.blazer, images.blazer, images.wedding, images.wedding, images.curtains, images.blazer, images.sports, images.sports, images.alterations];

export const services = [
  ['Custom Tailoring','Mens Wear','Made-to-measure garments with your measurements, fabric choices and design details.','Price depends on design','5 to 14 days'],
  ['School and Office Uniforms','Uniforms','Durable individual and bulk uniforms for schools, companies and organizations.','Bulk quotation','7 to 30 days'],
  ['Band Coat Kits','Band and Ceremonial Wear','Complete band kits with coats, trousers, caps, badges and ceremonial details.','Quotation required','21 to 45 days'],
  ['Saree Jackets','Womens Wear','Elegant saree jackets and blouses with lining, neck, sleeve and embroidery options.','From LKR 3,000','5 to 12 days'],
  ['Wedding and Party Dresses','Wedding Wear','Fitted bridal, wedding party and evening dresses with appointment support.','Quotation required','30 to 90 days'],
  ['Curtains','Curtains and Home Items','Curtains in any design with pleat style, panels, lining and room-specific measurements.','Price depends on fabric','5 to 14 days'],
  ['Coats and Blazers','Mens Wear','Professional coats and blazers for office, ceremonies and events.','From LKR 8,500','10 to 20 days'],
  ['Shirts, Trousers and Shorts','Mens Wear','Everyday, school, office and event wear made to accurate measurements.','From LKR 2,500','4 to 10 days'],
  ['Sublimation Jackets and Sportswear','Sports and Sublimation Wear','Printed team jackets, jerseys, shorts and sports uniforms.','Bulk quotation','10 to 30 days'],
  ['Alterations and Repairs','Alterations','Resizing, hemming, zip replacement, repairs and careful finishing work.','From LKR 500','1 to 5 days']
].map((item, index) => ({ id: index + 1, name: item[0], category: item[1], description: item[2], starting_price: item[3], estimated_completion_time: item[4], image_url: serviceImages[index] || images.sewing, fabric_options: ['Cotton','Linen','Satin','Suiting','Customer fabric'], colour_options: ['Navy','Burgundy','Ivory','White','Brass','Teal'], measurement_fields: ['chest','waist','hip','shoulder','length'], home_measurement_available: true, shop_measurement_available: true }));

const galleryImageCycle = [images.curtains, images.blazer, images.fabric, images.wedding, images.uniform, images.sewing, images.blazer, images.wedding, images.wedding, images.blazer, images.blazer, images.sports, images.alterations];
export const galleryItems = ['Curtains','Band Coat Kits','Saree Jackets','Frocks','Uniforms','Shirts','Trousers','Wedding Dresses','Party Dresses','Coats','Blazers','Sublimation Jackets','Alterations'].map((category, index) => ({ id: index + 1, title: category + ' project', category, description: 'Completed custom work sample for ' + category.toLowerCase() + '.', image_url: galleryImageCycle[index], is_featured: index < 6 }));

export const orderStatuses = ['Request Received','Under Review','Measurements Required','Quotation Sent','Awaiting Customer Approval','Deposit Required','Order Confirmed','Fabric Received','Cutting Started','Stitching in Progress','First Fitting Required','Adjustments in Progress','Final Quality Check','Ready for Collection','Out for Delivery','Completed','Cancelled'];

export const measurementGroups = {
  Shirt: ['Neck','Shoulder','Chest','Waist','Hip','Shirt length','Sleeve length','Bicep','Wrist','Armhole'],
  Trouser: ['Waist','Hip','Thigh','Knee','Bottom width','Trouser length','Inseam','Front rise','Back rise'],
  'Saree Jacket': ['Bust','Under bust','Waist','Shoulder','Blouse length','Sleeve length','Armhole','Front neck depth','Back neck depth'],
  'Frock or Dress': ['Bust','Waist','Hip','Shoulder','Dress length','Sleeve length','Armhole','Neck depth','Waist-to-floor length'],
  'Coat or Blazer': ['Chest','Waist','Hip','Shoulder','Coat length','Sleeve length','Bicep','Wrist','Back width'],
  Skirt: ['Waist','Hip','Skirt length','Waist-to-hip length'],
  Shorts: ['Waist','Hip','Thigh','Shorts length','Inseam'],
  Curtain: ['Window width','Window height','Rod width','Curtain length','Number of panels','Curtain style','Pleat type','Lining required','Room type'],
  'Band Coat Kit': ['Chest','Waist','Hip','Shoulder','Coat length','Sleeve length','Trouser waist','Trouser hip','Trouser length','Cap or headwear measurement','Special accessories','Rank, badge, or logo requirements']
};

export const testimonials = [
  { customer_name: 'Amani Perera', service_name: 'Saree Jacket', rating: 5, message: 'Beautiful stitching, careful measurements and a very comfortable fit.' },
  { customer_name: 'Nimal Fernando', service_name: 'School Uniforms', rating: 5, message: 'The uniforms were neat, durable and ready before the school event.' },
  { customer_name: 'Kavindi Silva', service_name: 'Wedding Dress', rating: 5, message: 'They handled every fitting kindly and made the final dress feel special.' }
];