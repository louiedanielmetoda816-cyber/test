import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

async function seed() {
  try {
    const { default: dbConnect } = await import('./lib/mongodb.js');
    const { default: User } = await import('./lib/models/User.js');
    const { default: bcrypt } = await import('bcryptjs');

    await dbConnect();

    const username = 'admin';
    const password = 'adminpassword123';

    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      username,
      password: hashedPassword,
      role: 'admin'
    });

    console.log('-----------------------------------');
    console.log('Admin user created successfully!');
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    console.log('-----------------------------------');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
}

seed();
