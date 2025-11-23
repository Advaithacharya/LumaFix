const User = require('../models/User');
const Report = require('../models/Report');
const bcrypt = require('bcrypt');

async function seed() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPass = process.env.ADMIN_PASS || 'AdminPass123';
  const adminHash = await bcrypt.hash(adminPass, 10);
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) admin = await User.create({ name: 'Admin', email: adminEmail, role: 'admin', passwordHash: adminHash });

  const it1 = await User.findOneAndUpdate(
    { email: 'it1@example.com' },
    {
      name: 'IT One',
      role: 'it',
      phone: '+916361473453',
      profession: 'Network Specialist',
      zone: 'Zone A',
      passwordHash: await bcrypt.hash('ItOnePass123', 10)
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  const it2 = await User.findOneAndUpdate(
    { email: 'it2@example.com' },
    {
      name: 'IT Two',
      role: 'it',
      phone: '+919876543210',
      profession: 'Hardware Technician',
      zone: 'Zone B',
      passwordHash: await bcrypt.hash('ItTwoPass123', 10)
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const rep1 = await User.findOneAndUpdate(
    { email: 'student1@example.com' },
    { name: 'Student One', role: 'reporter', passwordHash: await bcrypt.hash('StudentPass123', 10) },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  const rep2 = await User.findOneAndUpdate(
    { email: 'lecturer1@example.com' },
    { name: 'Lecturer One', role: 'reporter', passwordHash: await bcrypt.hash('LecturerPass123', 10) },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const sample = await Report.create({
    reporterId: rep1._id,
    itAssignedId: it1._id,
    building: 'Main Hall', department: 'CS', room: '101', pcNo: 'PC-001',
    description: 'Projector not working. Screen remains black.',
    photos: [], status: 'open', priority: 'high',
    history: [{ byUserId: rep1._id, action: 'create', text: 'Projector not working' }]
  });

  return { adminEmail, adminPass, reportId: sample._id };
}

module.exports = { seed };