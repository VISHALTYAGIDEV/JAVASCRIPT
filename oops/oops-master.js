let car = {
  make: "toyota",
  year: 2020,
  model: "suv",
  start: function () {
    return `${this.make} started in year ${this.year}`;
  }
};

console.log(car.start());
