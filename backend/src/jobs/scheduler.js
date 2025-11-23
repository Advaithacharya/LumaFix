const cron = require('node-cron');
const Report = require('../models/Report');
const User = require('../models/User');
const { makeCall } = require('../services/twilio');

async function sendReminderCalls() {
  console.log('Running periodic IT reminder job...');

  try {
    // Find all open or in_progress reports
    const unresolvedReports = await Report.find({ status: { $in: ['open', 'in_progress'] } }).populate('itAssignedId', 'name phone');

    // Group reports by IT user
    const itReminders = {};
    unresolvedReports.forEach(report => {
      const itId = report.itAssignedId._id.toString();
      if (!itReminders[itId]) {
        itReminders[itId] = {
          itUser: report.itAssignedId,
          reports: []
        };
      }
      itReminders[itId].reports.push(report);
    });

    // Send reminder calls to IT users with unresolved reports
    for (const [itId, data] of Object.entries(itReminders)) {
      const { itUser, reports } = data;
      if (itUser.phone) {
        // Ensure phone number is in E.164 format
        let phoneNumber = itUser.phone;
        if (!phoneNumber.startsWith('+')) {
          phoneNumber = `+${phoneNumber}`;
        }
        console.log(`📞 Attempting to call: ${phoneNumber}`);
        try {
          console.log(`Sending reminder call to IT ${itUser.name} for ${reports.length} unresolved reports`);
          const call = await makeCall(phoneNumber, `${process.env.BACKEND_URL || 'http://localhost:4000'}/twilio-alert`);
          console.log(`Reminder call initiated with SID: ${call.sid}`);
        } catch (e) {
          console.error(`Failed to call IT ${itUser.name}:`, e.message);
        }
      }
    }
  } catch (error) {
    console.error('Error in IT reminder job:', error);
  }
}

function registerJobs(app) {
  // Run every 30 minutes
  cron.schedule('*/30 * * * *', sendReminderCalls);
}

module.exports = { registerJobs, sendReminderCalls };
