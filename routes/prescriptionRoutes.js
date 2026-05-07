const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const {
    create,
    doctorPrescriptions,
    patientPrescriptions,
    update
} = require("../controllers/prescriptionController");

router.post(
    "/",
    authMiddleware,
    roleMiddleware("doctor"),
    create
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("doctor"),
    update
);

router.get(
    "/doctor",
    authMiddleware,
    roleMiddleware("doctor"),
    doctorPrescriptions
);

router.get(
    "/patient",
    authMiddleware,
    roleMiddleware("patient"),
    patientPrescriptions
);

module.exports = router;