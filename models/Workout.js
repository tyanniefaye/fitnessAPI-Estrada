const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
    
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, 'User id is Required']
    },
	name: {
		type: String,
		required: [true, 'Name is Required']
	},
	 duration: {
        type: String,
        required: [true, 'Duration is required']   
    },

    dateAdded: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: ['pending', 'completed', 'skipped'],
        default: 'pending'
    }

});

module.exports = mongoose.model('Workout', workoutSchema);