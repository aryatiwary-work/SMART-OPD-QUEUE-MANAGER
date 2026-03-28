import express from 'express'
import {
  clearPatients,
  createPatient,
  dispatchNextPatient,
  getAllPatients,
  pauseCurrentConsultation,
  resumeCurrentConsultation,
  completeCurrentConsultation,
  runAgingTick,
} from '../controllers/patientController.js'

const router = express.Router()

router.get('/', getAllPatients)
router.post('/', createPatient)
router.post('/dispatch', dispatchNextPatient)
router.post('/pause', pauseCurrentConsultation)
router.post('/resume', resumeCurrentConsultation)
router.post('/complete', completeCurrentConsultation)
router.post('/tick', runAgingTick)
router.post('/reset', clearPatients)

export default router
