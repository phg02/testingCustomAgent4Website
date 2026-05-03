import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Tour from './api/models/Tour.js';
import Translation from './api/models/Translation.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/vietnam-tour');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Tour.deleteMany({});
    await Translation.deleteMany({});
    console.log('Cleared existing data');

    // Seed tours
    const tours = [
      {
        name: 'Sapa Trek Adventure',
        description: 'Experience the stunning mountain landscape of Sapa with local guides. Trek through terraced rice fields and visit traditional villages. Perfect for nature lovers and photographers.',
        shortDescription: 'Trek through Sapa mountains and visit local villages',
        location: 'Sapa, Lao Cai',
        duration: { days: 3, nights: 2 },
        difficulty: 'Moderate',
        price: 599,
        groupSize: { min: 2, max: 12 },
        highlights: ['Mountain views', 'Terraced rice fields', 'Local villages', 'Traditional culture'],
        activities: ['Hiking', 'Photography', 'Cultural exchange'],
        accommodation: 'Standard',
        meals: {
          included: ['Breakfast', 'Lunch', 'Dinner'],
          dietary: 'Vegetarian options available'
        },
        seasonAvailable: ['October - May'],
        image: {
          url: '/images/sapa.jpg',
          alt: 'Sapa terraced rice fields'
        },
        isActive: true,
      },
      {
        name: 'Ha Giang Loop Motorcycle Tour',
        description: 'An epic motorcycle journey through Ha Giang province with breathtaking views, challenging terrain, and authentic cultural experiences. Ride through mountain passes and stay in local homestays.',
        shortDescription: 'Motorcycle adventure through Vietnam\'s most spectacular roads',
        location: 'Ha Giang',
        duration: { days: 4, nights: 3 },
        difficulty: 'Challenging',
        price: 799,
        groupSize: { min: 2, max: 8 },
        highlights: ['Motorbike adventure', 'Mountain passes', 'Local homestays', 'Remote villages'],
        activities: ['Motorcycle riding', 'Photography', 'Local interaction'],
        accommodation: 'Budget',
        meals: {
          included: ['Breakfast', 'Lunch', 'Dinner'],
          dietary: 'Traditional Vietnamese cuisine'
        },
        seasonAvailable: ['October - April'],
        image: {
          url: '/images/hagiang.jpg',
          alt: 'Ha Giang motorcycle roads'
        },
        isActive: true,
      },
      {
        name: 'Fansipan Mountain Trek',
        description: 'Climb Vietnam\'s highest mountain. Choose between the challenging trekking route or the modern cable car. Experience stunning views and visit ethnic minority villages on the way.',
        shortDescription: 'Climb Vietnam\'s highest peak - Fansipan',
        location: 'Fansipan, Sapa',
        duration: { days: 2, nights: 1 },
        difficulty: 'Challenging',
        price: 699,
        groupSize: { min: 1, max: 15 },
        highlights: ['Highest peak of Vietnam', 'Panoramic views', 'Cloud walks', 'Mountain monastery'],
        activities: ['Mountain trekking', 'Cable car ride', 'Photography'],
        accommodation: 'Standard',
        meals: {
          included: ['Breakfast', 'Lunch', 'Dinner'],
          dietary: 'Vegetarian available'
        },
        seasonAvailable: ['All Year'],
        image: {
          url: '/images/fansipan.jpg',
          alt: 'Fansipan mountain summit'
        },
        isActive: true,
      },
      {
        name: 'Mekong Delta Discovery',
        description: 'Explore the life and culture of the Mekong Delta. Visit floating markets, traditional villages, and experience local boat rides. Taste fresh tropical fruits and local cuisine.',
        shortDescription: 'Explore the life on Vietnam\'s waterways',
        location: 'Mekong Delta',
        duration: { days: 2, nights: 1 },
        difficulty: 'Easy',
        price: 399,
        groupSize: { min: 2, max: 20 },
        highlights: ['Floating markets', 'Local villages', 'Boat rides', 'Tropical fruits'],
        activities: ['Boat tours', 'Market visits', 'Food tasting', 'Photography'],
        accommodation: 'Standard',
        meals: {
          included: ['Breakfast', 'Lunch', 'Dinner'],
          dietary: 'Vegetarian options'
        },
        seasonAvailable: ['All Year'],
        image: {
          url: '/images/mekong.jpg',
          alt: 'Mekong Delta floating markets'
        },
        isActive: true,
      },
    ];

    const createdTours = await Tour.insertMany(tours);
    console.log(`Created ${createdTours.length} tours`);

    // Seed translations
    const translations = [
      // English
      { language: 'en', key: 'header.home', value: 'Home', category: 'navigation' },
      { language: 'en', key: 'header.tours', value: 'Tours', category: 'navigation' },
      { language: 'en', key: 'header.about', value: 'About Us', category: 'navigation' },
      { language: 'en', key: 'header.contact', value: 'Contact', category: 'navigation' },
      { language: 'en', key: 'hero.title', value: 'Explore Vietnam\'s Mountains', category: 'hero' },
      { language: 'en', key: 'hero.subtitle', value: 'Discover stunning landscapes and authentic experiences', category: 'hero' },
      // Vietnamese
      { language: 'vi', key: 'header.home', value: 'Trang Chủ', category: 'navigation' },
      { language: 'vi', key: 'header.tours', value: 'Các Tour', category: 'navigation' },
      { language: 'vi', key: 'header.about', value: 'Về Chúng Tôi', category: 'navigation' },
      { language: 'vi', key: 'header.contact', value: 'Liên Hệ', category: 'navigation' },
      { language: 'vi', key: 'hero.title', value: 'Khám Phá Núi Đôi Việt Nam', category: 'hero' },
      { language: 'vi', key: 'hero.subtitle', value: 'Trải nghiệm những khung cảnh tuyệt đẹp và văn hóa xác thực', category: 'hero' },
      // Spanish
      { language: 'es', key: 'header.home', value: 'Inicio', category: 'navigation' },
      { language: 'es', key: 'header.tours', value: 'Tours', category: 'navigation' },
      // French
      { language: 'fr', key: 'header.home', value: 'Accueil', category: 'navigation' },
      { language: 'fr', key: 'header.tours', value: 'Tours', category: 'navigation' },
    ];

    const createdTranslations = await Translation.insertMany(translations);
    console.log(`Created ${createdTranslations.length} translations`);

    console.log('\n✓ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
