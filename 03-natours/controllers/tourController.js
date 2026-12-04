const Tour = require('../models/tourModel');

// getAllTours
exports.getAllTours = (req, res) => {
  console.log(req.requestTime);
  res.status(200).json({
    requestedAT: req.requestTime,
    status: 'success',
    // results: tours.length,
    // data: {
    //   tours,
    // },
  });
};
// getTour
exports.getTour = (req, res) => {
  console.log(req.params);
  const id = Number(req.params.id);
  // const tour = tours.find((el) => el.id === id);

  // res.status(200).json({
  //   status: 'success',
  //   data: {
  //     tour,
  //   },
  // });
};
// Createtour
exports.createTour = async (req, res) => {
  try {
    const newTour = await Tour.create(req.body);

    res.status(201).json({
      status: 'success',
      data: {
        tour: newTour,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: 'fail',
      message: 'invalid data sent',
    });
  }
};
// updateTour
exports.updateTour = (req, res) => {
  res.status(200).json({
    status: 'success',
    // data: {
    //   tour: '<update tour here ......>',
    // },
  });
};
// deleteTour
exports.deleteTour = (req, res) => {
  res.status(204).json({
    status: 'success',
    data: null,
  });
};
