const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    model: {
        type: String,
        required: true
    },
    serie: {
        type: String,
        required: true
    },
    hospital_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hospital',
        required: true
    },
    area_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Area',
        required: true
    },
    archived_at: { type: Date, default: null },
    pendingRecordWrites: { type: Number, default: 0 },
    archiveVersion: { type: Number, default: 0 },
    calibration: {
        type: new mongoose.Schema({
            scope: { type: String, enum: ['node', 'temp-out'], required: true },
            nextCalibrationDate: { type: String, required: true },
            sensorUsername: { type: String, required: true },
        }, { _id: false }),
        default: null,
    },
    calibrationCertificate: { type: Buffer, select: false },
    assigned_sensor_username: {
        type: String, // o el ID del ESP si prefieres
        default: null,
    },
});

module.exports = mongoose.model('Device', deviceSchema);
