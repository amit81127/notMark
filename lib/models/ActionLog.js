
import mongoose from 'mongoose';

// Simple model to track user activities
const ActionLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  action: {
    type: String, // e.g., 'CREATE_NOTE', 'DELETE_BOOKMARK'
    required: true,
  },
  details: {
    type: String,
  },
  metadata: {
    type: Object, // Flexible field for any extra data
  },
}, { timestamps: true });

export default mongoose.models.ActionLog || mongoose.model('ActionLog', ActionLogSchema);
