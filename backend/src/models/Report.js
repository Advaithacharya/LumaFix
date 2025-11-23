const mongoose = require('mongoose');

const HistorySchema = new mongoose.Schema(
  {
    byUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: String,
    text: String,
    at: { type: Date, default: Date.now },
  },
  { _id: false }
);

const ReportSchema = new mongoose.Schema(
  {
    reporterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    itAssignedId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    building: String,
    department: String,
    room: String,
    pcNo: String,
    description: String,
    photos: [String],
    status: { type: String, enum: ['open', 'in_progress', 'resolved', 'closed'], default: 'open' },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    slaDeadline: Date,
    history: [HistorySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Report', ReportSchema);
