require('dotenv').config({ path: './.env' });
const mongoose = require('mongoose');
const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Review = require('../models/Review');
const Booking = require('../models/Booking');

// High-quality hotel image URLs from Unsplash (clean and modern, travel-focused)
const images = {
  mumbai: [
    'https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80'
  ],
  goa: [
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
  ],
  jaipur: [
    'https://images.unsplash.com/photo-1477587458883-471a5ed08be4?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80'
  ],
  kerala: [
    'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80'
  ],
  shimla: [
    'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1561501900-3701fa6a0f64?auto=format&fit=crop&w=800&q=80'
  ],
  srinagar: [
    'https://images.unsplash.com/photo-1566838217578-1903528a22d9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
  ]
};

const seedData = async () => {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Database connected. Clearing collections...');

    await User.deleteMany();
    await Hotel.deleteMany();
    await Review.deleteMany();
    await Booking.deleteMany();

    console.log('Collections cleared. Seeding users...');

    // 1. Create Users
    const adminUser = await User.create({
      name: 'Admin Member',
      email: 'admin@makethetrip.com',
      password: 'adminpassword123',
      role: 'admin'
    });

    const testUser1 = await User.create({
      name: 'Aarav Sharma',
      email: 'aarav@gmail.com',
      password: 'userpassword123',
      role: 'user'
    });

    const testUser2 = await User.create({
      name: 'Rohan Verma',
      email: 'rohan@gmail.com',
      password: 'userpassword123',
      role: 'user'
    });

    const testUser3 = await User.create({
      name: 'Ananya Iyer',
      email: 'ananya@gmail.com',
      password: 'userpassword123',
      role: 'user'
    });

    console.log(`Users seeded. Seeding Indian hotels...`);

    // 2. Define Hotel specifications (Indian properties with Rupee values)
    const hotelsData = [
      {
        name: 'The Taj Marine Palace',
        description: 'Experience absolute royal luxury overlooking the Gateway of India in Mumbai, Maharashtra. Boasting iconic harbor views, 5 award-winning dining rooms, a premium Jiva spa, and world-class hospitality.',
        propertyType: 'Hotel',
        location: {
          address: 'Apollo Bunder, Colaba',
          city: 'Mumbai',
          country: 'India'
        },
        images: images.mumbai,
        pricePerNight: 12500,
        amenities: ['Free WiFi', 'Fitness Center', 'Spa & Wellness', 'Infinity Pool', 'Restaurant', 'Room Service', 'Air Conditioning'],
        rooms: [
          {
            type: 'Superior City View Room',
            price: 12500,
            capacity: 2,
            description: 'Elegantly furnished double room with dynamic city skyline views, luxury marble bath, and automated in-room controls.',
            amenities: ['1 King Bed', 'Free WiFi', 'Smart TV', 'Mini Bar', 'Bath Tub']
          },
          {
            type: 'Taj Heritage Club Suite',
            price: 24000,
            capacity: 3,
            description: 'Breathtaking sea view suite featuring historic architecture, private lounge access, and 24/7 personalized butler service.',
            amenities: ['1 Royal King Bed', '1 Sofa Bed', 'Sea View Balcony', 'Butler Service', 'Lounge Access']
          }
        ]
      },
      {
        name: 'Calangute Sands Beach Resort',
        description: 'Immerse yourself in Goan sun and sand at the Calangute Sands Beach Resort, Goa. Located right on the shore, featuring beachside shacks, poolside cocktails, spa therapies, and local Portuguese-Goan cuisine.',
        propertyType: 'Resort',
        location: {
          address: 'Calangute Beach Road, Calangute',
          city: 'Goa',
          country: 'India'
        },
        images: images.goa,
        pricePerNight: 7500,
        amenities: ['Free WiFi', 'Infinity Pool', 'Private Beach', 'Spa & Massage', 'Airport Shuttle', 'Restaurant', 'Free Breakfast'],
        rooms: [
          {
            type: 'Beachfront Superior Room',
            price: 7500,
            capacity: 2,
            description: 'Air-conditioned room featuring private sitout porch, wooden layouts, and modern rainfall bath.',
            amenities: ['1 Queen Bed', 'Sea Side Balcony', 'Rain Shower', 'Free Breakfast', 'Free WiFi']
          },
          {
            type: 'Luxury Poolside Cottage',
            price: 13500,
            capacity: 3,
            description: 'Charming detached cottage facing the lagoon pool with outdoor daybeds and direct pool deck entries.',
            amenities: ['1 King Bed', '1 Day Bed', 'Direct Pool Access', 'Mini Bar', 'Espresso Bar']
          }
        ]
      },
      {
        name: 'Umaid Palace Heritage Retreat',
        description: 'Indulge in Maharaja-style grandeur at Umaid Palace, Jaipur, Rajasthan. Surrounded by manicured lawns, displaying authentic block print designs, frescoed corridor ceilings, and folk puppet shows at evening tea.',
        propertyType: 'Hotel',
        location: {
          address: 'Bani Park, Collectorate Circle',
          city: 'Jaipur',
          country: 'India'
        },
        images: images.jaipur,
        pricePerNight: 8500,
        amenities: ['Free WiFi', 'Swimming Pool', 'Heritage Tours', 'Rooftop Restaurant', 'Folk Shows', 'Laundry Service'],
        rooms: [
          {
            type: 'Royal Heritage Room',
            price: 8500,
            capacity: 2,
            description: 'Adorned with antique furniture, hand-painted walls, and modern amenities.',
            amenities: ['1 Double Bed', 'Free Breakfast', 'Smart TV', 'Tea & Coffee Maker']
          },
          {
            type: 'Maharaja Grand Suite',
            price: 17500,
            capacity: 4,
            description: 'Spacious royal quarters featuring a separate living parlor, traditional swings, and complimentary Rajasthani thali dinner.',
            amenities: ['2 Poster Beds', 'Heritage Swings', 'Complimentary Dinner', 'Free WiFi', 'Deep Soak Tub']
          }
        ]
      },
      {
        name: 'Kumarakom Backwater Heritage Villa',
        description: 'Unwind at a peaceful sanctuary in Kumarakom, Kerala. Built inside preserved traditional tharavadu cottages, facing Vembanad Lake. Experience Ayurvedic massages, floating houseboat dinners, and spice garden tours.',
        propertyType: 'Villa',
        location: {
          address: 'Kavanattinkara, Kumarakom',
          city: 'Kerala',
          country: 'India'
        },
        images: images.kerala,
        pricePerNight: 9000,
        amenities: ['Free WiFi', 'Ayurveda Spa', 'Lake Views', 'Yoga Pavilion', 'Restaurant', 'Free Breakfast', 'Spice Garden Tour'],
        rooms: [
          {
            type: 'Deluxe Floating Cottage',
            price: 9000,
            capacity: 2,
            description: 'Lakefront cottage with a spacious private veranda looking at Kumarakom backwaters.',
            amenities: ['1 Double Bed', 'Lake View Balcony', 'Free Breakfast', 'Hammock', 'Free WiFi']
          },
          {
            type: 'Premium Lakeview Houseboat Suite',
            price: 16500,
            capacity: 2,
            description: 'An authentic premium Kettuvallam houseboat stay with floating lounge decks and private crew.',
            amenities: ['1 King Bed', 'Houseboat Lounge', 'Chef on Board', 'Lake Cruise', 'All Inclusive Meals']
          }
        ]
      },
      {
        name: 'Himalayan Pine Forest Lodge',
        description: 'Escape to a rustic high-altitude log lodge in Shimla, Himachal Pradesh. Enjoy breathtaking views of the snow-clad Himalayas, stone fireplaces, local wooden architecture, and apples from our private orchards.',
        propertyType: 'Cabin',
        location: {
          address: 'Mall Road Extension, Chotta Shimla',
          city: 'Shimla',
          country: 'India'
        },
        images: images.shimla,
        pricePerNight: 4500,
        amenities: ['Free WiFi', 'Heating', 'Mountain Views', 'BBQ Grill', 'Trekking Tours', 'Fireplace'],
        rooms: [
          {
            type: 'Mountain View Cozy Studio',
            price: 4500,
            capacity: 2,
            description: 'Rustic wooden cabin room featuring local weave drapes, balcony, and stone fireplace heater.',
            amenities: ['1 Double Bed', 'Fireplace Heater', 'Balcony', 'Free WiFi', 'Hot Cocoa Maker']
          },
          {
            type: 'Eco-Luxury Wood Villa',
            price: 8500,
            capacity: 5,
            description: 'Spacious three-bedroom duplex wood villa with glass panel roof, private deck, and sunset views.',
            amenities: ['2 Double Beds', '1 Single Bed', 'BBQ Grill', 'Fully Equipped Kitchen', 'Deck']
          }
        ]
      },
      {
        name: 'Srinagar Floating Palace & Resort',
        description: 'Discover the ultimate Dal Lake experience in Srinagar, Kashmir. Features premium cedar-carved houseboats with traditional hand-knotted Kashmiri rugs, shikara boat rides, and floating saffron markets.',
        propertyType: 'Resort',
        location: {
          address: 'Ghat No. 12, Dal Lake Boulevard',
          city: 'Srinagar',
          country: 'India'
        },
        images: images.srinagar,
        pricePerNight: 6500,
        amenities: ['Free WiFi', 'Cedar Carvings', 'Shikara Rides', 'Kashmiri Kahwa Bar', 'Private Dining', 'All Inclusive Meal Option'],
        rooms: [
          {
            type: 'Cedar Wood Houseboat Deluxe Room',
            price: 6500,
            capacity: 2,
            description: 'Stunning hand-carved cedar room facing the lake, with authentic local decorations and plush warm carpets.',
            amenities: ['1 King Bed', 'Lake View Windows', 'Kahwa on Arrival', 'Free WiFi']
          },
          {
            type: 'Luxury Houseboat Suite with Plunge Pool',
            price: 12000,
            capacity: 3,
            description: 'Large floating suite with heated plunge pool, private sun deck, dining area, and shikara transfers.',
            amenities: ['1 King Bed', 'Heated Plunge Pool', 'Sun Deck', 'Shikara Transfers', 'All Inclusive Meals']
          }
        ]
      }
    ];

    const seededHotels = [];
    for (const hData of hotelsData) {
      const hotel = await Hotel.create(hData);
      seededHotels.push(hotel);
    }
    console.log(`${seededHotels.length} Indian Hotels seeded.`);

    // 3. Seed Reviews (updates ratings via hooks)
    console.log('Seeding reviews and calculating ratings...');

    const reviewsData = [
      {
        user: testUser1._id,
        userName: testUser1.name,
        hotel: seededHotels[0]._id, // Mumbai
        rating: 5,
        comment: 'Unbelievable royal treatment! The Taj Palace staff were so warm. Waking up to the sea view was absolutely iconic.'
      },
      {
        user: testUser2._id,
        userName: testUser2.name,
        hotel: seededHotels[0]._id, // Mumbai
        rating: 4,
        comment: 'Heritage property that makes you feel historic. Restaurant was amazing but the check-in queue was slightly long.'
      },
      {
        user: testUser1._id,
        userName: testUser1.name,
        hotel: seededHotels[1]._id, // Goa
        rating: 5,
        comment: 'Goa at its finest. Calangute sands beachfront cottage was beautiful. Loved the pool cocktails!'
      },
      {
        user: testUser3._id,
        userName: testUser3.name,
        hotel: seededHotels[1]._id, // Goa
        rating: 5,
        comment: 'Amazing resort. Direct pool access is worth the extra price. Perfect stay for a family vacation!'
      },
      {
        user: testUser2._id,
        userName: testUser2.name,
        hotel: seededHotels[2]._id, // Jaipur
        rating: 4,
        comment: 'Splendid puppet show and Rajasthani hospitality. Beautiful blocks and hand paintings on walls.'
      },
      {
        user: testUser3._id,
        userName: testUser3.name,
        hotel: seededHotels[2]._id, // Jaipur
        rating: 5,
        comment: 'Jaipur classic stay. The Maharaja suite is huge and the complimentary thali was incredibly tasty!'
      },
      {
        user: testUser1._id,
        userName: testUser1.name,
        hotel: seededHotels[3]._id, // Kerala
        rating: 5,
        comment: 'Kerala houseboat stay was peaceful. Ayurveda massages were soothing. Absolute heaven.'
      },
      {
        user: testUser2._id,
        userName: testUser2.name,
        hotel: seededHotels[3]._id, // Kerala
        rating: 4,
        comment: 'Great lake view, very tranquil. Make sure to book spice garden tours. Houseboat staff was excellent.'
      },
      {
        user: testUser3._id,
        userName: testUser3.name,
        hotel: seededHotels[4]._id, // Shimla
        rating: 4,
        comment: 'Cozy log cabin in Chotta Shimla. The fireplace heater was amazing. Stunning view of Himalayan snow peaks.'
      },
      {
        user: testUser1._id,
        userName: testUser1.name,
        hotel: seededHotels[5]._id, // Srinagar
        rating: 5,
        comment: 'Kashmir at its best. Cedar wood smell on the houseboat is lovely. Saffron kahwa tea was superb!'
      }
    ];

    for (const rData of reviewsData) {
      await Review.create(rData);
    }

    console.log('Reviews seeded successfully and hotel ratings updated.');
    console.log('Seeding process complete!');
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

seedData();
