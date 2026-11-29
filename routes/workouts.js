let express = require('express');
let router = express.Router();
let Workout = require('../models/Workout');

// READ: Show all workouts
router.get('/', async (req, res, next) => {
  try {
    let workouts = await Workout.find().sort({ createdAt: -1 });
    res.render('workouts/list', {
      title: 'Workout Directory',
      workouts: workouts
    });
  } catch (err) {
    next(err);
  }
});

// CREATE: Show add form
router.get('/add', (req, res) => {
  res.render('workouts/add', { title: 'Add Workout' });
});

// CREATE: Process add form
router.post('/add', async (req, res, next) => {
  try {
    await Workout.create({
      exerciseName: req.body.exerciseName,
      muscleGroup: req.body.muscleGroup,
      sets: req.body.sets,
      reps: req.body.reps,
      weight: req.body.weight || 0,
      notes: req.body.notes
    });
    res.redirect('/workouts');
  } catch (err) {
    next(err);
  }
});

// UPDATE: Show edit form
router.get('/edit/:id', async (req, res, next) => {
  try {
    let workout = await Workout.findById(req.params.id);
    if (!workout) {
      return res.redirect('/workouts');
    }
    res.render('workouts/edit', {
      title: 'Edit Workout',
      workout: workout
    });
  } catch (err) {
    next(err);
  }
});

// UPDATE: Process edit form
router.post('/edit/:id', async (req, res, next) => {
  try {
    await Workout.findByIdAndUpdate(req.params.id, {
      exerciseName: req.body.exerciseName,
      muscleGroup: req.body.muscleGroup,
      sets: req.body.sets,
      reps: req.body.reps,
      weight: req.body.weight || 0,
      notes: req.body.notes
    });
    res.redirect('/workouts');
  } catch (err) {
    next(err);
  }
});

// DELETE: Remove workout
router.post('/delete/:id', async (req, res, next) => {
  try {
    await Workout.findByIdAndDelete(req.params.id);
    res.redirect('/workouts');
  } catch (err) {
    next(err);
  }
});

module.exports = router;