const {
    createPrescription,
    getDoctorPrescriptions,
    getPatientPrescriptions,
    updatePrescription
} = require("../models/prescriptionModel");

const create = (req, res) => {

    const doctor_id = req.user.id;

    const {
        patient_id,
        medicine,
        dosage,
        notes
    } = req.body;

    createPrescription(
        doctor_id,
        patient_id,
        medicine,
        dosage,
        notes,
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message: "Prescription Created"
            });
        }
    );
};

const doctorPrescriptions = (req, res) => {

    getDoctorPrescriptions(
        req.user.id,
        (err, rows) => {

            res.json(rows);
        }
    );
};

const patientPrescriptions = (req, res) => {

    getPatientPrescriptions(
        req.user.id,
        (err, rows) => {

            res.json(rows);
        }
    );
};

const update = (req, res) => {

    const { medicine, dosage, notes } = req.body;

    updatePrescription(
        req.params.id,
        medicine,
        dosage,
        notes,
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message: "Prescription Updated"
            });
        }
    );
};

module.exports = {
    create,
    doctorPrescriptions,
    patientPrescriptions,
    update
};